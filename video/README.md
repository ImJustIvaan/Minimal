# Minimal intro video (not published)

`minimal-intro.mp4` — 1920×1080, 30 fps, H.264 + AAC, ~86.5 s.

Vertical 9:16 cut (`minimal-intro-9x16.mp4`, 1080x1920, ~65 s): `./build-vertical.sh` (scene-vertical.html).

Re-render: `./build.sh` (needs node + Playwright Chromium, ffmpeg, Inter font installed).
- `scene.html` – the whole animation as a deterministic, frame-addressable timeline (custom cubic-bezier easing).
- `render.js` – Playwright frame renderer. `build.sh` – parallel render + ffmpeg encode with the music.
- `assets/` – logo, Clock screenshot, Tux (+ `NOTICE.md` with sources/licences). `audio/` – CC0 music ("Earth" by holizna).

Not placed on the site or social media; awaiting approval.
