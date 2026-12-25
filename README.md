# Dr. Narendranathan S K — Professional Portfolio

A complete, functional, responsive React/TypeScript/Vite/Taildown website recreating Dr. Narendranathan S K's professional portfolio with high visual fidelity to the reference at https://dr-narendra-nath-s-k-z50el99.gamma.site/.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Development](#development)
5. [Production Build](#production-build)
6. [Deployment](#deployment)
7. [Available Scripts](#available-scripts)
8. [Project Architecture](#project-architecture)
9. [Design Tokens](#design-tokens)
10. [Sections](#sections)
11. [Responsive Breakpoints](#responsive-breakpoints)
12. [Contact & Links](#contact--links)
13. [Known Caveats](#known-caveats)

## 1. Project Structure

```
portfolio-dr-narendranathan/
├─ public/                  # Static assets
│   ├─ favicon.svg
│   ├─ Dr_Narendranathan_SK_Resume.pdf  # Multi-page downloadable résumé
│   ├─ narendranathan-portrait.jpg      # Optimized portrait (866×1236), fallback + schema image
│   ├─ narendranathan-portrait.webp     # WebP portrait (866×1236) + 480w / 720w variants
│   ├─ og-image.jpg                     # 1200×630 social sharing image (Open Graph / X)
│   ├─ robots.txt                       # Crawl policy + sitemap reference
│   ├─ sitemap.xml                      # Canonical homepage sitemap (with image entry)
│   └─ fonts/                           # Self-hosted Sora variable woff2 (latin + latin-ext) + OFL.txt
│
├─ api/
│  └─ enquiry.ts            # Vercel Function: validates + emails enquiries via Resend (no storage)
│
├─ resume/
│  └─ resume.html           # Print-ready source for the PDF résumé
│
├─ tests/                   # Vitest unit tests (validation + enquiry handler)
│
├─ docs/superpowers/        # Design doc + implementation plan for the enquiry form
│
├─ src/
│  ├─ assets/               # Local images/illustrations
│  ├─ components/
│  │  ├─ layout/
│  │  │   └─ Header.tsx          # Fixed white nav, mobile menu, IntersectionObserver
│  │  └─ sections/
│  │      ├─ HeroSection.tsx
│  │      ├─ ProfessionalSummary.tsx
│  │      ├─ CareerSection.tsx     # Timeline + Education cards
│  │      ├─ ResearchSection.tsx   # Stats, grants, publications
│  │      ├─ LeadershipSection.tsx # Awards, professional roles, skills
│  │      ├─ ProjectPortfolio.tsx  # 10 project cards with links
│  │      ├─ ProfessionalSummary.tsx
│  │      ├─ ContactSection.tsx    # "Let's Connect" section
│  │      ├─ EnquiryForm.tsx       # Accessible enquiry form (posts to /api/enquiry)
│  │      └─ Footer.tsx
│  ├─ lib/
│  │  └─ enquiry.ts              # Shared validation rules (client + server)
│  ├─ data/
│  │  ├─ profile.ts              # Name, designation, contact, location
│  │  ├─ navigation.ts           # Nav links + external project URLs (10)
│  │  ├─ career.ts               # Timeline items + education cards
│  │  ├─ research.ts             # Stats, grants, publications
│  │  ├─ leadership.ts           # Awards, professional roles, skills
│  │  ├─ projects.ts             # 10 project cards data
│  │  └─ workflow.ts             # Digital transformation diagram data
│  ├─ components/ui/             # Reusable UI primitives (SectionHeading, etc.)
│  └─ index.css                  # Tailwind v4 base + design tokens + component styles
│
├─ scripts/
│  ├─ prerender.mjs          # Injects the SSR-rendered app into dist/index.html
│  ├─ validate-seo.mjs       # Zero-dependency SEO checks run at the end of every build
│  └─ og-image.html          # 1200×630 source for public/og-image.jpg
├─ index.html                    # HTML template with SEO/OG/JSON-LD
├─ .env.example                  # Enquiry form env vars template (never commit real keys)
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ README.md                     # This file
```

## 2. Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (v10 or comes with Node)
- Git (optional, for version control)

## 3. Installation

```bash
# 1. Clone or navigate to the project directory
cd portfolio-dr-narendranathan

# 2. Install dependencies
npm install

# 3. Verify the install completed successfully
# You should see node_modules/ and package-lock.json generated
```

## 4. Development

Start the local development server with hot module replacement:

```bash
npm run dev
```

The site will be available at `http://127.0.0.1:5173/`.

**Features while developing:**
- Vite HMR — updates appear instantly on component changes
- Tailwind CSS JIT mode for rapid styling
- TypeScript type checking via `tsc -b`
- Full responsive preview at multiple breakpoints

## 5. Production Build

Build the site for production:

```bash
npm run build
```

**Output:** The build outputs to `dist/` containing:
- `index.html` — **prerendered** HTML (all section content is in the HTML source for crawlers) with SEO metadata, canonical URL, Open Graph / Twitter tags, and JSON-LD (`WebSite`, `ProfilePage`, `Person`)
- `assets/index-CSS-HASH.css` — optimized critical CSS (~48 kB, 9.8 kB gzipped)
- `assets/index-JS-HASH.js` — optimized bundle (~294 kB, 88 kB gzipped)
- `robots.txt`, `sitemap.xml`, `og-image.jpg` (1200×630 social share image), portrait (`jpg` + `webp` variants), favicon, résumé PDF

**Build pipeline:** `tsc -b` → client build (`vite build`) → SSR bundle (`vite build --ssr src/entry-server.tsx --outDir .ssr`) → `scripts/prerender.mjs` injects the rendered React markup into `dist/index.html` and removes `.ssr/` → `scripts/validate-seo.mjs` fails the build if any SEO requirement regresses. The client hydrates the prerendered markup (`hydrateRoot`) instead of re-rendering from scratch.

**Build succeeds when:** `npm run build` completes with no errors, prints `Prerendered … characters into dist/index.html`, and ends with every SEO check marked `PASS`.

**If `npm run build` fails with `'tsc' is not recognized`:** dependencies are not installed. `tsc` lives in `node_modules/.bin`, and `npm run build` does not install packages by itself. Run `npm ci` first — and run it on a path **not** managed by Google Drive, because Google Drive's virtual filesystem can write zero-byte packages during npm extraction (seen on this `H:\My Drive\...` copy). Copy the project to a normal local folder and build there:

```powershell
$src = "H:\My Drive\OpencodeProject-D\OpenCode_Project\narendranathan_profile-main"
$dst = "C:\dev\narendranathan_profile-main"
robocopy $src $dst /E /XD node_modules dist .ssr dist-ssr .git
cd $dst
npm ci
npm run build
npm test
```

Vercel runs `npm ci` in its own Linux build environment, so production deployments are unaffected. `dist/` is generated and gitignored; do not commit it.

### SEO & Crawlability

- **Title:** `Dr. Narendranathan S K | Academic Leader | Controller of Examinations`
- **Description:** official positioning line covering Controller of Examinations, Academic Leader, Researcher, Digital Transformation Specialist, Agni College of Technology, Chennai.
- **Canonical / indexing:** `<link rel="canonical" href="https://narendranathan.vercel.app/">`, `robots` meta (`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`), `public/robots.txt` (allow all + sitemap), `public/sitemap.xml` (single canonical homepage with portrait image entry). No `noindex` anywhere.
- **Social previews:** Open Graph `profile` + Twitter `summary_large_image`, sharing `https://narendranathan.vercel.app/og-image.jpg` (1200×630 JPEG, 88 kB) with alt text. Regenerate after branding changes:
  ```bash
  chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --screenshot="og-image-raw.png" \
    "file:///absolute/path/to/scripts/og-image.html"
  ffmpeg -y -i og-image-raw.png -vf "format=yuvj420p" -q:v 2 public/og-image.jpg
  ```
- **Structured data:** one JSON-LD `@graph` with `WebSite`, `ProfilePage` and `Person` (`name`, `alternateName` variants, `url`, `image`, `jobTitle`, `description`, `worksFor`, `alumniOf`, `hasCredential`, `email`, `telephone`, `address`, `sameAs` → verified LinkedIn profile only, `knowsAbout`, `award`). Only verified facts already visible on the page are included.
- **Prerendering:** all sections are present in the raw HTML response before JavaScript runs; the SPA hydrates on load.
- **Headings & semantics:** one `<h1>` (full name); `<h2>` per section; `<h3>` for named subsections; `<h4>` for cards inside subsections; semantic `<header>`, `<nav>`, `<main>`, `<footer>` landmarks.
- **Images:** portrait uses a responsive `<picture>` (WebP 480w/720w/866w) with the JPEG fallback, explicit `width`/`height`, `fetchPriority="high"`, a preload in `index.html`, and descriptive alt text. Decorative icons are `aria-hidden`.
- **Fonts:** Sora (variable, weights 300–700) is self-hosted from `public/fonts/` (latin + latin-ext, 34 kB + 15 kB woff2) and preloaded, so there are no third-party Google Fonts requests blocking the first render. OFL license is included at `public/fonts/OFL.txt`.
- **Performance notes:** no external runtime scripts, icons are tree-shaken via `lucide-react`, portrait is served from ~18–63 kB WebP variants, CSS is ~48 kB (~9.5 kB gzip) and JS ~294 kB (~88 kB gzip).
- **Internal links:** project cards expose the project name to assistive tech and search engines via visually hidden text (`.sr-only`); project links keep `target="_blank"` + `rel="noopener noreferrer"`.
- **After deploying:** submit `https://narendranathan.vercel.app/sitemap.xml` in Google Search Console and run the URL through the Rich Results Test / Schema Validator / PageSpeed Insights. Automated local checks: `npm run validate:seo` (also runs inside `npm run build`).

### Résumé PDF

The downloadable résumé is a standalone A4 PDF served from:

```text
public/Dr_Narendranathan_SK_Resume.pdf
```

It is linked from the hero with `download="Dr_Narendranathan_SK_Resume.pdf"`.
The print source is `resume/resume.html` (A4, navy/white/grey, Arial, ATS-safe text).
The header embeds the same portrait used on the website (`public/narendranathan-portrait.jpg`).
The résumé flows naturally across as many pages as the content requires; page footers
and numbering are generated by CSS `@page` margin boxes.

To regenerate after content changes:

```bash
chrome --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="public/Dr_Narendranathan_SK_Resume.pdf" \
  "file:///absolute/path/to/resume/resume.html"
```

Verify the output contains all twelve section headings and that no section is split mid-item.

### Enquiry Form (no database)

The Contact section includes a **Send an Enquiry** form (Name, Email, Subject, Message + hidden honeypot). Submissions are emailed straight to the owner; nothing is stored on the website.

**Open / close behaviour:** the panel is collapsed by default. Clicking the **Enquiry Form / Send an Enquiry** heading opens it and focuses the Name field; clicking the heading again closes it. After a successful submission the form hides automatically, focus moves to a confirmation message, and a **Send another enquiry** button reopens an empty form. If validation or sending fails, the form stays open with the error shown.

**Data flow:** `EnquiryForm.tsx` → `POST /api/enquiry` (`api/enquiry.ts`, a Vercel Function) → shared validation in `src/lib/enquiry.ts` → Resend REST API (`https://api.resend.com/emails`) → inbox. There is no database, no file storage, and no `localStorage`/`sessionStorage` use. Logs contain only status codes, never field values. The function returns `Cache-Control: no-store` and keeps only an in-memory, best-effort rate limit (5 submissions / 10 minutes / IP, reset when the serverless instance recycles).

**Email delivered to the owner:**
- `Reply-To` is set to the enquirer's email, so replying in Gmail answers them directly.
- Subject line: `Website enquiry: <subject>`.
- Plain-text and HTML bodies; all user content is HTML-escaped.

**Environment variables** (set in Vercel → Project → Settings → Environment Variables, then redeploy; see `.env.example`):

| Variable | Required | Default | Notes |
|----------|----------|---------|-------|
| `RESEND_API_KEY` | Yes | — | Free key from https://resend.com/api-keys |
| `ENQUIRY_TO_EMAIL` | No | `sknarengopi@gmail.com` | Recipient inbox |
| `ENQUIRY_FROM_EMAIL` | No | `Portfolio Enquiry <onboarding@resend.dev>` | Change once a custom domain is verified in Resend |
| `RESEND_API_URL` | No | `https://api.resend.com/emails` | Override for local stub tests only |

Resend's free tier allows 3,000 emails/month (100/day), which is ample for a contact form. The default `onboarding@resend.dev` sender can deliver to the account owner's own address, so no domain purchase is needed. If the key is missing or sending fails, the form shows a friendly error with a `mailto:` fallback link.

**Local development:** Vite's dev middleware serves the same handler at `POST /api/enquiry`, so `npm run dev` exercises the full path. Set env vars in your shell before starting (PowerShell example):

```powershell
$env:RESEND_API_KEY="re_your_key"
npm run dev
```

Without a real key, point `RESEND_API_URL` at a local stub that accepts `POST /emails`.

**Tests:**

```bash
npm test   # Vitest: validation rules + handler behaviour (29 tests)
```

## 6. Deployment

The project is production-ready and can be deployed to any static host:

### Vercel (recommended)
```bash
npm install -g vercel
vercel
# Or connect the repo via the Vercel dashboard
```

### Netlify
```bash
npm install -g netlify-cli
netlify build      # builds to dist/
netlify deploy     # deploys the dist folder
```

### Custom static hosting (GitHub Pages, AWS S3, etc.)
```bash
# 1. Build first
npm run build

# 2. Upload the entire dist/ folder to your hosting provider
# 3. Ensure your host serves index.html for client-side routing
```

> **Enquiry form on static hosts:** `api/enquiry.ts` is a Vercel Function. Pure static hosts (GitHub Pages, S3, etc.) will serve the page and form, but `POST /api/enquiry` will 404, so submissions fail with the fallback email link. Deploy on Vercel (or port the handler to your host's function platform) for the form to send email.

**The `dist/` folder is self-contained** — no runtime dependencies, no build steps required on the server (apart from the Vercel Function in `api/`).

## 7. Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server at http://127.0.0.1:5173/ (includes `/api/enquiry` middleware) |
| `npm run build` | Production build (`tsc -b`), SSR prerender into `dist/index.html`, then SEO validation |
| `npm run validate:seo` | Validate the prerendered `dist/` output (metadata, JSON-LD, sitemap, robots, images, headings) |
| `npm test` | Run Vitest unit tests (`tests/*.test.ts`) |
| `npm run preview` | Serve the production build locally (static only — no `/api` function) |

## 8. Project Architecture

### Design System (Tailwind v4)

The site uses Tailwind CSS v4 with a custom theme defined in `src/index.css`. Design tokens are centralized for consistency:

```css
@theme {
  --font-sans: 'Sora', ui-sans-serif, system-ui, ...;
  --color-crimson: #da1b2e;
  --color-crimson-dark: #b61122;
  --color-ink: #1f1e1e;
  --color-body: #3b3535;
  --color-muted: #6b6464;
  --color-blush: #f9d2d6;
  --color-blush-line: #dfb8bc;
  --color-paper: #fff6f7;
  --color-rule: #e8cdd1;
  --color-navy: #0b1a2e;
  --color-navy-deep: #071320;
}
```

**Color palette (per reference visual identity):**
- **Crimson** `#DA1B2E` — primary accent (buttons, links, highlights)
- **Blush** `#F9D2D6` — secondary accent (background tint, grant card borders)
- **Ivory** `#FFF6F7` — paper/light backgrounds
- **Ink** `#1F1E1E` — dark body text
- **Border** `#DFB8BC` — rule/grid lines

**Typography:**
- **Font:** Sora, system fallback
- **Body:** `text-body` (`#3B3535`), `font-light`
- **Headings:** `font-semibold`, `text-ink` (`#1F1E1E`)
- **Sizes:** Responsive scaling via Tailwind breakpoints

### Component Structure

- **`layout/Header.tsx`** — Fixed positioned nav (`inset-x-0 top-0 z-50`), IntersectionObserver for active section highlighting, mobile menu with `inert`/`aria-hidden` toggle, contact/Call Now links
- **`sections/HeroSection.tsx`** — Hero with portrait, designation, highlights, Contact Me / Download Resume / Call Now actions, contact info (phone/email/location)
- **`sections/ProfessionalSummary.tsx`** — Summary paragraph + expertise bullets
- **`sections/CareerSection.tsx`** — Two-column timeline (left: 1/3 items, right: 2/4 items); mobile stacks single file
- **`sections/ResearchSection.tsx`** — Statistics grid (4 cols lg), grants cards, publications list; height ≈993px
- **`sections/LeadershipSection.tsx`** — Grid of 6 professional role cards + Invited Academic Engagements (4 cards: 3 Resource Person sessions + 1 Roundtable Speaker) + Awards (3 cards) + Skills list
- **`sections/ProjectPortfolio.tsx`** — 10 project cards in two-column layout; each has title, description, icon, "View Application" link
- **`sections/ContactSection.tsx`** — "Let's Connect" heading + email/phone/LinkedIn/location cards and buttons + enquiry form panel
- **`sections/EnquiryForm.tsx`** — Accessible enquiry form (client validation, sending/success/error states, honeypot) posting to `/api/enquiry`
- **`components/ui/SectionHeading.tsx`** — Reusable section title component

### Data Layer

All section content lives in `src/data/*.ts` as TypeScript constants, keeping presentation separate from data:

- `profile.ts` — Dr. Narendranathan S K's profile (name, designation, contact, location, portrait alt text)
- `navigation.ts` — Nav links + 10 external project URLs (Vercel/Netlify originals)
- `career.ts` — Timeline entries + education cards (degree, university, detail)
- `research.ts` — Stats (15/8/3/3), grants (AICTE-IDEA LAB, CSIR), publications (categories + papers)
- `leadership.ts` — 6 institutional roles + 3 awards + skill groups
- `projects.ts` — 10 projects with title, description, icon, URL, category
- `workflow.ts` — Digital transformation 4-stage diagram data

## 9. Design Tokens

### Colors (from `src/index.css`)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-crimson` | `#da1b2e` | Primary accent: buttons, links, active states |
| `--color-crimson-dark` | `#b61122` | Hover states, darker variants |
| `--color-ink` | `#1f1e1e` | Dark body text, footer |
| `--color-body` | `#3b3535` | Main paragraph text |
| `--color-muted` | `#6b6464` | Secondary text, disabled states |
| `--color-blush` | `#f9d2d6` | Accent tint: background overlay, grant card borders |
| `--color-blush-line` | `#dfb8bc` | Rule/border lines |
| `--color-paper` | `#fff6f7` | Card backgrounds, form surfaces |
| `--color-rule` | `#e8cdd1` | Divider lines, section separators |
| `--color-navy` | `#0b1a2e` | Navigation bar background (dark mode variant) |
| `--color-navy-deep` | `#071320` | Deep navy for contrasts |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-sans` | `Sora, system-ui, ...` | Base font for all text |
| Body text | `0.9375rem` / `1.6` line-height | `font-light` weight |
| Headings | `font-semibold` | `h1`-`h4` scale responsive |
| `text-wrap: balance` | `h1`-`h4` | Prevents awkward word breaking |
| `text-wrap: pretty` | `p` | Standard paragraphs |

### Spacing & Layout

- **Max width:** `1155px` (content max-width)
- **Inner padding:** `clamp(1.25rem, 4.17vw, 3.75rem)` on container-page
- **Hero image:** 866×1236 source, displayed at up to 350px wide (500px tall), responsive below 390px
- **Timeline columns:** 443px each with 149px gap (desktop); single column on mobile
- **Education cards:** 510×146/122px proportion maintained
- **Digital flow cards:** 4-up connected pipeline at ≥1280px, 2-up on tablet, stacked on mobile; progress accent at 32% / 54% / 76% / 100%
- **Why cards:** 4×248px + 2×510px layout, blush highlight surface with crimson edge

### Premium Surface System

The page uses a warm, layered SaaS-style visual language built from reusable primitives in `src/index.css`:

- **Ambient page background** — three fixed radial gradients over `#fff9f9` for subtle depth
- **Section tints** — translucent `.section-ivory`, `.section-paper`, `.section-blush`, `.section-white` over the ambient body; avoids flat full-width color blocks
- **`.surface-card`** — off-white warm gradient, 12px radius, low-opacity border, layered ambient shadow, 3px hover lift and border/shadow transition
- **`.surface-card-accent`** — crimson left-edge accent for grant cards
- **`.icon-tile` / `.icon-tile-solid`** — soft tinted and solid crimson icon containers
- **`.stat-value`** — crimson gradient metrics for emphasis
- **`.accent-heading`** — small crimson rule for publication/skill group headings
- **`.dot-grid` / `.ambient-glow`** — barely visible decorative overlays (contact section, hero portrait)
- **Buttons** — soft crimson gradient/fill with depth on hover; outline buttons use inset rings and subtle shadows
- **Motion** — 220–240ms transitions with `cubic-bezier(0.22, 1, 0.36, 1)`; disabled under `prefers-reduced-motion`

### Shadows & Borders

- **Card:** warm gradient surface, `rgba(223,184,188,0.45)` border, 12px radius, ambient layered shadow
- **Section separators:** inset 1px blush hairline (no layout shift)
- **Focus-visible:** `2px solid #da1b2e` (`--color-crimson`) with `3px` offset
- **Nav bar:** `shadow-[0_8px_30px_rgba(31,30,30,0.06)]`, `backdrop-blur-md`

## 10. Sections (Exact Order)

1. **HeroSection** — Name, designation, qualifications, intro, "Contact Me" / "Download Resume" / "Call Now" buttons, phone/email/location
2. **ProfessionalSummary** — 18+ years experience, expertise bullets (examination governance, automation, OBE, NAAC/NBA, AI web apps)
3. **CareerSection** — Professional timeline with two independently staggered columns (left: items 1/3, right: items 2/4); mobile: single left-line timeline
4. **EducationCards** — 4 qualification cards (Ph.D., MBA, M.E., B.E. all Anna University)
5. **AchievementGrid** — 6 achievement cards (Zero Major Errors, Process Automation, 10+ Web Apps, Reduced Workload, Self-Service Portals, Transparency & Readiness)
6. **ResearchSection** — Impact & Publications stats (15 JP / 8 CP / 3 BC / 3 Patents), Grants (AICTE-IDEA LAB ₹90 Lakhs, CSIR ₹25K), Recent Key Publications (Biodiesel, Advanced Manufacturing)
7. **LeadershipSection** — 6 professional role cards (Institutional Leadership, Curriculum Development, QA, Digital Transformation, Training & Development, Event Management) + Invited Academic Engagements (3 Resource Person FDP sessions: AI Tools for Effective Teaching & Learning, Student Performance Assessment & Evaluation, AI for OBE Implementation & Effectiveness + 1 Roundtable Speaker session at Jeppiaar National Controllers of Examinations Leadership Conclave 2026) + Awards & Recognition (Best Researcher 2023, Best Performance 2012, Presidential Appreciation 2002) + Professional Skills & Expertise
8. **DigitalTransformation** — Connected 4-stage ecosystem as a card pipeline (Student Exam Services → Scheduling Engine → Examination Conduct → Evaluation & Results) with numbered steps, icons, and arrow connectors
9. **ProjectPortfolio** — 10 project cards in two-column layout with icons, descriptions, "View Application / View Project" links (all original URLs from reference)
10. **WhyWellSuitied** — 6 visually distinguished cards (Precision in Examinations, Institutional Leadership, Accreditation Knowledge, Digital Systems Expertise, Large-Scale Examination Management, Distinctive Professional Blend)
11. **ContactSection** — "Let's Connect" heading + email `mailto:sknarengopi@gmail.com`, phone `tel:+917200274636`, LinkedIn `https://www.linkedin.com/in/drnarendranathansk/`, location Chennai, Tamil Nadu, "Contact Me" / "Call Now" buttons + **Send an Enquiry** form (collapsible: opens on clicking the heading, auto-hides after successful submit, emails directly, stores nothing)
12. **Footer** — `Dr. Narendranathan S K | Controller of Examinations | Academic Leader | Researcher | Digital Transformation Specialist`

## 11. Responsive Breakpoints

The site has been tested and verified at the following viewport widths:

| Breakpoint | Width | Status |
|------------|-------|--------|
| **Desktop** | 1440px | ✅ No overflow, all sections layout correctly |
| **Laptop** | 1366px | ✅ No overflow, proper scaling |
| **Tablet** | 768px | ✅ Single-column stack, nav transforms |
| **Mobile** | 390px | ✅ Hamburger menu open/close, touch targets, no overflow |
| **Small mobile** | 360px | ✅ Full responsive, all elements usable |

**Key responsive behaviors:**
- **Header:** Fixed `top-0`, shrinks on scroll (bg-white/80 + shadow becomes visible)
- **Nav:** Hidden on mobile (`lg:hidden`), shown as horizontal list on lg+
- **Mobile menu:** `inert`/`aria-hidden` when closed; Escape key closes; `setOpen(false)` on link click
- **Timeline:** Desktop: two columns with gap; Mobile: single left-stacked line
- **Research stats:** 4-column grid on lg, 2-column on md, single stack on sm
- **Project cards:** Always 2-column, icons remain visible and tappable
- **Why cards:** 6 cards stack appropriately; desktop shows 3 per row, mobile shows 1-2

## 12. Contact & Links

### External Project Links (10 verified)

All project links are extracted from the reference website and open in new tabs:

1. **Verification System** — `https://act-verificationsystem.vercel.app/`
2. **COE Exam Services Application** — `https://actcoe1.vercel.app/`
3. **OBE Attainment System** — `https://act-obeattainment.vercel.app/`
4. **ACT Timetable Management System** — `https://act-timetable.vercel.app/`
5. **Admission Portal** — `https://act-admission.vercel.app/`
6. **Exam Scheduler AI** — `https://act-esetimetable.vercel.app/`
7. **Certificate Vault** — `https://act-certificatevault.vercel.app/`
8. **COE Management System** — `https://actcoe2.netlify.app/`
9. **HR Management System** — `https://act-hr-management.netlify.app/`
10. **Playschool ERP System** — `https://sparklebudserp.vercel.app/#/`

### Communication Links

- **Phone:** `tel:+917200274636` (click-to-call)
- **Email:** `mailto:sknarengopi@gmail.com` (click-to-email)
- **LinkedIn:** `https://www.linkedin.com/in/drnarendranathansk/` (opens in a new tab)
- **Location:** Chennai, Tamil Nadu
- **Enquiry form:** `POST /api/enquiry` → Resend REST API → `sknarengopi@gmail.com` (no database; see §5 "Enquiry Form")

All external links include `target="_blank"` and `rel="noopener noreferrer"` for security.

### Mobile Menu

- **Open:** Header burger button toggles `open` state
- **Close:** Escape key, clicking outside, or pressing "Contact Me"/"Call Now" buttons
- **Accessibility:** `aria-expanded`, `aria-label`, `aria-controls="mobile-menu"` on toggle; `inert` and `aria-hidden` attributes applied to menu div when closed
- **Focus trapping:** Not implemented (reference site does not trap focus), but Escape works and clicking links closes menu

## 13. Known Caveats

| Item | Note |
|------|------|
| **Background** | Warm ambient radial gradients plus translucent section tints; no external texture image is used |
| **Portrait asset** | `public/narendranathan-portrait.jpg` (866×1236, 138 KB) is the schema / fallback / Open-Graph portrait; the hero uses responsive WebP variants (`-480.webp` 18 KB, `-720.webp` 40 KB, `.webp` 63 KB). The original `narendranathan-portrait.png` (1.9 MB) has been removed |
| **Section heights** | Minor 1–2px differences from reference (e.g., research 991px vs 989px reference) are within visual tolerance; full screenshot QA performed at 1440/1366/390/360 |
| **Timeline column alignment** | Left-column items right-aligned to match reference positions; mobile stacks as single line |
| **Why cards** | Pink icon tiles used instead of plain icons as per project requirements, while preserving the two-column layout |
| **Font rendering** | Sora is the specified font; fallback to system sans-serif if not loaded; may render slightly differently across OSes |
| **Pixel-perfect** | Visual fidelity has been verified via headless Chrome CDP screenshots and CDP-based height/spacing comparisons; exact pixel matching is not claimed but all spacing, typography, color, and layout differences have been corrected to the closest achievable technical reality |
| **Enquiry form** | Requires Vercel (or another serverless host) plus `RESEND_API_KEY`; without the key the form reports that it is not configured and shows the `mailto:` fallback. Rate limiting is in-memory per serverless instance, so it is best-effort. No data is stored by the site |

## 14. Acknowledgments

- Reference website: https://dr-narendra-nath-s-k-z50el99.gamma.site/
- Visual identity: Crimson `#DA1B2E`, Blush `#F9D2D6`, Ivory `#FFF6F7`, Ink `#1F1E1E`, Body `#3B3535`, Border `#DFB8BC`, Sora font
- All project URLs are real reference links (Vercel/Netlify domains)
- Icons from [lucide-react](https://lucide.dev/)
- Font: [Sora](https://fonts.google.com/sora)
- Built with [Vite](https://vitejs.dev/), [React](https://react.dev/), [TypeScript](https://typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)

---

**Generated:** November 2026