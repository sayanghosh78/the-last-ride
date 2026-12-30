// Interactive Object Foley & Environmental Sound Triggers
// Synchronized with actual story/animation events:
// paper/envelope rustle, photograph flip, metal garage shutter, helmet click,
// toolbox latch, cassette click & whir, phone vibrate buzz, footsteps!

export class FoleyAudio {
  constructor() {
    this.ctx = null;
    this.out = null;
    this.noiseBuf = null;
    this.muted = false;
    this.volume = 0.85;
  }

  attach(ctx, master) {
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = this.muted ? 0 : this.volume;
    this.out.connect(master);

    const len = ctx.sampleRate * 1.5;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.out && this.ctx) {
      this.out.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.out && this.ctx) {
      this.out.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  _noiseBurst(freq, Q, dur, amp, type = 'bandpass', delay = 0) {
    if (!this.ctx || !this.out || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.value = freq;
    filt.Q.value = Q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.out);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  // Opening letter / envelope / photograph paper rustle
  playPaperRustle() {
    this._noiseBurst(2800, 1.4, 0.22, 0.16, 'bandpass', 0);
    this._noiseBurst(4200, 1.8, 0.18, 0.12, 'bandpass', 0.14);
    this._noiseBurst(2200, 1.2, 0.24, 0.1, 'bandpass', 0.29);
  }

  // Garage rolling metal shutter (M03)
  playGarageShutter() {
    for (let i = 0; i < 6; i++) {
      this._noiseBurst(480 + (i % 2) * 180, 2.2, 0.14, 0.15, 'bandpass', i * 0.11);
    }
    this._noiseBurst(160, 0.8, 0.28, 0.2, 'lowpass', 0.68);
  }

  // Helmet strap click + shell tap
  playHelmetPickup() {
    this._noiseBurst(380, 1.2, 0.12, 0.14, 'lowpass', 0);
    this._noiseBurst(3200, 4.0, 0.05, 0.18, 'bandpass', 0.18);
  }

  // Metal toolbox latch & lid hinge (M14)
  playToolboxOpen() {
    this._noiseBurst(1850, 3.0, 0.07, 0.2, 'bandpass', 0);
    this._noiseBurst(950, 2.0, 0.24, 0.12, 'bandpass', 0.12);
    this._noiseBurst(320, 1.4, 0.16, 0.18, 'lowpass', 0.36);
  }

  // Cassette mechanical click & playback whir (M11)
  playCassetteClick() {
    this._noiseBurst(2600, 3.8, 0.045, 0.22, 'bandpass', 0);
    this._noiseBurst(1400, 2.8, 0.05, 0.16, 'bandpass', 0.09);
    this._noiseBurst(620, 1.1, 0.75, 0.045, 'bandpass', 0.16);
  }

  // Phone vibrate buzz on wooden table (M01)
  playPhoneVibrate() {
    if (!this.ctx || !this.out || this.muted) return;
    for (const off of [0, 0.62]) {
      const t = this.ctx.currentTime + off;
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoG = this.ctx.createGain();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = 115;
      lfo.frequency.value = 26;
      lfoG.gain.value = 0.045;
      g.gain.setValueAtTime(0.06, t);
      g.gain.setValueAtTime(0.0001, t + 0.42);
      lfo.connect(lfoG);
      lfoG.connect(g.gain);
      osc.connect(g);
      g.connect(this.out);
      osc.start(t);
      lfo.start(t);
      osc.stop(t + 0.46);
      lfo.stop(t + 0.46);
    }
  }

  // Gravel / asphalt footsteps during scene transitions
  playFootstep() {
    this._noiseBurst(420 + Math.random() * 140, 1.1, 0.085, 0.11, 'bandpass', 0);
  }

  // Tea cup & saucer clink during roadside tea-stall social scene
  playCupClink() {
    if (!this.ctx || !this.out || this.muted) return;
    const t = this.ctx.currentTime;
    for (const [f, off] of [[3120, 0], [4280, 0.03]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.06, t + off);
      g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.24);
      osc.connect(g);
      g.connect(this.out);
      osc.start(t + off);
      osc.stop(t + off + 0.26);
    }
  }

  // Fire crackling pop during nighttime bonfire scene
  playBonfireCrackle() {
    this._noiseBurst(3400, 3.0, 0.035, 0.09, 'bandpass', 0);
    this._noiseBurst(1900, 2.2, 0.05, 0.06, 'bandpass', 0.12);
  }

  // Ambulance siren pulse for roadside emergency help event
  playAmbulanceSiren() {
    if (!this.ctx || !this.out || this.muted) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, t + i * 0.6);
      osc.frequency.linearRampToValueAtTime(920, t + i * 0.6 + 0.3);
      osc.frequency.linearRampToValueAtTime(640, t + i * 0.6 + 0.6);
      g.gain.setValueAtTime(0.055, t + i * 0.6);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.6 + 0.58);
      osc.connect(g);
      g.connect(this.out);
      osc.start(t + i * 0.6);
      osc.stop(t + i * 0.6 + 0.6);
    }
  }

  // Play contextual foley matching a story overlay type
  playForOverlay(type) {
    if (type === 'phone') this.playPhoneVibrate();
    else if (type === 'cassette') this.playCassetteClick();
    else if (type === 'letter') {
      this.playToolboxOpen();
      setTimeout(() => this.playPaperRustle(), 320);
    } else if (type === 'photo' || type === 'note' || type === 'diary') {
      this.playPaperRustle();
    } else if (type === 'garage') {
      this.playGarageShutter();
    }
  }
}
