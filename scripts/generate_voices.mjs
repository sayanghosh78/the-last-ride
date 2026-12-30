// Generates real character-specific AAC (.m4a) voice files for all Chapter 01 dialogues
// using macOS local voices (`Aman`, `Rishi`, `Tara`, `Daniel`, `Reed`, `Grandpa`, `Moira`, etc.)
// + `/usr/bin/afconvert`. Zero external API keys needed for local build!
//
// Optional studio upgrade:
//   Set ELEVENLABS_API_KEY and extend `synthLine()` to hit ElevenLabs REST API
//   for neural studio voice acting, saving directly to the same paths in manifest.json.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { MISSIONS } from '../src/game/Chapter01Data.js';

const OUT_DIR = path.resolve('public/audio/voices');
const MANIFEST_PATH = path.resolve('public/audio/manifest.json');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Distinct character voice identities (macOS installed voices!)
const VOICE_PROFILES = {
  arjun:      { voice: 'Aman',                     rate: 166, label: 'Young Indian Male (en_IN)' },
  samir:      { voice: 'Rishi',                    rate: 184, label: 'Friendly Indian Male (en_IN)' },
  maya:       { voice: 'Tara',                     rate: 166, label: 'Calm Indian Female (en_IN)' },
  rohan:      { voice: 'Daniel',                   rate: 146, label: 'Warm Mature Male (en_GB)' },
  inspector:  { voice: 'Ralph',                    rate: 152, label: 'Authoritative Mature Male' },
  tenzing:    { voice: 'Grandpa (English (UK))',   rate: 134, label: 'Elderly Calm Male (en_GB)' },
  teaSeller:  { voice: 'Rishi',                    rate: 158, label: 'Warm Local Vendor (en_IN)' },
  shopkeeper: { voice: 'Grandpa (English (UK))',   rate: 144, label: 'Elderly Shopkeeper' },
  worker:     { voice: 'Fred',                     rate: 152, label: 'Tea Estate Elder' },
  mechanic:   { voice: 'Albert',                   rate: 146, label: 'Retired Mechanic' },
  narrator:   { voice: 'Moira',                    rate: 154, label: 'Poetic Narrator (en_IE)' },
};

const manifest = {
  generatedWith: 'macOS say + afconvert (AAC .m4a)',
  voices: VOICE_PROFILES,
  lines: {},
};

let generated = 0;
let skipped = 0;

function synthLine(lineId, speaker, text) {
  const prof = VOICE_PROFILES[speaker] || VOICE_PROFILES.narrator;
  const cleanText = text
    .replace(/[“”"]/g, '')
    .replace(/…/g, ', ')
    .replace(/—/g, ', ')
    .replace(/’/g, "'")
    .trim();

  const aiffPath = path.join(OUT_DIR, `${lineId}.aiff`);
  const m4aPath = path.join(OUT_DIR, `${lineId}.m4a`);
  const url = `/audio/voices/${lineId}.m4a`;

  if (fs.existsSync(m4aPath) && fs.statSync(m4aPath).size > 800) {
    manifest.lines[lineId] = { url, speaker, voice: prof.voice, text };
    skipped++;
    return;
  }

  try {
    execFileSync('say', ['-v', prof.voice, '-r', String(prof.rate), '-o', aiffPath, cleanText]);
    execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', aiffPath, m4aPath]);
    fs.unlinkSync(aiffPath);
    manifest.lines[lineId] = { url, speaker, voice: prof.voice, text };
    generated++;
  } catch (err) {
    console.warn(`Failed ${lineId} (${prof.voice}):`, err.message);
    if (fs.existsSync(aiffPath)) fs.unlinkSync(aiffPath);
  }
}

for (const m of MISSIONS) {
  for (const phase of ['openingDialogue', 'midDialogue', 'completeDialogue']) {
    const arr = m[phase] || [];
    arr.forEach((ln, idx) => {
      const lineId = `${m.id}_${phase.replace('Dialogue', '')}_${idx}`;
      synthLine(lineId, ln.speaker, ln.text);
    });
  }
}

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log(`Voice generation complete: ${generated} created, ${skipped} cached, ${Object.keys(manifest.lines).length} total lines.`);
