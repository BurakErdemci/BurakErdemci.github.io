// How the scroll feels, in numbers, with real input events in a real browser.
// node tools/feel.mjs <url> [--only ends,places,rests,keys,bar,start,touch,calm,jumps,final]
import { createRequire } from 'node:module'
import { trackpad, notches } from './hand.mjs'
const { chromium } = createRequire(import.meta.url)(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const url = process.argv[2] ?? 'http://localhost:4210/', only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null
const on = (k) => !only || only.includes(k)
const browser = await chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--mute-audio'] })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function open({ size = [1280, 720], query = '', ...o } = {}) {
  const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, ...o }), page = await ctx.newPage(), errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) }); page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(url + query); await page.waitForFunction(() => window.__film?.ready); await page.evaluate(() => window.__film.load())
  await page.evaluate(() => { const L = window.__log = []; addEventListener('wheel', () => { window.__in ??= L.length }, { passive: true, capture: true }); (function f() { L.push([performance.now(), window.__film.getState().p, scrollY]); requestAnimationFrame(f) })() })
  if (!query) await sleep(1800)
  const cdp = await ctx.newCDPSession(page), x = size[0] / 2, y = size[1] / 2
  if (!o.hasTouch) await page.mouse.move(x, y)
  return {
    page, cdp, errors, close: () => ctx.close(),
    p: () => page.evaluate(() => window.__film.getState().p),
    put: async (p) => { await page.evaluate((v) => window.__film.setProgress(v), p); await sleep(350) },
    /** Sends [ms, px] on time, without waiting for the page. Returns when the last one is out. */
    hand: async (ev) => { const t0 = performance.now(), sent = []; for (const [t, d] of ev) { const w = t - (performance.now() - t0); if (w > 1) await sleep(w); sent.push(cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: d }).catch(() => {})) } await Promise.all(sent) },
    mark: () => page.evaluate(() => { window.__in = undefined; return window.__log.length }),
    log: (m) => page.evaluate((m) => ({ rows: window.__log.slice(m), first: window.__in === undefined ? -1 : window.__in - m }), m),
    still: async (max = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < max) { await sleep(120); if (await page.evaluate(() => { const l = window.__log.slice(-18), e = l.at(-1)[1]; return l.length > 17 && l.every((x) => Math.abs(x[1] - e) < 2e-5) })) return } },
  }
}
/** The rests, read from the source: the page itself does not expose them. */
async function rests() { const { createServer } = await import('vite'), v = await createServer({ logLevel: 'error', server: { middlewareMode: true, hmr: false } }); const m = await v.ssrLoadModule('/src/rests.ts'); await v.close(); return m }
const PLACES = [0.302, 0.53, 0.75, 0.886, 1.08, 1.217, 1.475, 1.528, 1.6, 1.63, 1.75, 1.85, 1.94]
try {
  if (on('ends')) for (const [name, make, every] of [['calm trackpad swipe', () => trackpad('normal'), 1300], ['hard trackpad swipe', () => trackpad('hard'), 1300], ['mouse wheel, 3 notches', () => notches(3, 60), 1000]]) {
    const s = await open(), end = await s.page.evaluate(() => window.__film.END), t0 = Date.now(); let n = 0
    while (n < 160) { const t = Date.now(); await s.hand(make().filter((e) => e[0] < every - 60)); n++; await sleep(Math.max(0, every - (Date.now() - t))); if ((await s.p()) >= end - 5e-4) break }
    console.log(`to the end, ${name} every ${every} ms: ${n} gestures, ${((Date.now() - t0) / 1000).toFixed(0)} s, errors ${s.errors.length}`); await s.close()
  }
  if (on('places')) {
    const s = await open()
    for (const at of PLACES) for (const [name, ev] of [['1 hard', trackpad('hard')], ['3 hard', [0, 420, 840].flatMap((o) => trackpad('hard', 1, o).filter((e) => e[0] < o + 400 || o === 840))]]) {
      const go = ev.filter((e) => e[0] < 1140), back = trackpad('normal', -1)
      await s.put(at); let m = await s.mark(); const k = (await s.page.evaluate(() => performance.now())) + (name[0] === '3' ? 970 : 130); await s.hand(ev); await s.still()
      const a = await s.log(m), e = a.rows.at(-1)[1], after = Math.max(0, (a.rows.findLast((r) => Math.abs(r[1] - e) > 2e-4)?.[0] ?? k) - k) / 1000
      const move = a.rows.findIndex((r, i) => i >= a.first && r[1] !== a.rows[0][1]) - a.first
      await s.put(at); await s.hand(go); await sleep(60); m = await s.mark(); await s.hand(back); await s.still()
      const b = await s.log(m), r = b.rows.slice(b.first); let top = 0; r.forEach((x, i) => { if (x[1] > r[top][1]) top = i })
      console.log(`p ${at} ${name}: ends ${e.toFixed(3)}, first motion after ${move} frame(s), moves on for ${after.toFixed(2)} s after the fingers lift | pulled back: wrong way ${((r[top][0] - r[0][0]) / 1000).toFixed(2)} s, ${(r[top][1] - r[0][1]).toFixed(4)}`)
    }
    await s.close()
  }
  if (on('rests')) {
    const s = await open(), fwd = [], bwd = []; await s.put(0)
    for (let i = 0; i < 30; i++) { await s.hand(trackpad('hard')); await s.still(); const p = await s.p(); if (fwd.at(-1) === p.toFixed(3)) break; fwd.push(p.toFixed(3)) }
    for (let i = 0; i < 30; i++) { await s.hand(trackpad('hard', -1)); await s.still(); const p = await s.p(); if (bwd.at(-1) === p.toFixed(3)) break; bwd.push(p.toFixed(3)) }
    console.log(`one hard swipe at a time, forward ${fwd.length}: ${fwd.join(' ')}\n  back ${bwd.length}: ${bwd.join(' ')}`); await s.close()
  }
  if (on('keys')) {
    const s = await open(), out = []; await s.put(0.299)
    for (const k of ['ArrowDown', 'PageDown', 'Space', 'ArrowUp', 'PageUp', 'Shift+Space', 'End', 'Home']) { await s.page.keyboard.press(k); const t = Date.now(); await s.still(); out.push(`${k} ${(await s.p()).toFixed(3)} (${((Date.now() - t) / 1000 - 0.3).toFixed(1)} s)`) }
    await s.put(1.153); await s.page.keyboard.press('Space'); await sleep(500); out.push(`Space where he hops ${(await s.p()).toFixed(3)}`)
    console.log('keys from 0.299:', out.join(', ')); await s.close()
  }
  if (on('bar')) {
    const s = await open(); await s.put(0.3); const m = await s.mark()
    for (let i = 1; i <= 30; i++) { await s.page.evaluate((f) => scrollTo(0, f * (document.documentElement.scrollHeight - innerHeight)), 0.2 + i * 0.01); await sleep(16) }
    await s.still(); const l = await s.log(m), r = l.rows; console.log(`scrollbar dragged 0.20 to 0.50 of the page: p ${(await s.p()).toFixed(4)}, went back ${r.some((x, i) => i > 25 && x[1] < r[i - 1][1])}, scrollbar left at ${await s.page.evaluate(() => +(scrollY / (document.documentElement.scrollHeight - innerHeight)).toFixed(4))}`)
    await s.close()
  }
  if (on('start')) for (const q of [0.98, 0.45, 1.3]) {
    const s = await open({ query: `?p=${q}` }); await sleep(500); const p0 = await s.p(), m = await s.mark(); await s.hand(trackpad('gentle')); await s.still(); const l = await s.log(m), p = l.rows.map((r) => r[1])
    console.log(`?p=${q}: opens at ${p0.toFixed(4)}, lowest after a forward swipe ${Math.min(...p).toFixed(4)}, rests at ${p.at(-1).toFixed(3)}`); await s.close()
  }
  if (on('jumps')) {
    // Every held picture as the very first thing a visitor sees, nothing loaded before it.
    const { RESTS } = await rests(), bad = []; let n = 0
    for (const q of RESTS.map((r) => r.b)) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage()
      page.on('console', (m) => { if (m.type() === 'error') bad.push(`${q}: ${m.text()}`) }); page.on('pageerror', (e) => bad.push(`${q}: ${e.message}`))
      await page.goto(`${url}?p=${q}`); await page.waitForFunction(() => window.__film?.ready); await sleep(1500)
      const s = await page.evaluate(() => [window.__film.getState().p, window.__film.errors]); n++
      if (Math.abs(s[0] - q) > 1e-6 || s[1].length) bad.push(`${q}: at ${s[0]} ${s[1]}`)
      await ctx.close()
    }
    console.log(`fresh load straight to each of ${n} rests: ${bad.length} problems`, bad.join(' | '))
  }
  if (on('touch')) {
    const s = await open({ size: [390, 844], hasTouch: true, isMobile: true }), out = []
    const finger = async (dist, ms, wait = 0) => { const n = Math.round(ms / 16), t = (type, y) => s.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y }] }); const y0 = dist > 0 ? 700 : 200; await t('touchStart', y0); for (let i = 1; i <= n; i++) { await t('touchMove', y0 - (dist * i) / n); await sleep(14) } if (wait) await sleep(wait); await t('touchEnd') }
    await s.put(0); let k = 0; while (k < 40) { await finger(350, 200); k++; await s.still(); const p = await s.p(); out.push(p.toFixed(3)); if (p >= (await s.page.evaluate(() => window.__film.END)) - 5e-4) break }
    console.log(`touch 390x844, flicks: ${k} to the end: ${out.join(' ')}`)
    await finger(-350, 200); await s.still(); const b = await s.p(); await s.put(0.3); await finger(250, 500, 700); const held = await s.p(); await sleep(150); console.log(`  back flick ${b.toFixed(3)}; a slow drag held for 0.7 s stays at ${held.toFixed(3)}; errors ${s.errors.length}`); await s.close()
  }
  if (on('calm')) {
    const s = await open({ reducedMotion: 'reduce' }), seen = new Set(); let n = 0; while (n < 80) { await s.hand(trackpad('normal')); n++; const p = await s.p(); seen.add(p.toFixed(3)); if (p >= (await s.page.evaluate(() => window.__film.END)) - 5e-4) break }
    console.log(`reduced motion: ${n} swipes, stills ${[...seen].join(' ')}`); await s.close()
  }
  if (on('final')) {
    const s = await open({ size: [390, 844], hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    const { page } = s, end = await page.evaluate(() => window.__film.END)
    await s.put(end)
    const line = page.getByRole('textbox', { name: 'SIRADAKİ PROJE' })
    await line.tap()
    await line.fill('Bir oyun')
    await page.setViewportSize({ width: 390, height: 510 })
    for (const key of ['Home', 'ArrowRight', 'PageUp', 'End', 'Space', 'm', '1', '2']) await page.keyboard.press(key)
    const box = await line.boundingBox()
    if (!box || box.y < 0 || box.y + box.height > 510 || await line.inputValue() !== 'Bir oyun m12' || await s.p() !== end)
      throw Error('Editing moved the film, lost the line or stole a key')
    await page.getByRole('button', { name: /Geri al/ }).tap()
    await page.waitForFunction(() => window.__film.getState().p < .045)
    console.log('final: typing at 390x510, reduced undo to', await s.p(), 'errors', s.errors.length)
    await s.close()
  }
} finally { await browser.close() }
