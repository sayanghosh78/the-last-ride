// Official CrazyGames HTML5 SDK v3 Integration Wrapper
// Documentation: https://docs.crazygames.com/sdk/intro/
// Script URL:    https://sdk.crazygames.com/crazygames-sdk-v3.js
//
// Strictly uses official CrazyGames SDK v3 APIs only (no fake SDK, no external ad networks).
// Fails gracefully when running offline, outside CrazyGames, or in a disabled environment.

export class CrazyGamesService {
  constructor() {
    this.sdk = null;
    this.initialized = false;
    this.environment = 'unavailable'; // 'crazygames' | 'local' | 'disabled' | 'unavailable'
    this.gameplayActive = false;
    this.loadingActive = false;
    this.adInProgress = false;
    this.cinematicActive = false;
    this.platformMuted = false;
    this._settingsListener = null;
    this._onSettingsChange = null;
    this._lastMidgameAt = 0;
    this.midgameCooldownMs = 90000; // Respect player flow — minimum 90s between midgame ads
  }

  _getRawSDK() {
    if (typeof window === 'undefined') return null;
    return window.CrazyGames && window.CrazyGames.SDK ? window.CrazyGames.SDK : null;
  }

  _readLocalMuteParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('muteAudio') === 'true') return true;
      if (params.get('muteAudio') === 'false') return false;
    } catch {
      // ignore
    }
    return null;
  }

  async init(onSettingsChange = null) {
    this._onSettingsChange = onSettingsChange;

    // Honor local test query parameter immediately (?muteAudio=true)
    const queryMute = this._readLocalMuteParam();
    if (queryMute === true) {
      this.platformMuted = true;
      if (this._onSettingsChange) this._onSettingsChange({ muteAudio: true });
    }

    const raw = this._getRawSDK();
    if (!raw || typeof raw.init !== 'function') {
      this.environment = 'unavailable';
      return { ok: false, environment: this.environment };
    }

    try {
      await raw.init();
      this.sdk = raw;
      this.initialized = true;
      this.environment = raw.environment || 'local';

      // Read initial platform settings & subscribe to live changes
      const currentSettings = raw.game?.settings;
      if (currentSettings && typeof currentSettings.muteAudio === 'boolean') {
        this.platformMuted = currentSettings.muteAudio || queryMute === true;
        if (this._onSettingsChange) {
          this._onSettingsChange({
            ...currentSettings,
            muteAudio: this.platformMuted,
          });
        }
      }

      if (typeof raw.game?.addSettingsChangeListener === 'function') {
        this._settingsListener = (newSettings) => {
          if (!newSettings) return;
          if (typeof newSettings.muteAudio === 'boolean') {
            this.platformMuted = newSettings.muteAudio;
          }
          if (this._onSettingsChange) {
            this._onSettingsChange({
              ...newSettings,
              muteAudio: this.platformMuted,
            });
          }
        };
        raw.game.addSettingsChangeListener(this._settingsListener);
      }

      return { ok: true, environment: this.environment };
    } catch (err) {
      // Gracefully keep game playable if SDK cannot initialize locally/offline
      this.sdk = null;
      this.initialized = false;
      this.environment = 'disabled';
      return { ok: false, environment: this.environment, error: err };
    }
  }

  isAvailable() {
    return this.initialized && this.sdk !== null && this.environment !== 'disabled';
  }

  isAudioMutedByPlatform() {
    return this.platformMuted;
  }

  setCinematicActive(active) {
    this.cinematicActive = !!active;
  }

  loadingStart() {
    if (this.loadingActive) return;
    this.loadingActive = true;
    try {
      if (this.isAvailable() && typeof this.sdk.game?.loadingStart === 'function') {
        this.sdk.game.loadingStart();
      }
    } catch {
      // ignore
    }
  }

  loadingStop() {
    if (!this.loadingActive) return;
    this.loadingActive = false;
    try {
      if (this.isAvailable() && typeof this.sdk.game?.loadingStop === 'function') {
        this.sdk.game.loadingStop();
      }
    } catch {
      // ignore
    }
  }

  gameplayStart() {
    if (this.gameplayActive || this.adInProgress) return;
    this.gameplayActive = true;
    try {
      if (this.isAvailable() && typeof this.sdk.game?.gameplayStart === 'function') {
        this.sdk.game.gameplayStart();
      }
    } catch {
      // ignore
    }
  }

  gameplayStop() {
    if (!this.gameplayActive) return;
    this.gameplayActive = false;
    try {
      if (this.isAvailable() && typeof this.sdk.game?.gameplayStop === 'function') {
        this.sdk.game.gameplayStop();
      }
    } catch {
      // ignore
    }
  }

  _canShowAd() {
    // Strictly never interrupt cinematics/dialogue or stack ads!
    if (this.cinematicActive || this.adInProgress) return false;
    if (!this.isAvailable()) return false;
    if (typeof this.sdk.ad?.requestAd !== 'function') return false;
    return true;
  }

  requestMidgameAd({ onPause, onResume, ignoreCooldown = false } = {}) {
    if (!this._canShowAd()) {
      return false;
    }
    const now = Date.now();
    if (!ignoreCooldown && now - this._lastMidgameAt < this.midgameCooldownMs) {
      return false;
    }

    this._lastMidgameAt = now;
    this.adInProgress = true;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      this.adInProgress = false;
      if (onResume) onResume();
    };

    try {
      this.sdk.ad.requestAd('midgame', {
        adStarted: () => {
          this.gameplayStop();
          if (onPause) onPause();
        },
        adFinished: () => {
          finish();
        },
        adError: () => {
          finish();
        },
      });
      return true;
    } catch {
      finish();
      return false;
    }
  }

  requestRewardedAd({ onPause, onResume, onReward, onUnavailable } = {}) {
    if (!this._canShowAd()) {
      if (onUnavailable) onUnavailable('Rewarded video unavailable right now.');
      return false;
    }

    this.adInProgress = true;
    let settled = false;

    const finish = (rewarded, errMsg = null) => {
      if (settled) return;
      settled = true;
      this.adInProgress = false;
      if (rewarded && onReward) onReward();
      if (!rewarded && errMsg && onUnavailable) onUnavailable(errMsg);
      if (onResume) onResume();
    };

    try {
      this.sdk.ad.requestAd('rewarded', {
        adStarted: () => {
          this.gameplayStop();
          if (onPause) onPause();
        },
        adFinished: () => {
          finish(true);
        },
        adError: () => {
          finish(false, 'No ad available right now — try again shortly.');
        },
      });
      return true;
    } catch {
      finish(false, 'No ad available right now — keep riding!');
      return false;
    }
  }

  destroy() {
    try {
      if (
        this.sdk?.game &&
        this._settingsListener &&
        typeof this.sdk.game.removeSettingsChangeListener === 'function'
      ) {
        this.sdk.game.removeSettingsChangeListener(this._settingsListener);
      }
    } catch {
      // ignore
    }
    this._settingsListener = null;
  }
}
