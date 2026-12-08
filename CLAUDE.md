# Scraply – notes for Claude

Scraply ("your life, edited.") is a digital scrapbook studio and Tilde Holmqvist's portfolio project. Tilde owns the ideas and art direction; Claude writes the code. Talk to her in Swedish, keep the site itself in English.

## Stack
Plain HTML, CSS and JavaScript. No framework and no build step. Run it with VS Code Live Server and deploy it on GitHub Pages.
- `index.html`: the markup, plus hidden SVG filter defs (die-cut edge `#diecut`, duotone `#duo-*`)
- `style.css`: all styles. Theme colours are in `:root`, and the studio section uses dark variables.
- `app.js`: all logic. Search for the section comments `/* ===== ... ===== */`.

## Key concepts in app.js
- `FMT`: the formats (book, card, postcard, story) and their surfaces and pixel sizes
- `TPL`: the templates per format. Each item is shorthand:
  - `['s', stickerKey, x, y, rot, scale]`
  - `['t', style, text, colour, x, y, rot, scale]`
  - `['p', frame, w, h, x, y, rot, scale, fx]`
  - `['x', paperKey, w, h, x, y, rot, shape]`
- `STK` via `S_(key, category, tags, width, svg)`: around 160 inline SVG stickers. `FLAT` lists stickers that have no die-cut edge by default.
- `BG`: paper and backgrounds as `[name, cssBackground]`. In multi-layer backgrounds, put the colour in the last layer.
- `TSTY`: text styles, each with a matching CSS class. `rx`, `rm` and `rn` are cut-out letters rendered per letter in `inner()`.
- `PALS`: colour palettes. `FRAMES` and `FX`: photo frames and effects.
- State: `DB` is saved in localStorage under `KEY`. Bump `KEY` when templates change so they reload.
- Hero: the SCRAPLY cut-out letters get a random mix on every load (`HF` fonts, `HC` colour pairs).

## Working agreements
- Keep the look editorial and grown-up (aimed at women aged 25–35), not childish. Scrapbook means layered photos, torn paper and tape.
- Keep templates calm but layered, with at least one photo frame each.
- Test in the browser after changes, and check the console for errors.
- Export (html-to-image and jsPDF) and the AI cut-out (@imgly/background-removal, with a MediaPipe fallback) load from CDNs at runtime.

## Ideas for later
- PWA (manifest, service worker, icon)
- Capacitor app for the App Store and Google Play
- Premium tier: Supabase for accounts and storage, Lemon Squeezy or Paddle for payments
