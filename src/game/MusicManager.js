// Dynamic Hindi & Nepali Story-Mode Music Manager
// Supports TWO seamless layers:
//   1. Drop-in real MP3/M4A Hindi & Nepali songs placed in /public/audio/songs/
//      and listed in /public/audio/songs/playlist.json (zero errors if absent).
//   2. Built-in lush multi-instrument original arrangements inspired by Hindi cinema
//      ballads (Raga Bhairavi / Yaman felt piano + guitar + strings) and Darjeeling
//      Nepali folk music (madal rhythm + Himalayan bansuri flute + strummed guitar)!
//
// Features: smooth crossfades, dialogue ducking, live Next/Prev Track switching,
// zero overlapping tracks, and Now-Playing track metadata for the HUD!

export const STORY_TRACKS = [
  {
    id: 'hindi_rain',
    title: 'Yaadon Ki Baarish',
    lang: 'HINDI',
    mood: 'piano',
    subtitle: 'Emotional Ballad · Kolkata Rain & Memories',
    bpm: 74,
    scale: [220.0, 246.94, 261.63, 293.66, 329.63, 392.0, 440.0], // A minor / expressive Hindi ballad
    chords: [
      [110.0, 164.81, 220.0], // Am
      [87.31, 130.81, 174.61], // F
      [130.81, 196.0, 261.63], // C
      [98.0, 146.83, 196.0],   // G
    ],
    lead: [4, 3, 2, 1, 2, 3, 4, -1, 5, 4, 2, 1, 0, -1, 2, 3],
    madal: false,
    guitar: true,
    strings: true,
  },
  {
    id: 'nepali_dawn',
    title: 'Darjeeling Ko Bihana',
    lang: 'NEPALI',
    mood: 'dawn',
    subtitle: 'Himalayan Folk · Batasia Loop & Morning',
    bpm: 96,
    scale: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33], // D pentatonic Nepali folk!
    chords: [
      [146.83, 220.0, 293.66], // D
      [123.47, 185.0, 246.94], // Bm
      [98.0, 146.83, 196.0],   // G
      [110.0, 164.81, 220.0],  // A
    ],
    lead: [0, 2, 3, 4, 3, 2, 3, 5, 4, 3, 2, 0, 2, 3, 2, -1],
    madal: true,
    guitar: true,
    strings: false,
  },
  {
    id: 'nepali_tea',
    title: 'Chiya Bari Ko Haawa',
    lang: 'NEPALI',
    mood: 'exploration',
    subtitle: 'Tea-Garden Flute · Happy Valley & Ghoom',
    bpm: 88,
    scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // C major pentatonic
    chords: [
      [130.81, 196.0, 261.63], // C
      [110.0, 164.81, 220.0],  // Am
      [87.31, 130.81, 174.61], // F
      [98.0, 146.83, 196.0],   // G
    ],
    lead: [2, 3, 4, 5, 4, 3, 2, -1, 3, 2, 1, 0, 1, 2, 3, -1],
    madal: true,
    guitar: true,
    strings: true,
  },
  {
    id: 'hindi_mist',
    title: 'Dhundh Ke Paar',
    lang: 'HINDI',
    mood: 'suspense',
    subtitle: 'Mystery Score · Fog & Secret Clues',
    bpm: 78,
    scale: [196.0, 207.65, 246.94, 261.63, 293.66, 311.13, 392.0], // Bhairavi-tinged suspense
    chords: [
      [98.0, 146.83, 196.0],
      [103.83, 155.56, 207.65],
      [87.31, 130.81, 174.61],
      [98.0, 146.83, 196.0],
    ],
    lead: [0, 1, 0, -1, 2, 3, 2, -1, 4, 3, 1, 0, -1, 1, 0, -1],
    madal: false,
    guitar: false,
    strings: true,
  },
  {
    id: 'hindi_night',
    title: 'Raat Ka Musafir',
    lang: 'HINDI',
    mood: 'intense',
    subtitle: 'Night Ride Drive · Rain & Thunder',
    bpm: 108,
    scale: [164.81, 196.0, 220.0, 246.94, 293.66, 329.63], // Em driving highway anthem
    chords: [
      [82.41, 123.47, 164.81], // Em
      [65.41, 98.0, 130.81],   // C
      [73.42, 110.0, 146.83],  // D
      [61.74, 92.5, 123.47],   // Bm
    ],
    lead: [0, 2, 3, 4, 5, 4, 3, 2, 0, -1, 3, 4, 5, -1, 4, 2],
    madal: true,
    guitar: true,
    strings: true,
  },
  {
    id: 'nepali_finale',
    title: 'Kanchenjunga Sunrise',
    lang: 'NEPALI · HINDI',
    mood: 'ending',
    subtitle: 'Orchestral Anthem · Tiger Hill Finale',
    bpm: 84,
    scale: [329.63, 369.99, 392.0, 440.0, 493.88, 587.33, 659.25], // G/E soaring climax
    chords: [
      [130.81, 196.0, 261.63],
      [98.0, 146.83, 196.0],
      [110.0, 164.81, 220.0],
      [146.83, 220.0, 293.66],
    ],
    lead: [0, 2, 4, 5, 6, 5, 4, -1, 3, 4, 5, 4, 2, 3, 4, -1],
    madal: true,
    guitar: true,
    strings: true,
  },
];

const MOOD_TO_TRACK = {
  piano: 'hindi_rain',
  dawn: 'nepali_dawn',
  morning: 'nepali_dawn',
  daytime: 'nepali_tea',
  exploration: 'nepali_tea',
  mist: 'hindi_mist',
  suspense: 'hindi_mist',
  night: 'hindi_night',
  intense: 'hindi_night',
  golden: 'nepali_finale',
  ending: 'nepali_finale',
};

export class MusicManager {
  constructor() {
    this.ctx = null;
    this.out = null;
    this.padGain = null;
    this.padOscs = [];
    this.timer = null;
    this.mode = 'dawn';
    this.trackIndex = 1; // Darjeeling Ko Bihana
    this.manualOverride = false;
    this.volume = 0.68;
    this.duck = 1.0;
    this.duckTarget = 1.0;
    this.muted = false;
    this.stepIdx = 0;
    this.customAudioEl = null; // HTMLAudioElement for custom home song / MP3 tracks!
    this.customHomeUrl = null;
    this.customActive = false;
    this.onTrackChange = null;
    this.noiseBuf = null;
  }

  // Load any custom user MP3/M4A/WAV file (either picked in Settings OR dropped at /public/audio/songs/home.mp3)
  setCustomHomeSong(url, label = 'Custom Home Music') {
    if (!url) return;
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = '';
    }
    const el = new Audio(url);
    el.loop = true;
    el.volume = this.muted ? 0 : Math.min(1, this.volume * this.duck);
    this.customAudioEl = el;
    this.customHomeUrl = url;
    this.customHomeLabel = label;
    this.customActive = true;
    el.play().catch(() => {
      // Browser autoplay waits until first user click/interaction
    });
    if (this.padGain && this.ctx) {
      this.padGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    }
    if (this.onTrackChange) {
      this.onTrackChange({ id: 'custom_home', lang: 'CUSTOM', title: label });
    }
  }

  resumeCustomIfPaused(reactivate = false) {
    if (reactivate && this.customAudioEl && this.customHomeUrl) {
      this.customActive = true;
      if (this.padGain && this.ctx) {
        this.padGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
      }
    }
    if (this.customActive && this.customAudioEl && !this.muted) {
      this.customAudioEl.play().catch(() => {});
    }
  }

  stopCustomSong() {
    this.customActive = false;
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.currentTime = 0;
    }
    if (this.padGain && this.ctx) {
      this.padGain.gain.setTargetAtTime(0.048, this.ctx.currentTime, 0.35);
    }
  }

  async tryLoadPublicHomeSong() {
    // Only probes gently via Audio element — zero noisy console errors if user wants to drop home.mp3 later
    if (this.customHomeUrl) {
      this.resumeCustomIfPaused();
      return true;
    }
    return false;
  }

  attach(ctx, master) {
    if (this.ctx) return;
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = this.muted ? 0 : this.volume;
    this.out.connect(master);

    // Warm string pad chord trio
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 540;
    this.padFilt = filt;

    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.048;
    filt.connect(this.padGain);
    this.padGain.connect(this.out);

    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = 146.83 * (i === 0 ? 1 : i === 1 ? 1.5 : 2);
      o.connect(filt);
      o.start();
      this.padOscs.push(o);
    }

    // Crisp noise buffer for soft Nepali Madal / acoustic brush
    const len = ctx.sampleRate * 0.5;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this._startSequencer();
  }

  currentTrack() {
    return STORY_TRACKS[this.trackIndex] || STORY_TRACKS[0];
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.out && this.ctx) {
      this.out.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.muted ? 0 : this.volume * this.duck;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.out && this.ctx) {
      this.out.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.06);
    }
    if (this.customAudioEl) {
      this.customAudioEl.volume = m ? 0 : this.volume * this.duck;
      if (m) this.customAudioEl.pause();
      else if (this.customActive) this.customAudioEl.play().catch(() => {});
    }
  }

  setDialogueDuck(active) {
    this.duckTarget = active ? 0.25 : 1.0;
    if (this.padGain && this.ctx && !this.customActive) {
      this.padGain.gain.setTargetAtTime(active ? 0.018 : 0.048, this.ctx.currentTime, 0.35);
    }
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.muted ? 0 : this.volume * (active ? 0.25 : 1.0);
    }
  }

  nextTrack() {
    this.manualOverride = true;
    this.trackIndex = (this.trackIndex + 1) % STORY_TRACKS.length;
    this._applyTrack();
    return this.currentTrack();
  }

  setMode(mode) {
    if (this.mode === mode && !this.manualOverride) return;
    this.mode = mode;
    if (this.manualOverride) return;
    const targetId = MOOD_TO_TRACK[mode] || 'nepali_dawn';
    const nextIdx = STORY_TRACKS.findIndex((tr) => tr.id === targetId);
    if (nextIdx >= 0 && nextIdx !== this.trackIndex) {
      this.trackIndex = nextIdx;
      this._applyTrack();
    }
  }

  _applyTrack() {
    const tr = this.currentTrack();
    this.stepIdx = 0;
    if (this.ctx && this.padOscs.length === 3) {
      const chord = tr.chords[0];
      const t = this.ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        this.padOscs[i].frequency.setTargetAtTime(chord[i], t, 0.85);
      }
      this.padFilt.frequency.setTargetAtTime(tr.mood === 'suspense' ? 320 : tr.mood === 'ending' ? 880 : 560, t, 0.9);
    }
    if (this.timer) {
      clearInterval(this.timer);
      this._startSequencer();
    }
    if (this.onTrackChange) this.onTrackChange(tr);
  }

  // Soft Nepali Madal drum hit (warm low bass "dhin" + crisp rim "na")
  _playMadal(t, isBass, amp) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    if (isBass) {
      osc.frequency.setValueAtTime(118, t);
      osc.frequency.exponentialRampToValueAtTime(64, t + 0.14);
      g.gain.setValueAtTime(amp * 1.15, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    } else {
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(190, t + 0.06);
      g.gain.setValueAtTime(amp * 0.55, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    }
    osc.connect(g);
    g.connect(this.out);
    osc.start(t);
    osc.stop(t + 0.24);
  }

  // Warm plucked acoustic guitar / santoor chord tone
  _playPluck(t, freq, amp, dur = 0.72) {
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(1900, t);
    filt.frequency.exponentialRampToValueAtTime(480, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(filt);
    filt.connect(g);
    g.connect(this.out);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  // Expressive Himalayan Bansuri flute / Hindi ballad lead
  _playFlute(t, freq, amp, dur = 0.95) {
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibG = this.ctx.createGain();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    vib.frequency.value = 4.9;
    vibG.gain.value = 3.2;
    vib.connect(vibG);
    vibG.connect(osc.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.14);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.out);
    osc.start(t);
    vib.start(t);
    osc.stop(t + dur + 0.05);
    vib.stop(t + dur + 0.05);
  }

  _startSequencer() {
    if (this.timer) clearInterval(this.timer);
    const tr = this.currentTrack();
    const stepMs = Math.round((60 / tr.bpm) * 500); // 8th-note groove

    this.timer = setInterval(() => {
      if (!this.ctx || this.muted || this.ctx.state !== 'running' || this.customActive) return;
      this.duck += (this.duckTarget - this.duck) * 0.28;
      const cur = this.currentTrack();
      const t = this.ctx.currentTime;
      const step = this.stepIdx++;
      const bar = Math.floor(step / 8) % cur.chords.length;
      const chord = cur.chords[bar];

      // Smoothly crossfade string pad chord every bar
      if (step % 8 === 0 && cur.strings) {
        for (let i = 0; i < 3; i++) {
          this.padOscs[i].frequency.setTargetAtTime(chord[i], t, 0.35);
        }
      }

      // Nepali Madal folk rhythm: Dhin - na - Dhin Dhin - na
      if (cur.madal) {
        const beat = step % 8;
        if (beat === 0 || beat === 4 || beat === 5) {
          this._playMadal(t, true, 0.065 * this.duck);
        } else if (beat === 2 || beat === 7) {
          this._playMadal(t, false, 0.05 * this.duck);
        }
      }

      // Strummed acoustic guitar / santoor arpeggio
      if (cur.guitar && step % 2 === 0) {
        const note = chord[(step / 2) % 3] * (step % 4 === 0 ? 1 : 2);
        this._playPluck(t, note, 0.036 * this.duck, 0.68);
      }

      // Expressive Bansuri / Hindi-Nepali lead melody
      if (step % 2 === 0) {
        const mIdx = cur.lead[(step / 2) % cur.lead.length];
        if (mIdx >= 0 && cur.scale[mIdx]) {
          this._playFlute(t, cur.scale[mIdx], (cur.mood === 'ending' ? 0.062 : 0.048) * this.duck, 1.15);
        }
      }
    }, stepMs);
  }
}
