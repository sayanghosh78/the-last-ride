import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { STORY_JOURNEY, LIVERIES } from './StoryData.js';
import {
  BIKE_CATALOG,
  LOCATION_CATALOG,
  TIME_OPTIONS,
  getWeatherMood,
} from './RideConfig.js';
import { MusicManager } from './MusicManager.js';
import { FoleyAudio } from './FoleyAudio.js';
import { MountSystem } from './MountSystem.js';
import { createTextureLibrary } from './Textures.js';
import { MountainRoad } from './Road.js';
import { DarjeelingWorld } from './World.js';
import { DarjeelingLandmarks } from './Landmarks.js';
import { DarjeelingTownBuilder } from './DarjeelingTown.js';
import { RoadObstacles } from './Obstacles.js';
import {
  createJawa42Bobber,
  createHimalayan450,
  createInterceptor650,
  createTrailMTB,
} from './Bikes.js';
import { BikePhysics } from './BikePhysics.js';
import { HillTraffic } from './Traffic.js';
import { VFXSystem } from './VFX.js';
import { AudioEngine } from './AudioEngine.js';
import { CameraRig } from './CameraRig.js';
import { HUD } from './HUD.js';
import { CrazyGamesService } from './CrazyGamesSDK.js';

const SETTINGS_KEY = 'the_last_ride_settings_v1';

export class DarjeelingGame {
  constructor(canvas, hudRoot) {
    this.canvas = canvas;
    this.cg = new CrazyGamesService();
    this.userMuted = false;
    this.platformMuted = false;
    this.adMuted = false;
    this.adPaused = false;
    this.settings = this._loadSettings();
    this.music = new MusicManager();
    this.foley = new FoleyAudio();
    this.music.onTrackChange = (tr) => {
      if (this.hud) {
        this.hud.setNowPlaying(tr);
        if (this.state === 'playing') {
          this.hud.showToast(`♫ ${tr.lang} · ${tr.title}`);
        }
      }
    };

    this.activeLocation = 'shimla';
    this.activeTime = 'night';
    this.activeBikeType = 'jawa';
    this.selectedLivery = LIVERIES[0];
    this.totalDistanceM = 0;

    this.hud = new HUD(hudRoot, {
      onStartRide: () => this.startRide(),
      onPickLocation: (locId) => this.pickLocation(locId),
      onPickTime: (timeId) => this.pickTime(timeId),
      onPickBike: (bikeType) => this.pickBike(bikeType),
      onPickLivery: (liveryId) => this.pickLivery(liveryId),
      onCycleLocation: () => this.cycleLocation(),
      onCycleTime: () => this.cycleTime(),
      onCycleBike: () => this.cycleBike(),
      onToggleCamera: () => this.toggleCamera(),
      onToggleIgnition: () => this.toggleIgnition(),
      onInteract: () => this.handleInteract(),
      onToggleMute: () => this.toggleMute(),
      onTogglePause: () => this.togglePause(),
      onResume: () => this.setState('playing'),
      onRewardedBoost: () => this.requestRewardedBoost(),
      onBackToTitle: () => this.returnToTitle(),
      onHorn: () => this.triggerHorn(),
      onToggleHeadlight: () => this.toggleHeadlight(),
      onToggleFullscreen: () => this.toggleFullscreen(),
      onNextTrack: () => this.nextMusicTrack(),
      onMixerChange: (channel, val) => this.setMixerChannel(channel, val),
      onGraphicsQuality: (q) => this.setGraphicsQuality(q),
      onShadowQuality: (q) => this.setShadowQuality(q),
      onCameraSens: (s) => {
        this.settings.camSens = s;
        this._saveSettings();
        this.cameraRig.setSensitivity(s);
      },
      onPickCustomMusic: (file) => this.loadCustomHomeSong(file),
      onTouchInput: (key, pressed) => { this.touchInput[key] = pressed; },
    });

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTex;
    this.scene.environmentIntensity = 0.78;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.15, 3400);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.2,
      0.44,
      0.9
    );
    this.composer.addPass(this.bloomPass);

    this.textures = createTextureLibrary();
    this.audio = new AudioEngine();
    this.cameraRig = new CameraRig(this.camera);
    this.audioSubsystemsAttached = false;
    this.state = 'title';
    this.elapsedTime = 0;
    this.lastFrame = performance.now();
    this.keys = {};
    this.touchInput = { forward: false, brake: false, left: false, right: false, boost: false };

    this._bindEvents();
    this.hud.applySavedSettings(this.settings);
    this.setGraphicsQuality(this.settings.gfx || 'high');
    this.setShadowQuality(this.settings.shadow || 'high');
    this.cameraRig.setSensitivity(this.settings.camSens || 1.0);
    this._buildWorld(this.activeLocation, this.activeTime, this.activeBikeType, 112);
    this.hud.showTitle({
      locationId: this.activeLocation,
      timeId: this.activeTime,
      bikeType: this.activeBikeType,
      liveryId: this.selectedLivery.id,
    });
    // Trimmed 98s custom home theme song plays on landing page (auto or on first click)
    this.music.setCustomHomeSong('/audio/songs/home.m4a', 'Dard-e-Dil (Home Theme)');
    // Initialize official CrazyGames SDK v3 asynchronously (safe offline / on localhost!)
    this._initCrazyGames();

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  async _initCrazyGames() {
    const res = await this.cg.init((settings) => {
      if (settings && typeof settings.muteAudio === 'boolean') {
        this.platformMuted = settings.muteAudio;
        this._applyEffectiveMute();
      }
    });
    // Send official loadingStart -> loadingStop pair once scene is ready
    this.cg.loadingStart();
    requestAnimationFrame(() => {
      this.cg.loadingStop();
    });
    if (res?.ok && this.cg.isAudioMutedByPlatform()) {
      this.platformMuted = true;
      this._applyEffectiveMute();
    }
  }

  _applyEffectiveMute() {
    const effective = this.platformMuted || this.adMuted || this.userMuted;
    this.audio.setMuted(effective);
    this.foley.setMuted(effective);
    this.music.setMuted(effective);
    this.hud.setMutedUI(effective);
  }

  _locationConfig(id = this.activeLocation) {
    return LOCATION_CATALOG.find((l) => l.id === id) || LOCATION_CATALOG[0];
  }

  _ensureAudioAttached() {
    this.audio.unlock();
    if (!this.audioSubsystemsAttached && this.audio.ctx && this.audio.master) {
      this.foley.attach(this.audio.ctx, this.audio.master);
      this.music.attach(this.audio.ctx, this.audio.master);
      this.audioSubsystemsAttached = true;
    }
  }

  _bindEvents() {
    const unlockHomeSong = () => {
      if (this.state === 'title' && !this.platformMuted && !this.adMuted && !this.userMuted) {
        this.music.resumeCustomIfPaused();
      }
    };
    window.addEventListener('pointerdown', unlockHomeSong, { passive: true });
    window.addEventListener('keydown', unlockHomeSong, { passive: true });

    // Pause gameplay & mute audio cleanly when browser tab loses visibility
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this._wasPlayingBeforeHide = this.state === 'playing';
        if (this._wasPlayingBeforeHide) this.cg.gameplayStop();
        this.adMuted = true;
        this._applyEffectiveMute();
      } else {
        if (!this.cg.adInProgress) {
          this.adMuted = false;
          this._applyEffectiveMute();
          if (this._wasPlayingBeforeHide && this.state === 'playing') {
            this.cg.gameplayStart();
          }
        }
        this._wasPlayingBeforeHide = false;
      }
    });

    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
      this.bloomPass.setSize(w, h);
    });

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      const firstDown = !this.keys[e.code];
      this.keys[e.code] = true;

      if (firstDown) {
        if (e.code === 'KeyT') { this.cycleTime(); return; }
        if (e.code === 'KeyG' && this.state === 'playing') { this.cycleLocation(); return; }
        if (e.code === 'KeyB') { this.cycleBike(); return; }
        if (e.code === 'KeyF' && this.state === 'playing') this.handleInteract();
        if (e.code === 'KeyK' && this.state === 'playing') this.toggleIgnition();
        if (e.code === 'KeyC' && this.state === 'playing') this.toggleCamera();
        if (e.code === 'KeyH' && this.state === 'playing') this.triggerHorn();
        if (e.code === 'KeyL' && this.state === 'playing') this.toggleHeadlight();
        if (e.code === 'KeyE' && this.state === 'playing') {
          this.physics.shiftGear(1);
          this.hud.showToast(`Gear ${this.physics.gear}`);
        }
        if (e.code === 'KeyQ' && this.state === 'playing') {
          this.physics.shiftGear(-1);
          this.hud.showToast(`Gear ${this.physics.gear}`);
        }
        if (e.code === 'KeyN' && this.state === 'playing') this.nextMusicTrack();
        if (e.code === 'KeyM') this.toggleMute();
        if (e.code === 'Escape' || e.code === 'KeyP') {
          if (this.hud.els.settings && !this.hud.els.settings.classList.contains('hidden')) {
            this.hud.showSettings(false);
            if (this.state === 'paused') this.hud.showPause(true);
            return;
          }
          if (this.state === 'playing' || this.state === 'paused') {
            this.togglePause();
          }
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
  }

  _clearScene() {
    while (this.scene.children.length > 0) {
      this.scene.remove(this.scene.children[0]);
    }
  }

  _buildWorld(locationId, timeId, bikeType, startS = 112) {
    this._clearScene();
    this.activeLocation = locationId;
    this.activeTime = timeId;
    this.activeBikeType = bikeType;

    const loc = this._locationConfig(locationId);
    const mood = getWeatherMood(locationId, timeId);
    this.mood = mood;

    this.renderer.toneMappingExposure = mood.exposure;
    this.scene.environmentIntensity = mood.envIntensity ?? 0.78;
    this.audio.setMood(mood);

    this.road = new MountainRoad(
      {
        ...STORY_JOURNEY,
        locationId: loc.id,
        altMin: loc.altMin,
        altMax: loc.altMax,
        seed: loc.seed,
        surface: 'asphalt',
        slopeDir: 1,
      },
      this.textures
    );
    this.scene.add(this.road.group);

    this.world = new DarjeelingWorld(this.scene, this.road, mood, this.textures, loc);
    this.landmarks = new DarjeelingLandmarks(this.scene, this.road, { ...STORY_JOURNEY, seed: loc.seed }, this.textures);
    this.towns = loc.hasTowns ? new DarjeelingTownBuilder(this.scene, this.road, this.textures) : null;
    this.obstacles = new RoadObstacles(this.scene, this.road, loc.seed + 91);
    this.traffic = new HillTraffic(this.scene, this.road, loc.id === 'ladakh' ? 5 : 10);
    this.vfx = new VFXSystem(this.scene, this.textures, mood);
    this.mount = new MountSystem(this.scene);

    this.physics = new BikePhysics(bikeType);
    this.physics.reset(startS, 0.45);
    this._spawnBikeMesh(bikeType);
    this.bike.setHeadlight?.(!!mood.headlightOn);

    this.lastPhysState = this.physics.update(
      0.016,
      { forward: false, brake: false, left: false, right: false, boost: false },
      this.road,
      0
    );
    this._syncBikeTransform(this.lastPhysState);
    this.cameraRig.mode = 'chase';
    this.cameraRig.initialized = false;
  }

  _spawnBikeMesh(bikeType) {
    if (this.bike && this.bike.root) {
      this.scene.remove(this.bike.root);
    }
    if (bikeType === 'himalayan') this.bike = createHimalayan450(this.textures, this.selectedLivery);
    else if (bikeType === 'interceptor') this.bike = createInterceptor650(this.textures, this.selectedLivery);
    else if (bikeType === 'mtb') this.bike = createTrailMTB(this.textures);
    else this.bike = createJawa42Bobber(this.textures, this.selectedLivery);
    this.scene.add(this.bike.root);
  }

  pickLocation(locId) {
    if (this.activeLocation === locId) return;
    const prevS = this.state === 'playing' ? Math.max(112, this.physics.s) : 112;
    const wasPlaying = this.state === 'playing';
    const switchWorld = () => {
      this._buildWorld(locId, this.activeTime, this.activeBikeType, prevS);
      const loc = this._locationConfig(locId);
      this.hud.updateSelection({
        locationId: this.activeLocation,
        timeId: this.activeTime,
        bikeType: this.activeBikeType,
        liveryId: this.selectedLivery.id,
      });
      if (wasPlaying) {
        this.hud.showToast(`${loc.name} · ${loc.subtitle}`);
      }
    };

    if (wasPlaying && this.totalDistanceM > 200 && this.cg.isAvailable()) {
      const requested = this.cg.requestMidgameAd({
        onPause: () => this._pauseForAd(),
        onResume: () => {
          this._resumeAfterAd(true);
          switchWorld();
        },
      });
      if (requested) return;
    }
    switchWorld();
  }

  pickTime(timeId) {
    this.activeTime = timeId;
    const mood = getWeatherMood(this.activeLocation, timeId);
    this.mood = mood;
    this.world.applyMood(mood);
    this.vfx.updateMood(mood);
    this.renderer.toneMappingExposure = mood.exposure;
    this.scene.environmentIntensity = mood.envIntensity ?? 0.78;
    if (this.bike?.setHeadlight) this.bike.setHeadlight(!!mood.headlightOn);
    this.hud.updateSelection({
      locationId: this.activeLocation,
      timeId: this.activeTime,
      bikeType: this.activeBikeType,
      liveryId: this.selectedLivery.id,
    });
    if (this.state === 'playing') {
      this.hud.showToast(`Time: ${mood.label}`);
    }
  }

  cycleLocation() {
    const idx = (LOCATION_CATALOG.findIndex((l) => l.id === this.activeLocation) + 1) % LOCATION_CATALOG.length;
    this.pickLocation(LOCATION_CATALOG[idx].id);
  }

  cycleTime() {
    const idx = (TIME_OPTIONS.findIndex((t) => t.id === this.activeTime) + 1) % TIME_OPTIONS.length;
    this.pickTime(TIME_OPTIONS[idx].id);
  }

  cycleBike() {
    const idx = (BIKE_CATALOG.findIndex((b) => b.id === this.activeBikeType) + 1) % BIKE_CATALOG.length;
    this.pickBike(BIKE_CATALOG[idx].id);
  }

  pickBike(bikeType) {
    this.activeBikeType = bikeType;
    this.physics.setBikeType(bikeType);
    this._spawnBikeMesh(bikeType);
    this.bike.setHeadlight?.(!!this.mood.headlightOn);
    this._syncBikeTransform(this.lastPhysState);
    const b = BIKE_CATALOG.find((x) => x.id === bikeType);
    this.hud.updateSelection({
      locationId: this.activeLocation,
      timeId: this.activeTime,
      bikeType: this.activeBikeType,
      liveryId: this.selectedLivery.id,
    });
    if (this.state === 'playing' && b) {
      this.hud.showToast(`Switched to ${b.name}`);
    }
  }

  pickLivery(liveryId) {
    const liv = LIVERIES.find((l) => l.id === liveryId) || LIVERIES[0];
    this.selectedLivery = liv;
    if (this.bike?.setLivery && this.bike.type !== 'mtb') {
      this.bike.setLivery(liv);
    }
    this.hud.updateSelection({
      locationId: this.activeLocation,
      timeId: this.activeTime,
      bikeType: this.activeBikeType,
      liveryId: liv.id,
    });
  }

  startRide() {
    this._ensureAudioAttached();
    this.music.stopCustomSong();
    this.totalDistanceM = 0;
    this._buildWorld(this.activeLocation, this.activeTime, this.activeBikeType, 112);
    this.setState('playing');
    const loc = this._locationConfig();
    this.hud.startRideHUD(loc, this.activeBikeType);
    this.music.setMode(this.mood.musicMode || 'dawn');
    this.hud.setNowPlaying(this.music.currentTrack());
    this._applyEffectiveMute();
    if (this.activeBikeType !== 'mtb') {
      this.audio.playIgnition();
    }
    this.hud.showToast(`Riding ${loc.name} · Press T for Day/Night · G for Locations`);
  }

  returnToTitle() {
    const didRideEnough = this.totalDistanceM > 300;
    const goHome = () => {
      this.audio.setEngineOn(false);
      this.hud.showSettings(false);
      this._buildWorld(this.activeLocation, this.activeTime, this.activeBikeType, 112);
      this.setState('title');
      if (!this.platformMuted && !this.adMuted && !this.userMuted) {
        this.music.resumeCustomIfPaused(true);
      }
      this.hud.showTitle({
        locationId: this.activeLocation,
        timeId: this.activeTime,
        bikeType: this.activeBikeType,
        liveryId: this.selectedLivery.id,
      });
    };

    this.cg.gameplayStop();
    if (didRideEnough && this.cg.isAvailable()) {
      const requested = this.cg.requestMidgameAd({
        onPause: () => this._pauseForAd(),
        onResume: () => {
          this._resumeAfterAd(false);
          goHome();
        },
      });
      if (requested) return;
    }
    goHome();
  }

  _pauseForAd() {
    this.adPaused = true;
    this.adMuted = true;
    this.keys = {};
    this.touchInput = { forward: false, brake: false, left: false, right: false, boost: false };
    this._applyEffectiveMute();
  }

  _resumeAfterAd(resumeGameplay = false) {
    this.adPaused = false;
    this.adMuted = false;
    this._applyEffectiveMute();
    if (resumeGameplay && this.state === 'playing') {
      this.cg.gameplayStart();
    }
  }

  requestRewardedBoost() {
    const wasPaused = this.state === 'paused';
    this.cg.requestRewardedAd({
      onPause: () => this._pauseForAd(),
      onReward: () => {
        if (this.physics) this.physics.stamina = 1.0;
        this.hud.showToast('Reward granted: Full Boost Refilled!');
      },
      onUnavailable: (msg) => {
        this.hud.showToast(msg || 'No ad available right now — keep riding!');
      },
      onResume: () => {
        this._resumeAfterAd(!wasPaused);
      },
    });
  }

  setState(next) {
    this.state = next;
    this.hud.showPause(next === 'paused');
    if (next === 'playing' && !this.adPaused && !this.cg.adInProgress) {
      this.cg.gameplayStart();
    } else {
      this.cg.gameplayStop();
    }
  }

  togglePause() {
    this.setState(this.state === 'paused' ? 'playing' : 'paused');
  }

  toggleIgnition() {
    this._ensureAudioAttached();
    if (this.activeBikeType === 'mtb') return;
    if (this.audio.engineOn) {
      this.audio.setEngineOn(false);
      this.hud.showToast('Engine OFF (Press K to start)');
    } else {
      this.audio.playIgnition();
      this.hud.showToast('Engine ON');
    }
  }

  toggleCamera() {
    this.cameraRig.toggleMode();
    this.hud.showToast(this.cameraRig.getModeLabel());
  }

  toggleHeadlight() {
    if (!this.bike.setHeadlight) return;
    const next = !this.bike.isHeadlightOn();
    this.bike.setHeadlight(next);
    this.hud.showToast(next ? 'Headlight ON' : 'Headlight OFF');
  }

  toggleMute() {
    this._ensureAudioAttached();
    if (this.platformMuted) {
      this.hud.showToast('Audio muted by CrazyGames');
      return;
    }
    this.userMuted = !this.userMuted;
    this._applyEffectiveMute();
  }

  nextMusicTrack() {
    this._ensureAudioAttached();
    if (this.music.customActive) this.music.stopCustomSong();
    const tr = this.music.nextTrack();
    this.hud.setNowPlaying(tr);
    this.hud.showToast(`♫ ${tr.lang} · ${tr.title}`);
  }

  loadCustomHomeSong(file) {
    this._ensureAudioAttached();
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    this.music.setCustomHomeSong(url, cleanName);
    this.hud.showToast(`♪ Playing Home Song: ${cleanName}`);
  }

  _loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return { master: 0.88, music: 0.65, engine: 1.0, env: 0, dialogue: 0, gfx: 'high', shadow: 'high', camSens: 1.0 };
  }

  _saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* ignore */ }
  }

  toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch { /* ignore */ }
  }

  setMixerChannel(channel, val) {
    this._ensureAudioAttached();
    this.settings[channel] = val;
    this._saveSettings();
    if (channel === 'master') this.audio.setBusVolume('master', val);
    if (channel === 'music') this.music.setVolume(val);
    if (channel === 'engine') this.audio.setBusVolume('engine', val);
    if (channel === 'env') this.audio.setBusVolume('env', val);
    if (channel === 'sfx') {
      this.audio.setBusVolume('sfx', val);
      this.foley.setVolume(val);
    }
  }

  setGraphicsQuality(q) {
    this.settings.gfx = q;
    this._saveSettings();
    if (q === 'low') {
      this.renderer.setPixelRatio(1);
      this.bloomPass.enabled = false;
      this.setShadowQuality('off');
    } else if (q === 'medium') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      this.bloomPass.enabled = true;
      this.setShadowQuality('medium');
    } else {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.bloomPass.enabled = true;
      this.setShadowQuality('high');
    }
  }

  setShadowQuality(q) {
    this.settings.shadow = q;
    this._saveSettings();
    if (q === 'off') {
      this.renderer.shadowMap.enabled = false;
    } else {
      this.renderer.shadowMap.enabled = true;
      const sz = q === 'medium' ? 1024 : 2048;
      if (this.world?.sun?.shadow) {
        this.world.sun.shadow.mapSize.set(sz, sz);
        this.world.sun.shadow.map?.dispose();
        this.world.sun.shadow.map = null;
      }
    }
  }

  handleInteract() {
    this._ensureAudioAttached();
    if (!this.mount) return;
    if (this.mount.isRiding()) {
      if (this.physics.speedKmh > 10) {
        this.hud.showToast('Slow down to get off (S / Space)');
        return;
      }
      this.physics.speed = 0;
      this.audio.setEngineOn(false);
      this.mount.beginDismount(this.bike, this.foley, () => {
        this.hud.showToast('Walk around · Press F near bike to ride');
      });
    } else if (this.mount.isWalking() && this.mount.canMount(this.bike.root.position)) {
      this.mount.beginMount(this.bike, this.foley, this.audio, () => {
        this.hud.showToast('Engine ON — Ride!');
      });
    }
  }

  triggerHorn() {
    this.audio.unlock();
    this.audio.playHorn(this.activeBikeType === 'mtb' ? 'mtb' : 'jawa');
    if (this.obstacles?.shooGoatsNear(this.physics.s)) {
      this.hud.showToast('Mountain goats moved aside!');
    }
  }

  _readInput() {
    return {
      forward: this.keys.KeyW || this.keys.ArrowUp || this.touchInput.forward,
      brake: this.keys.KeyS || this.keys.ArrowDown || this.keys.Space || this.touchInput.brake,
      left: this.keys.KeyA || this.keys.ArrowLeft || this.touchInput.left,
      right: this.keys.KeyD || this.keys.ArrowRight || this.touchInput.right,
      boost: this.keys.ShiftLeft || this.keys.ShiftRight || this.touchInput.boost,
    };
  }

  _syncBikeTransform(ps) {
    const smp = ps.sample;
    const pos = smp.pos.clone().addScaledVector(smp.right, ps.lat);
    pos.y += Math.sin(smp.bank) * ps.lat;
    this.bike.root.position.copy(pos);

    const yaw = Math.atan2(-smp.tangent.x, -smp.tangent.z);
    const slopePitch = Math.asin(THREE.MathUtils.clamp(smp.slope, -0.45, 0.45));
    this.bike.root.rotation.order = 'YXZ';
    this.bike.root.rotation.set(slopePitch, yaw, smp.bank);
  }

  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.elapsedTime += dt;

    if (this.state === 'paused' || this.adPaused) {
      this.audio.update(this.activeBikeType, this.lastPhysState, false);
      this.composer.render();
      return;
    }

    let ps = this.lastPhysState;
    if (this.state === 'playing') {
      const input = this._readInput();
      let prompt = null;

      if (this.mount && !this.mount.isRiding()) {
        const ms = this.mount.update(dt, this.elapsedTime, input, this.bike, this.lastPhysState.sample);
        prompt = ms.prompt;
        if (this.mount.isWalking() && ms.walkerPos) {
          const wCam = ms.walkerPos.clone().addScaledVector(this.lastPhysState.sample.tangent, -4.5).add(new THREE.Vector3(0, 2.3, 0));
          this.camera.position.lerp(wCam, Math.min(1, dt * 6));
          this.camera.lookAt(ms.walkerPos.x, ms.walkerPos.y + 1.2, ms.walkerPos.z);
        }
      } else {
        const hasEng = this.activeBikeType !== 'mtb';
        const bikeInput = hasEng && !this.audio.engineOn
          ? { ...input, forward: false, boost: false }
          : input;
        const prevS = this.physics.s;
        ps = this.physics.update(dt, bikeInput, this.road, this.mood.rain || 0);
        this.totalDistanceM += Math.max(0, ps.s - prevS);

        // Endless looping mountain highway!
        if (this.physics.s >= this.road.arcLength - 260) {
          this.physics.s = 120;
          ps = this.physics.update(0.001, bikeInput, this.road, this.mood.rain || 0);
          this.cameraRig.initialized = false;
          this.hud.showToast('Looping ridge pass…');
        }
        this.lastPhysState = ps;
        this._syncBikeTransform(ps);
        if (this.physics.speed < 0.8) prompt = '[F] Get Off Bike';
      }

      this.hud.setPrompt(prompt);

      const ev = this.obstacles.update(dt, this.elapsedTime, this.physics, new Set());
      if (ev.hitObstacle) {
        this.audio.playImpact();
        this.hud.flashImpact();
        this.hud.showToast(ev.hitObstacle === 'goat' ? 'Honk (H) for mountain goats!' : `Hit: ${ev.hitObstacle}`);
      }
      if (ev.jump) this.hud.showToast('Jump!');

      if (this.traffic?.update(dt, this.physics)) {
        this.audio.playImpact();
        this.hud.flashImpact();
        this.hud.showToast('Clipped traffic — watch the lane!');
      }

      const loc = this._locationConfig();
      const bSpec = BIKE_CATALOG.find((b) => b.id === this.activeBikeType) || BIKE_CATALOG[0];
      this.hud.updateTelemetry({
        locationName: loc.name,
        roadLabel: loc.roadLabel,
        speedKmh: ps.speedKmh,
        rpm: ps.rpm,
        gear: ps.gear,
        stamina: ps.stamina,
        bikeName: bSpec.name.toUpperCase(),
        bikeType: this.activeBikeType,
        boosting: ps.boosting,
        engineOn: this.activeBikeType === 'mtb' || this.audio.engineOn,
        weather: this.mood.label,
        timeId: this.activeTime,
        altitudeM: this.road.getAltitudeMeters(ps.s),
        slope: ps.sample.slope,
        roadCondition: this.road.getRoadCondition(ps.s),
        distanceKm: this.totalDistanceM / 1000,
      });
    } else if (this.traffic) {
      this.traffic.update(dt * 0.45, { s: -999, lat: 999, hitCooldown: 1 });
    }

    this.bike.updateVisuals(
      {
        ...ps,
        cameraMode: this.state === 'playing' ? this.cameraRig.mode : 'chase',
        hideRider: !!(this.mount && !this.mount.isRiding()),
      },
      dt,
      this.elapsedTime
    );

    if (!(this.mount && this.mount.isWalking())) {
      this.cameraRig.update(dt, this.elapsedTime, this.bike, ps, this.state);
    }

    this.world.updateSunFollow(this.bike.root.position);
    this.world.update(dt, this.elapsedTime);
    this.landmarks.update(dt, this.elapsedTime);
    if (this.towns) this.towns.update(this.elapsedTime);
    this.vfx.update(dt, this.elapsedTime, this.bike, ps, this.landmarks, this.camera.position);
    const camDist = this.cameraRig.getDistanceTo(this.bike.root.position);
    this.audio.update(this.activeBikeType, ps, this.state === 'playing', camDist);

    this.composer.render();
  }
}
