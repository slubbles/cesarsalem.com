import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const failures = [];
const checks = [];

function check(name, condition, detail = '') {
  checks.push({ name, ok: Boolean(condition), detail });
  if (!condition) failures.push(`${name}${detail ? `: ${detail}` : ''}`);
}

function exists(rel) {
  return fs.existsSync(path.join(out, rel));
}

const projectSlugs = [
  'sentience',
  'explanimate',
  'snarbles',
  'voice-agent',
  'quick-capture',
  'solana-escrow-smart-contract',
  'stripe-integration',
  'snippet-manager',
  'task-flow',
  'p2p-system',
  'odv',
  'custom-escrow-frontend',
  'video-watcher-helper',
  'about-me',
  'slubbles',
];

check('out directory exists', fs.existsSync(out));
if (!fs.existsSync(out)) {
  console.error('out/ missing. Run npm run build first.');
  process.exit(1);
}

const requiredFiles = [
  'index.html',
  '404.html',
  'about/index.html',
  'now/index.html',
  'work/index.html',
  'stack/index.html',
  'contact/index.html',
  'sitemap.xml',
  'robots.txt',
  'manifest.webmanifest',
  '_headers',
  'og.png',
  'favicon.png',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'cesar-photo.jpg',
  'fonts/inter-normal.woff2',
  'fonts/inter-italic.woff2',
  ...projectSlugs.map((slug) => `work/${slug}/index.html`),
];
for (const file of requiredFiles) {
  check(`required file ${file}`, exists(file));
}
check('_next/static directory exists', exists('_next/static'));

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(out);
check('at least 22 HTML pages exported', htmlFiles.length >= 22, `found ${htmlFiles.length}`);

const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check('sitemap has 21 URLs', sitemapUrls.length === 21, `found ${sitemapUrls.length}`);
check('sitemap uses https://cesarsalem.com', sitemapUrls.every((url) => url.startsWith('https://cesarsalem.com/')));

const robots = fs.readFileSync(path.join(out, 'robots.txt'), 'utf8');
check('robots allows all and points to sitemap', robots.includes('Allow: /') && robots.includes('Sitemap: https://cesarsalem.com/sitemap.xml'));

const manifest = JSON.parse(fs.readFileSync(path.join(out, 'manifest.webmanifest'), 'utf8'));
check('manifest names Cesar Salem', manifest.name?.includes('Cesar Salem') && manifest.start_url === '/');
check('manifest lists PNG icons', Array.isArray(manifest.icons) && manifest.icons.some((icon) => icon.src === '/icon-512.png'));

const headers = fs.readFileSync(path.join(out, '_headers'), 'utf8');
check('_headers has security headers', ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:'].every((line) => headers.includes(line)));
check('_headers caches static assets', headers.includes('max-age=31536000, immutable'));

const indexHtml = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
check('home has title', indexHtml.includes('<title>Cesar Salem · Full Stack AI Developer</title>'));
check('home has canonical URL', indexHtml.includes('rel="canonical" href="https://cesarsalem.com/"'));
check('home has OG image', indexHtml.includes('property="og:image"') && indexHtml.includes('/og.png'));
check('home has Person JSON-LD', indexHtml.includes('application/ld+json') && indexHtml.includes('"@type":"Person"'));
check('home preloads fonts', indexHtml.includes('/fonts/inter-normal.woff2'));
check('home references photo logo', indexHtml.includes('cesar-photo.jpg'));

const deadHosts = [
  'voice-agent.idderfsalem.dev',
  'capture.slubbles.com',
  'explanimate.co',
  'idderfsalem.dev',
  'onedollarventures.com',
  'snippet-manager-lemon.vercel.app',
  'task-flow-khaki-nine.vercel.app',
];
const forbidden = [
  ['delivery rider/driver', /delivery\s+(?:rider|driver)/i],
  ['Bolt hackathon', /\bBolt(?:\.new)?\b/i],
  ['loan', /\bloan(?:ed)?\b/i],
  ['building every 3 days', /building every 3 days/i],
  ['until hired', /until (?:i get|someone) hir/i],
  ['Thela Media', /\bThela Media\b/i],
  ['open to work / available', /open to work|available for (?:work|hire|freelance)|currently available/i],
  ['four-digit year', /\b(?:19|20)\d{2}\b/],
  ['month name', /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\b/],
];

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
}

for (const file of htmlFiles) {
  const rel = path.relative(out, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  for (const host of deadHosts) {
    check(`no dead/deprecated host ${host} in ${rel}`, !html.includes(host));
  }
  const text = visibleText(html);
  for (const [label, pattern] of forbidden) {
    const match = text.match(pattern);
    check(`no ${label} in ${rel}`, !match, match ? match[0] : '');
  }
  const hrefs = [...html.matchAll(/href="(https?:[^"]+|mailto:[^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (href.startsWith('mailto:')) continue;
    const url = new URL(href);
    const allowed = ['github.com', 'x.com', 'www.linkedin.com', 'www.facebook.com', 'snarbles.xyz', 'calendly.com', 'cesarsalem.com'];
    check(`external host allowed in ${rel}: ${url.host}`, allowed.includes(url.host));
  }
}

const okCount = checks.filter((item) => item.ok).length;
console.log(`Static export check: ${okCount}/${checks.length} passed`);
if (failures.length > 0) {
  console.error(`FAIL (${failures.length})`);
  for (const failure of failures.slice(0, 30)) console.error(` - ${failure}`);
  process.exit(1);
}
console.log(`HTML pages: ${htmlFiles.length}; sitemap URLs: ${sitemapUrls.length}; required files: ${requiredFiles.length}`);
console.log('PASS: static export is Cloudflare-ready and content guardrails hold.');
