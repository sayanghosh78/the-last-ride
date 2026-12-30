# Recorded Motorcycle Engine Samples (Optional Upgrade)

`src/game/AudioEngine.js` automatically checks `/audio/engine/idle.m4a` at runtime.

Until real licensed/recorded motorcycle samples are placed here, the game transparently uses its upgraded **multi-harmonic Web Audio combustion fallback** (fundamental + harmonic + pulse-shaper + starter crank + exhaust pops + gear clunk + tyre scrub + positional distance falloff).

To upgrade to real recorded engine audio, place the following files in this directory:
- `starter.m4a` — Electric starter motor crank
- `ignition.m4a` — Initial engine catch / bark
- `idle.m4a` — Seamless looping idle thump (~900–1200 RPM)
- `low.m4a` — Seamless low RPM loop (~2000–3500 RPM)
- `mid.m4a` — Seamless mid RPM loop (~4000–6000 RPM)
- `high.m4a` — Seamless high RPM loop (~6500–8500 RPM)
