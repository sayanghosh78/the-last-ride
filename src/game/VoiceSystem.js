// Hindi-First Character Voice Acting System
// Loads real Hindi AAC (.m4a) recordings from /public/audio/manifest_hi.json,
// applies distinct per-character playbackRate & EQ formant shaping so every speaker
// has an individual vocal timbre, extracts live AnalyserNode lip-sync levels,
// and applies cassette/flashback FX automatically!

export class VoiceSystem {
  constructor() {
    this.manifest = null;
    this.audioCtx = null;
    this.gainNode = null;
    this.analyser = null;
    this.freqData = null;
    this.volume = 0.94;
    this.muted = false;
    this.currentSource = null;
    this.bufferCache = new Map();
    this.speaking = false;
    this.activeSpeaker = null;
    this.onEnded = null;
    this._speechLevel = 0;
  }

  attachAudioContext(ctx, masterNode) {
    if (this.audioCtx) return;
    this.audioCtx = ctx;
    this.gainNode = ctx.createGain();
    this.gainNode.gain.value = this.muted ? 0 : this.volume;

    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.52;
    this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

    this.gainNode.connect(this.analyser);
    this.analyser.connect(masterNode || ctx.destination);
  }

  async loadManifest() {
    try {
      const res = await fetch('/audio/manifest_hi.json?v=custom1');
      if (res.ok) {
        this.manifest = await res.json();
        return;
      }
      const fallback = await fetch('/audio/manifest.json');
      if (fallback.ok) this.manifest = await fallback.json();
    } catch {
      this.manifest = null;
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.audioCtx.currentTime, 0.04);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.gainNode && this.audioCtx) {
      this.gainNode.gain.setTargetAtTime(muted ? 0 : this.volume, this.audioCtx.currentTime, 0.04);
    }
    if (muted) this.stop();
  }

  async preloadPrefix(prefix) {
    if (!this.manifest?.lines || !this.audioCtx) return;
    const entries = Object.entries(this.manifest.lines).filter(([id]) => id.startsWith(prefix));
    await Promise.all(
      entries.map(async ([id, entry]) => {
        if (this.bufferCache.has(id)) return;
        try {
          const res = await fetch(entry.url);
          if (!res.ok) return;
          const decoded = await this.audioCtx.decodeAudioData(await res.arrayBuffer());
          this.bufferCache.set(id, decoded);
        } catch {
          // ignore
        }
      })
    );
  }

  stop() {
    if (this.currentSource) {
      try {
        this.currentSource.onended = null;
        this.currentSource.stop();
      } catch {
        // already stopped
      }
      this.currentSource = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.speaking = false;
    this.activeSpeaker = null;
    this._speechLevel = 0;
  }

  getLipSyncLevel(time = 0) {
    if (!this.speaking) return 0;
    if (this.currentSource && this.analyser && this.freqData) {
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      for (let i = 2; i < 26; i++) sum += this.freqData[i];
      return Math.min(1, (sum / (24 * 255)) * 3.0);
    }
    this._speechLevel = 0.25 + Math.abs(Math.sin(time * 13.5)) * 0.65;
    return this._speechLevel;
  }

  async playLine(lineId, speaker, textHi, options = {}) {
    this.stop();
    if (this.muted) return { duration: Math.max(3.4, 2.0 + textHi.length * 0.055), realAudio: false };

    this.activeSpeaker = speaker;
    this.speaking = true;

    const entry = this.manifest?.lines?.[lineId];
    if (entry && this.audioCtx && this.gainNode) {
      let buf = this.bufferCache.get(lineId);
      if (!buf) {
        try {
          const res = await fetch(entry.url);
          if (res.ok) {
            buf = await this.audioCtx.decodeAudioData(await res.arrayBuffer());
            this.bufferCache.set(lineId, buf);
          }
        } catch {
          buf = null;
        }
      }

      if (buf) {
        const src = this.audioCtx.createBufferSource();
        src.buffer = buf;

        // Per-character vocal timbre & pitch-rate differentiation!
        const prof = entry.profile || this.manifest?.profiles?.[speaker] || { playbackRate: 1.0, filterFreq: 2200, gain: 1.0 };
        src.playbackRate.value = prof.playbackRate || 1.0;

        const timbre = this.audioCtx.createBiquadFilter();
        timbre.type = 'lowpass';
        timbre.frequency.value = options.cassette ? 1400 : options.flashback ? 1900 : (prof.filterFreq || 2200);

        const charGain = this.audioCtx.createGain();
        charGain.gain.value = prof.gain || 1.0;

        src.connect(timbre);
        timbre.connect(charGain);

        if (options.cassette) {
          const hp = this.audioCtx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = 380;
          charGain.connect(hp);
          hp.connect(this.gainNode);
        } else {
          charGain.connect(this.gainNode);
        }

        this.currentSource = src;
        src.onended = () => {
          if (this.currentSource === src) {
            this.currentSource = null;
            this.speaking = false;
            this.activeSpeaker = null;
            if (this.onEnded) this.onEnded(lineId);
          }
        };
        src.start(0);
        return { duration: buf.duration / (src.playbackRate.value || 1) + 0.6, realAudio: true };
      }
    }

    return { duration: Math.max(3.6, 2.0 + textHi.length * 0.055), realAudio: false };
  }
}
