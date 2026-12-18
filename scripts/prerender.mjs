import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const distDir = resolve(root, 'dist')
const ssrDir = resolve(root, '.ssr')
const indexFile = resolve(distDir, 'index.html')
const ssrEntry = resolve(ssrDir, 'entry-server.js')
const marker = '<div id="root"></div>'

if (!existsSync(indexFile)) {
  throw new Error(`Prerender failed: ${indexFile} not found. Run "vite build" first.`)
}
if (!existsSync(ssrEntry)) {
  throw new Error(`Prerender failed: ${ssrEntry} not found. Run the SSR build first.`)
}

try {
  const { render } = await import(pathToFileURL(ssrEntry).href)
  const template = readFileSync(indexFile, 'utf8')

  if (!template.includes(marker)) {
    throw new Error('Prerender failed: root marker not found in dist/index.html.')
  }

  const appHtml = render()
  writeFileSync(indexFile, template.replace(marker, `<div id="root">${appHtml}</div>`), 'utf8')
  console.log(`Prerendered ${appHtml.length.toLocaleString()} characters into dist/index.html`)
} finally {
  rmSync(ssrDir, { recursive: true, force: true })
}
