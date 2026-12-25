import { existsSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * Zero-dependency SEO regression checks for the prerendered production build.
 * Run after `npm run build` (or use `npm run validate:seo`).
 */
const SITE = 'https://narendranathan.vercel.app'
const EXPECTED_TITLE =
  'Dr. Narendranathan S K | Academic Leader | Controller of Examinations'
const EXPECTED_DESCRIPTION_START = 'Official website of Dr. Narendranathan S K'
const LINKEDIN = 'https://www.linkedin.com/in/drnarendranathansk/'

const root = process.cwd()
const dist = resolve(root, 'dist')
const results = []
let failed = 0

function check(name, condition, detail = '') {
  const ok = Boolean(condition)
  results.push({ name, ok, detail })
  if (!ok) failed += 1
}

function readIfExists(file) {
  return existsSync(file) ? readFileSync(file, 'utf8') : ''
}

function jpegSize(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null
  let offset = 2
  while (offset + 8 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1
      continue
    }
    const marker = buffer[offset + 1]
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2
      continue
    }
    const length = buffer.readUInt16BE(offset + 2)
    if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker)) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      }
    }
    offset += 2 + length
  }
  return null
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const indexFile = resolve(dist, 'index.html')
const html = readIfExists(indexFile)
check('dist/index.html exists', html.length > 0)
check(
  'exactly one <title>',
  (html.match(/<title>/g) ?? []).length === 1,
)
check(
  'title matches preferred SEO title',
  html.includes(`<title>${EXPECTED_TITLE}</title>`),
  (html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? 'missing',
)
check(
  'meta description present and unique',
  (html.match(/<meta\s+name="description"/g) ?? []).length === 1 &&
    html.includes(EXPECTED_DESCRIPTION_START),
)
check('no legacy meta keywords tag', !/<meta\s+name="keywords"/i.test(html))
check('html lang="en-IN"', /<html lang="en-IN">/.test(html))
check('author metadata present', /<meta\s+name="author"\s+content="Dr\. Narendranathan S K"/.test(html))
check(
  'robots meta allows indexing',
  /<meta\s+name="robots"\s+content="index, follow[^"]*"/.test(html) && !/noindex/i.test(html),
)
check(
  'exactly one canonical URL pointing to the homepage',
  (html.match(/<link\s+rel="canonical"/g) ?? []).length === 1 &&
    html.includes(`<link rel="canonical" href="${SITE}/"`),
)

// Open Graph / Twitter
const requiredMeta = [
  ['property', 'og:type', 'profile'],
  ['property', 'og:url', `${SITE}/`],
  ['property', 'og:image', `${SITE}/og-image.jpg`],
  ['property', 'og:image:type', 'image/jpeg'],
  ['property', 'og:image:width', '1200'],
  ['property', 'og:image:height', '630'],
  ['property', 'og:image:alt', 'Dr. Narendranathan S K'],
  ['name', 'twitter:card', 'summary_large_image'],
  ['name', 'twitter:image', `${SITE}/og-image.jpg`],
  ['name', 'twitter:title', 'Dr. Narendranathan S K'],
  ['name', 'theme-color', '#FFF6F7'],
]
for (const [attr, key, expected] of requiredMeta) {
  const pattern = new RegExp(
    `<meta\\s+${attr}="${escapeRegExp(key)}"\\s+content="${escapeRegExp(expected)}`,
  )
  check(`meta ${attr}="${key}"`, pattern.test(html), expected)
}

// Structured data
const jsonLdMatch = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
)
check('exactly one JSON-LD block', (html.match(/application\/ld\+json/g) ?? []).length === 1)
let graph = []
try {
  const parsed = JSON.parse(jsonLdMatch?.[1] ?? 'null')
  graph = parsed?.['@graph'] ?? []
  check('JSON-LD is valid JSON with @context and @graph', parsed?.['@context'] === 'https://schema.org' && graph.length >= 3)
} catch (error) {
  check('JSON-LD is valid JSON', false, error instanceof Error ? error.message : String(error))
}
const person = graph.find((node) => node['@type'] === 'Person') ?? {}
check('Person name', person.name === 'Dr. Narendranathan S K')
check(
  'Person alternateName covers target name variations',
  Array.isArray(person.alternateName) &&
    ['Narendranathan S K', 'Dr Narendranathan', 'Narendranathan'].every((name) =>
      person.alternateName.includes(name),
    ),
)
check('Person @id', person['@id'] === `${SITE}/#person`)
check('Person url', person.url === `${SITE}/`)
check('Person jobTitle', person.jobTitle === 'Controller of Examinations')
check('Person worksFor Agni College of Technology', /Agni College of Technology/.test(person.worksFor?.name ?? ''))
check('Person alumniOf Anna University', /Anna University/.test(person.alumniOf?.name ?? ''))
check('Person address in Chennai, Tamil Nadu, India', person.address?.addressLocality === 'Chennai' && person.address?.addressRegion === 'Tamil Nadu' && person.address?.addressCountry === 'IN')
check('Person image points to portrait', person.image?.url === `${SITE}/narendranathan-portrait.jpg`)
check('Person email is a plain address', /^[^@\s]+@[^@\s]+$/.test(person.email ?? ''))
check('Person sameAs lists only the verified LinkedIn profile', Array.isArray(person.sameAs) && person.sameAs.length === 1 && person.sameAs[0] === LINKEDIN)
check('Person knowsAbout has focused expertise topics', Array.isArray(person.knowsAbout) && person.knowsAbout.length >= 8)
check('Person has credentials and awards', Array.isArray(person.hasCredential) && person.hasCredential.length >= 4 && Array.isArray(person.award) && person.award.length >= 3)
check('ProfilePage links to Person and WebSite', graph.some((node) => node['@type'] === 'ProfilePage' && node.mainEntity?.['@id'] === `${SITE}/#person` && node.isPartOf?.['@id'] === `${SITE}/#website`))
check('WebSite node present and published by Person', graph.some((node) => node['@type'] === 'WebSite' && node.publisher?.['@id'] === `${SITE}/#person`))

// Prerendering, headings, images
check('React app is prerendered into #root', /<div id="root">(?!<\/div>)/.test(html) && html.includes('Controller of Examinations'))
check('exactly one <h1>', (html.match(/<h1[\s>]/g) ?? []).length === 1)
check('h1 contains the full name', /<h1[^>]*>Dr\. Narendranathan S K<\/h1>/.test(html))
check('multiple section <h2> headings', (html.match(/<h2[\s>]/g) ?? []).length >= 6)
check('logical <h3> subheadings', (html.match(/<h3[\s>]/g) ?? []).length >= 10)
check('semantic header, nav, main and footer landmarks', ['<header', '<nav', '<main', '<footer'].every((tag) => html.includes(tag)))
check('portrait has descriptive alt text', /alt="Dr\. Narendranathan S K, Controller of Examinations at Agni College of Technology \(Autonomous\), Chennai"/.test(html))
check('portrait uses responsive WebP <picture> source', html.includes('type="image/webp"') && html.includes('narendranathan-portrait-720.webp 720w'))
check('portrait has explicit width and height', /<img[^>]*width="866"[^>]*height="1236"/.test(html) || /<img[^>]*height="1236"[^>]*width="866"/.test(html))
check('LCP portrait is preloaded', html.includes('rel="preload"') && html.includes('imagesrcset="/narendranathan-portrait-480.webp 480w'))
check('Sora font is self-hosted and preloaded', html.includes('href="/fonts/sora-latin.woff2"') && html.includes('as="font"') && !/fonts\.(googleapis|gstatic)\.com/.test(html))
check('no meta keywords tag', !/name="keywords"/i.test(html))

// Public files
const robots = readIfExists(resolve(dist, 'robots.txt'))
check(
  'dist/robots.txt matches required policy',
  robots.includes('User-agent: *') &&
    robots.includes('Allow: /') &&
    robots.includes(`Sitemap: ${SITE}/sitemap.xml`) &&
    !/Disallow: \/(\s|$)/.test(robots),
)
const sitemap = readIfExists(resolve(dist, 'sitemap.xml'))
check('dist/sitemap.xml lists the canonical homepage only', sitemap.includes(`<loc>${SITE}/</loc>`) && (sitemap.match(/<loc>/g) ?? []).length === 1)
check('sitemap includes lastmod and portrait image entry', sitemap.includes('<lastmod>') && sitemap.includes(`${SITE}/narendranathan-portrait.jpg`))
check('sitemap has valid XML declaration and urlset', sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sitemap.includes('</urlset>'))

const ogFile = resolve(dist, 'og-image.jpg')
check('dist/og-image.jpg exists', existsSync(ogFile))
if (existsSync(ogFile)) {
  const bytes = readFileSync(ogFile)
  const size = jpegSize(bytes)
  check('og-image.jpg is a 1200×630 JPEG', size?.width === 1200 && size?.height === 630, size ? `${size.width}×${size.height}` : 'unreadable')
  check('og-image.jpg is reasonably sized', statSync(ogFile).size > 20_000 && statSync(ogFile).size < 500_000, `${statSync(ogFile).size} bytes`)
}
check('public/robots.txt is in sync', readIfExists(resolve(root, 'public', 'robots.txt')) === robots)
check('public/sitemap.xml is in sync', readIfExists(resolve(root, 'public', 'sitemap.xml')) === sitemap)
for (const asset of [
  'narendranathan-portrait.jpg',
  'narendranathan-portrait.webp',
  'narendranathan-portrait-480.webp',
  'narendranathan-portrait-720.webp',
]) {
  const file = resolve(dist, asset)
  check(`dist/${asset} exists`, existsSync(file) && statSync(file).size > 0)
}
for (const font of ['fonts/sora-latin.woff2', 'fonts/sora-latin-ext.woff2']) {
  const file = resolve(dist, font)
  check(`dist/${font} exists`, existsSync(file) && statSync(file).size > 10_000)
}

for (const result of results) {
  console.log(`${result.ok ? 'PASS' : 'FAIL'}  ${result.name}${!result.ok && result.detail ? ` (${result.detail})` : ''}`)
}
console.log(`\n${results.length - failed}/${results.length} SEO checks passed.`)
if (failed > 0) process.exit(1)
