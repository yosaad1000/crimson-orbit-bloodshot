# Crimson Orbit — Built with Bloodshot

An 8-second, **240-frame** deterministic, audio-reactive loop built with **[Bloodshot](https://github.com/anomalyco/bloodshot)** (Anomaly's open-source code-first film studio written in **Blood**), packaged as a static showcase ready for Vercel.

## Highlights
- **Single source file:** [`source/crimson_orbit.blood`](source/crimson_orbit.blood)
- **Specs:** `960×540` @ `30 fps` · 120 BPM · D minor · Hann 180° shutter motion blur (avg 8.4× subframes)
- **Visuals:** `InkWater` fluid backdrop with 6 cyclic beat pulses, 64-segment orbital ellipses, harmonic chord triangle, 64-band FFT radial & linear audio-reactive spectra (`45–5500 Hz`), editorial typography, and `crimson_cinema` AgX halation/grain grade
- **Audio:** Synthesized in Blood via `audio.Score` (`braun_kit`, `warm_analog_sub`, `glass_fm_pluck`, `tension_riser`, and seamless `bounce_loop` folding) — mastered to `-15.5 LUFS` / `-1.7 dBFS` true peak
- **Verification:** `CLEAN (240 frames, 0 findings, 320 ms)` on Bloodshot's CPU verifier (`--lint --loop`)
- **Live `--set` variants:** [`media/default.jpg`](media/default.jpg), [`media/minimal.jpg`](media/minimal.jpg), [`media/overdrive.jpg`](media/overdrive.jpg) rendered from the same compiled binary without recompiling

## Deploy on Vercel
This is a zero-build static site configured with [`vercel.json`](vercel.json). Import this repository directly into Vercel or run `vercel --prod`.
