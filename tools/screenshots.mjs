// Makes the app screenshots in assets/screenshots/ (shown in the richer install dialog, listed in manifest.webmanifest).
// Run with the test server up (npm start): node tools/screenshots.mjs
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const url = process.env.URL || 'http://127.0.0.1:4173/';
const shots = [
  // desktop: the studio with the first book template, 1280×800
  { file: 'studio-wide.png', fmt: null, ctx: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 } },
  // phone: a 9:16 story, 750×1334
  { file: 'studio-mobile.png', fmt: 'story', ctx: { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
];
const b = await chromium.launch();
for (const s of shots) {
  const ctx = await b.newContext({ ...s.ctx, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'load' });
  if (s.fmt) await p.locator(`.fm[data-fmt=${s.fmt}] .fm-open`).click();
  else await p.locator('#studio').scrollIntoViewIfNeeded();
  await p.locator('#items .it').first().waitFor({ state: 'attached' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(3000);   // die-cut stickers and typefaces settle
  await p.evaluate(fmt => {
    // the studio's top edge, or a little above the page itself, but never the white section above the studio
    const top = document.getElementById('studio').getBoundingClientRect().top, page = document.querySelector('#items').parentElement.getBoundingClientRect().top;
    document.documentElement.style.scrollBehavior = 'auto';
    scrollTo(0, scrollY + Math.ceil(fmt ? Math.max(top + 2, page - 64) : top));
    for (const id of ['toast', 'pwa']) document.getElementById(id).hidden = true;
    document.querySelector('nav').style.visibility = 'hidden';   // the sticky top bar peeks in as a white line
  }, s.fmt);
  await p.waitForTimeout(800);
  await p.screenshot({ path: fileURLToPath(new URL(`../assets/screenshots/${s.file}`, import.meta.url)) });
  await ctx.close();
}
await b.close();
