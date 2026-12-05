# BioStat XIA — how to publish

This folder is the complete BioStat XIA web app. It works offline after the first
visit, and it can be installed on Android ("Add to Home screen") or packaged for
the Google Play Store.

Contents:
- index.html — Home (landing, research design, Choose stat, History, About)
- comparative.html, descriptive.html, correlational.html, experimental.html,
  epidemiologic.html, analysis.html — the analysis flows
- privacy.html — the privacy policy (this is the link Google Play asks for)
- manifest.webmanifest, sw.js — make it installable and offline-ready
- fonts/, preact.min.js — bundled so nothing loads from other websites
- icons/ — app icons, plus play-feature-graphic-1024x500.png for the Play listing

---------------------------------------------------------------------------
## Part 1 — Put it online with GitHub Pages (free, about 15 minutes)

1. Create a free account at https://github.com. Pick your username carefully:
   your site address will be https://YOUR-USERNAME.github.io
2. Click "+" (top right) → "New repository".
   - Repository name: YOUR-USERNAME.github.io (exactly your username + .github.io)
     Using this special name puts the app at the root of the address, which the
     Play Store packaging needs later.
   - Public → Create repository.
3. On the new repository page, click "uploading an existing file".
4. Unzip this package on your computer. Open the folder, select EVERYTHING inside
   it (including the fonts and icons folders) and drag it into the upload box.
   On some computers the hidden file ".nojekyll" is not shown; that is OK.
   Click "Commit changes".
5. Go to Settings → Pages. Under "Build and deployment", choose
   "Deploy from a branch", branch "main", folder "/ (root)" → Save.
6. Wait 1–2 minutes, then open https://YOUR-USERNAME.github.io on your phone.
   - The app: https://YOUR-USERNAME.github.io/
   - Privacy policy: https://YOUR-USERNAME.github.io/privacy.html
7. On Android Chrome, tap ⋮ → "Add to Home screen" / "Install app" to test it.

To update the app later: upload the changed files to the same repository.
Then edit sw.js and change 'biostat-xia-v1.0.0' to a new number (e.g. v1.0.1)
so phones download the new version.

---------------------------------------------------------------------------
## Part 2 — Package it for Google Play (free tool, about 30 minutes)

1. Go to https://www.pwabuilder.com and enter https://YOUR-USERNAME.github.io
2. Click "Package for stores" → "Android" → "Generate package".
   - Package ID: e.g. io.github.YOUR-USERNAME.biostatxia
   - App name: BioStat XIA · Launcher name: BioStat XIA
   - Keep "Signing key: create new". Download the zip.
3. In the downloaded zip you will find:
   - an .aab file → this is what you upload to Google Play
   - a signing key + passwords file → BACK THESE UP SAFELY. You need them for
     every future update. If you lose them you cannot update the app.
   - assetlinks.json → see the next step
4. In your GitHub repository, create a folder named .well-known and upload
   assetlinks.json into it, so it opens at:
   https://YOUR-USERNAME.github.io/.well-known/assetlinks.json
   (This proves the app and the website belong to you; without it the app shows
   a browser address bar.)
5. In Google Play Console (one-time US$25 registration):
   - Create app → name BioStat XIA, default language English, App, Free.
   - Set up your app: privacy policy URL = https://YOUR-USERNAME.github.io/privacy.html
   - App access: all features available without login.
   - Ads: No ads.
   - Content rating: complete the questionnaire (Education, no violence etc.).
   - Target audience: 18 and over (college students and professionals).
   - Data safety: No data collected; no data shared.
   - Store listing: use STORE-LISTING.txt, the icons and the feature graphic.
6. Testing → Closed testing → create a track, upload the .aab, and add at least
   12 testers (their Gmail addresses). They must stay opted in for 14 days.
   Recruit 15–20 to be safe.
7. After 14 days, apply for production access in Play Console and publish.

Note: the packaging tool chooses the Android version the app targets. Use its
latest version so the app meets Google Play's current target API requirement.
