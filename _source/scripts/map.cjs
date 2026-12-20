// Real GTA basemap for "Where we work": MapLibre GL + OpenFreeMap vector tiles (OpenStreetMap data), rendered once at
// build time in headless Chromium, recoloured to the NSR asphalt palette, service-city boundaries (Nominatim/OSM) filled
// in NSR blue. Output: public/img/map-{960,1600,2400}.{avif,webp} via scripts/map_post.py + src/data/map.json (marker
// positions in % from the real projection). Run: node scripts/map.cjs && python3 scripts/map_post.py
const pw = require('playwright-core')
const fs = require('fs'), path = require('path')
const APP = path.join(__dirname, '..'), TMP = process.env.MAPTMP || path.join(process.env.HOME, '.hermes/cache/scratch/nsrmap')
const CITIES = [['Brampton', 43.7315, -79.7624], ['Mississauga', 43.589, -79.6441], ['Caledon', 43.8668, -79.8586], ['Toronto', 43.6532, -79.3832], ['Etobicoke', 43.6205, -79.5132], ['Vaughan', 43.8361, -79.4983], ['Woodbridge', 43.7834, -79.5996], ['North York', 43.7615, -79.4111], ['HQ', 43.762, -79.676]]
;(async () => {
  const polys = {}
  for (const c of ['Brampton', 'Mississauga', 'Caledon']) {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${c},Ontario,Canada&format=json&polygon_geojson=1&polygon_threshold=0.0008&limit=1`, { headers: { 'User-Agent': 'ITRS-preview-build/1.0 (info@itrapidsupport.com)' } })
    const j = await r.json(); polys[c] = j[0].geojson
    await new Promise((s) => setTimeout(s, 1200))
  }
  const b = await pw.chromium.launch({ executablePath: process.env.CHROME, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
  for (const [tag, W, H, bounds] of [['wide', 1600, 1000, [[-80.12, 43.47], [-79.22, 43.96]]], ['tall', 900, 1100, [[-80.0, 43.47], [-79.3, 43.96]]]]) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })
    p.on('console', (m) => m.type() === 'error' && console.log('console', m.text().slice(0, 200)))
    await p.setContent(`<!doctype html><html><head><link rel="stylesheet" href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css"><style>html,body,#m{margin:0;width:100%;height:100%;background:#1b2125}</style></head><body><div id="m"></div><script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script></body></html>`, { waitUntil: 'load' })
    const out = await p.evaluate(async ({ polys, bounds, CITIES }) => {
      const style = await (await fetch('https://tiles.openfreemap.org/styles/dark')).json()
      const keep = []
      for (const l of style.layers) {
        const id = l.id
        if (l.type === 'symbol') continue // own labels on top
        if (l.type === 'background') l.paint = { 'background-color': '#1b2125' }
        else if (l.type === 'fill' && /water/.test(id)) l.paint = { 'fill-color': '#0d1418' }
        else if (l.type === 'fill' && /park|wood|landcover|landuse|grass/.test(id)) l.paint = { 'fill-color': '#1f282d', 'fill-opacity': 0.9 }
        else if (l.type === 'fill' && /building/.test(id)) continue
        else if (l.type === 'fill') l.paint = { ...(l.paint || {}), 'fill-color': '#20282d' }
        else if (l.type === 'line' && /motorway|trunk/.test(id) && !/casing/.test(id)) l.paint = { ...(l.paint || {}), 'line-color': '#7d8b94' }
        else if (l.type === 'line' && /primary|secondary/.test(id) && !/casing/.test(id)) l.paint = { ...(l.paint || {}), 'line-color': '#46525a' }
        else if (l.type === 'line' && /rail/.test(id)) l.paint = { ...(l.paint || {}), 'line-color': '#333d43' }
        else if (l.type === 'line' && /casing/.test(id)) l.paint = { ...(l.paint || {}), 'line-color': '#1b2125' }
        else if (l.type === 'line' && /water/.test(id)) l.paint = { ...(l.paint || {}), 'line-color': '#0d1418' }
        else if (l.type === 'line' && /boundary/.test(id)) continue
        else if (l.type === 'line') l.paint = { ...(l.paint || {}), 'line-color': '#333d44' }
        keep.push(l)
      }
      style.layers = keep
      const map = new maplibregl.Map({ container: 'm', style, bounds, fitBoundsOptions: { padding: 0 }, interactive: false, attributionControl: false, preserveDrawingBuffer: true, fadeDuration: 0 })
      await new Promise((r) => map.once('load', r))
      for (const [c, g] of Object.entries(polys)) {
        map.addSource('p' + c, { type: 'geojson', data: { type: 'Feature', geometry: g, properties: {} } })
        map.addLayer({ id: 'pf' + c, type: 'fill', source: 'p' + c, paint: { 'fill-color': '#1c74a4', 'fill-opacity': 0.3 } })
        map.addLayer({ id: 'pl' + c, type: 'line', source: 'p' + c, paint: { 'line-color': '#58aede', 'line-width': 1.6, 'line-opacity': 0.95 } })
      }
      await new Promise((r) => map.once('idle', r))
      await new Promise((r) => setTimeout(r, 1500))
      const c = map.getContainer().getBoundingClientRect()
      const pts = {}
      for (const [n, la, ln] of CITIES) { const q = map.project([ln, la]); pts[n] = [+(q.x / c.width * 100).toFixed(2), +(q.y / c.height * 100).toFixed(2)] }
      return { pts, w: c.width, h: c.height, b: map.getBounds().toArray() }
    }, { polys, bounds, CITIES })
    await p.screenshot({ path: path.join(TMP, `map-${tag}.png`) })
    fs.writeFileSync(path.join(TMP, `map-${tag}.json`), JSON.stringify(out))
    console.log(tag, JSON.stringify(out))
    await p.close()
  }
  await b.close()
  const wide = JSON.parse(fs.readFileSync(path.join(TMP, 'map-wide.json'))), tall = JSON.parse(fs.readFileSync(path.join(TMP, 'map-tall.json')))
  fs.writeFileSync(path.join(APP, 'src/data/map.json'), JSON.stringify({ wide, tall }, null, 1))
})().catch((e) => { console.error(e); process.exit(1) })
