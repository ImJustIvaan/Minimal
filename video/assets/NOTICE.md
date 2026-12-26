# Asset notices

- `minimal-logo.png` – the Minimal brand logo, copied unchanged from `/logo.png` in this repository.
- `minimal-clock-screenshot.png` – a real screenshot of Minimal Clock supplied by the owner in this session
  (not from this repository's history). Only the phone status bar was cropped off. It is the only real
  Minimal Clock screenshot available; no other app screenshots or app icons exist in this repo.
- `Tux.svg` – Tux the penguin. Authors: Larry Ewing, Simon Budig, Garrett LeSage.
  Source: https://commons.wikimedia.org/wiki/File:Tux.svg  
  Terms (from that page): "The copyright holder of this file allows anyone to use it for any purpose, provided that
  the copyright holder is properly attributed. Redistribution, derivative work, commercial use, and all other use is
  permitted. Attribution: Larry Ewing (lewing@isc.tamu.edu) and The GIMP." Simon Budig's README: "redistribution is
  free but has to include this README/Copyright notice" (these drawings are copyrighted by Larry Ewing and Simon Budig).
  Tux is not owned by The Linux Foundation (https://www.linuxfoundation.org/legal/the-linux-mark).
- `../audio/Earth_holizna_CC0.mp3` – "Earth" (track 03 of the "Happy Pop Electronic" pack) by holizna, ~103 BPM.
  Source: https://opengameart.org/content/happy-pop-electronic-collection (uploaded by the author, user `holizna`; file
  `03_holiznacc0_-_earth.mp3`).
  Licence: CC0 (public domain dedication, https://creativecommons.org/publicdomain/zero/1.0/); the page states
  "This music is public domain Cc0, so use it how you want!" No attribution is required (credit given here anyway).
  Replaces the earlier "Gymnopédie No. 1" track, which is no longer used or included.
- Fonts: Instrument Serif (`/fonts/instrument-serif-latin.woff2`, SIL Open Font License) and Inter (SIL Open Font License).

# v3 additions

## App logos (real files from the owner's own repos)
- `v3/minimal-mail-icon.png` – Minimal Mail app icon. Source: repo `ImJustIvaan/Minimal-Mail`, `mobile/assets/icon.png`
  (identical file at `web/public/icon.png` and `desktop/build/icon.png`). Only change: the white area outside the icon's
  rounded square was made transparent. Untouched copy: `v3/minimal-mail-icon-original.png`.
- `v3/minimal-notes-icon.png` – Minimal Notes app icon. Source: repo `ImJustIvaan/Minimal-Notes`,
  `apple/Resources/Assets.xcassets/AppIcon.appiconset/icon-1024.png` (same artwork is served at
  https://notes.gominimal.app/icon-512.png). Only resized; the rounded corners are applied on screen like iOS does.

## Apple (iPhone / iPad / Mac / App Store)
- `v3/app-store-badge-black-en-us.svg` – official "Download on the App Store" badge from Apple's marketing tools
  (https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us), unmodified, no symbols added.
  Guidelines: https://developer.apple.com/app-store/marketing/guidelines/
- `v3/iphone.png`, `v3/ipad.png`, `v3/mac.png` – Apple product bezels (iPhone 17 Pro Deep Blue, iPad Air 11" M4 Blue,
  MacBook Air M5 13" Midnight) from https://developer.apple.com/design/resources/ (Product Bezels), used per Apple's
  Marketing Resources and Identity Guidelines and the "Apple Design Resources" licence shipped inside each download.
  Screens: iPhone = real Minimal Clock app screenshot; iPad and Mac = captures of the Minimal Clock *web app*
  (https://clock.gominimal.app). Bezels are shown as supplied (no tilt, blur or shadow), one Apple device per slide.
  Apple trademark rule followed: no ®/™ symbols for material distributed outside the U.S.; credit line used instead.

## Android
- `v3/android-robot-head.svg` – Android robot from https://developer.android.com/distribute/marketing-tools/brand-guidelines.
  Licence: Creative Commons 3.0 Attribution; the required attribution line is in the credits. "Android™" carries ™ on first use.

## Social logos (official brand resources, unmodified)
- `v3/x-logo-black.png` – X logo pack, https://about.x.com/en/who-we-are/brand-toolkit (follows X Trademark Guidelines).
- `v3/instagram-glyph-gradient.svg` – Instagram brand asset pack, https://www.meta.com/brand/resources/instagram/instagram-brand/
  (shown only as a general "Follow us on" call to action; broadcast/large-print uses would need Meta's permission).
- `v3/youtube-logo.png` – YouTube core logo (full colour), https://brand.youtube/youtube-logo.

## Other
- Windows: no logo is used — Microsoft's guidelines require a licence for logos; only the word "Windows" appears.
- `v3/clock-web-desktop.png` – capture of https://clock.gominimal.app (the owner's own site).
- `v3/qr-clock-download.png` → https://clock.gominimal.app/download ; `v3/qr-gominimal.png` → https://gominimal.app
  (generated locally with python `qrcode`; decoded back to the exact URLs with OpenCV, also from the rendered video frames).

## Thumbnail / cover
- `thumbnail.png` (1280x720) and `cover-9x16.png` (1080x1920) are made by `video/make-thumbnail.js` from `video/thumbnail.html`.
  They use the Minimal brand logo (`assets/minimal-logo.png`) plus three generic clock / mail / notes line icons drawn
  as simple inline SVG shapes in `thumbnail.html` (original artwork, no icon set, no third-party licence). The thumbnail no longer
  contains Tux or any Minimal Clock/Mail/Notes app logo or favicon.
