export const LIVERIES = [
  {
    id: 'copper',
    name: 'Mystic Copper',
    hex: '#b0512a',
    accent: '#ecc596',
    seat: '#5f351d',
    rim: '#1f2328',
  },
  {
    id: 'white',
    name: 'Moonstone White',
    hex: '#dfdace',
    accent: '#8a6240',
    seat: '#472a19',
    rim: '#232629',
  },
  {
    id: 'red',
    name: 'Jasper Red',
    hex: '#921f25',
    accent: '#dab684',
    seat: '#3e2518',
    rim: '#1e2124',
  },
];

export const CHARACTERS = {
  aarav: {
    name: 'Aarav',
    role: 'Grandson · Rider',
    color: '#d98a4e',
    initials: 'A',
  },
  pema: {
    name: 'Pema Didi',
    role: 'Batasia Tea Stall',
    color: '#d45a5a',
    initials: 'P',
  },
  lama: {
    name: 'Lama Dorje',
    role: 'Ghoom Monastery',
    color: '#e0a938',
    initials: 'L',
  },
  maya: {
    name: 'Maya',
    role: 'Happy Valley Tea Estate',
    color: '#5fa36f',
    initials: 'M',
  },
  bikram: {
    name: 'Bikram',
    role: 'Chowrasta Mechanic',
    color: '#c4834b',
    initials: 'B',
  },
  subba: {
    name: 'Mr. Subba',
    role: 'Tiger Hill Observatory',
    color: '#7da1c4',
    initials: 'S',
  },
};

export const MOODS = {
  dawn: {
    id: 'dawn',
    label: 'Dawn Mist · 9°C',
    zenithColor: '#253c5d',
    horizonColor: '#eba980',
    sunColor: '#ffd4a3',
    sunGlow: '#ff9c61',
    sunDir: [0.68, 0.24, -0.69],
    sunIntensity: 2.35,
    ambientColor: '#7e98ba',
    ambientIntensity: 0.78,
    hemiSky: '#afc0de',
    hemiGround: '#3d4536',
    hemiIntensity: 0.95,
    fogColor: '#cca99d',
    fogDensity: 0.0042,
    cloudColor: '#f5d9ca',
    rain: 0.0,
    exposure: 1.06,
    snowTint: '#ffe6d2',
    headlightOn: true,
    musicMode: 'dawn',
  },
  mist: {
    id: 'mist',
    label: 'Monsoon Mist · 7°C',
    zenithColor: '#3a4e56',
    horizonColor: '#9cb0b1',
    sunColor: '#d7e2e0',
    sunGlow: '#b9cccb',
    sunDir: [0.35, 0.52, -0.78],
    sunIntensity: 1.5,
    ambientColor: '#748a8e',
    ambientIntensity: 0.94,
    hemiSky: '#abc0c2',
    hemiGround: '#2f3d32',
    hemiIntensity: 1.05,
    fogColor: '#97abad',
    fogDensity: 0.0078,
    cloudColor: '#d2dfde',
    rain: 1.0,
    exposure: 1.04,
    snowTint: '#d6e3e6',
    headlightOn: true,
    musicMode: 'mist',
  },
  midday: {
    id: 'midday',
    label: 'Clearing Sky · 13°C',
    zenithColor: '#2a5a8a',
    horizonColor: '#c9d7de',
    sunColor: '#fff2d8',
    sunGlow: '#ffdca8',
    sunDir: [0.12, 0.76, -0.64],
    sunIntensity: 2.65,
    ambientColor: '#8ea8bd',
    ambientIntensity: 0.85,
    hemiSky: '#cfe0ee',
    hemiGround: '#3e4f39',
    hemiIntensity: 1.02,
    fogColor: '#becbd0',
    fogDensity: 0.003,
    cloudColor: '#f2f5f5',
    rain: 0.0,
    exposure: 1.03,
    snowTint: '#f5f4f0',
    headlightOn: false,
    musicMode: 'dawn',
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour · 8°C',
    zenithColor: '#1f2c4e',
    horizonColor: '#f0864c',
    sunColor: '#ffb56c',
    sunGlow: '#ff6f42',
    sunDir: [-0.52, 0.16, -0.84],
    sunIntensity: 2.85,
    ambientColor: '#906e7c',
    ambientIntensity: 0.7,
    hemiSky: '#e8a280',
    hemiGround: '#322b2e',
    hemiIntensity: 0.88,
    fogColor: '#c9886b',
    fogDensity: 0.0035,
    cloudColor: '#ffc296',
    rain: 0.0,
    exposure: 1.08,
    snowTint: '#ffb997',
    headlightOn: true,
    musicMode: 'golden',
  },
  dusk: {
    id: 'dusk',
    label: 'Alpenglow Dusk · 4°C',
    zenithColor: '#121830',
    horizonColor: '#c95c50',
    sunColor: '#ff8a5c',
    sunGlow: '#ff5238',
    sunDir: [-0.62, 0.06, -0.78],
    sunIntensity: 1.9,
    ambientColor: '#564c6b',
    ambientIntensity: 0.62,
    hemiSky: '#986b7d',
    hemiGround: '#1e1c24',
    hemiIntensity: 0.78,
    fogColor: '#6d4b57',
    fogDensity: 0.0044,
    cloudColor: '#d9897d',
    rain: 0.0,
    exposure: 1.08,
    snowTint: '#ff9688',
    headlightOn: true,
    musicMode: 'golden',
  },
};

// Single seamless ~3-hour continuous Story Mode spanning 6 Darjeeling zones
export const STORY_JOURNEY = {
  id: 'full-story',
  code: 'FULL STORY MODE',
  title: 'The Last Letter to Kanchenjunga',
  durationLabel: '~3 HR FULL JOURNEY',
  location: 'Batasia Loop → Ghoom → Happy Valley → Chowrasta → Hill Cart Rd → Tiger Hill',
  elevation: '2,120 m → 2,590 m',
  length: 8400, // 8.4 km continuous scenic mountain road with checkpoints & exploration
  roadWidth: 8.8,
  trafficCount: 16,
  seed: 2026,
  totalPostcards: 12,
  zones: [
    { at: 0.0,  name: 'Batasia Loop',           elev: '2,120 m', mood: 'dawn',   bikeHint: 'jawa', note: 'Dawn Whistle of the Toy Train' },
    { at: 0.17, name: 'Ghoom Monastery',        elev: '2,258 m', mood: 'mist',   bikeHint: 'jawa', note: 'Butter Lamps & Prayer Wheels' },
    { at: 0.34, name: 'Happy Valley Tea Estate', elev: '2,040 m', mood: 'mist',  bikeHint: 'mtb',  note: 'Rain Over Emerald Terraces' },
    { at: 0.54, name: 'Chowrasta Mall Road',    elev: '2,140 m', mood: 'midday', bikeHint: 'jawa', note: 'Echoes of the Old Bazaar' },
    { at: 0.72, name: 'Hill Cart Switchbacks',  elev: '2,360 m', mood: 'golden', bikeHint: 'jawa', note: 'Copper Light on Kanchenjunga' },
    { at: 0.87, name: 'Tiger Hill Ridge',       elev: '2,590 m', mood: 'dusk',   bikeHint: 'jawa', note: 'The Last Letter at Sunset' },
  ],
  openingLine: {
    speaker: 'aarav',
    text: "Five years away, and Darjeeling still smells of pine smoke and wet slate. Dada's wax-sealed letter has to reach Tiger Hill before the last light leaves Kanchenjunga.",
  },
  // Rich continuous narrative beats paced across the full single chapter
  beats: [
    { at: 0.015, speaker: 'pema',   duration: 7.0, text: "Aarav? Tenzing Dada's boy! Take hot masala chai before you climb—listen to that toy train whistle echoing across Batasia Loop." },
    { at: 0.06,  speaker: 'aarav',  duration: 6.4, text: "The Jawa 42 Bobber settles right into the hairpins. Look at those Lung Ta prayer flags whipping hard against the dawn." },
    { at: 0.11,  speaker: 'pema',   duration: 6.0, text: "Watch the outer bend—last night's drizzle loosened a few slate boulders! Honk your horn if mountain goats wander onto the edge." },
    { at: 0.17,  speaker: 'lama',   duration: 6.8, text: "Welcome to Ghoom, young traveler. The morning butter lamps are warm. Let me read the first line stamped beneath Tenzing's wax seal…" },
    { at: 0.22,  speaker: 'lama',   duration: 7.2, text: "'When the bell tolls through the fog, follow the green terraces where my brother first planted tea.' Monsoon mist is thickening ahead—ride with calm hands." },
    { at: 0.28,  speaker: 'aarav',  duration: 6.4, text: "Raindrops streaking off the visor. You can press B anytime if you want to take the narrow tea-garden stretches on the Trail MTB." },
    { at: 0.34,  speaker: 'maya',   duration: 7.0, text: "Aarav! Happy Valley got soaked overnight. Watch for slick mud puddles, fallen pine logs, and wet slate rocks across the tea terraces." },
    { at: 0.40,  speaker: 'aarav',  duration: 6.2, text: "Smells like crushed tea leaves and wet cedar. Every ridge holds another piece of Dada's story." },
    { at: 0.46,  speaker: 'maya',   duration: 7.2, text: "In '68, the hillside gave way below Observatory Hill. Tenzing didn't just drive the DHR locomotive—he carried lantern warnings straight through the storm." },
    { at: 0.52,  speaker: 'maya',   duration: 6.4, text: "The rain's breaking above Chowrasta! Look up—there's blue sky opening behind the ridge." },
    { at: 0.57,  speaker: 'bikram', duration: 6.8, text: "Ey, Aarav! Pull smooth past Mall Road—road crews left striped barricades and fresh speed breakers near the old clock tower bend." },
    { at: 0.63,  speaker: 'aarav',  duration: 6.0, text: "The bike feels alive on dry slate now. Every postcard I pick up has another handwriting note from Dada's railway logbook." },
    { at: 0.68,  speaker: 'bikram', duration: 6.4, text: "You're hitting Hill Cart Road next. Steep climb, clean asphalt, and golden hour is rolling in early across the valley!" },
    { at: 0.74,  speaker: 'subba',  duration: 6.8, text: "Aarav—can you hear me over those twin exhausts? This is Mr. Subba up at Tiger Hill. Kanchenjunga just caught first copper light!" },
    { at: 0.79,  speaker: 'aarav',  duration: 6.2, text: "Never seen the mountains glow like that… rose gold over a sea of clouds. Twin pipes singing off the cliff wall." },
    { at: 0.85,  speaker: 'subba',  duration: 6.8, text: "Mind the evening Sumo taxis coming down fast with market crates! Watch the hairpin landslide markers above 2,400 metres." },
    { at: 0.90,  speaker: 'aarav',  duration: 6.0, text: "Alpenglow dusk settling across the Five Treasures. The observatory dome lanterns are glowing right up ahead." },
    { at: 0.95,  speaker: 'subba',  duration: 6.4, text: "Bring it home, Aarav. Your grandfather waited forty winters for this letter to reach the ridge." },
  ],
  epilogue: {
    speaker: 'subba',
    text: "Tenzing sealed this the morning the skies cleared after the great rains: 'Tell my grandson the mountains don't keep us small—they teach us how wide the world can be. Come back whenever the city makes you forget the sound of wind in the pines.' Look up, Aarav. Kanchenjunga is glowing for both of you.",
  },
};

export function sampleMoodBlend(progress, moodA, moodB, t) {
  const mixColor = (a, b) => {
    const ca = parseInt(a.slice(1), 16);
    const cb = parseInt(b.slice(1), 16);
    const r = Math.round(((ca >> 16) & 255) * (1 - t) + ((cb >> 16) & 255) * t);
    const g = Math.round(((ca >> 8) & 255) * (1 - t) + ((cb >> 8) & 255) * t);
    const bl = Math.round((ca & 255) * (1 - t) + (cb & 255) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  };
  const lerp = (a, b) => a + (b - a) * t;
  return {
    id: t < 0.5 ? moodA.id : moodB.id,
    label: t < 0.5 ? moodA.label : moodB.label,
    zenithColor: mixColor(moodA.zenithColor, moodB.zenithColor),
    horizonColor: mixColor(moodA.horizonColor, moodB.horizonColor),
    sunColor: mixColor(moodA.sunColor, moodB.sunColor),
    sunGlow: mixColor(moodA.sunGlow, moodB.sunGlow),
    sunDir: [
      lerp(moodA.sunDir[0], moodB.sunDir[0]),
      lerp(moodA.sunDir[1], moodB.sunDir[1]),
      lerp(moodA.sunDir[2], moodB.sunDir[2]),
    ],
    sunIntensity: lerp(moodA.sunIntensity, moodB.sunIntensity),
    ambientColor: mixColor(moodA.ambientColor, moodB.ambientColor),
    ambientIntensity: lerp(moodA.ambientIntensity, moodB.ambientIntensity),
    hemiSky: mixColor(moodA.hemiSky, moodB.hemiSky),
    hemiGround: mixColor(moodA.hemiGround, moodB.hemiGround),
    hemiIntensity: lerp(moodA.hemiIntensity, moodB.hemiIntensity),
    fogColor: mixColor(moodA.fogColor, moodB.fogColor),
    fogDensity: lerp(moodA.fogDensity, moodB.fogDensity),
    cloudColor: mixColor(moodA.cloudColor, moodB.cloudColor),
    rain: lerp(moodA.rain, moodB.rain),
    exposure: lerp(moodA.exposure, moodB.exposure),
    snowTint: mixColor(moodA.snowTint, moodB.snowTint),
    headlightOn: moodA.headlightOn || moodB.headlightOn,
    musicMode: t < 0.5 ? moodA.musicMode : moodB.musicMode,
  };
}

export function getZoneStateAtProgress(progress) {
  const zones = STORY_JOURNEY.zones;
  let idx = 0;
  for (let i = 0; i < zones.length; i++) {
    if (progress >= zones[i].at) idx = i;
  }
  const cur = zones[idx];
  const next = zones[Math.min(zones.length - 1, idx + 1)];
  const span = Math.max(0.001, next.at - cur.at);
  const localT = idx === zones.length - 1 ? 0 : Math.min(1, Math.max(0, (progress - cur.at) / span));
  return {
    zoneIndex: idx,
    zone: cur,
    mood: sampleMoodBlend(progress, MOODS[cur.mood], MOODS[next.mood], localT),
  };
}
