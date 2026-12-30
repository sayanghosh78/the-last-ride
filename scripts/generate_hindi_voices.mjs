// Generates REAL native Hindi (.m4a) voice files for THE LAST RIDE — Chapter 01
// using macOS local Hindi voice (`Lekha (Hindi (India))`) + `/usr/bin/afconvert`.
//
// HONESTY NOTE:
// macOS ships only ONE native Hindi voice (`Lekha (hi_IN)`). We apply distinct
// per-character playbackRate / EQ formant profiles inside VoiceSystem.js so
// Arjun, Samir, Maya, Rohan, Inspector, Tenzing, and NPCs sound distinct in-game.
//
// For multi-actor studio human Hindi voices (distinct real male/female actors,
// laughter, breathing), plug in ELEVENLABS_API_KEY or Azure Speech
// (`hi-IN-MadhurNeural` / `hi-IN-SwaraNeural`) and save to the same paths.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { HINDI_DIALOGUES } from '../src/game/HindiStoryData.js';

const OUT_DIR = path.resolve('public/audio/voices_hi');
const MANIFEST_PATH = path.resolve('public/audio/manifest_hi.json');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Distinct speech pacing & Web Audio EQ/pitch differentiation profiles
const CHAR_PROFILES = {
  arjun:     { rate: 162, playbackRate: 0.90, filterFreq: 1900, gain: 1.0,  label: 'Young Indian Male (Hindi)' },
  samir:     { rate: 184, playbackRate: 0.96, filterFreq: 2500, gain: 1.02, label: 'Energetic Young Male (Hindi)' },
  maya:      { rate: 168, playbackRate: 1.04, filterFreq: 3200, gain: 0.98, label: 'Calm Young Female (Hindi)' },
  rohan:     { rate: 144, playbackRate: 0.80, filterFreq: 1450, gain: 1.05, label: 'Warm Mature Male (Hindi)' },
  inspector: { rate: 150, playbackRate: 0.78, filterFreq: 1350, gain: 1.05, label: 'Authoritative Male (Hindi)' },
  tenzing:   { rate: 130, playbackRate: 0.75, filterFreq: 1250, gain: 1.05, label: 'Elderly Thoughtful Male (Hindi)' },
  teaSeller: { rate: 158, playbackRate: 0.88, filterFreq: 2000, gain: 1.0,  label: 'Roadside Tea Vendor (Hindi)' },
  shopkeeper:{ rate: 140, playbackRate: 0.79, filterFreq: 1400, gain: 1.0,  label: 'Elderly Shopkeeper (Hindi)' },
  worker:    { rate: 146, playbackRate: 0.82, filterFreq: 1500, gain: 1.0,  label: 'Estate Worker (Hindi)' },
  mechanic:  { rate: 152, playbackRate: 0.84, filterFreq: 1600, gain: 1.0,  label: 'Retired Mechanic (Hindi)' },
  narrator:  { rate: 152, playbackRate: 0.94, filterFreq: 2200, gain: 0.92, label: 'Poetic Narrator (Hindi)' },
};

const manifest = {
  language: 'hi-IN',
  generatedWith: 'macOS Lekha (hi_IN) + afconvert (AAC .m4a) + per-character Web Audio formant profiles',
  note: 'For separate human male/female Hindi actors, configure ELEVENLABS_API_KEY or Azure hi-IN neural TTS.',
  profiles: CHAR_PROFILES,
  lines: {},
};

let created = 0;
let cached = 0;

for (const [key, lines] of Object.entries(HINDI_DIALOGUES)) {
  lines.forEach((ln, idx) => {
    const lineId = `${key}_${idx}`;
    const aiff = path.join(OUT_DIR, `${lineId}.aiff`);
    const m4a = path.join(OUT_DIR, `${lineId}.m4a`);
    const url = `/audio/voices_hi/${lineId}.m4a`;
    const prof = CHAR_PROFILES[ln.speaker] || CHAR_PROFILES.narrator;

    if (fs.existsSync(m4a) && fs.statSync(m4a).size > 2500) {
      manifest.lines[lineId] = { url, speaker: ln.speaker, hi: ln.hi, en: ln.en, profile: prof };
      cached++;
      return;
    }

    try {
      execFileSync('say', ['-v', 'Lekha', '-r', String(prof.rate), '-o', aiff, ln.hi]);
      execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', aiff, m4a]);
      fs.unlinkSync(aiff);
      manifest.lines[lineId] = { url, speaker: ln.speaker, hi: ln.hi, en: ln.en, profile: prof };
      created++;
    } catch (err) {
      console.warn(`Failed ${lineId}:`, err.message);
      if (fs.existsSync(aiff)) fs.unlinkSync(aiff);
    }
  });
}

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log(`Hindi voice generation complete: ${created} created, ${cached} cached, ${Object.keys(manifest.lines).length} total Hindi lines.`);
