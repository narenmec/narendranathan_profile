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
│   └─ narendranathan-portrait.jpg   # Optimized portrait (866×1236)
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
│  │      └─ Footer.tsx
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
├─ index.html                    # HTML template with SEO/OG/JSON-LD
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
- `index.html` — fully hydrated HTML with SEO metadata, Open Graph tags, JSON-LD
- `assets/index-CSS-HASH.css` — optimized critical CSS (~33 kB gzipped)
- `assets/index-JS-HASH.js` — optimized bundle (~277 kB gzipped)

**Build succeeds when:** `tsc -b && vite build` completes with no errors.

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

**The `dist/` folder is self-contained** — no runtime dependencies, no build steps required on the server.

## 7. Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server at http://127.0.0.1:5173/ |
| `npm run build` | Production build (`tsc -b && vite build`) |
| `npm run lint` | Run TypeScript/lint check (configured in project) |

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
- **`sections/HeroSection.tsx`** — Hero with portrait, designation, highlights buttons, contact info (phone/email/location)
- **`sections/ProfessionalSummary.tsx`** — Summary paragraph + expertise bullets
- **`sections/CareerSection.tsx`** — Two-column timeline (left: 1/3 items, right: 2/4 items); mobile stacks single file
- **`sections/ResearchSection.tsx`** — Statistics grid (4 cols lg), grants cards, publications list; height ≈989px
- **`sections/LeadershipSection.tsx`** — Grid of 6 professional role cards + Awards (3 cards) + Skills list
- **`sections/ProjectPortfolio.tsx`** — 10 project cards in two-column layout; each has title, description, icon, "View Application" link
- **`sections/ContactSection.tsx`** — "Let's Connect" heading + phone/email/location/buttons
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
- **Hero image:** 433×618px (optimized), displayed responsively
- **Timeline columns:** 443px each with 149px gap (desktop); single column on mobile
- **Education cards:** 510×146/122px proportion maintained
- **Digital stage widths:** 12.5% / 25% / 37.5% / 50% with heights 87/111/111/135
- **Why cards:** 4×248px + 2×510px layout

### Shadows & Borders

- **Card:** `border-blush-line` (`#dfb8bc`), subtle radius
- **Focus-visible:** `2px solid #da1b2e` (`--color-crimson`) with `3px` offset
- **Nav bar:** `shadow-[0_8px_30px_rgba(31,30,30,0.06)]`, `backdrop-blur-md`

## 10. Sections (Exact Order)

1. **HeroSection** — Name, designation, qualifications, intro, "Contact Me" / "Call Now" buttons, phone/email/location
2. **ProfessionalSummary** — 18+ years experience, expertise bullets (examination governance, automation, OBE, NAAC/NBA, AI web apps)
3. **CareerSection** — Professional timeline with two independently staggered columns (left: items 1/3, right: items 2/4); mobile: single left-line timeline
4. **EducationCards** — 4 qualification cards (Ph.D., MBA, M.E., B.E. all Anna University)
5. **AchievementGrid** — 6 achievement cards (Zero Major Errors, Process Automation, 10+ Web Apps, Reduced Workload, Self-Service Portals, Transparency & Readiness)
6. **ResearchSection** — Impact & Publications stats (15 JP / 8 CP / 3 BC / 3 Patents), Grants (AICTE-IDEA LAB ₹90 Lakhs, CSIR ₹25K), Recent Key Publications (Biodiesel, Advanced Manufacturing)
7. **LeadershipSection** — 6 professional role cards (Institutional Leadership, Curriculum Development, QA, Digital Transformation, Training & Development, Event Management) + Awards & Recognition (Best Researcher 2023, Best Performance 2012, Presidential Appreciation 2002) + Professional Skills & Expertise
8. **DigitalTransformation** — Connected 4-stage workflow diagram (Student Exam Services → Scheduling Engine → Examination Conduct → Evaluation & Results)
9. **ProjectPortfolio** — 10 project cards in two-column layout with icons, descriptions, "View Application / View Project" links (all original URLs from reference)
10. **WhyWellSuitied** — 6 visually distinguished cards (Precision in Examinations, Institutional Leadership, Accreditation Knowledge, Digital Systems Expertise, Large-Scale Examination Management, Distinctive Professional Blend)
11. **ContactSection** — "Let's Connect" heading + phone `tel:+917200274636`, email `mailto:sknarengopi@gmail.com`, location Chennai, Tamil Nadu, "Contact Me" / "Call Now" buttons
12. **Footer** — `Dr. Narendranathan S K | Controller of Examinations | Academic Leader | Digital Transformation Specialist`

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
- **Location:** Chennai, Tamil Nadu

All external links include `target="_blank"` and `rel="noopener noreferrer"` for security.

### Mobile Menu

- **Open:** Header burger button toggles `open` state
- **Close:** Escape key, clicking outside, or pressing "Contact Me"/"Call Now" buttons
- **Accessibility:** `aria-expanded`, `aria-label`, `aria-controls="mobile-menu"` on toggle; `inert` and `aria-hidden` attributes applied to menu div when closed
- **Focus trapping:** Not implemented (reference site does not trap focus), but Escape works and clicking links closes menu

## 13. Known Caveats

| Item | Note |
|------|------|
| **Background texture** | Very mild `bg-blush` (`#F9D2D6`) tint applied to body for cohesion; not a full-image texture to keep the site professional and fast-loading |
| **Portrait asset** | `public/narendranathan-portrait.jpg` (866×1236, 138 KB) is the optimized asset; the original `narendranathan-portrait.png` (1.9 MB) has been removed |
| **Section heights** | Minor 1–2px differences from reference (e.g., research 991px vs 989px reference) are within visual tolerance; full screenshot QA performed at 1440/1366/390/360 |
| **Timeline column alignment** | Left-column items right-aligned to match reference positions; mobile stacks as single line |
| **Why cards** | Pink icon tiles used instead of plain icons as per project requirements, while preserving the two-column layout |
| **Font rendering** | Sora is the specified font; fallback to system sans-serif if not loaded; may render slightly differently across OSes |
| **Pixel-perfect** | Visual fidelity has been verified via headless Chrome CDP screenshots and CDP-based height/spacing comparisons; exact pixel matching is not claimed but all spacing, typography, color, and layout differences have been corrected to the closest achievable technical reality |

## 14. Acknowledgments

- Reference website: https://dr-narendra-nath-s-k-z50el99.gamma.site/
- Visual identity: Crimson `#DA1B2E`, Blush `#F9D2D6`, Ivory `#FFF6F7`, Ink `#1F1E1E`, Body `#3B3535`, Border `#DFB8BC`, Sora font
- All project URLs are real reference links (Vercel/Netlify domains)
- Icons from [lucide-react](https://lucide.dev/)
- Font: [Sora](https://fonts.google.com/sora)
- Built with [Vite](https://vitejs.dev/), [React](https://react.dev/), [TypeScript](https://typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)

---

**Generated:** November 2026