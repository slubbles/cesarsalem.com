# cesarsalem.com

Personal portfolio for **Cesar Salem**, Full Stack AI Developer. The design follows the shell and reading rhythm of [Polar docs](https://polar.sh/docs/introduction) in dark mode: near-black page, fixed left sidebar, centered docs column, right "On this page" table of contents, top tabs, dark cards, and a floating Ask bar. Branding is built around Cesar's photo used as-is.

Built with **Next.js 16 (App Router, static export)**, **React 19**, **TypeScript**, and hand-written CSS. No database, no backend, no tracking, no paid APIs.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build         # static export to ./out
npm run preview       # serve ./out at http://localhost:4173
npm run typecheck     # tsc --noEmit
npm run lint          # eslint
npm run check:export  # audit the static export (routes, sitemap, guardrails)
npm run test:e2e      # Playwright: layout, content, interactions, mobile, axe
npm run assets        # regenerate og.png, app icons and favicons from public/cesar-photo.jpg
```

Playwright uses your installed Chrome (`channel: 'chrome'`). The dev server must be running on `http://localhost:3000`; `npm run test:e2e` reuses it automatically.

To test the static export instead of the dev server:

```bash
npm run build
npm run preview
# PowerShell:
$env:BASE_URL = 'http://localhost:4173'; npm run test:e2e
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Overview: "Build with Cesar", four pillars, selected work, more repos |
| `/about/` | Short bio, quick facts, how Cesar builds |
| `/now/` | Current focus and a few repos from the GitHub star list |
| `/work/` | All 15 public projects with search and category filters |
| `/work/[slug]/` | Detail page for every project (Sentience, Explanimate, Snarbles, Voice Agent, Quick Capture, Solana Escrow, and 9 more) |
| `/stack/` | AI agents, voice and video, full-stack, Web3 capabilities with proof links |
| `/contact/` | Email, GitHub, X, LinkedIn, Facebook |
| `/404` | Static not-found page |

## Design system

The reference geometry is encoded in `app/globals.css` and locked by the first Playwright test:

| Token | Value |
| --- | --- |
| Page background | `#090909` |
| Sidebar | `304px` wide, border `rgba(255,255,255,.07)`, search `201×36` at `(28, 76)` |
| Top tabs | `47px` tall, start at `x=304`, active underline `2px` white |
| Content column | `768px` wide at `x=572` on 1920×1080, `y=88` |
| TOC column | `304px` at `x=1576`, links start at `x=1616`, `y=96` |
| Type | Inter: `h1` `36/40` weight `550`, lead `18/28` `#858585`, body `16/24` `#adadad` |
| Cards | `#111111`, border `#181818`, radius `16px`, padding `20px 24px`, `376×182` at 1920×1080 |
| Ask bar | `768×70`, aligned to the content column, `bottom: 18px`, radius `16px` |
| Theme | Dark by default, with light / system / dark toggle persisted in `localStorage` |

Font is a self-hosted open-source match for Polar's proprietary sans:

- **Inter** (`public/fonts/inter-*.woff2`) for all UI text, preloaded in `app/layout.tsx`

### Logo and photo

`public/cesar-photo.jpg` is Cesar's photo, used **as-is** (no pre-cropped file) inside circular frames:

- Sidebar mark: `32px` circle with a thin white ring; mobile header `30px`
- About card: `72px` circle
- Favicon is a circular photo; app icons are the circular photo on a dark rounded tile; the Open Graph image uses the circular photo next to the wordmark. All are generated from the same file by `scripts/generate-assets.mjs`.

To change the photo, replace `public/cesar-photo.jpg` (square image recommended) and run `npm run assets`.

## Editing content

| File | Controls |
| --- | --- |
| `lib/site.ts` | Name, role, socials, top tabs, sidebar groups, hero cards, stack groups, Now cards, Ask suggestions |
| `lib/projects.ts` | All 15 projects: title, tagline, description, category, tags, highlights, stack, repo URL, optional live URL |
| `lib/ask.ts` | The local "Ask about Cesar" knowledge file and keyword matching |
| `app/globals.css` | Design tokens, layout, light/dark themes, responsive rules |
| `app/page.tsx`, `app/about/page.tsx`, `app/now/page.tsx`, `app/stack/page.tsx`, `app/contact/page.tsx` | Page copy and structure |

Adding a project to `lib/projects.ts` automatically creates its `/work/[slug]/` page, sitemap entry, search entry, and Work grid card. Add a sidebar link manually in `lib/site.ts` if it should appear under Selected work.

### Content rules (enforced by tests)

The site intentionally does **not** include:

- Personal work-history stories or challenges that Cesar asked to keep off the site
- Former employers
- Availability claims or "open to work" language
- Dates, timelines, years, or month names on project cards or pages

`tests/portfolio.spec.ts` and `scripts/check-export.mjs` fail if any of those appear in visible copy or metadata. If a rule changes, update those checks and `lib/` content together.

### Links policy

- GitHub repositories are the canonical project links.
- Only verified, active live sites are linked (currently `snarbles.xyz`).
- Deprecated demos (`voice-agent.idderfsalem.dev`, `capture.slubbles.com`, `idderfsalem.dev`, `onedollarventures.com`, `explanimate.co`, old Vercel demos) are intentionally not linked.
- External hosts are allowlisted in tests: `github.com`, `x.com`, `www.linkedin.com`, `www.facebook.com`, `snarbles.xyz`.

## Interactive features

- **Ask about Cesar** (`Ctrl+I` or click the bar): answers from a local verified knowledge file; no API key, no network request, no hallucination. Unknown questions get an honest fallback.
- **Search** (`Ctrl+K` or the sidebar Search button): command palette across pages, all 15 projects, and social links. Arrow keys navigate, Enter opens, Escape closes.
- **Sparkle button**: opens a random project.
- **Copy page** split button: copies page text, Markdown, or the current link, with a toast.
- **Theme toggle**: dark (default) / system / light, persisted in `localStorage` (`cesar-theme`), with no flash on load.
- **Work explorer**: live search + category filters + empty state.
- **Mobile drawer**: focus-trapped, Escape closes, returns focus to the menu button.

## Static export and Cloudflare

**Live:** <https://cesarsalem.com> (and <https://www.cesarsalem.com>) — deployed on Cloudflare Workers static assets as Worker `cesarsalem-com`.

DNS for `cesarsalem.com` is on Cloudflare nameservers `jakub.ns.cloudflare.com` and `lola.ns.cloudflare.com` (changed at Spaceship). Proxied apex and `www` records point to the Worker; `_headers` from `public/_headers` are applied at the edge. No MX/TXT records existed before or after, so no email service was changed.

`next.config.ts` sets:

```ts
output: 'export'
trailingSlash: true
images: { unoptimized: true }
```

`npm run build` emits `out/` with one HTML file per route, static RSC payloads, fonts, icons, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `404.html`, and `_headers`.

`Link` prefetch is disabled globally through `components/AppLink.tsx`. Next 16's speculative prefetch requests point at dotted segment payload files that static hosts do not serve; disabling prefetch removes those 404s while click navigation still loads each route's `index.txt`.

### Deploy updates

The live site uses Cloudflare **Workers static assets** (not legacy Pages). `wrangler.toml` configures it:

```toml
name = "cesarsalem-com"
compatibility_date = "2026-12-22"

[assets]
directory = "./out"
not_found_handling = "404-page"
html_handling = "auto-trailing-slash"
```

After `npm run build`:

1. **CLI (recommended):**

   ```bash
   npx wrangler login   # once, or set CLOUDFLARE_API_TOKEN with Workers Scripts:Edit
   npx wrangler deploy
   ```

2. **Dashboard direct upload:** Workers & Pages → `cesarsalem-com` → New deployment, or Create → Upload your static files → upload a zip of the contents of `out/` (files at zip root, forward slashes), worker name `cesarsalem-com`. Keep the `[assets]` settings (`/` directory, auto trailing slash, 404 page).

Custom domains `cesarsalem.com` and `www.cesarsalem.com` are attached to the Worker under **Domains & Routes**. Verify after deploy: `/`, `/work/`, `/work/sentience/`, `/sitemap.xml`, `/robots.txt`, and a missing path (branded 404 with HTTP 404).

`public/_headers` is copied to `out/_headers` and applied by Workers static assets. It sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and immutable caching for `/_next/static/*` and `/fonts/*`.

No deployment is performed by this repo's scripts; deploys are explicit commands or dashboard actions.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run check:export
npm run test:e2e
```

The Playwright suite covers:

1. Polar-reference geometry and colors at 1920×1080
2. Photo logo is a circle using the full photo as-is (sidebar + About), plus 1280/1024 alignment checks
3. Forbidden copy audit across all 21 pages (personal stories, employers, availability, dates)
4. Contact details and Facebook links
5. Top tabs, sidebar, logo navigation, active states, anchor scrolling
6. Work explorer filters, search, empty state, and recovery
7. All 15 project pages, GitHub links, dead-link allowlist, pager
8. Ask bar answers, suggestions, fallback, keyboard shortcut
9. Command palette search, navigation, empty state, Escape, overlay close
10. Copy page / link / email with clipboard verification
11. Theme toggle defaults to dark, persists, and switches back
12. Mobile 390×844 overflow and 44px tap targets
13. Mobile drawer, search, Ask bar, theme
14. Axe WCAG 2 A/AA audit on key pages in dark and light mode

## Project structure

```text
app/                  routes, metadata, sitemap, robots, manifest, globals.css
components/           Shell, PageLayout, TableOfContents, AppLink, Footer, PageHeader,
                      ProjectCard, WorkExplorer, CopyPageButton, ContactCopy, Logo,
                      Icons, ThemeToggle, Toast
lib/                  site.ts, projects.ts, ask.ts
public/               photo, fonts, icons, og.png, _headers
scripts/              generate-assets.mjs, serve-out.mjs, check-export.mjs
tests/                portfolio.spec.ts
wrangler.toml         Cloudflare Workers static assets config
```

## Notes

- `AGENTS.md` is generated by `next dev`; keep it committed so the tree stays clean.
- The full photo is used everywhere (sidebar, mobile header, About, favicons, app icons, OG image) inside a circular frame.
- The site's source is this folder; Cesar's other repositories are untouched.
