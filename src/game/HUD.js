import { LIVERIES } from './StoryData.js';
import { BIKE_CATALOG, LOCATION_CATALOG, TIME_OPTIONS } from './RideConfig.js';

export class HUD {
  constructor(root, callbacks) {
    this.root = root;
    this.cb = callbacks;
    this.toastTimer = null;
    this.muted = false;

    this._buildMarkup();
    this._bindUI();
  }

  _buildMarkup() {
    this.root.innerHTML = `
      <div class="impact-flash" id="impact-flash"></div>
      <div class="toast-msg" id="toast-msg"></div>

      <!-- OPEN-ROAD HIMALAYAN FREE-RIDE HOME SCREEN -->
      <section class="overlay title-screen" id="title-screen">
        <div class="lungta-ribbon" aria-hidden="true">
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
          <span class="lt-blue"></span><span class="lt-white"></span><span class="lt-red"></span><span class="lt-green"></span><span class="lt-yellow"></span>
        </div>

        <div class="title-scrim"></div>
        <div class="mist-vignette"></div>

        <header class="dj-topbar">
          <div class="dj-coords">
            <span class="dj-dot"></span>
            <span id="home-region-label">DARJEELING · MANALI · LADAKH</span>
          </div>
          <div class="dj-status-group">
            <span class="dj-pill dj-pill-warm">FREE RIDE · 4 BIKES · DAY & NIGHT</span>
            <button class="dj-audio-btn" id="btn-title-mute" title="Toggle Audio (M)">♪ SOUND</button>
          </div>
        </header>

        <div class="home-stage">
          <div class="home-menu-col">
            <span class="dj-kicker">HIMALAYAN MOTORCYCLE FREE RIDE</span>
            <h1 class="game-title">HIMALAYAN RIDE</h1>
            <div class="game-subtitle">Darjeeling · Manali Snow · Leh–Ladakh</div>

            <!-- LOCATION PICKER -->
            <div class="home-picker-block">
              <div class="group-label">SELECT LOCATION</div>
              <div class="chip-row">
                ${LOCATION_CATALOG.map(
                  (loc, i) => `<button class="chip ${i === 0 ? 'active' : ''}" data-loc="${loc.id}">${loc.name}</button>`
                ).join('')}
              </div>
            </div>

            <!-- TIME OF DAY PICKER -->
            <div class="home-picker-block">
              <div class="group-label">TIME & WEATHER</div>
              <div class="chip-row">
                ${TIME_OPTIONS.map(
                  (tm, i) => `<button class="chip ${i === 0 ? 'active' : ''}" data-time="${tm.id}">${tm.label}</button>`
                ).join('')}
              </div>
            </div>

            <nav class="game-menu" aria-label="Main Menu">
              <button class="menu-item menu-item-primary" id="btn-start">START RIDE</button>
              <button class="menu-item" id="btn-menu-settings">SETTINGS</button>
            </nav>
          </div>

          <aside class="dj-garage-card home-bike-mini">
            <div class="garage-header">
              <span class="group-label">BIKE GARAGE</span>
              <span class="garage-spec" id="garage-spec">334cc Cruiser · 165 km/h</span>
            </div>
            <div class="chip-row bike-grid">
              ${BIKE_CATALOG.map(
                (b, i) => `<button class="chip ${i === 0 ? 'active' : ''}" data-bike="${b.id}">${b.short}</button>`
              ).join('')}
            </div>
            <div class="garage-paint" id="livery-group">
              <div class="paint-label-row">
                <span class="group-label">PAINT</span>
                <span class="paint-name" id="paint-name">Mystic Copper</span>
              </div>
              <div class="swatch-row">
                ${LIVERIES.map(
                  (l, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" data-livery="${l.id}" data-name="${l.name}" title="${l.name}" style="--sw:${l.hex}"></button>`
                ).join('')}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <!-- CLEAN OPEN-ROAD GAMEPLAY HUD -->
      <section class="gameplay-hud hidden" id="gameplay-hud">
        <div class="hud-top">
          <div class="mission-pill">
            <div class="mp-chapter" id="hud-loc-tag">DARJEELING · FREE RIDE</div>
            <div class="mp-title" id="hud-road-title">DARJEELING RIDGE</div>
            <div class="mp-dist">
              <span id="hud-dist-km">0.00 km</span> ridden · <span id="hud-weather-inline">Morning</span>
            </div>
          </div>

          <div class="hud-top-actions">
            <span class="alt-badge" id="hud-alt" title="Live Altitude">1,640 m</span>
            <span class="cond-badge cond-good" id="hud-cond" title="Road Surface">SMOOTH</span>
            <button class="icon-btn" id="btn-time" title="Day / Golden / Night (T)">DAY</button>
            <button class="icon-btn" id="btn-loc" title="Switch Location (G)">MAP</button>
            <button class="icon-btn" id="btn-bike" title="Swap Bike (B)">BIKE</button>
            <button class="music-pill" id="btn-next-track" title="Switch Song (N)">♫ <span id="hud-track-name">Darjeeling Ko Bihana</span></button>
            <button class="icon-btn" id="btn-cam" title="Switch Camera (C)">CAM</button>
            <button class="icon-btn" id="btn-eng" title="Ignition On/Off (K)">ENG</button>
            <button class="icon-btn" id="btn-lamp" title="Headlight (L)">LAMP</button>
            <button class="icon-btn" id="btn-horn" title="Horn (H)">HORN</button>
            <button class="icon-btn" id="btn-mute" title="Mute (M)">SFX</button>
            <button class="icon-btn" id="btn-pause" title="Pause (Esc)">II</button>
          </div>
        </div>

        <button class="interact-prompt hidden" id="interact-prompt" type="button">[F] Get Off Bike</button>

        <div class="hud-bottom">
          <div class="cluster">
            <div class="cluster-top">
              <span class="gear-badge" id="hud-gear">G1</span>
              <span class="engine-state" id="hud-eng-state">ON</span>
              <span class="bike-tag" id="hud-bike-tag">JAWA 42 BOBBER</span>
            </div>
            <div class="speed-readout">
              <span class="speed-val" id="hud-speed">0</span>
              <span class="speed-unit">KM/H</span>
            </div>
            <div class="rpm-bar"><div class="rpm-fill" id="hud-rpm"></div></div>
            <div class="stamina-row">
              <span>BOOST</span>
              <div class="stamina-bar"><div class="stamina-fill" id="hud-stamina"></div></div>
            </div>
          </div>
        </div>

        <div class="touch-controls">
          <div class="touch-left">
            <button class="touch-btn" data-touch="left" type="button" aria-label="Steer Left">◀</button>
            <button class="touch-btn" data-touch="right" type="button" aria-label="Steer Right">▶</button>
          </div>
          <div class="touch-right">
            <button class="touch-btn touch-boost" data-touch="boost" type="button" aria-label="Boost">NOS</button>
            <button class="touch-btn touch-brake" data-touch="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn touch-gas" data-touch="forward" type="button" aria-label="Accelerate">GAS</button>
          </div>
        </div>
      </section>

      <!-- SETTINGS MODAL -->
      <section class="overlay modal-overlay hidden" id="settings-screen">
        <div class="modal-card settings-card">
          <div class="journal-head">
            <div>
              <div class="eyebrow">CONFIGURATION</div>
              <h2 class="modal-title">Settings</h2>
            </div>
            <button class="icon-btn" id="btn-settings-close">✕</button>
          </div>
          <div class="settings-grid">
            <div class="mixer-box">
              <div class="group-label">AUDIO MIXER</div>
              <label class="mixer-row"><span>Master Volume</span><input type="range" id="set-master" min="0" max="100" value="88" /></label>
              <label class="mixer-row"><span>Music Volume</span><input type="range" id="set-music" min="0" max="100" value="65" /></label>
              <label class="mixer-row"><span>Engine Volume</span><input type="range" id="set-engine" min="0" max="100" value="100" /></label>
              <label class="mixer-row">
                <span>Custom Home Song</span>
                <input type="file" id="set-custom-music" accept="audio/*" style="max-width:168px;font-size:10px;color:#e8c49a" />
              </label>
            </div>
            <div class="mixer-box">
              <div class="group-label">GRAPHICS & CAMERA</div>
              <label class="mixer-row">
                <span>Graphics Quality</span>
                <select id="set-gfx" class="set-select">
                  <option value="high" selected>High (Bloom + IBL)</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low (Performance)</option>
                </select>
              </label>
              <label class="mixer-row">
                <span>Shadow Quality</span>
                <select id="set-shadow" class="set-select">
                  <option value="high" selected>High (Soft 2K)</option>
                  <option value="medium">Medium (1K)</option>
                  <option value="off">Off</option>
                </select>
              </label>
              <label class="mixer-row"><span>Camera Sensitivity</span><input type="range" id="set-cam-sens" min="40" max="200" value="100" /></label>
            </div>
          </div>
          <div class="controls-guide-box">
            <strong>Controls:</strong> <kbd>W/S/A/D</kbd> Ride · <kbd>Shift</kbd> Boost · <kbd>T</kbd> Day / Golden / Night · <kbd>G</kbd> Switch Location · <kbd>B</kbd> Switch Bike · <kbd>C</kbd> Camera · <kbd>K</kbd> Ignition · <kbd>L</kbd> Headlight · <kbd>F</kbd> Mount/Dismount · <kbd>E/Q</kbd> Gears · <kbd>H</kbd> Horn · <kbd>Esc</kbd> Pause
          </div>
        </div>
      </section>

      <!-- PAUSE MENU -->
      <section class="overlay modal-overlay hidden" id="pause-screen">
        <div class="modal-card">
          <div class="eyebrow">PAUSED</div>
          <h2 class="modal-title">Take a Breather</h2>
          <p class="modal-sub">Switch locations, bikes, or Day/Night anytime without losing flow.</p>
          <div class="modal-actions">
            <button class="btn-primary" id="btn-resume">Resume Ride</button>
            <button class="btn-ghost" id="btn-reward-boost">⚡ Full Boost (Ad)</button>
            <button class="btn-ghost" id="btn-pause-settings">Settings</button>
            <button class="btn-ghost" id="btn-title">Home Menu</button>
          </div>
        </div>
      </section>
    `;

    this.els = {
      title: this.root.querySelector('#title-screen'),
      hud: this.root.querySelector('#gameplay-hud'),
      pause: this.root.querySelector('#pause-screen'),
      settings: this.root.querySelector('#settings-screen'),
      impact: this.root.querySelector('#impact-flash'),
      toast: this.root.querySelector('#toast-msg'),
      locTag: this.root.querySelector('#hud-loc-tag'),
      roadTitle: this.root.querySelector('#hud-road-title'),
      distKm: this.root.querySelector('#hud-dist-km'),
      weatherInline: this.root.querySelector('#hud-weather-inline'),
      alt: this.root.querySelector('#hud-alt'),
      cond: this.root.querySelector('#hud-cond'),
      btnTime: this.root.querySelector('#btn-time'),
      trackName: this.root.querySelector('#hud-track-name'),
      speed: this.root.querySelector('#hud-speed'),
      gear: this.root.querySelector('#hud-gear'),
      engState: this.root.querySelector('#hud-eng-state'),
      rpm: this.root.querySelector('#hud-rpm'),
      stamina: this.root.querySelector('#hud-stamina'),
      bikeTag: this.root.querySelector('#hud-bike-tag'),
      interactPrompt: this.root.querySelector('#interact-prompt'),
      btnMute: this.root.querySelector('#btn-mute'),
      btnTitleMute: this.root.querySelector('#btn-title-mute'),
      garageSpec: this.root.querySelector('#garage-spec'),
      paintName: this.root.querySelector('#paint-name'),
      liveryGroup: this.root.querySelector('#livery-group'),
    };
  }

  _bindUI() {
    this.root.querySelector('#btn-start').addEventListener('click', () => this.cb.onStartRide());
    this.root.querySelector('#btn-menu-settings').addEventListener('click', () => this.showSettings(true));
    this.root.querySelector('#btn-settings-close').addEventListener('click', () => this.showSettings(false));
    this.root.querySelector('#btn-pause-settings').addEventListener('click', () => {
      this.els.pause.classList.add('hidden');
      this.showSettings(true);
    });

    this.root.querySelector('#btn-time').addEventListener('click', () => this.cb.onCycleTime());
    this.root.querySelector('#btn-loc').addEventListener('click', () => this.cb.onCycleLocation());
    this.root.querySelector('#btn-bike').addEventListener('click', () => this.cb.onCycleBike());
    this.root.querySelector('#btn-cam').addEventListener('click', () => this.cb.onToggleCamera());
    this.root.querySelector('#btn-eng').addEventListener('click', () => this.cb.onToggleIgnition?.());
    this.root.querySelector('#btn-next-track').addEventListener('click', () => this.cb.onNextTrack());
    this.root.querySelector('#btn-lamp').addEventListener('click', () => this.cb.onToggleHeadlight());
    this.root.querySelector('#interact-prompt').addEventListener('click', () => this.cb.onInteract?.());
    this.root.querySelector('#btn-horn').addEventListener('click', () => this.cb.onHorn());
    this.root.querySelector('#btn-mute').addEventListener('click', () => this.cb.onToggleMute());
    this.root.querySelector('#btn-title-mute').addEventListener('click', () => this.cb.onToggleMute());
    this.root.querySelector('#btn-pause').addEventListener('click', () => this.cb.onTogglePause());
    this.root.querySelector('#btn-resume').addEventListener('click', () => this.cb.onResume());
    this.root.querySelector('#btn-reward-boost').addEventListener('click', () => this.cb.onRewardedBoost?.());
    this.root.querySelector('#btn-title').addEventListener('click', () => this.cb.onBackToTitle());

    this.root.querySelector('#set-master').addEventListener('input', (e) => this.cb.onMixerChange('master', Number(e.target.value) / 100));
    this.root.querySelector('#set-music').addEventListener('input', (e) => this.cb.onMixerChange('music', Number(e.target.value) / 100));
    this.root.querySelector('#set-engine').addEventListener('input', (e) => this.cb.onMixerChange('engine', Number(e.target.value) / 100));
    this.root.querySelector('#set-gfx').addEventListener('change', (e) => this.cb.onGraphicsQuality(e.target.value));
    this.root.querySelector('#set-shadow').addEventListener('change', (e) => this.cb.onShadowQuality(e.target.value));
    this.root.querySelector('#set-cam-sens').addEventListener('input', (e) => this.cb.onCameraSens(Number(e.target.value) / 100));
    this.root.querySelector('#set-custom-music').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file && this.cb.onPickCustomMusic) this.cb.onPickCustomMusic(file);
    });

    this.root.querySelectorAll('[data-loc]').forEach((btn) => {
      btn.addEventListener('click', () => this.cb.onPickLocation(btn.dataset.loc));
    });
    this.root.querySelectorAll('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => this.cb.onPickTime(btn.dataset.time));
    });
    this.root.querySelectorAll('[data-bike]').forEach((btn) => {
      btn.addEventListener('click', () => this.cb.onPickBike(btn.dataset.bike));
    });
    this.root.querySelectorAll('[data-livery]').forEach((btn) => {
      btn.addEventListener('click', () => this.cb.onPickLivery(btn.dataset.livery));
    });

    this.root.querySelectorAll('[data-touch]').forEach((btn) => {
      const key = btn.dataset.touch;
      const on = (e) => {
        e.preventDefault();
        btn.classList.add('pressed');
        try { btn.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
        this.cb.onTouchInput(key, true);
      };
      const off = (e) => {
        e.preventDefault();
        btn.classList.remove('pressed');
        this.cb.onTouchInput(key, false);
      };
      btn.addEventListener('pointerdown', on);
      btn.addEventListener('pointerup', off);
      btn.addEventListener('pointercancel', off);
      btn.addEventListener('lostpointercapture', off);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  showSettings(visible) {
    this.els.settings.classList.toggle('hidden', !visible);
  }

  updateSelection({ locationId, timeId, bikeType, liveryId }) {
    this.root.querySelectorAll('[data-loc]').forEach((b) => {
      b.classList.toggle('active', b.dataset.loc === locationId);
    });
    this.root.querySelectorAll('[data-time]').forEach((b) => {
      b.classList.toggle('active', b.dataset.time === timeId);
    });
    this.root.querySelectorAll('[data-bike]').forEach((b) => {
      b.classList.toggle('active', b.dataset.bike === bikeType);
    });
    this.root.querySelectorAll('[data-livery]').forEach((b) => {
      b.classList.toggle('active', b.dataset.livery === liveryId);
    });
    this.els.liveryGroup.style.opacity = bikeType === 'mtb' ? '0.35' : '1';
    const bSpec = BIKE_CATALOG.find((x) => x.id === bikeType);
    if (bSpec) this.els.garageSpec.textContent = bSpec.spec;
    const liv = LIVERIES.find((l) => l.id === liveryId);
    if (liv) this.els.paintName.textContent = liv.name;
    if (this.els.btnTime && timeId) {
      this.els.btnTime.textContent = timeId.toUpperCase();
    }
  }

  showTitle(sel) {
    this.els.title.classList.remove('hidden');
    this.els.hud.classList.add('hidden');
    this.els.pause.classList.add('hidden');
    this.els.settings.classList.add('hidden');
    this.updateSelection(sel);
  }

  startRideHUD(loc, bikeType) {
    this.els.title.classList.add('hidden');
    this.els.pause.classList.add('hidden');
    this.els.settings.classList.add('hidden');
    this.els.hud.classList.remove('hidden');
    this.els.locTag.textContent = `${loc.name.toUpperCase()} · FREE RIDE`;
    this.els.roadTitle.textContent = loc.roadLabel;
    const bSpec = BIKE_CATALOG.find((x) => x.id === bikeType);
    this.els.bikeTag.textContent = (bSpec?.name || bikeType).toUpperCase();
  }

  updateTelemetry(t) {
    this.els.locTag.textContent = `${t.locationName.toUpperCase()} · FREE RIDE`;
    this.els.roadTitle.textContent = t.roadLabel;
    this.els.distKm.textContent = `${t.distanceKm.toFixed(2)} km`;
    this.els.weatherInline.textContent = t.weather;
    this.els.speed.textContent = String(Math.round(t.speedKmh));
    this.els.gear.textContent = t.bikeType === 'mtb' ? `${t.gear}T` : `G${t.gear}`;
    this.els.engState.textContent = t.engineOn ? 'ON' : 'OFF';
    this.els.engState.classList.toggle('on', !!t.engineOn);
    this.els.bikeTag.textContent = t.bikeName;
    this.els.rpm.style.width = `${Math.round(t.rpm * 100)}%`;
    this.els.rpm.classList.toggle('hot', t.rpm > 0.84 || t.boosting);
    this.els.stamina.style.width = `${Math.round(t.stamina * 100)}%`;
    if (this.els.btnTime) this.els.btnTime.textContent = t.timeId.toUpperCase();
    if (this.els.alt && Number.isFinite(t.altitudeM)) {
      const arrow = t.slope > 0.03 ? ' ▲' : t.slope < -0.03 ? ' ▼' : '';
      this.els.alt.textContent = `${t.altitudeM.toLocaleString()} m${arrow}`;
    }
    if (this.els.cond && t.roadCondition) {
      this.els.cond.textContent = t.roadCondition.label.toUpperCase();
      this.els.cond.className = `cond-badge cond-${t.roadCondition.cond}`;
    }
  }

  setPrompt(text) {
    if (text) {
      this.els.interactPrompt.textContent = text;
      this.els.interactPrompt.classList.remove('hidden');
    } else {
      this.els.interactPrompt.classList.add('hidden');
    }
  }

  setNowPlaying(track) {
    if (this.els.trackName && track) {
      this.els.trackName.textContent = `${track.lang} · ${track.title}`;
    }
  }

  showToast(msg) {
    this.els.toast.textContent = msg;
    this.els.toast.classList.add('show');
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.els.toast.classList.remove('show'), 2200);
  }

  flashImpact() {
    this.els.impact.classList.add('flash');
    setTimeout(() => this.els.impact.classList.remove('flash'), 220);
  }

  setMutedUI(muted) {
    this.muted = muted;
    this.els.btnMute.textContent = muted ? 'OFF' : 'SFX';
    this.els.btnMute.classList.toggle('muted', muted);
    this.els.btnTitleMute.textContent = muted ? '🔇 MUTED' : '♪ SOUND';
    this.els.btnTitleMute.classList.toggle('muted', muted);
  }

  showPause(visible) {
    this.els.pause.classList.toggle('hidden', !visible);
  }
}
