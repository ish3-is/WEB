const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const url = 'http://127.0.0.1:4173/';

  async function shoot(name, opts) {
    const ctx = await browser.newContext({ viewport: { width: opts.w || 1440, height: opts.h || 900 }, deviceScaleFactor: 1, isMobile: !!opts.mobile });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(700);
    if (opts.lang) await page.evaluate(l => localStorage.setItem('madar-lang', l), opts.lang);
    if (opts.theme) await page.evaluate(t => localStorage.setItem('madar-theme', t), opts.theme);
    if (opts.lang || opts.theme) { await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(800); }
    // kill loader + force reveals visible + suppress fixed grid lines for clean capture
    await page.evaluate(() => {
      const l = document.getElementById('loader'); if (l) l.style.display = 'none';
      const s = document.createElement('style');
      s.textContent = '.reveal{opacity:1!important;transform:none!important}.bg-grid{display:none!important}';
      document.head.appendChild(s);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'assets/shots/' + name + '.png', fullPage: !!opts.full });
    if (opts.menu) {
      await page.click('#navToggle'); await page.waitForTimeout(600);
      await page.screenshot({ path: 'assets/shots/' + name + '-menu.png' });
    }
    await ctx.close();
    console.log('shot', name);
  }

  fs.mkdirSync('assets/shots', { recursive: true });
  await shoot('en-dark-full', { lang: 'en', theme: 'dark', full: true });
  await shoot('en-light-full', { lang: 'en', theme: 'light', full: true });
  await shoot('ar-dark-full', { lang: 'ar', theme: 'dark', full: true });
  await shoot('ar-light-full', { lang: 'ar', theme: 'light', full: true });
  await shoot('mobile-ar', { lang: 'ar', theme: 'dark', w: 390, h: 844, mobile: true, menu: true });
  await shoot('mobile-en', { lang: 'en', theme: 'dark', w: 390, h: 844, mobile: true });

  await browser.close();
  console.log('DONE');
})();
