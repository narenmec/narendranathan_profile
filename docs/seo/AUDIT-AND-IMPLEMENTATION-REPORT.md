# SEO Audit & Implementation Report — Dr. Narendranathan S K Official Portfolio

- **Website:** https://narendranathan.vercel.app/
- **Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4, hosted on Vercel
- **Report date:** 25 December 2026
- **Scope:** Technical SEO, on-page SEO, structured data, social sharing, content semantics, image/font performance, crawlability, accessibility checks, personal-brand recommendations

---

## 1. Initial audit (state found before this pass)

The project already contained meaningful SEO infrastructure from earlier work. The audit confirmed the following were **already present and working** in the repository and on the live deployment:

| Area | State found |
|---|---|
| Canonical | `<link rel="canonical" href="https://narendranathan.vercel.app/">` present |
| Robots meta | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`, no `noindex` |
| `lang` | `en-IN` |
| Prerendering | `src/entry-server.tsx` + `scripts/prerender.mjs`; the live HTML already contained all section content and an `<h1>` before JavaScript |
| robots.txt | Served with `User-agent: *`, `Allow: /`, sitemap reference |
| sitemap.xml | Served, single homepage URL with a portrait image entry |
| JSON-LD | Valid `@graph` with `WebSite`, `ProfilePage`, `Person` |
| Open Graph / Twitter | Present, using `og-cover.png` (1200×630) |
| Search Console | HTML verification file `googlee29ab9a906171956.html` served at site root (HTTP 200) |
| GitHub / repo | Not a git repository in this working copy |
| Dependencies | No extra runtime dependencies; `lucide-react`, React, Tailwind |

Live checks on 25 Dec 2026: homepage `200`, `robots.txt` `200`, `sitemap.xml` `200`, `og-cover.png` `200`, portrait `200`, GSC verification file `200`.

### 1.1 Issues identified

| # | Severity | Finding | Action taken |
|---|---|---|---|
| 1 | High | `<title>` was `Dr. Narendranathan S K \| Controller of Examinations` — missing the preferred “Academic Leader” positioning and differing from the target title | Replaced with `Dr. Narendranathan S K \| Academic Leader \| Controller of Examinations` |
| 2 | High | Meta description was shorter than the supplied positioning copy (missing “Researcher”, “Explore his academic journey, research publications, professional achievements and digital transformation projects”) | Replaced with the supplied description; aligned OG/Twitter descriptions |
| 3 | High | Social image was `og-cover.png` / `scripts/og-cover.html`, did not carry the requested `og-image.jpg` filename and did not include the exact line “Academic Leader \| Researcher \| Digital Transformation Specialist” and “M.E. \| MBA \| Ph.D.” | Created a new 1200×630 `public/og-image.jpg` from `scripts/og-image.html`, updated all OG/Twitter tags, removed the superseded cover files |
| 4 | High | `Person` JSON-LD lacked `alternateName`, used `mailto:` inside `email` instead of a plain address, lacked `mainEntityOfPage`, awards, and the fuller `knowsAbout` set requested | Rebuilt the JSON-LD graph with verified, on-page facts only |
| 5 | High | Hero portrait was a single 138 KB JPEG; no WebP/AVIF, no responsive sources, no preload, no `fetchPriority="high"` | Added WebP variants (480w/720w/866w, 18–63 KB), `<picture>`, preload with `imagesrcset`, explicit dimensions, priority hint, descriptive alt |
| 6 | Medium | Google Fonts stylesheet was a third-party render-blocking request | Self-hosted Sora variable font (latin 34 KB + latin-ext 15 KB woff2 + OFL license), preloaded, removed Google Fonts requests |
| 7 | Medium | Subsection headings inside sections were also `<h2>`, producing 17 `<h2>`s alongside card `<h3>`s | Converted subsection headings to `<h3>` and cards inside them to `<h4>`; one `<h1>`, section `<h2>`s, logical `<h3>`/`<h4>` |
| 8 | Medium | Project links had visible text only “View Project” / “View Application” with generic anchor text for search engines | Added `.sr-only` project names inside each anchor so accessible/link text reads “View Application: Verification System” |
| 9 | Medium | Accessibility issues in local Lighthouse: two label/name mismatches (logo link, LinkedIn link) and four footer contrast failures (`text-white/40` on navy) | Removed overriding `aria-label`s in favour of visually hidden suffixes; raised muted footer text to `text-white/60` |
| 10 | Medium | No automated gate prevented SEO regressions | Added zero-dependency `scripts/validate-seo.mjs` (64 checks) and wired it into `npm run build` |
| 11 | Low | Legacy `meta name="keywords"` with a long keyword list | Removed; Google ignores it and it invites keyword-stuffing concerns |
| 12 | Low | `sitemap.xml` `lastmod` was 2026-12-18 and image entry had no caption | Updated `lastmod` to 2026-12-25 and added an image caption |
| 13 | Content gap | Publications list shows titles and years only — no authors, journal/conference, volume, DOI or links; no dedicated publication pages | **Not fabricated.** Documented as a manual content task for approval |
| 14 | Content gap | Only one verified external profile (LinkedIn) was available for `sameAs`; Google Scholar / ORCID / ResearchGate / institutional profile URLs were not verified | `sameAs` contains LinkedIn only. Remaining profiles require the owner to supply verified URLs |
| 15 | Environment | The project sits on a Google Drive-synced `H:` drive where `npm ci` produced zero-byte files; `node_modules` on that path was unusable | Verified everything in an identical local-disk copy under the temp directory and copied the clean `dist/` back. Vercel builds from git/Linux, so production is unaffected. See §8 |

---

## 2. Implementation details (file by file)

### `index.html`
- Title → `Dr. Narendranathan S K | Academic Leader | Controller of Examinations`.
- Meta description → the full supplied description (kept verbatim; Google may truncate the displayed snippet at ~160 characters, the full text remains available for indexing).
- Removed legacy `meta name="keywords"`; retained author, robots, theme-color, color-scheme, canonical, favicon.
- Open Graph: `og:type=profile`, title/description updated, `og:image` → `https://narendranathan.vercel.app/og-image.jpg`, `og:image:type=image/jpeg`, `1200×630`, alt text, plus `og:image:secure_url`.
- Twitter/X: `summary_large_image`, updated title/description/image/alt.
- JSON-LD `@graph`:
  - `WebSite` (`#website`) and `ProfilePage` (`#webpage`) linked to `Person`.
  - `Person` (`#person`): `name`, `givenName`, `familyName`, `honorificPrefix`, `alternateName` (Narendranathan S K, Narendranathan, Dr Narendranathan, Dr. Narendranathan), `url`, `mainEntityOfPage`, `image` (portrait ImageObject), `jobTitle`, `description`, `worksFor` (Agni College of Technology (Autonomous), Chennai, TN, IN), `alumniOf` (Anna University, Chennai, TN, IN), four `hasCredential` entries recognised by Anna University, plain-text `email`, `telephone`, `address`, `sameAs` (verified LinkedIn only), 14 `knowsAbout` topics, three `award` entries.
  - No invented publications, DOIs, degrees, employers, awards or profile URLs. Every fact comes from content already visible on the site.
- Added preloads for `/fonts/sora-latin.woff2` and the responsive WebP portrait (480w/720w/866w, `imagesizes="(min-width: 1024px) 360px, 300px"`). Removed Google Fonts preconnects/stylesheet.

### `src/data/profile.ts`
- `designation` now includes **Researcher**: `Controller of Examinations | Academic Leader | Researcher | Digital Transformation Specialist`.
- `intro` expanded into a meaningful opening paragraph naming the person, role, institution, location, 18+ years in higher education, research standing and automation focus.
- `summary.lead` now names the institution and Chennai while keeping the 18+ years lead.
- Added `portraitWebp` — no factual content removed.

### `src/components/sections/HeroSection.tsx`
- Portrait now uses `<picture>` with WebP `srcSet` (480w/720w/866w) and `sizes`, JPEG fallback, `width=866`, `height=1236`, `fetchPriority="high"`, descriptive alt text, and `className="contents"` so layout is unchanged.

### `src/components/layout/Footer.tsx`
- Designation pulled from `profile.designation` (so “Researcher” stays consistent).
- Muted footer text raised from `text-white/40` to `text-white/60` to meet WCAG AA contrast (Lighthouse flagged 3.78:1).

### `src/components/layout/Header.tsx`
- Removed the `aria-label` that did not contain the visible label; added `<span className="sr-only"> — back to top</span>` so the accessible name matches visible text.

### `src/components/sections/ContactSection.tsx`
- LinkedIn card: removed the mismatched `aria-label`; added a visually hidden suffix containing the person's name, “on LinkedIn” and “opens in a new tab”. Visible content is unchanged.

### `src/components/sections/ProjectPortfolio.tsx`
- Each “View Application / View Project” link now contains `.sr-only` text with the project title; keeps `target="_blank"` and `rel="noopener noreferrer"`.

### Heading hierarchy
- `src/components/ui/SectionHeading.tsx`: `as` union extended to `'h1' | 'h2' | 'h3' | 'h4'`.
- `ResearchSection.tsx`: “Research Grants & Funding” and “Recent Key Publications” → `<h3>`; grant titles and publication categories → `<h4>`.
- `CareerSection.tsx`: “Educational Credentials” → `<h3>`; degree cards → `<h4>`.
- `LeadershipSection.tsx`: “Invited Academic Engagements”, “Awards & Recognition”, “Professional Skills & Expertise” → `<h3>`; cards/group titles → `<h4>`.
- Styling is unchanged (same classes); only document outline semantics changed.

### `src/index.css`
- Added two `@font-face` blocks for self-hosted Sora (variable, 300–700, `font-display: swap`, split by Google's latin / latin-ext `unicode-range`).

### `public/` — new and changed
| File | Change |
|---|---|
| `public/og-image.jpg` | **New.** 1200×630 JPEG (88 KB) rendered from `scripts/og-image.html` with the supplied title/role/qualification lines and portrait. |
| `public/narendranathan-portrait.webp` | **New.** 866×1236 WebP, 62.6 KB. |
| `public/narendranathan-portrait-480.webp` | **New.** 480×686 WebP, 18 KB. |
| `public/narendranathan-portrait-720.webp` | **New.** 720×1028 WebP, 39.9 KB. |
| `public/fonts/sora-latin.woff2` | **New.** 34 KB variable font. |
| `public/fonts/sora-latin-ext.woff2` | **New.** 15.4 KB (covers `₹` etc.). |
| `public/fonts/OFL.txt` | **New.** SIL Open Font License for Sora. |
| `public/sitemap.xml` | `lastmod` → 2026-12-25; added `image:caption`. Still one canonical URL only. |
| `public/robots.txt` | Unchanged (already exactly matched the required content). |
| `public/og-cover.png` | **Removed** — superseded by `og-image.jpg`. |

### `scripts/`
| File | Change |
|---|---|
| `scripts/og-image.html` | **New.** Source for the 1200×630 social image. |
| `scripts/og-image.jpg` pipeline | Chrome headless screenshot → `ffmpeg -vf "format=yuvj420p" -q:v 2` → `public/og-image.jpg`. |
| `scripts/validate-seo.mjs` | **New.** 64 zero-dependency checks on `dist/index.html`, JSON-LD, OG/Twitter tags, headings, images, sitemap, robots, OG image JPEG dimensions, fonts. Exits non-zero on failure. |
| `scripts/og-cover.html` | **Removed** (superseded). |
| `scripts/prerender.mjs` | Unchanged — still injects the SSR HTML into `dist/index.html` after the client build. |

### `package.json`
- `build` now ends with `&& node scripts/validate-seo.mjs`, so a production build fails if any SEO check regresses.
- Added `"validate:seo": "node scripts/validate-seo.mjs"`.
- **No dependencies added or removed.** Lockfile unchanged.

### `README.md`
- Updated structure tree, production build output, build pipeline, SEO & crawlability section, available scripts, footer positioning and portrait asset notes for the new OG image, WebP variants, self-hosted font and validation script.

### `FINAL_SUMMARY.txt`
- Appended an entry recording this SEO pass (older historical entries kept as-is).

---

## 3. Keyword strategy — how it is covered naturally

| Target | Natural placement |
|---|---|
| Narendranathan / Narendranathan S K / Dr Narendranathan / Dr. Narendranathan S K | `<h1>`, title, OG/Twitter titles, Person `name` + `alternateName`, hero intro, footer, `sameAs` label |
| Dr Narendranathan Chennai | Hero intro (“…Chennai”), summary lead, address in JSON-LD, contact section, alt text |
| Narendranathan Agni College of Technology | Hero intro, summary lead, JSON-LD `worksFor`, experience timeline, alt text |
| Controller of Examinations | Title, hero designation, timeline, JSON-LD `jobTitle`, positioning section, contact copy |
| Academic Leader Chennai | Title, hero designation, summary lead, alt text |
| PhD Mechanical Engineering | Hero qualifications, education cards, credential schema |
| Academic Administration / Examination Management / OBE / Digital Transformation / AI in education / Research & Development | Section copy, `knowsAbout`, relevant sections (Research, Leadership, Digital Transformation, Projects) |
| Long-tail “professional profile / research publications / academic achievements / digital transformation projects / academic leadership” | Hero, Research, Key Achievements, Digital Transformation, Projects, Leadership headings and paragraphs |

No doorway pages, hidden keyword blocks or duplicated pages were created. The site remains a single canonical homepage.

---

## 4. Validation results

### Automated (run on the final source in a local-disk build copy; `dist/` copied back)
- `npm test` — **32/32 tests pass** (2 files: enquiry validation + handler).
- `npm run build` — **passes**: `tsc -b`, Vite client build (JS 294.10 kB / 87.90 kB gzip; CSS 48.33 kB / 9.80 kB gzip), SSR bundle, prerender (80,541 characters injected), SEO validation.
- `node scripts/validate-seo.mjs` — **64/64 checks pass**.
- `dist/` is clean: one HTML, one CSS, one JS, `robots.txt`, `sitemap.xml`, `og-image.jpg`, JPEG + three WebP portraits, `fonts/`, résumé PDF, favicon, GSC verification file. No stale `og-cover.png`.

### Browser QA (Chrome headless via CDP against `vite preview`)
| Viewport | `scrollWidth` vs viewport | Horizontal overflow | Console/runtime errors |
|---|---|---|---|
| 1440 × 1100 | 1440 / 1440 | None | 0 |
| 390 × 900 | 390 / 390 | None | 0 |
| 360 × 800 | 360 / 360 | None | 0 |

- Hydration succeeded: `h1=1`, `h2=11`, `h3=44`, `h4=21`; no React hydration errors in console.
- Mobile menu: opens, closes on link click, reopens and closes with Escape.
- Portrait loaded from WebP (`currentSrc` …-480.webp at DPR 1), complete, natural dimensions correct; alt text present.
- Project link accessible name verified as `View Application: Verification System`.
- Desktop and mobile screenshots reviewed; visual identity, layout, colours and typography preserved.

### Lighthouse (local preview server, Lighthouse 12.8.2)
| Run | Performance | SEO | Accessibility | Best Practices | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Intermediate build before font/a11y fixes (mobile) | 90 | 100 | 96 | 100 | 2.6 s | 2.9 s | 140 ms | 0 |
| **Final (mobile)** | **98** | **100** | **100** | **100** | **1.6 s** | **2.2 s** | **50 ms** | **0** |
| **Final (desktop)** | **100** | **100** | **100** | **100** | **0.4 s** | **0.5 s** | **0 ms** | **0** |

Final mobile targets: LCP 2.2 s ≤ 2.5 s, TBT/INP proxy 50 ms ≤ 200 ms, CLS 0 ≤ 0.1. Only remaining “render-blocking” item is the site’s own CSS (159 ms simulated); the third-party Google Fonts block is gone. These are local preview measurements (uncompressed local server), not field data; Vercel CDN compression should be equal or better.

### External validation at initial implementation time (superseded by §9)
- At the time of implementation the changes had not yet been deployed (no Vercel credentials in that session); the live site served the previous build.
- After the follow-up redeploy, the live checks, Schema Validator, browser QA and Lighthouse were completed — see §9.

---

## 5. Google Search Console setup (manual)

1. After the new build is live, open https://search.google.com/search-console/.
2. Add a **URL-prefix** property: `https://narendranathan.vercel.app/`.
   - The existing verification file `/googlee29ab9a906171956.html` is still in `public/` and is served at the root. If the property was previously verified with this file, no action is needed; otherwise download the HTML verification file, replace `public/googlee29ab9a906171956.html`, and redeploy.
   - Optionally use the Domain property with a DNS TXT record.
3. **Sitemaps** → submit `https://narendranathan.vercel.app/sitemap.xml`.
4. **URL Inspection** → inspect `https://narendranathan.vercel.app/` → confirm “URL is available to Google”, canonical matches, then click **Request Indexing**.
5. Confirm `robots.txt` is available (GSC → Settings → robots.txt report) and returns 200.
6. Monitor:
   - **Pages / Page indexing** — expect 1 indexed page; any “Crawled – currently not indexed” for the homepage is a signal to strengthen external mentions/backlinks.
   - **Core Web Vitals / Experience** — wait for field data (28-day window); local Lighthouse is the lab baseline.
   - **Performance** — check queries for the target name variants (branded searches). Name searches are driven heavily by external mentions, so track branded impressions weekly.
   - **Links** — check which external sites link to the site.
7. Optional: re-scrape the sharing preview with LinkedIn Post Inspector / Facebook Sharing Debugger after deploy to refresh `og-image.jpg`.

---

## 6. Personal brand authority — recommendations

1. **Use one consistent name and bio:** “Dr. Narendranathan S K — Controller of Examinations, Academic Leader, Researcher and Digital Transformation Specialist, Agni College of Technology (Autonomous), Chennai” on LinkedIn headline, Agni College faculty profile, Google Scholar, ORCID, ResearchGate, conference speaker bios and YouTube/session descriptions.
2. **Link to the official site from profiles you control** (LinkedIn Contact info/Featured, faculty profile, Google Scholar homepage, ORCID “Websites”, ResearchGate profile) — genuine same-person links, no purchased or fake backlinks.
3. **Send verified profile URLs** (Google Scholar, ORCID, ResearchGate, official Agni faculty page, Scopus/Web of Science author IDs) so they can be added to `sameAs` and the visible Contact/Links section. This is the single biggest improvement available for entity association (“Narendranathan” ↔ this site).
4. **Capture institutional earned links:** request an official Agni College faculty profile page linking to the portfolio; participate in institutional news/event pages for the FDP sessions, the Jeppiaar roundtable and the AICTE-IDEA Lab role; publish speaker profiles on conference sites.
5. **Make research discoverable:** add verified author lists, journal/conference names, volume/issue, DOI links and Google Scholar/ORCID links to the publications list. Each DOI link can also become a per-publication URL; only after real citation data is supplied should `ScholarlyArticle` JSON-LD be added.
6. **Consistent contact/location signals:** keep Chennai / Tamil Nadu / Agni College of Technology consistent everywhere; avoid name variants without “Dr.” in professional bios.
7. **Content cadence:** add short occasional updates (invited talks, awards, new publications) on the homepage or a dedicated news section to give Google fresh, linkable content. Avoid thin duplicate pages for every keyword variation.

---

## 7. Remaining tasks requiring your approval / data

| Task | Why | What is needed from you |
|---|---|---|
| Production deploy | **Done** — live verification passed (see §9) | — |
| Google Search Console | Verification, sitemap, indexing | Your Google account |
| Verified profile URLs for `sameAs` | Strengthens the Person entity and brand association | Working URLs for Scholar, ORCID, ResearchGate, institutional profile |
| Publication metadata | Phase 7 completeness; enables meaningful publication links / `ScholarlyArticle` | Verified author lists, journal names, volume/issue, DOI links |
| Meta description length | The supplied description is ~290 characters; Google typically displays ~150–160 | Approve a shorter version if preferred (current version complies with your supplied copy) |
| Custom domain | Long-term authority/email consistency | Optional; if adopted, update canonical, OG URLs, sitemap and redirects in one pass |
| External re-validation | PSI was rate-limited here | Run PSI, Rich Results Test and Schema Validator after deploy |

---

## 8. Deploying to Vercel (exact steps)

### Option A — Git-connected project (recommended)
1. Commit the updated project and push to the branch connected to Vercel.
2. Vercel Project Settings:
   - Framework Preset: **Vite**
   - Install Command: `npm ci`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Node.js: 20.x or newer
3. Deploy. The build runs `tsc -b` → Vite client build → SSR build → prerender → 64 SEO checks; a failed check fails the deployment.
4. Confirm `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` remain set in Environment Variables for the enquiry form.

### Option B — Vercel CLI from this folder
```powershell
npm i -g vercel
vercel login
vercel --prod
```
Use the existing project's settings when prompted (Vite, build `npm run build`, output `dist`). Do not upload local `node_modules`; Vercel installs dependencies itself.

> **Local-build note:** on this Google Drive-synced `H:` path, `npm ci` produced zero-byte files. If local install/build fails here, copy the project to a normal local path (e.g. `C:\dev\...`) and run `npm ci && npm run build` there, or rely on Vercel's build. This does not affect the committed source.

### Post-deploy verification commands
```powershell
curl.exe -sI https://narendranathan.vercel.app/
curl.exe -s  https://narendranathan.vercel.app/robots.txt
curl.exe -s  https://narendranathan.vercel.app/sitemap.xml
curl.exe -sI https://narendranathan.vercel.app/og-image.jpg
curl.exe -s  https://narendranathan.vercel.app/ | Select-String -Pattern "<title>|og:image|Academic Leader|researcher and academic leader"
```
Expected: homepage 200 with the new title and prerendered content; `og-image.jpg` 200 `image/jpeg` (1200×630, ~88 KB); robots and sitemap exact matches; no `noindex`.

External tools after deploy:
- Google Rich Results Test: https://search.google.com/test/rich-results
- Schema Markup Validator: https://validator.schema.org/
- PageSpeed Insights: https://pagespeed.web.dev/
- Google Search Console: https://search.google.com/search-console

---

## 9. Live deployment verification — 25 December 2026 (after Vercel redeploy)

The production site at https://narendranathan.vercel.app/ was re-checked after deployment:

| Check | Result |
|---|---|
| Homepage | **200**, 91,025 bytes, `X-Vercel-Cache: HIT`, prerendered `<div id="root">` content present |
| Title | `Dr. Narendranathan S K \| Academic Leader \| Controller of Examinations` |
| Meta description | Supplied description present |
| Canonical / robots | `https://narendranathan.vercel.app/` / `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`, no `noindex` |
| OG / Twitter | `og:image` → `https://narendranathan.vercel.app/og-image.jpg`, `twitter:card=summary_large_image` |
| Google Fonts references | **None**; `/fonts/sora-latin.woff2` preloaded, 2 Sora faces load in browser |
| Portrait preload / WebP | Present; browser loaded `narendranathan-portrait-480.webp` (complete) |
| Headings | `h1=1`, `h2=11`, `h3=44`, `h4=21` |
| JSON-LD | `WebSite`, `ProfilePage`, `Person`; alternate names, plain email, LinkedIn-only `sameAs`, 14 `knowsAbout`, 3 awards, 4 credentials |
| Live HTML vs verified local build | **Identical** after normalising built asset hashes (live uses Vercel-built `index-BDzX9EKV.js` / `index-BICv9WTF.css`) |
| `robots.txt` | 200, exact required content |
| `sitemap.xml` | 200, single canonical homepage, `lastmod` 2026-12-25, caption present |
| `og-image.jpg` | 200, `image/jpeg`, 88,081 bytes |
| Portrait / WebP variants | `portrait.jpg` 200 (138 KB), `.webp` 200 (62.6 KB), `-480.webp` 200 (18 KB), `-720.webp` 200 (39.9 KB) |
| Fonts | `sora-latin.woff2` 200 (34 KB), `sora-latin-ext.woff2` 200 (15.4 KB), `OFL.txt` 200 |
| GSC verification file | `googlee29ab9a906171956.html` → 200 (53 bytes, correct content) |
| Résumé / favicon | 200 PDF 297 KB / 200 SVG |
| Live Chromium QA (1440 / 390 / 360) | No horizontal overflow; 0 console/runtime errors; hydration intact; mobile menu open / link-close / reopen / Escape-close all pass; project link name `View Application: Verification System` |
| Schema Markup Validator (validator.schema.org) | **0 errors, 0 warnings**; types detected: `WebSite`, `ProfilePage`, `Person`, `CollegeOrUniversity`, `EducationalOccupationalCredential`, `ImageObject`, `PostalAddress`, `Country` |
| Lighthouse live mobile (25 Dec 2026, 05:12 UTC) | **Performance 99, SEO 100, Accessibility 100, Best Practices 100** — FCP 1.4 s, LCP 2.0 s, TBT 70 ms, CLS 0, Speed Index 1.7 s, 202 KiB; 0 failed binary audits |
| Lighthouse live desktop | **100 / 100 / 100 / 100** — FCP 0.4 s, LCP 0.5 s, TBT 0 ms, CLS 0, Speed Index 0.7 s, 181 KiB; 0 failed binary audits |
| PageSpeed Insights API | Still returned **HTTP 429** (quota) for this environment; use https://pagespeed.web.dev/ for field/CrUX data when it becomes available |

**Still manual:** Google Search Console sitemap submission and URL Inspection “Request Indexing”; GSC Page indexing / Performance monitoring. External search-engine indexing is not confirmed by this check.

---

## 10. Status summary

- **Implemented and verified on the live deployment:** metadata, JSON-LD (Schema Validator 0 errors / 0 warnings), OG/Twitter, `og-image.jpg`, WebP portrait variants, preloads, self-hosted font, heading hierarchy, descriptive link text, accessibility, sitemap/robots, prerendering, live Chromium QA at 1440/390/360, and live Lighthouse **99/100/100/100 mobile** and **100/100/100/100 desktop**.
- **Verified locally only:** 32/32 unit tests, 64/64 SEO checks in `npm run build` (also run on every Vercel build), and the local preview runs.
- **Requires manual action:** Google Search Console sitemap submission + URL Inspection request indexing; PageSpeed Insights field-data review (API was rate-limited); enrichment of publications (authors, journal, DOI links) and `sameAs` profile URLs when you can provide verified links.
- **Not done intentionally:** no fabricated publications/DOIs/profile links, no fake backlinks, no duplicate keyword pages, no framework migration, no redesign, no new dependencies.
