// The text colour panel: curated colours, a custom picker with recent colours, and the special styles' own colours.
import { test, expect } from '@playwright/test';
import { watchErrors, openStudio, openTab } from './helpers.js';

const selected = page => page.evaluate(() => { const it = sel && get(sel); return it && { st: it.st, c: it.c } });

test('plain styles show named colours, a custom picker and recent colours', async ({ page }) => {
  const errors = watchErrors(page);
  await openStudio(page);
  await openTab(page, 'txt');
  await page.locator('#tstyles [data-s=caps]').click();
  await expect(page.locator('#tcols [aria-label="Matcha"]')).toBeVisible();
  await expect(page.locator('#tcols [aria-label="Terracotta"]')).toBeVisible();
  await page.locator('#addtxt').click();
  await openTab(page, 'txt');
  // a swatch applies to the selected text straight away
  await page.locator('#tcols [aria-label="Cobalt"]').click();
  expect(await selected(page)).toEqual({ st: 'caps', c: '#1F4FD1' });
  // the custom picker too, and it lands in Recent, which survives a reload
  await page.locator('#tpick').fill('#7a3b9c');
  expect(await selected(page)).toEqual({ st: 'caps', c: '#7a3b9c' });
  await expect(page.locator('#trecent [data-c="#7a3b9c"]')).toHaveCount(1);
  await page.reload();
  await openStudio(page);
  await openTab(page, 'txt');
  await expect(page.locator('#trecent [data-c="#7a3b9c"]')).toHaveCount(1);
  // the text kept its colour (saved in localStorage)
  expect(await page.evaluate(() => Object.values(P().surf).flatMap(s => s.items).some(i => i.t === 'text' && i.c === '#7a3b9c'))).toBe(true);
  expect(errors).toEqual([]);
});

test('glitter shows its own colours, which apply at once and travel in the share link', async ({ page }) => {
  const errors = watchErrors(page);
  await openStudio(page);
  await openTab(page, 'txt');
  await page.locator('#tstyles [data-s=glit]').click();
  await expect(page.locator('#tcolh')).toHaveText('Glitter colours');
  await expect(page.locator('#tcols button')).toHaveCount(8);
  await expect(page.locator('#tmore')).toBeHidden(); // no flat colours or custom picker for glitter
  await page.locator('#addtxt').click();
  await openTab(page, 'txt');
  await page.locator('#tcols [aria-label="Holographic"]').click();
  expect(await selected(page)).toEqual({ st: 'glit', c: 'holo' });
  await expect(page.locator('#items .glit svg pattern image').first()).toHaveAttribute('href', /^data:image\/png/);
  // switching to neon gives a neon colour, and the panel shows neon's own
  await page.locator('#tstyles [data-s=neon]').click();
  expect((await selected(page)).c).toMatch(/^#/);
  await expect(page.locator('#tcolh')).toHaveText('Neon colours');
  await page.locator('#tstyles [data-s=glit]').click();
  await page.locator('#tcols [aria-label="Rose gold"]').click();
  // the share link carries the glitter colour
  const back = await page.evaluate(async () => (await unpack(await pack({ f: DB.fmt, p: P() }))).p);
  expect(Object.values(back.surf).flatMap(s => s.items).some(i => i.st === 'glit' && i.c === 'rose')).toBe(true);
  expect(errors).toEqual([]);
});

test('glitter exports as glitter (SVG, not a filled box)', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'export is the same code on every viewport');
  await openStudio(page);
  // one glitter word on a white page, then sample the exported PNG just outside the letters: it must stay white
  const corner = await page.evaluate(async () => {
    setFmt('postcard'); P().cur = 'front'; surf().bg = ['white', 'white'];
    surf().items = [{ t: 'text', st: 'glit', c: 'pink', txt: 'II', id: 1, z: 0, x: 600, y: 400, r: 0, s: 1, seed: 1 }]; render();
    const png = await snapPage(), img = new Image(); img.src = png; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const box = document.querySelector('#items .glit').getBoundingClientRect(), st = document.getElementById('stage').getBoundingClientRect(), k = img.width / 1200, sc = st.width / 1200;
    // the gap between the two I's, in the middle of the text box
    const x = ((box.left + box.width / 2) - st.left) / sc * k, y = ((box.top + box.height / 2) - st.top) / sc * k;
    return [...g.getImageData(Math.round(x), Math.round(y), 1, 1).data];
  });
  expect(corner.slice(0, 3).every(v => v > 235)).toBe(true);
});
