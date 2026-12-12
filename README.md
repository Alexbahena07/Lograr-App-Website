# Lograr website

The website for Lograr, the crew app for lifters, served by GitHub Pages; lograr.live points here once its custom domain is set in Settings → Pages (that adds a `CNAME` file). Lograr is app only: its API is https://api.lograr.live on Vercel, from the app repo.

It is static with no build step: `index.html` (the landing page), `privacy.html`, `terms.html` and `delete-account.html` (linked from the App Store and Google Play, styled by `css/legal.css`), plus the icons in `icons/`. Fonts load from Google Fonts. The Kilo drawings are SVG files in `icons/kilo/`, copied from the app repo.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

GitHub Pages serves the `main` branch at lograr.live. Keep the legal pages at the same paths: the store listings point at them. `sw.js` is not part of the site: it clears the old web app's offline cache from browsers that installed it at lograr.live.

The privacy policy and terms are copies of the app repo's `privacy.html` and `terms.html`. When those change, copy the text here too.

## Store links

Paste the TestFlight public link (`https://testflight.apple.com/join/…`) and the Play testing opt-in link into `window.LOGRAR_LINKS` at the top of `index.html`. iPhones and Android phones get their own as the main button, and computers get both. While both are empty, the button reads "Coming soon to iPhone and Android".

## Media

`media/screens/` holds WebP copies of the store screenshots and `media/lograr-trailer.webm` is the 30 s trailer, both from the app repo's `appstore/` folder. `icons/kilo/` is copied from the app repo's `icons/kilo/`.
