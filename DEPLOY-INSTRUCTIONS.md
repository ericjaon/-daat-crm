# Deploy DAAT Blueprint™ CRM as a Mobile App
## GitHub Pages → Install on iPhone & Android

---

## Files to upload (all 5 must stay together in the same folder)

```
daat-blueprint-dashboard.html
manifest.json
sw.js
icon-192.png
icon-512.png
```

---

## Step 1 — Create a free GitHub account
Go to https://github.com and sign up (free).

---

## Step 2 — Create a new repository
1. Click the **+** button (top right) → **New repository**
2. Name it: `daat-crm` (or anything you want)
3. Set to **Public**
4. Click **Create repository**

---

## Step 3 — Upload your files
1. On the repo page, click **Add file → Upload files**
2. Drag all 5 files into the upload box
3. Click **Commit changes**

---

## Step 4 — Enable GitHub Pages
1. Go to **Settings** (tab at top of the repo)
2. Scroll down to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Set branch to **main**, folder to **/ (root)**
5. Click **Save**
6. Wait ~60 seconds, then refresh — you'll see your live URL:
   `https://YOUR-USERNAME.github.io/daat-crm/daat-blueprint-dashboard.html`

---

## Step 5 — Install on Android (Chrome)
1. Open Chrome on your Android phone
2. Go to your GitHub Pages URL
3. Chrome will show a banner: **"Add DAAT Blueprint™ to Home Screen"**
4. Tap **Install** — it appears on your home screen like a native app
5. Works fully offline after first load

---

## Step 6 — Install on iPhone (Safari)
PWAs install via Safari on iOS (Chrome on iOS cannot install PWAs):
1. Open **Safari** on your iPhone
2. Go to your GitHub Pages URL
3. Tap the **Share** button (box with arrow, bottom center)
4. Scroll down and tap **Add to Home Screen**
5. Tap **Add** — the DAAT Blueprint icon appears on your home screen

---

## Notes
- Your data is stored on-device (localStorage) — private, no server needed
- App works offline after first visit
- To submit to Google Play Store, use https://pwabuilder.com with your GitHub Pages URL
- Free to host on GitHub Pages (unlimited for public repos)
