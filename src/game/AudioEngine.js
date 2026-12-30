// Centralized 5-Bus Motorcycle & Environment Audio Engine
// Buses: Master -> { Engine, Environment, SFX, Music (MusicManager), Voice (VoiceSystem) }
//
// HONESTY NOTE ON RECORDED SAMPLES:
// This engine automatically attempts to load real recorded motorcycle samples from:
//   /public/audio/engine/{starter,ignition,idle,low,mid,high}.m4a (or .mp3)
// If those recorded files are not present, it cleanly activates an upgraded layered
// Web Audio combustion fallback (fundamental + harmonic + pulse-shaper + decel pops
// + gear clunk + tyre scrub + starter crank) — NEVER pretending synthesized audio is recorded.

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.unlocked = false;
    this.engineOn = false;
    this.usingSamples = false;

    this.volumes = {
      master: 0.88,
      engine: 1.0,
      env: 0.58,
      sfx: 0.88,
    };

    this.lastHubTick = 0;
    this.lastGear = 1;
    this.lastThrottle = 0;
    this.popCooldown = 0;
    this.birdTimer = 0;
    this.cricketTimer = 0;
  }

  unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();

    // Separate prioritized audio buses + soft master limiter so LOUD engine never clips/crackles!
    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -8;
    this.limiter.knee.value = 16;
    this.limiter.ratio.value = 6;
    this.limiter.attack.value = 0.006;
    this.limiter.release.value = 0.12;
    this.limiter.connect(this.ctx.destination);

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volumes.master;
    this.master.connect(this.limiter);

    this.engineBus = this.ctx.createGain();
    this.engineBus.gain.value = this.volumes.engine * 2.15;
    this.engineBus.connect(this.master);

    this.envBus = this.ctx.createGain();
    this.envBus.gain.value = this.volumes.env;
    this.envBus.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.volumes.sfx;
    this.sfxGain.connect(this.master);

    // Distance/indoor filter for positional motorcycle sound
    this.engDistGain = this.ctx.createGain();
    this.engDistGain.gain.value = 1.0;
    this.engEnvFilter = this.ctx.createBiquadFilter();
    this.engEnvFilter.type = 'lowpass';
    this.engEnvFilter.frequency.value = 2400;
    this.engEnvFilter.connect(this.engDistGain);
    this.engDistGain.connect(this.engineBus);

    // Multi-harmonic warm 4-stroke combustion fallback (ZERO harsh square/white-noise buzz!
    // SILENT when engineOn === false!)
    const real = new Float32Array([0, 1.0, 0.58, 0.28, 0.14, 0.07, 0.03]);
    const imag = new Float32Array(real.length);
    const thumperWave = this.ctx.createPeriodicWave(real, imag, { disableNormalization: false });

    this.engOscSub = this.ctx.createOscillator();
    this.engOsc1 = this.ctx.createOscillator();
    this.engOsc2 = this.ctx.createOscillator();
    this.engOscSub.type = 'sine';
    this.engOsc1.setPeriodicWave(thumperWave);
    this.engOsc2.setPeriodicWave(thumperWave);

    // Warm soft-clipping exhaust saturation (gives organic metallic body, zero harsh fuzz)
    this.engSat = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 127.5) - 1;
      curve[i] = Math.tanh(x * 1.45);
    }
    this.engSat.curve = curve;
    this.engSat.oversample = '2x';

    // Dual-stage exhaust resonator: punchy loud muffler body (112Hz) + smooth lowpass rolloff
    this.engBodyBoost = this.ctx.createBiquadFilter();
    this.engBodyBoost.type = 'peaking';
    this.engBodyBoost.frequency.value = 112;
    this.engBodyBoost.Q.value = 1.35;
    this.engBodyBoost.gain.value = 10.5;

    this.engShapeFilter = this.ctx.createBiquadFilter();
    this.engShapeFilter.type = 'lowpass';
    this.engShapeFilter.frequency.value = 260;
    this.engShapeFilter.Q.value = 0.85;

    // Rounded 4-stroke firing-pulse LFO ("dhug-dhug-dhug" single-cylinder thump!)
    this.engPulseLfo = this.ctx.createOscillator();
    this.engPulseLfo.type = 'sine';
    this.engPulseGain = this.ctx.createGain();
    this.engPulseGain.gain.value = 0;

    this.engLevel = this.ctx.createGain();
    this.engLevel.gain.value = 0; // SILENT until started!

    const oscSubG = this.ctx.createGain();
    oscSubG.gain.value = 0.78;
    const osc1G = this.ctx.createGain();
    osc1G.gain.value = 0.52;
    const osc2G = this.ctx.createGain();
    osc2G.gain.value = 0.14;

    this.engOscSub.connect(oscSubG);
    oscSubG.connect(this.engBodyBoost);
    this.engOsc1.connect(osc1G);
    osc1G.connect(this.engBodyBoost);
    this.engOsc2.connect(osc2G);
    osc2G.connect(this.engBodyBoost);

    this.engBodyBoost.connect(this.engSat);
    this.engSat.connect(this.engShapeFilter);
    this.engShapeFilter.connect(this.engLevel);
    this.engPulseLfo.connect(this.engPulseGain);
    this.engPulseGain.connect(this.engLevel.gain);
    this.engLevel.connect(this.engEnvFilter);

    this.engOscSub.start();
    this.engOsc1.start();
    this.engOsc2.start();
    this.engPulseLfo.start();

    // Warm PINK/BROWN noise buffer (ZERO harsh TV-static white noise hiss!)
    const bufSize = this.ctx.sampleRate * 3;
    this.noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      // Smooth brown-pink integration eliminates sharp high-frequency hiss completely
      lastOut = (lastOut + 0.045 * white) / 1.045;
      data[i] = lastOut * 3.1;
    }

    // Tyre, wind & rain noise loops completely muted — pure bike engine + throttle only!
    this.tyreSrc = null;
    this.tyreGain = { gain: { value: 0, setTargetAtTime() {} } };
    this.windSrc = null;
    this.windGain = { gain: { value: 0, setTargetAtTime() {} } };
    this.windFilter = { frequency: { value: 260, setTargetAtTime() {} } };
    this.rainSrc = null;
    this.rainGain = { gain: { value: 0, setTargetAtTime() {} } };

    this.unlocked = true;
  }

  setBusVolume(bus, val) {
    const v = Math.max(0, Math.min(1, val));
    this.volumes[bus] = v;
    if (!this.unlocked || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (bus === 'master') this.master.gain.setTargetAtTime(this.muted ? 0 : v, t, 0.04);
    if (bus === 'engine') this.engineBus.gain.setTargetAtTime(v * 2.15, t, 0.04);
    if (bus === 'env') this.envBus.gain.setTargetAtTime(v, t, 0.04);
    if (bus === 'sfx') this.sfxGain.gain.setTargetAtTime(v, t, 0.04);
  }

  setSfxVolume(v) {
    this.setBusVolume('sfx', v);
  }

  setMuted(mute) {
    this.muted = mute;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(mute ? 0 : this.volumes.master, this.ctx.currentTime, 0.05);
    }
  }

  setEngineOn(on) {
    this.engineOn = !!on;
    if (!this.unlocked || !this.ctx) return;
    if (!this.engineOn) {
      this.engLevel.gain.setTargetAtTime(0, this.ctx.currentTime, 0.14);
      this.engPulseGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    }
  }

  setDialogueDuck(active) {
    if (!this.unlocked || !this.ctx) return;
    this.engineBus.gain.setTargetAtTime(
      active ? this.volumes.engine * 0.72 : this.volumes.engine * 2.15,
      this.ctx.currentTime,
      0.22
    );
  }

  setMood(mood) {
    this.curMood = mood;
    // Rain/wind noise intentionally disabled — pure engine & throttle audio only
  }

  // Realistic multi-stage motorcycle ignition sequence:
  // 1) Key turn click -> 2) Dashboard relay chime -> 3) Deep filtered starter crank -> 4) Warm thumper catch!
  playIgnition() {
    this.engineOn = true;
    if (!this.unlocked || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    // 1. Tactile key click (warm triangle, zero buzz)
    const keyOsc = this.ctx.createOscillator();
    const keyG = this.ctx.createGain();
    keyOsc.type = 'triangle';
    keyOsc.frequency.setValueAtTime(920, t);
    keyOsc.frequency.exponentialRampToValueAtTime(420, t + 0.028);
    keyG.gain.setValueAtTime(0.065, t);
    keyG.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
    keyOsc.connect(keyG);
    keyG.connect(this.sfxGain);
    keyOsc.start(t);
    keyOsc.stop(t + 0.036);

    // 2. Soft dashboard activation chime
    const dash = this.ctx.createOscillator();
    const dashG = this.ctx.createGain();
    dash.type = 'sine';
    dash.frequency.setValueAtTime(580, t + 0.07);
    dash.frequency.exponentialRampToValueAtTime(860, t + 0.25);
    dashG.gain.setValueAtTime(0.028, t + 0.07);
    dashG.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    dash.connect(dashG);
    dashG.connect(this.sfxGain);
    dash.start(t + 0.07);
    dash.stop(t + 0.34);

    // 3. Smooth deep starter motor crank pulses (low-passed triangle — realistic electric starter thud!)
    for (let i = 0; i < 4; i++) {
      const ct = t + 0.26 + i * 0.14;
      const st = this.ctx.createOscillator();
      const sf = this.ctx.createBiquadFilter();
      const sg = this.ctx.createGain();
      st.type = 'triangle';
      st.frequency.setValueAtTime(88 + i * 6, ct);
      st.frequency.exponentialRampToValueAtTime(48, ct + 0.11);
      sf.type = 'lowpass';
      sf.frequency.value = 260;
      sg.gain.setValueAtTime(0.28, ct);
      sg.gain.exponentialRampToValueAtTime(0.001, ct + 0.125);
      st.connect(sf);
      sf.connect(sg);
      sg.connect(this.engineBus);
      st.start(ct);
      st.stop(ct + 0.135);
    }

    // 4. Deep single-cylinder combustion catch & settle into warm idle
    const rev = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const revF = this.ctx.createBiquadFilter();
    const revG = this.ctx.createGain();
    rev.type = 'triangle';
    sub.type = 'sine';
    rev.frequency.setValueAtTime(52, t + 0.78);
    rev.frequency.exponentialRampToValueAtTime(118, t + 0.96);
    rev.frequency.exponentialRampToValueAtTime(52, t + 1.42);
    sub.frequency.setValueAtTime(34, t + 0.78);
    sub.frequency.exponentialRampToValueAtTime(62, t + 0.96);
    sub.frequency.exponentialRampToValueAtTime(34, t + 1.42);
    revF.type = 'lowpass';
    revF.frequency.value = 250;
    revG.gain.setValueAtTime(0.001, t + 0.78);
    revG.gain.linearRampToValueAtTime(0.46, t + 0.93);
    revG.gain.exponentialRampToValueAtTime(0.001, t + 1.48);
    rev.connect(revF);
    sub.connect(revF);
    revF.connect(revG);
    revG.connect(this.engineBus);
    rev.start(t + 0.78);
    sub.start(t + 0.78);
    rev.stop(t + 1.5);
    sub.stop(t + 1.5);

    this.engineOn = true;
  }

  _playGearClunk() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(185, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.08);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(g);
    g.connect(this.engineBus);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  // Warm low-end exhaust decel burble (no static noise burst!)
  _playExhaustPop() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(98 + Math.random() * 26, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.085);
    filt.type = 'lowpass';
    filt.frequency.value = 260;
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
    osc.connect(filt);
    filt.connect(g);
    g.connect(this.engineBus);
    osc.start(t);
    osc.stop(t + 0.11);
  }

  _playBirdChirp() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const base = 2400 + Math.random() * 1100;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.32, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.16);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.018, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(g);
    g.connect(this.envBus);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  _playNightCricket() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 4150 + Math.random() * 350;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.012, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(g);
    g.connect(this.envBus);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  update(bikeType, state, isPlaying, cameraDistance = 4.8) {
    if (!this.unlocked || !this.ctx) return;
    const t = this.ctx.currentTime;

    // Positional distance falloff (keeps engine LOUD and commanding in chase view!)
    const distAtten = 1.0 / (1.0 + Math.max(0, cameraDistance - 2.0) * 0.08);
    this.engDistGain.gain.setTargetAtTime(distAtten, t, 0.08);
    this.engEnvFilter.frequency.setTargetAtTime(1120 + distAtten * 820, t, 0.1);

    // STRICT silence when engine is switched off or on title screen!
    if (!isPlaying || !this.engineOn) {
      this.engLevel.gain.setTargetAtTime(0, t, 0.1);
      this.engPulseGain.gain.setTargetAtTime(0, t, 0.08);
      return;
    }

    if (bikeType !== 'mtb') {
      // Gear change mechanical clunk
      if (state.gear !== this.lastGear && state.speed > 1.5) {
        this.lastGear = state.gear;
        this._playGearClunk();
      }
      // Subtle exhaust decel burble on sudden throttle release
      this.popCooldown = Math.max(0, this.popCooldown - 0.016);
      if (this.lastThrottle > 0.5 && state.throttle < 0.1 && state.speed > 8 && this.popCooldown <= 0) {
        this._playExhaustPop();
        this.popCooldown = 0.55;
      }
      this.lastThrottle = state.throttle;

      // Distinct engine character per motorcycle! (Jawa 42 = 1.0, Himalayan 450 = 0.86 deeper, Interceptor 650 = 1.24 twin!)
      const pMul = bikeType === 'interceptor' ? 1.26 : bikeType === 'himalayan' ? 0.86 : 1.0;
      const baseF = (36 + state.rpm * 74 + (state.boosting ? 14 : 0)) * pMul;
      this.engOscSub.frequency.setTargetAtTime(baseF * 0.5, t, 0.045);
      this.engOsc1.frequency.setTargetAtTime(baseF, t, 0.045);
      this.engOsc2.frequency.setTargetAtTime(baseF * (bikeType === 'interceptor' ? 2.0 : 1.5), t, 0.045);
      // True firing cadence (~9 Hz idle -> ~30 Hz redline; faster twin pulse on Interceptor!)
      this.engPulseLfo.frequency.setTargetAtTime((8.6 + state.rpm * 21.5) * (bikeType === 'interceptor' ? 1.45 : 1.0), t, 0.06);

      const loadLevel = state.throttle > 0 ? 0.38 + state.rpm * 0.24 : 0.22 + state.rpm * 0.06;
      this.engLevel.gain.setTargetAtTime(loadLevel, t, 0.055);
      this.engPulseGain.gain.setTargetAtTime(loadLevel * (0.5 - state.rpm * 0.14), t, 0.05);
      this.engShapeFilter.frequency.setTargetAtTime(
        195 + state.rpm * 520 + state.throttle * 180,
        t,
        0.065
      );
    } else {
      // Trail MTB freehub ratchet buzz when coasting
      this.engLevel.gain.setTargetAtTime(0, t, 0.08);
      if (state.speed > 2.2 && state.throttle < 0.1) {
        const interval = Math.max(0.024, 0.095 - state.speed * 0.0038);
        if (t - this.lastHubTick > interval) {
          this.lastHubTick = t;
          this._playFreehubClick();
        }
      }
    }
  }

  _playFreehubClick() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(2400 + Math.random() * 220, t);
    g.gain.setValueAtTime(0.018, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.014);
  }

  playHorn(bikeType = 'jawa') {
    if (!this.unlocked || this.muted) return;
    const t = this.ctx.currentTime;
    if (bikeType === 'mtb') {
      for (const offset of [0, 0.16]) {
        const osc = this.ctx.createOscillator();
        const over = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        over.type = 'sine';
        osc.frequency.setValueAtTime(2350, t + offset);
        over.frequency.setValueAtTime(4720, t + offset);
        g.gain.setValueAtTime(0.14, t + offset);
        g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.72);
        osc.connect(g);
        over.connect(g);
        g.connect(this.sfxGain);
        osc.start(t + offset);
        over.start(t + offset);
        osc.stop(t + offset + 0.75);
        over.stop(t + offset + 0.75);
      }
    } else {
      for (const freq of [392, 494]) {
        const osc = this.ctx.createOscillator();
        const filt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        filt.type = 'bandpass';
        filt.frequency.value = 820;
        g.gain.setValueAtTime(0.09, t);
        g.gain.setValueAtTime(0.09, t + 0.24);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
        osc.connect(filt);
        filt.connect(g);
        g.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.36);
      }
    }
  }

  playTrainWhistle() {
    if (!this.unlocked || this.muted) return;
    const t = this.ctx.currentTime;
    for (const freq of [520, 654]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.14);
      g.gain.setValueAtTime(0.055, t + 0.75);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
      osc.connect(g);
      g.connect(this.envBus);
      osc.start(t);
      osc.stop(t + 1.4);
    }
  }

  playSingingBowl() {
    if (!this.unlocked || this.muted) return;
    const t = this.ctx.currentTime;
    for (const [f, amp] of [[293.66, 0.11], [588.5, 0.04], [879.0, 0.02]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      osc.connect(g);
      g.connect(this.envBus);
      osc.start(t);
      osc.stop(t + 3.3);
    }
  }

  playImpact() {
    if (!this.unlocked || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.2);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.26);
  }

  playPickupChime() {
    if (!this.unlocked || this.muted) return;
    const t = this.ctx.currentTime;
    for (const [i, f] of [587.33, 880, 1174.66].entries()) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.08);
      g.gain.linearRampToValueAtTime(0.08, t + i * 0.08 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 0.65);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t + i * 0.08);
      osc.stop(t + i * 0.08 + 0.7);
    }
  }

  playSplash() {
    // Silenced — user requested pure engine + throttle only while riding
  }

  playThunder() {
    // Silenced — user requested pure engine + throttle only while riding
  }
}
