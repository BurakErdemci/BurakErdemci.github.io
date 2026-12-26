// Is the runner staged? Samples his feet and head on screen through the whole film and reports every stretch where he leaves the frame.
// node tools/stage.mjs [--size 1440x900,390x844] [--from 0.31] [--to 0.94] [--verbose]
import { open, args } from './lib.mjs'
const a = args()
for (const size of String(a.size ?? '1440x900,1000x650,2560x1440,390x844').split(',')) {
  const s = await open({ size, query: 't=2', touch: size.startsWith('390') })
  const rows = await s.page.evaluate(async ([from, to]) => {
    const out = []
    for (let p = from; p <= to; p += 0.001) { window.__film.setProgress(p); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); out.push([+p.toFixed(4), window.__film.him()]) }
    return out
  }, [Number(a.from ?? 0.31), Number(a.to ?? 0.94)])
  const bad = [], [, H] = size.split('x').map(Number)
  let run = null, small = 1e9, smallAt = 0
  for (const [p, h] of rows) {
    if (!h.on) continue
    const out = Math.abs(h.feet[0]) > 0.95 || Math.abs(h.head[0]) > 0.95 || h.head[1] > 0.95 || h.feet[1] < -0.97 || h.feet[2] > 1, px = ((h.head[1] - h.feet[1]) / 2) * H
    if (px < small && !out) { small = px; smallAt = p }
    if (a.verbose) console.log(p, 'x', h.feet[0], 'y', h.feet[1], h.head[1], 'px', px.toFixed(0), out ? 'OUT' : '')
    if (out) { if (run) run[1] = p; else bad.push((run = [p, p])) } else run = null
  }
  console.log(size, 'out of frame:', bad.length ? bad.map((b) => b.join('-')).join(', ') : 'never', '| smallest', small.toFixed(0) + 'px @', smallAt, '| errors', s.errors.length, s.errors[0] ?? '')
  await s.close()
}
