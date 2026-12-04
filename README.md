# Making, Right.

A small, offline-friendly web app that helps you choose FDM print settings and make informed adjustments after a diagnostic print. This folder is the installable Progressive Web App (PWA).

Current version: 2.2.0

## Host it (GitHub Pages or any static host)

Copy **the contents of this folder** (not necessarily the parent project) onto a static host:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`
- `.nojekyll` (tells GitHub Pages not to run Jekyll)

On GitHub Pages you can put these files at the repository root, in a `docs/` folder, or under a subpath such as `/print-tuner/`. Then enable Pages in the repository settings.

The manifest uses relative `start_url` and `scope` (`./`), so the app works at the domain root or under a subpath like `https://you.github.io/print-tuner/`.

Serve the site over HTTPS (GitHub Pages does this for you). A service worker will not register on a plain `file://` page.

## Install on your phone

1. Open the hosted URL on your phone.
2. **iPhone:** In Safari, tap the Share button, then tap **Add to Home Screen**.
3. **Android:** In Chrome, tap the menu (three dots), then tap **Install app**.

After that, Making, Right. opens in its own window from the Home Screen and can be used offline.

## Your data and updates

Profiles, history and diagnostic photos live in this browser’s `localStorage` and IndexedDB on this origin. They are not stored in the service-worker cache, so they survive app updates. They stay on the device; nothing is uploaded.

When a new version is published, the app shows **Update available, tap to refresh**, or applies the update the next time you open it.

Clearing the site’s data in the browser will delete your profiles and photos. Use **Export with photos** in the Profile tab if you want a backup.

## Rebuild from source

`src/` in the parent project is the source of truth. From that project root:

```sh
./build.sh
```

That refreshes this `pwa/` folder and also writes a single-file `print-tuner.html` you can open directly. The single file is useful as a backup copy, but it cannot be installed as a PWA and will not work offline through a service worker.
