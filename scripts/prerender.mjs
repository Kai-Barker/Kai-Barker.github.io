// Writes a ready-made HTML page for each view (/, /games/, /hardware/), so every
// link has its own title and preview image and the page shows before the JS loads.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const { render, disciplines } = await import('../.ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const site = 'https://kai-barker.github.io'
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

for (const { id, path, title, description } of disciplines) {
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${site}${path}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${site}${path}">`,
    `<meta property="og:image" content="${site}/assets/preview-${id}.png">`,
    `<meta property="og:type" content="website">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n')
  const html = template
    .replace(/<!--meta-->[^]*<!--\/meta-->/, () => meta)
    .replace('<!--app-->', () => render(id))
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, html)
  if (id === 'web') await writeFile('dist/404.html', html)
  console.log(`prerendered ${path}`)
}
await rm('.ssr', { recursive: true })
