// Local Playwright screenshots + console/broken-image check. node qa/shots.cjs <base> <outdir> [routes comma] [widths comma]
const { chromium } = require('playwright')
const fs = require('fs')
const base = process.argv[2] || 'http://localhost:4180/national-snow-removal-preview/'
const out = process.argv[3] || 'qa-out'
const routes = (process.argv[4] || '/,/commercial/,/residential-snow-removal-services-in-mississauga/,/contact-us/').split(',')
const widths = (process.argv[5] || '1440,390').split(',').map(Number)
const full = process.env.FULL === '1'
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const b = await chromium.launch({ executablePath: process.env.PW_EXE || require('os').homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
  const report = []
  for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : w < 1000 ? 1024 : 900 }, deviceScaleFactor: w < 500 && !full ? 2 : 1, isMobile: w < 500, hasTouch: w < 500, reducedMotion: process.env.REDUCE ? 'reduce' : 'no-preference' })
    for (const r of routes) {
      const p = await ctx.newPage()
      const errs = []
      p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
      p.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
      p.on('response', (res) => { if (res.status() >= 400 && !res.url().endsWith('favicon.ico')) errs.push(res.status() + ' ' + res.url()) })
      await p.goto(base.replace(/\/$/, '') + r, { waitUntil: 'load' })
      await p.waitForTimeout(2500)
      // scroll through so lazy images + reveals fire, then back to top
      const H = await p.evaluate(() => document.documentElement.scrollHeight)
      for (let y = 0; y < H; y += 600) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(60) }
      await p.waitForTimeout(400)
      const info = await p.evaluate(() => {
        const vw = document.documentElement.clientWidth
        const over = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > vw + 1) && getComputedStyle(e).position !== 'fixed' && !e.closest('.svc-peek,[aria-hidden="true"],.overflow-hidden') }).slice(0, 5).map((e) => e.tagName + '.' + (e.className?.baseVal ?? e.className).toString().slice(0, 60))
        const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src)
        return { sw: document.documentElement.scrollWidth, vw, over, broken, h1: document.querySelectorAll('h1').length, title: document.title }
      })
      await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(900)
      const name = `${w}-${r === '/' ? 'home' : r.replace(/\//g, '')}`
      if (full) {
        const vh = p.viewportSize().height
        const H2 = await p.evaluate(() => document.documentElement.scrollHeight)
        info.H = H2
        let k = 0
        for (let y = 0; y < H2 && k < 30; y += vh, k++) {
          await p.evaluate((y) => { (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)) }, y)
          await p.waitForTimeout(450)
          await p.screenshot({ path: `${out}/${name}-t${String(k).padStart(2, '0')}.png` })
        }
      } else await p.screenshot({ path: `${out}/${name}.png` })
      report.push({ w, r, errs, ...info })
      await p.close()
    }
    await ctx.close()
  }
  await b.close()
  fs.writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1))
  for (const x of report) console.log(x.w, x.r, 'errs', x.errs.length, x.errs.slice(0, 2).join(' | '), 'overflow', x.sw > x.vw ? x.sw : 'no', x.over.join(','), 'broken', x.broken.length, 'h1', x.h1)
})()
