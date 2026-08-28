const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const url = 'http://127.0.0.1:4173/';
  fs.mkdirSync('assets/shots', { recursive: true });

  async function shootSection(name, sel, lang, theme) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(600);
    if (lang) await page.evaluate(l => localStorage.setItem('madar-lang', l), lang);
    if (theme) await page.evaluate(t => localStorage.setItem('madar-theme', t), theme);
    if (lang || theme) { await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(700); }
    await page.evaluate(() => {
      const l = document.getElementById('loader'); if (l) l.style.display = 'none';
      const s = document.createElement('style');
      s.textContent = '.reveal{opacity:1!important;transform:none!important}.bg-grid{display:none!important}.hero-canvas{display:none!important}';
      document.head.appendChild(s);
    });
    await page.waitForTimeout(400);
    const elh = await page.$(sel);
    if (!elh) { console.log('MISSING', sel); await ctx.close(); return; }
    await elh.screenshot({ path: 'assets/shots/' + name + '.png' });
    console.log('shot', name);
    await ctx.close();
  }

  await shootSection('sec-eh-impact', '#eh-impact', 'ar', 'dark');
  await shootSection('sec-volunteer', '#volunteer', 'ar', 'dark');
  await shootSection('sec-team', '#team', 'ar', 'dark');
  await shootSection('sec-projects', '#projects', 'ar', 'dark');
  await shootSection('sec-stack', '#stack', 'ar', 'dark');
  await shootSection('sec-future', '#future-projects', 'ar', 'dark');
  await shootSection('sec-roadmap', '#future', 'ar', 'dark');

  await browser.close();
  console.log('DONE');
})();
