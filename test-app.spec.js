const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

// Tiny 1x1 valid PNG in base64 for testing image tools without needing external files
const TEST_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC';

test('Media & PDF Toolkit Pro - Smoke & Tool Tests', async ({ page }) => {
  const errors = [];
  page.on('pageerror', err => errors.push(`PAGEERROR: ${err.message}`));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(`CONSOLE ERROR: ${msg.text()}`);
  });

  // Load index.html (used on GitHub/Electron) or fallback to pdf-toolkit.html
  const indexHtml = path.resolve(__dirname, 'index.html');
  const filePath = fs.existsSync(indexHtml) ? indexHtml : path.resolve(__dirname, 'pdf-toolkit.html');
  await page.goto(`file://${filePath}`);

  // 1. Check Splash Screen appears and fades out
  const splash = page.locator('#splash-screen');
  await expect(splash).toBeVisible();
  await page.waitForTimeout(1800);
  await expect(splash).toHaveCount(0);

  // 2. Click through every sidebar tab and verify no errors
  const tabs = [
    'editor', 'media-split', 'video-audio', 'video-extract', 'gif-tools',
    'img-edit', 'img-recolor', 'img-merge',
    'pdf-merge', 'pdf-split', 'pdf-img', 'img-pdf',
    'pdf-number', 'pdf-watermark', 'pdf-text', 'pdf-sign', 'pdf-protect'
  ];
  for (const tab of tabs) {
    await page.click(`button[data-tab="${tab}"]`);
    await expect(page.locator(`#tab-${tab}`)).toBeVisible();
  }

  // 3. Test Modifica Immagine (Image Edit)
  await page.click('button[data-tab="img-edit"]');
  const pngBuffer = Buffer.from(TEST_PNG_BASE64, 'base64');
  await page.setInputFiles('#iedit-input', {
    name: 'test.png',
    mimeType: 'image/png',
    buffer: pngBuffer
  });
  await page.waitForTimeout(200);

  // Check Resize Aspect Ratio Lock
  await page.fill('#iedit-w', '20');
  await page.dispatchEvent('#iedit-w', 'input');
  await expect(page.locator('#iedit-h')).toHaveValue('20');

  // Check Crop Ratio Pill Buttons
  await page.click('.crop-ratio-btn[data-ratio="1"]');
  await expect(page.locator('.crop-ratio-btn[data-ratio="1"]')).toHaveClass(/active/);

  // 4. Test Sostituisci Colore
  await page.click('button[data-tab="img-recolor"]');
  await page.setInputFiles('#recolor-input', {
    name: 'test.png',
    mimeType: 'image/png',
    buffer: pngBuffer
  });
  await page.waitForTimeout(200);
  await page.fill('#recolor-tol', '80');
  await page.dispatchEvent('#recolor-tol', 'input');
  await expect(page.locator('#recolor-tol-val')).toHaveText('80');

  // 5. Test Unisci Immagini (Collage)
  await page.click('button[data-tab="img-merge"]');
  await page.setInputFiles('#imgmerge-input', [
    { name: 'a.png', mimeType: 'image/png', buffer: pngBuffer },
    { name: 'b.png', mimeType: 'image/png', buffer: pngBuffer }
  ]);
  await page.waitForTimeout(300);
  await page.click('#imgmerge-fit');

  // 6. Fail the test if ANY JavaScript or console error occurred
  expect(errors, `Found console/page errors:\n${errors.join('\n')}`).toEqual([]);
});
