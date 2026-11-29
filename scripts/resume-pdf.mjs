// `npm run resume`: renders client/public/Shridhar_Chavan_Resume.pdf (the hero "Resume" button) from
// the hand-edited scripts/resume.html (two A4 pages, Ember accent, print-safe, selectable text).
// Facts must come only from shared/profile.json + shared/projects.json. No phone number, by design.
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const font = (pkg, file) =>
  readFile(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).then(
    (b) => `data:font/woff2;base64,${b.toString('base64')}`,
  )
const [display, body] = await Promise.all([
  font('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2'),
  font('geist', 'geist-latin-wght-normal.woff2'),
])
const faces = `@font-face { font-family: D; src: url(${display}); font-weight: 200 800; }
  @font-face { font-family: B; src: url(${body}); font-weight: 100 900; }`
const html = (await readFile(path.join(root, 'scripts/resume.html'), 'utf8')).replace(
  '/* FONTS */',
  faces,
)

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
const out = path.join(root, 'client/public/Shridhar_Chavan_Resume.pdf')
await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true })
await browser.close()
console.log(`[resume] ${path.relative(root, out)}`)
