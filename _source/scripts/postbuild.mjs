// Prerender: after `vite build` (client) + `vite build --ssr src/entry-server.tsx` (dist-ssr), write
// dist/<route>/index.html for every route with full markup + that route's head (title, description,
// canonical, OG, JSON-LD), plus dist/404.html. Preview only: refuses to build without noindex.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = join(dirname(fileURLToPath(import.meta.url)), '..')
const root = join(app, 'dist')
const ssr = await import(join(app, 'dist-ssr', 'entry-server.js'))
let shell = readFileSync(join(root, 'index.html'), 'utf8')
// Inline the (small) stylesheet so first paint needs no extra round trip; font URLs are already absolute (base path).
shell = shell.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, href) => {
  const css = readFileSync(join(root, href.replace(/^\/national-snow-removal-preview\//, '')), 'utf8')
  const pre = [...css.matchAll(/url\((\/[^)]*(?:big-shoulders-display-latin-wght|archivo-latin-wght)-normal[^)]*\.woff2)\)/g)].map((m) => m[1])
  return [...new Set(pre)].map((u) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${u}">`).join('') + `<style>${css}</style>`
})
// Load the app bundle after the load event: the prerendered HTML is complete and the hero animates in pure CSS,
// so hydration (React, motion) never competes with first paint / LCP on slow phones.
shell = shell.replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
shell = shell.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, src) =>
  `<script>addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.type='module';s.crossOrigin='';s.src='${src}';document.head.appendChild(s)},0)})</script>`)
if (!/addEventListener\('load'/.test(shell)) throw new Error('deferred app loader not injected')
if (!/name="robots" content="noindex/.test(shell)) throw new Error('noindex meta missing, refusing to build preview')

const page = async (path) => {
  // prerender at the base-relative path
  const html = await ssr.render(path)
  if (!html || html.length < 500) throw new Error(`prerender produced no markup for ${path}`)
  return shell.replace(/<!--SEO:START-->[\s\S]*?<!--SEO:END-->/, ssr.headHtml(path)).replace('<!--app-->', html)
}
let n = 0
for (const p of ssr.ROUTES) {
  const out = p === '/' ? join(root, 'index.html') : join(root, p.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, await page(p))
  n++
}
writeFileSync(join(root, '404.html'), await page('/404-not-found'))
if (!existsSync(join(root, '.nojekyll'))) writeFileSync(join(root, '.nojekyll'), '')
writeFileSync(join(root, 'routes.json'), JSON.stringify(ssr.ROUTES, null, 1))
// sitemap: canonical pages only (alias slugs /about, /ss, /1854-2, /1872-2 point their canonical elsewhere)
const urls = ssr.SEO.filter((e) => !e.canonicalPath && e.path !== '/crew').map((e) => `  <url><loc>${ssr.canonical(e.path)}</loc></url>`)
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
// Guard: no Zeitwerk/Arthex carry-over, no banned AI-fluff words, and no invented-claim markers in shipped files.
const BANNED = /zeitwerk|arthex|Nauman|lorem ipsum/i
const FLUFF = /seamless|cutting-edge|unparalleled|peace of mind|elevate|worry-free|top-tier|state-of-the-art/i
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]))
for (const f of walk(root).filter((f) => /\.(html|txt|json|js|css)$/.test(f))) {
  const t = readFileSync(f, 'utf8')
  const m = t.match(BANNED) || (f.endsWith('.html') ? t.match(FLUFF) : null)
  if (m) throw new Error(`banned string "${m[0]}" in ${f}`)
}
rmSync(join(app, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerender: ${n} routes + 404.html with full markup`)
