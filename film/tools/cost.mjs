// What a held picture costs when nothing waits for the screen: frame time without vsync, at each p, on the built site.
// node tools/cost.mjs --p 1.45,1.516 [--size 1440x900] [--dpr 2]
import { open, args } from './lib.mjs'
const a = args(), s = await open({ size: a.size ?? '1440x900', dpr: a.dpr ?? 2, built: true, free: true, query: 't=2' })
for (const p of String(a.p).split(',').map(Number)) {
  await s.page.evaluate((v) => window.__film.setProgress(v), p); await s.page.waitForTimeout(500)
  await s.page.evaluate(() => window.__film.resetPerf()); await s.page.waitForTimeout(1200)
  const f = await s.page.evaluate(() => window.__film.perf()); console.log(p, 'p50', f.p50, 'p95', f.p95, 'frames', f.n, 'calls', f.drawCalls)
}
await s.close()
