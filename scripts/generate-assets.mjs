import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const font = async (name) => `data:font/woff2;base64,${(await fs.readFile(path.join(publicDir, 'fonts', name))).toString('base64')}`;

const inter = await font('inter-normal.woff2');
const photo = `data:image/jpeg;base64,${(await fs.readFile(path.join(publicDir, 'cesar-photo.jpg'))).toString('base64')}`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });

// App icons: full photo as-is inside a circular frame ------------------------
const tileIconHtml = (size) => {
  const tileRadius = Math.round(size * 0.22);
  const photoSize = Math.round(size * 0.78);
  const ring = Math.max(2, Math.round(size * 0.018));
  return `<!doctype html><html><head><style>
  *{box-sizing:border-box} html,body{margin:0;width:${size}px;height:${size}px;background:transparent}
  .icon{width:${size}px;height:${size}px;border-radius:${tileRadius}px;background:#111111;border:1px solid rgba(255,255,255,.07);display:grid;place-items:center}
  .icon img{display:block;width:${photoSize}px;height:${photoSize}px;border-radius:50%;border:${ring}px solid #ffffff;object-fit:cover;background:#111111}
</style></head><body><div class="icon"><img src="${photo}" alt=""></div></body></html>`;
};

const faviconHtml = (size) => `<!doctype html><html><head><style>
  *{box-sizing:border-box} html,body{margin:0;width:${size}px;height:${size}px;background:transparent}
  .fav{width:${size}px;height:${size}px;border-radius:50%;border:${Math.max(1.5, size * 0.045)}px solid #ffffff;overflow:hidden;background:#111111}
  .fav img{display:block;width:100%;height:100%;object-fit:cover}
</style></head><body><div class="fav"><img src="${photo}" alt=""></div></body></html>`;

for (const [name, size, kind] of [
  ['icon-512.png', 512, 'tile'],
  ['icon-192.png', 192, 'tile'],
  ['apple-touch-icon.png', 180, 'tile'],
  ['favicon.png', 64, 'fav'],
  ['favicon-32.png', 32, 'fav'],
]) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(kind === 'tile' ? tileIconHtml(size) : faviconHtml(size), { waitUntil: 'load' });
  await page.evaluate(() => Promise.all(Array.from(document.images).map((img) => img.decode())));
  await page.screenshot({ path: path.join(publicDir, name), omitBackground: kind === 'fav' });
  await page.close();
}

// Open Graph image ----------------------------------------------------------
const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:'Inter';src:url(${inter}) format('woff2');font-weight:100 900;font-style:normal}
  *{box-sizing:border-box} html,body{margin:0;width:1200px;height:630px}
  body{font-family:'Inter',sans-serif;background:#090909;color:#adadad;padding:36px}
  .panel{position:relative;width:100%;height:100%;background:#090909;border:1px solid rgba(255,255,255,.07);border-radius:24px;padding:36px 52px 36px;overflow:hidden}
  .top{display:flex;align-items:center;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:12px;color:#fff;font-weight:600;font-size:34px;letter-spacing:-.02em;line-height:1}
  .logo-photo{width:48px;height:48px;border-radius:50%;border:2px solid #fff;object-fit:cover;display:block;background:#111}
  .pills{display:flex;gap:8px}
  .pill{height:34px;display:inline-flex;align-items:center;padding:0 15px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:#adadad;font-size:15px;font-weight:500}
  .pill.light{background:#fff;border-color:#fff;color:#090909}
  .eyebrow{margin-top:32px;color:#adadad;font-size:15px;font-weight:500}
  h1{margin:8px 0 0;color:#fff;font-weight:600;font-size:68px;line-height:1.04;letter-spacing:-.03em}
  .sub{margin:14px 0 0;max-width:930px;color:#858585;font-size:22px;line-height:1.4}
  .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:26px}
  .card{background:#111;border:1px solid #181818;border-radius:16px;padding:18px 20px;min-height:128px}
  .kicker{display:flex;align-items:center;gap:10px;color:#fff;font-size:15px;font-weight:600}
  .kicker svg{width:22px;height:22px}
  .card h2{margin:10px 0 4px;color:#fff;font-size:18px;line-height:1.25;font-weight:600}
  .card p{margin:0;color:#adadad;font-size:14px;line-height:1.45}
  .foot{position:absolute;left:52px;right:52px;bottom:24px;display:flex;justify-content:space-between;color:#858585;font-size:14px}
  .foot strong{color:#fff;font-weight:500}
</style></head><body><div class="panel">
  <div class="top"><div class="brand"><img class="logo-photo" src="${photo}" alt="">Cesar Salem</div><div class="pills"><span class="pill">GitHub</span><span class="pill">X</span><span class="pill light">Say hi</span></div></div>
  <div class="eyebrow">Get started</div>
  <h1>Build with Cesar</h1>
  <p class="sub">Full Stack AI Developer turning hard technology into AI agents, voice tools, and useful products.</p>
  <div class="cards">
    <div class="card"><div class="kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/><circle cx="12" cy="12" r="2.2"/></svg>Agents</div><h2>Give coding agents memory</h2><p>Sentience gives agents long-term memory, cited recall, and browser hands.</p></div>
    <div class="card"><div class="kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/></svg>Voice &amp; video</div><h2>Make voice and video useful</h2><p>Voice Agent answers from your docs. Quick Capture writes as you speak.</p></div>
    <div class="card"><div class="kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>Full-stack</div><h2>Ship the whole product</h2><p>Next.js, Python, Postgres, Stripe, and Solana, end to end.</p></div>
  </div>
  <div class="foot"><span><strong>cesarsalem.com</strong> · Full Stack AI Developer</span><span>Sentience · Explanimate · Snarbles</span></div>
</div></body></html>`;

const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await ogPage.setContent(ogHtml, { waitUntil: 'networkidle' });
await ogPage.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(Array.from(document.images).map((img) => img.decode()));
});
await ogPage.screenshot({ path: path.join(publicDir, 'og.png') });
await ogPage.close();
await browser.close();
console.log('Generated icon-512.png, icon-192.png, favicon.png, favicon-32.png, apple-touch-icon.png, og.png');
