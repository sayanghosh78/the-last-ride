import { LIVERIES } from './StoryData.js';
import { BIKE_CATALOG, LOCATION_CATALOG, TIME_OPTIONS } from './RideConfig.js';

function bikeSilhouetteSVG(bikeId, hex = '#c96a35') {
  if (bikeId === 'mtb') {
    return `<svg viewBox="0 0 280 120" class="gm-svg" aria-hidden="true">
      <circle cx="62" cy="84" r="26" fill="none" stroke="#dce4e8" stroke-width="5"/>
      <circle cx="218" cy="84" r="26" fill="none" stroke="#dce4e8" stroke-width="5"/>
      <path d="M62 84 L128 84 L178 40 L108 40 Z" fill="none" stroke="#53b488" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M128 84 L108 40 M178 40 L218 84" stroke="#c8d2d8" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M92 33 L122 33" stroke="#1b2024" stroke-width="6" stroke-linecap="round"/>
      <path d="M168 32 L194 28" stroke="#1b2024" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`;
  }
  const pannier = bikeId === 'himalayan'
    ? `<rect x="44" y="42" width="36" height="25" rx="3" fill="#9aa4ac" stroke="#1f2529" stroke-width="2.5"/>
       <path d="M180 28 L196 12" stroke="#b9d6ea" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`
    : '';
  const cowl = bikeId === 'interceptor'
    ? `<path d="M74 50 Q96 36 118 50 Z" fill="${hex}" opacity="0.95"/>`
    : '';
  return `<svg viewBox="0 0 280 120" class="gm-svg" aria-hidden="true">
    <circle cx="64" cy="84" r="27" fill="none" stroke="#1a1f24" stroke-width="10"/>
    <circle cx="64" cy="84" r="20" fill="none" stroke="#c2cbd1" stroke-width="2.5"/>
    <circle cx="216" cy="84" r="27" fill="none" stroke="#1a1f24" stroke-width="10"/>
    <circle cx="216" cy="84" r="20" fill="none" stroke="#c2cbd1" stroke-width="2.5"/>
    <path d="M40 82 L126 76" stroke="#c9d1d6" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M68 84 L112 58 L178 52 L216 84" fill="none" stroke="#2c3338" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M114 48 Q144 30 178 44 L172 58 L118 58 Z" fill="${hex}" stroke="#f3ede2" stroke-opacity="0.28" stroke-width="1.5"/>
    ${cowl}
    ${pannier}
    <path d="M74 52 L116 52" stroke="#5c3822" stroke-width="7" stroke-linecap="round"/>
    <path d="M180 48 L204 34" stroke="#1f2529" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="204" cy="44" r="6.5" fill="#ffe2a3"/>
    <rect x="122" y="62" width="38" height="20" rx="3" fill="#2c3338" stroke="#7d8790" stroke-width="1.8"/>
  </svg>`;
}

export class HUD {
  constructor(root, callbacks) {
    this.root = root;
    this.cb = callbacks;
    this.toastTimer = null;
    this.muted = false;
    this.currentSel = {
      locationId: 'shimla',
      timeId: 'night',
      bikeType: 'jawa',
      liveryId: 'copper',
    };

    this._buildMarkup();
    this._bindUI();
  }

  _buildMarkup() {
    this.root.innerHTML = `
      <div class="impact-flash" id="impact-flash"></div>
      <div class="toast-msg" id="toast-msg" role="status" aria-live="polite"></div>

      <!-- ================================================================
           SINGLE-SCREEN AAA VIDEO GAME MAIN MENU (100vw x 100dvh, NO SCROLL)
           ================================================================ -->
      <section class="menu-shell" id="title-screen" aria-label="Main Menu">
        <div class="menu-scrim" aria-hidden="true"></div>

        <!-- TOP BAR -->
        <header class="menu-topbar">
          <div class="brand-lockup">
            <span class="brand-dot" aria-hidden="true"></span>
            <div class="brand-stack">
              <span class="brand-name">THE LAST RIDE</span>
              <span class="brand-sub">HIMALAYAN MOTORCYCLE ADVENTURE</span>
            </div>
          </div>

          <div class="topbar-actions">
            <button class="tb-btn" id="btn-title-mute" type="button" aria-label="Toggle Sound">
              <span id="title-mute-label">SOUND</span>
            </button>
            <button class="tb-btn" id="btn-menu-settings" type="button" aria-label="Settings">SETTINGS</button>
            <button class="tb-btn tb-icon" id="btn-title-fullscreen" type="button" aria-label="Fullscreen" title="Fullscreen">⛶</button>
          </div>
        </header>

        <!-- MIDDLE STAGE (open center so live 3D motorcycle & road shine!) -->
        <div class="menu-stage">
          <!-- LEFT: Hero Title & Primary CTA -->
          <div class="menu-hero">
            <h1 class="hero-title">THE LAST RIDE</h1>
            <p class="hero-desc">Ride across Shimla night ridges, Darjeeling, Manali snow passes, and Ladakh highways.</p>
            <div class="hero-cta-row">
              <button class="btn-start" id="btn-start" type="button">START RIDE</button>
              <span class="hero-mini-info">4 Bikes · 4 Passes · Free Ride</span>
            </div>
          </div>

          <!-- RIGHT: Compact Motorcycle Garage Panel -->
          <aside class="garage-panel" aria-label="Motorcycle Garage">
            <div class="gp-head">
              <span class="eyebrow">GARAGE</span>
              <span class="gp-spec" id="garage-spec">334cc · 165 km/h</span>
            </div>
            <div class="gp-preview" id="garage-preview">
              ${bikeSilhouetteSVG('jawa', LIVERIES[0].hex)}
            </div>
            <div class="gp-info-row">
              <strong id="garage-name">Jawa 42</strong>
              <span class="gp-badge" id="garage-grip">Cruiser</span>
            </div>
            <div class="gp-bikes">
              ${BIKE_CATALOG.map((b, i) => `
                <button class="gp-bike-btn ${i === 0 ? 'active' : ''}" data-bike="${b.id}" type="button">${b.short}</button>
              `).join('')}
            </div>
            <div class="gp-paint" id="livery-group">
              <span class="gp-paint-label" id="paint-name">${LIVERIES[0].name}</span>
              <div class="swatch-row">
                ${LIVERIES.map((l, i) => `
                  <button class="swatch ${i === 0 ? 'active' : ''}" data-livery="${l.id}" data-name="${l.name}" type="button" aria-label="Paint ${l.name}" style="--sw:${l.hex}"></button>
                `).join('')}
              </div>
            </div>
          </aside>
        </div>

        <!-- BOTTOM CONTROL DOCK (Destination + Time + Compact Indicators) -->
        <footer class="menu-dock">
          <div class="dock-group">
            <span class="dock-label">DESTINATION</span>
            <div class="seg-row seg-row-4">
              ${LOCATION_CATALOG.map((loc) => `
                <button class="seg-btn ${loc.id === 'shimla' ? 'active' : ''}" data-loc="${loc.id}" type="button">
                  <span>${loc.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="dock-group">
            <span class="dock-label">TIME</span>
            <div class="seg-row">
              ${TIME_OPTIONS.map((tm) => `
                <button class="seg-btn ${tm.id === 'night' ? 'active' : ''}" data-time="${tm.id}" type="button">
                  <span>${tm.id === 'golden' ? 'Golden Hour' : tm.label.charAt(0) + tm.label.slice(1).toLowerCase()}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="dock-features" aria-hidden="true">
            <span>Day · Golden · Night</span>
            <span>Dynamic Weather</span>
            <span>Touch &amp; Keyboard</span>
          </div>
        </footer>
      </section>

      <!-- ================================================================
           GAMEPLAY HUD (Clean, Grouped, Responsive)
           ================================================================ -->
      <section class="gameplay-hud hidden" id="gameplay-hud">
        <div class="hud-top">
          <div class="hud-loc-card">
            <div class="hud-loc-top">
              <span class="hud-loc-name" id="hud-loc-tag">SHIMLA</span>
              <span class="hud-alt" id="hud-alt">1,980 m</span>
            </div>
            <div class="hud-road-line">
              <span id="hud-road-title">SHIMLA MALL RIDGE</span>
              <span class="cond-badge cond-good" id="hud-cond">SMOOTH</span>
            </div>
            <div class="hud-meta-line">
              <span id="hud-dist-km">0.00 km</span> · <span id="hud-weather-inline">Night</span>
            </div>
          </div>

          <div class="hud-actions">
            <div class="hud-btn-group hud-desktop-extras">
              <button class="h-btn" id="btn-time" type="button" title="Day / Golden / Night (T)">NIGHT</button>
              <button class="h-btn" id="btn-bike" type="button" title="Swap Bike (B)">BIKE</button>
              <button class="h-btn" id="btn-eng" type="button" title="Ignition (K)">ENG</button>
              <button class="h-btn" id="btn-lamp" type="button" title="Headlight (L)">LAMP</button>
              <button class="h-btn" id="btn-horn" type="button" title="Horn (H)">HORN</button>
              <button class="h-btn h-music" id="btn-next-track" type="button" title="Switch Music (N)">♫ <span id="hud-track-name">Theme</span></button>
            </div>
            <div class="hud-btn-group">
              <button class="h-btn" id="btn-loc" type="button" title="Switch Location (G)">MAP</button>
              <button class="h-btn" id="btn-cam" type="button" title="Switch Camera (C)">CAM</button>
              <button class="h-btn" id="btn-mute" type="button" title="Mute (M)">SFX</button>
              <button class="h-btn" id="btn-fullscreen" type="button" title="Fullscreen">⛶</button>
              <button class="h-btn h-pause" id="btn-pause" type="button" title="Pause (Esc)">II</button>
            </div>
          </div>
        </div>

        <button class="interact-prompt hidden" id="interact-prompt" type="button">Get Off Bike</button>

        <div class="hud-bottom">
          <div class="speed-cluster">
            <div class="sc-top">
              <span class="gear-badge" id="hud-gear">G1</span>
              <span class="engine-pill on" id="hud-eng-state">ON</span>
              <span class="sc-bike" id="hud-bike-tag">JAWA 42</span>
            </div>
            <div class="sc-speed">
              <span class="sc-val" id="hud-speed">0</span>
              <span class="sc-unit">KM/H</span>
            </div>
            <div class="sc-bar"><div class="sc-fill rpm" id="hud-rpm"></div></div>
            <div class="sc-boost-row">
              <span>BOOST</span>
              <div class="sc-bar"><div class="sc-fill boost" id="hud-stamina"></div></div>
            </div>
          </div>
        </div>

        <div class="touch-controls" aria-label="Touch Riding Controls">
          <div class="touch-left">
            <button class="touch-btn" data-touch="left" type="button" aria-label="Steer Left">‹</button>
            <button class="touch-btn" data-touch="right" type="button" aria-label="Steer Right">›</button>
          </div>
          <div class="touch-right">
            <button class="touch-btn touch-boost" data-touch="boost" type="button" aria-label="Boost">⚡</button>
            <button class="touch-btn touch-brake" data-touch="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn touch-gas" data-touch="forward" type="button" aria-label="Throttle">GAS</button>
          </div>
        </div>
      </section>

      <!-- SETTINGS SHEET -->
      <section class="modal-backdrop hidden" id="settings-screen" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div class="sheet-card settings-card">
          <div class="sheet-head">
            <div>
              <p class="eyebrow">PREFERENCES</p>
              <h2 id="settings-title">Settings</h2>
            </div>
            <button class="h-btn" id="btn-settings-close" type="button" aria-label="Close Settings">✕</button>
          </div>

          <div class="settings-grid">
            <div class="set-group">
              <div class="eyebrow">AUDIO</div>
              <label class="set-row"><span>Master Volume</span><input type="range" id="set-master" min="0" max="100" value="88" /></label>
              <label class="set-row"><span>Music Volume</span><input type="range" id="set-music" min="0" max="100" value="65" /></label>
              <label class="set-row"><span>Engine Volume</span><input type="range" id="set-engine" min="0" max="100" value="100" /></label>
              <label class="set-row"><span>Environment Volume</span><input type="range" id="set-env" min="0" max="100" value="0" /></label>
              <label class="set-row"><span>Dialogue Volume</span><input type="range" id="set-dialogue" min="0" max="100" value="0" /></label>
              <label class="set-row">
                <span>Custom Home Song</span>
                <input type="file" id="set-custom-music" accept="audio/*" class="set-file" />
              </label>
            </div>
            <div class="set-group">
              <div class="eyebrow">GRAPHICS &amp; CAMERA</div>
              <label class="set-row">
                <span>Graphics Quality</span>
                <select id="set-gfx" class="set-select">
                  <option value="high" selected>High (Bloom + IBL)</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low (Performance)</option>
                </select>
              </label>
              <label class="set-row">
                <span>Shadow Quality</span>
                <select id="set-shadow" class="set-select">
                  <option value="high" selected>High (Soft 2K)</option>
                  <option value="medium">Medium (1K)</option>
                  <option value="off">Off</option>
                </select>
              </label>
              <label class="set-row"><span>Camera Sensitivity</span><input type="range" id="set-cam-sens" min="40" max="200" value="100" /></label>
              <div class="set-note">
                Free Ride uses pure engine &amp; throttle sound by default. Settings are saved automatically.
              </div>
            </div>
          </div>

          <div class="controls-guide-box ctrl-desktop-only">
            <strong>Keyboard:</strong> <kbd>W/A/S/D</kbd> Ride · <kbd>Shift</kbd> Boost · <kbd>T</kbd> Time · <kbd>G</kbd> Map · <kbd>B</kbd> Bike · <kbd>C</kbd> Camera · <kbd>K</kbd> Ignition · <kbd>L</kbd> Lamp · <kbd>F</kbd> Dismount · <kbd>E/Q</kbd> Gears · <kbd>Esc</kbd> Pause
          </div>
          <div class="controls-guide-box ctrl-touch-only">
            <strong>Touch:</strong> Arrows steer, <strong>GAS</strong> accelerates, <strong>BRK</strong> brakes, <strong>NOS</strong> boosts. Tap the bike prompt when stopped to dismount.
          </div>
        </div>
      </section>

      <!-- PAUSE SHEET -->
      <section class="modal-backdrop hidden" id="pause-screen" role="dialog" aria-modal="true" aria-labelledby="pause-title">
        <div class="sheet-card pause-card">
          <p class="eyebrow">PAUSED</p>
          <h2 id="pause-title">Take a Breather</h2>
          <p class="pause-sub">Switch time, bike, or controls anytime.</p>

          <div class="pause-quick-row">
            <button class="h-btn" id="btn-pause-time" type="button">Time</button>
            <button class="h-btn" id="btn-pause-bike" type="button">Bike</button>
            <button class="h-btn" id="btn-pause-eng" type="button">Engine</button>
            <button class="h-btn" id="btn-pause-lamp" type="button">Lamp</button>
            <button class="h-btn" id="btn-pause-horn" type="button">Horn</button>
          </div>

          <div class="pause-actions">
            <button class="btn-start btn-block" id="btn-resume" type="button">RESUME RIDE</button>
            <button class="tb-btn btn-block" id="btn-reward-boost" type="button">⚡ FULL BOOST (AD)</button>
            <div class="pause-sub-actions">
              <button class="tb-btn" id="btn-pause-settings" type="button">Settings</button>
              <button class="tb-btn" id="btn-title" type="button">Main Menu</button>
            </div>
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
      titleMuteLabel: this.root.querySelector('#title-mute-label'),
      garagePreview: this.root.querySelector('#garage-preview'),
      garageName: this.root.querySelector('#garage-name'),
      garageSpec: this.root.querySelector('#garage-spec'),
      garageGrip: this.root.querySelector('#garage-grip'),
      paintName: this.root.querySelector('#paint-name'),
      liveryGroup: this.root.querySelector('#livery-group'),
    };
  }

  _bindUI() {
    this.root.querySelector('#btn-start').addEventListener('click', () => this.cb.onStartRide());
    this.root.querySelector('#btn-menu-settings').addEventListener('click', () => this.showSettings(true));
    this.root.querySelector('#btn-settings-close').addEventListener('click', () => this.showSettings(false));
    this.root.querySelector('#btn-title-fullscreen').addEventListener('click', () => this.cb.onToggleFullscreen?.());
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
    this.root.querySelector('#btn-horn').addEventListener('click', () => this.cb.onHorn());
    this.root.querySelector('#btn-fullscreen').addEventListener('click', () => this.cb.onToggleFullscreen?.());
    this.root.querySelector('#interact-prompt').addEventListener('click', () => this.cb.onInteract?.());
    this.root.querySelector('#btn-mute').addEventListener('click', () => this.cb.onToggleMute());
    this.root.querySelector('#btn-title-mute').addEventListener('click', () => this.cb.onToggleMute());
    this.root.querySelector('#btn-pause').addEventListener('click', () => this.cb.onTogglePause());
    this.root.querySelector('#btn-resume').addEventListener('click', () => this.cb.onResume());
    this.root.querySelector('#btn-reward-boost').addEventListener('click', () => this.cb.onRewardedBoost?.());
    this.root.querySelector('#btn-title').addEventListener('click', () => this.cb.onBackToTitle());

    this.root.querySelector('#btn-pause-time').addEventListener('click', () => this.cb.onCycleTime());
    this.root.querySelector('#btn-pause-bike').addEventListener('click', () => this.cb.onCycleBike());
    this.root.querySelector('#btn-pause-eng').addEventListener('click', () => this.cb.onToggleIgnition?.());
    this.root.querySelector('#btn-pause-lamp').addEventListener('click', () => this.cb.onToggleHeadlight());
    this.root.querySelector('#btn-pause-horn').addEventListener('click', () => this.cb.onHorn());

    this.root.querySelector('#set-master').addEventListener('input', (e) => this.cb.onMixerChange('master', Number(e.target.value) / 100));
    this.root.querySelector('#set-music').addEventListener('input', (e) => this.cb.onMixerChange('music', Number(e.target.value) / 100));
    this.root.querySelector('#set-engine').addEventListener('input', (e) => this.cb.onMixerChange('engine', Number(e.target.value) / 100));
    this.root.querySelector('#set-env').addEventListener('input', (e) => this.cb.onMixerChange('env', Number(e.target.value) / 100));
    this.root.querySelector('#set-dialogue').addEventListener('input', (e) => this.cb.onMixerChange('dialogue', Number(e.target.value) / 100));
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

  applySavedSettings(s) {
    if (!s) return;
    const setVal = (sel, v) => {
      const el = this.root.querySelector(sel);
      if (el && v !== undefined && v !== null) el.value = String(v);
    };
    if (Number.isFinite(s.master)) setVal('#set-master', Math.round(s.master * 100));
    if (Number.isFinite(s.music)) setVal('#set-music', Math.round(s.music * 100));
    if (Number.isFinite(s.engine)) setVal('#set-engine', Math.round(s.engine * 100));
    if (Number.isFinite(s.env)) setVal('#set-env', Math.round(s.env * 100));
    if (Number.isFinite(s.dialogue)) setVal('#set-dialogue', Math.round(s.dialogue * 100));
    if (s.gfx) setVal('#set-gfx', s.gfx);
    if (s.shadow) setVal('#set-shadow', s.shadow);
    if (Number.isFinite(s.camSens)) setVal('#set-cam-sens', Math.round(s.camSens * 100));
  }

  showSettings(visible) {
    this.els.settings.classList.toggle('hidden', !visible);
  }

  updateSelection({ locationId, timeId, bikeType, liveryId }) {
    this.currentSel = { locationId, timeId, bikeType, liveryId };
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

    const bSpec = BIKE_CATALOG.find((x) => x.id === bikeType) || BIKE_CATALOG[0];
    const liv = LIVERIES.find((l) => l.id === liveryId) || LIVERIES[0];

    this.els.liveryGroup.style.opacity = bikeType === 'mtb' ? '0.4' : '1';
    this.els.garageName.textContent = bSpec.short;
    this.els.garageSpec.textContent = bSpec.spec.replace(' Cruiser', '').replace(' Adventure', '').replace(' Twin', '').replace(' Full-Susp', '');
    this.els.garageGrip.textContent =
      bikeType === 'himalayan' ? 'Snow Grip' :
      bikeType === 'interceptor' ? 'Top Speed' :
      bikeType === 'mtb' ? 'Off-Road' : 'Cruiser';
    this.els.paintName.textContent = liv.name;
    this.els.garagePreview.innerHTML = bikeSilhouetteSVG(bikeType, liv.hex);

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
    this.els.locTag.textContent = loc.name.toUpperCase();
    this.els.roadTitle.textContent = loc.roadLabel;
    const bSpec = BIKE_CATALOG.find((x) => x.id === bikeType);
    this.els.bikeTag.textContent = (bSpec?.short || bikeType).toUpperCase();
  }

  updateTelemetry(t) {
    this.els.locTag.textContent = t.locationName.toUpperCase();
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
      this.els.interactPrompt.textContent = text.replace(/^\[F\]\s*/, '');
      this.els.interactPrompt.classList.remove('hidden');
    } else {
      this.els.interactPrompt.classList.add('hidden');
    }
  }

  setNowPlaying(track) {
    if (this.els.trackName && track) {
      this.els.trackName.textContent = track.title;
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
    this.els.btnTitleMute.classList.toggle('muted', muted);
    if (this.els.titleMuteLabel) {
      this.els.titleMuteLabel.textContent = muted ? 'MUTED' : 'SOUND';
    }
  }

  showPause(visible) {
    this.els.pause.classList.toggle('hidden', !visible);
  }
}
