# Scraply

**Live: [tildeholmqvist.github.io/scraply](https://tildeholmqvist.github.io/scraply/)**

*your life, edited.*

A digital scrapbook studio. Pick a format, start from a template and make it yours with your own photos, die-cut stickers, patterned papers and editorial type.

## Features
- **Four formats:** book (with as many spreads as you like), folded card (front + inside), postcard (front + back) and 9:16 story
- **Templates:** 29 starting points, from birthday invites and foil-balloon stories to love letters, new baby, promotion and save the date
- **Photos:** 14 shapes and frames (starburst, blob, arch, polaroid, film strip and more) and 9 effects (duotone, halftone, riso grain, B&W)
- **AI cut-out:** remove the background from a photo in the browser, so it gets a die-cut edge
- **Stickers:** about 150 hand-drawn SVG stickers in 10 collections, with search, plus upload your own PNGs
- **Edges:** die-cut white outline or flat, per sticker or globally
- **Papers and palettes:** 75+ papers (denim, glitter, tartan, cork, crumpled paper, checkers, airmail borders…) and 18 colour palettes
- **Text:** 24 styles, editable right on the page with a click, including textured magazine cut-out letters (denim, glitter, rhinestone, plaid, chrome), foil balloon letters, glitter numbers, neon and label maker
- **Editing:** click any text to rewrite it in place, drag, rotate, resize, snap guides, arrow-key nudging, undo, pinch and rotate on touch
- **Export:** PNG, PDF and all book spreads as one PDF
- **Share link:** the layout, text and stickers are packed into the URL

## Screenshots
<!-- Add the images to /screenshots with these file names, or change the paths below. -->

| The cover | The studio |
| --- | --- |
| ![The Scraply homepage with the cut-out SCRAPLY masthead](screenshots/hero.png) | ![The studio with a book spread and the tool panel](screenshots/studio.png) |

| A finished spread | On mobile |
| --- | --- |
| ![A finished scrapbook spread with photos, stickers and torn paper](screenshots/spread.png) | ![The studio on a phone, with the tab bar at the bottom](screenshots/mobile.png) |

## Tech
Plain HTML, CSS and JavaScript, no framework and no build step.
- Stickers are inline SVG; die-cut edges and duotone effects are SVG filters
- Export uses [html-to-image](https://github.com/bubkoo/html-to-image) and [jsPDF](https://github.com/parallax/jsPDF)
- Background removal uses [@imgly/background-removal](https://github.com/imgly/background-removal-js), which runs in the browser
- Work is saved in `localStorage`

## Run locally
Open the folder in VS Code and start `index.html` with the Live Server extension.

## How I built it
Scraply is my idea, and I did the concept, art direction and design: the editorial look, the formats, the templates and how the studio should feel to use. I built it with AI as my pair programmer. I described what I wanted, reviewed and tested every change in the browser, and steered the result until it matched my vision. Claude wrote the code.
