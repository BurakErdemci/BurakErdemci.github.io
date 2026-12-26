// Real wheel scroll through the built site, forward then back, with the pointer moving on demand.
// node tools/perf.mjs [--size 1440x900] [--dpr 2] [--cursor] [--sound] [--from 1.4]
import { open, args } from './lib.mjs'
const a = args()
const s = await open({ size: a.size ?? '1440x900', dpr: a.dpr ?? 2, built: true, lazy: true })
const END = await s.page.evaluate(() => window.__film.END)
const cdp = await s.ctx.newCDPSession(s.page); await cdp.send('Performance.enable')
const FROM = Number(a.from ?? 0)
if (FROM) { await s.page.evaluate(async (v) => { await window.__film.load(); window.__film.setProgress(v) }, FROM) }
await s.page.mouse.move(s.width / 2, s.height / 2); await s.page.waitForTimeout(1800)
if (a.sound) { await s.page.keyboard.press('m'); await s.page.waitForTimeout(2500) }
for (const dir of [1, -1]) {
  await s.page.evaluate(() => window.__film.resetPerf())
  const t0 = Date.now(); let k = 0, maxCalls = 0, at = 0, done = 0
  while (Date.now() - t0 < 90000) {
    await s.page.mouse.wheel(0, 75 * dir)
    if (a.cursor) { k += 0.12; await s.page.mouse.move(s.width * (0.5 + 0.35 * Math.sin(k)), s.height * (0.5 + 0.3 * Math.cos(k * 1.3))) }
    await s.page.waitForTimeout(24)
    const st = await s.page.evaluate(() => window.__film.getState())
    if (st.calls > maxCalls) { maxCalls = st.calls; at = st.p }
    if (dir > 0 ? st.p > END - 0.0005 : st.p < FROM + 0.0005) if (++done > 12) break
  }
  console.log(dir > 0 ? 'forward' : 'back', ((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify(await s.page.evaluate(() => window.__film.perf())), 'max calls', maxCalls, '@', at.toFixed(3))
}
const res = await s.page.evaluate(() => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).map((r) => [r.name.split('/').pop() || 'index', r.encodedBodySize]))
const film = res.filter((r) => r[0].endsWith('.mp4')).reduce((x, r) => x + r[1], 0), rest = res.filter((r) => !r[0].endsWith('.mp4')).reduce((x, r) => x + r[1], 0)
console.log('transfer KB', Math.round(rest / 1024), 'footage KB', Math.round(film / 1024), res.map((r) => r[0] + ':' + Math.round(r[1] / 1024)).join(' '))
console.log('errors', s.errors.length, s.errors, await s.page.evaluate(() => window.__film.errors))
await s.close()
