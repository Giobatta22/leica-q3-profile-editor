# Leica Q3 Profile Editor

A single-page web app for viewing and editing a Leica Q3 `settings.lcs` export. The file is processed in your browser and is not uploaded.

**Live site (once GitHub Pages is enabled):** https://giobatta22.github.io/leica-q3-profile-editor/

## Use
1. Camera: User Profile → Manage Profiles → Export Profiles.
2. Keep a backup of the original file.
3. Open it in the app, edit, and export `settings.lcs`.
4. Copy it to the SD card root, then User Profile → Manage Profiles → Import Profiles.

## Decoding unknown fields
Open a baseline export, change one setting per profile on the camera, export again and load it under "Decode unknown settings". Save your labels as `labels.json` and replace the file in this repository to publish them with the site.

## Safety
Importing edited files has not been tested on a camera. Change one value first and check every profile. Most field labels are unverified; each is marked with a confidence badge. The app keeps the loaded file and your labels in this browser's local storage. On a shared `github.io` account domain, other pages of the same account can read that storage.

## Test
    node test/roundtrip.js

## Credits and license
Field names and option lists are adapted from [Leica Dial & Dot](https://github.com/NikolasEisberg/Leica-Settings-App) (commit 80917b1), modified on 5 December 2026. Licensed under GPL-3.0; see `LICENSE`. No warranty. Not affiliated with Leica.
