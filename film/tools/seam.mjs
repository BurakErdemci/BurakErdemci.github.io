// Does the page ever cut the title or the runner? Prints the smallest gap while it opens.
import { open, args } from './lib.mjs'
const a = args()
for (const size of String(a.size ?? '1440x900,1000x650,1280x640,2560x1440').split(',')) {
  const s = await open({ size, query: 't=2' })
  const rows = await s.page.evaluate(async () => { const o = []; for (let p = 0.93; p <= 1; p += 0.0015) { window.__film.setProgress(p); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); o.push([+p.toFixed(4), window.__film.seam()]) } return o })
  const on = rows.filter((r) => r[1].open > 0), t = on.reduce((x, r) => (r[1].title < x[1].title ? r : x)), h = on.reduce((x, r) => (r[1].him < x[1].him ? r : x))
  console.log(size, 'title', t[1].title.toFixed(0), '@', t[0], '| runner', h[1].him.toFixed(0), '@', h[0])
  await s.close()
}
