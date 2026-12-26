// How long the calm, the rise and the burst stand under a real hand: node tools/breath.mjs (no browser)
import { createServer } from 'vite'
import { ROOT } from './lib.mjs'
import { trackpad } from './hand.mjs'
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } })
const load = (f) => vite.ssrLoadModule(f), { Reel } = await load('/src/reel.ts'), { RESTS } = await load('/src/rests.ts'), { C } = await load('/src/districts/clips/score.ts')
const m = C.m, k = RESTS.findIndex((r) => r.a === m.hush[1]), [fight, quiet, both] = [RESTS[k - 1], RESTS[k], RESTS[k + 1]]
/** Seconds after the hand starts at which the film stands at each of these places. */
function when(from, dir, kind, marks) {
  const r = new Reel(), ev = trackpad(kind, dir), out = marks.map(() => null); r.set(from); let i = 0, was = from, settled = 0
  for (let t = 1000 / 60; t < 9000; t += 1000 / 60) {
    let sum = 0, at = 0; while (i < ev.length && ev[i][0] <= t) { sum += ev[i][1]; at = ev[i++][0] }
    if (sum) r.push(sum, at); r.advance(1 / 60, t)
    marks.forEach((q, j) => { if (out[j] === null && (r.p - q) * dir >= -1e-6) out[j] = +(t / 1000).toFixed(2) }); if (Math.abs(r.p - was) > 2e-6) settled = t; was = r.p
  }
  return { at: out, rest: +(settled / 1000).toFixed(2), p: +r.p.toFixed(4) }
}
for (const kind of ['gentle', 'normal', 'hard']) {
  const a = when(fight.b, 1, kind, [m.hush[0], quiet.a]), b = when(quiet.b, 1, kind, [m.press, m.burst, both.a]), c = when(both.a, -1, kind, [m.burst, m.press, quiet.a]), d = when(quiet.a, -1, kind, [m.hush[0]])
  console.log(kind.padEnd(7), `fight > quiet ${a.at[1]} s (stands ${a.rest}, p ${a.p}) | press ${b.at[0]}, burst ${b.at[1]}: rise ${(b.at[1] - b.at[0]).toFixed(2)} s, merged ${b.at[2]} (stands ${b.rest}, p ${b.p}) | back: quiet ${c.rest} p ${c.p}, fight ${d.rest} p ${d.p}`)
}
// The climb does not wait: a hand that pushes past its beginning and then stops, lies still on the glass or creeps, still gets the burst.
let bad = 0
const climb = (name, feed, { touch = false, from = quiet.b, quick = false } = {}) => {
  const r = new Reel(), at = {}; r.set(from); let slow = Infinity, was = from
  for (let t = 1000 / 60, k = 0; t < 14000; t += 1000 / 60, k++) {
    feed(r, t, k); r.advance(1 / 60, t); for (const [n, q] of [['climb', m.climb], ['burst', m.burst], ['merged', both.a]]) if (at[n] === undefined && r.p >= q - 1e-6) at[n] = t / 1000
    if (at.climb !== undefined && at.merged === undefined && t / 1000 > at.climb + 0.35) slow = Math.min(slow, r.p - was); was = r.p
  }
  const s = at.burst - at.climb, ok = s > (quick ? 1.6 : 2.7) && s < 3.7 && slow > 0 && r.p >= both.a - 1e-6; if (!ok) bad++
  console.log(ok ? 'ok  ' : 'FAIL', name, `climb to burst ${s.toFixed(2)} s, merged ${(at.merged - at.burst).toFixed(2)} s later, ends ${r.p.toFixed(4)}`)
}
const past = (r) => r.p < m.climb + 0.0002
climb('hand stops in mid-climb (wheel)', (r, t) => { if (past(r)) r.push(9, t) })
climb('finger lies still on the glass', (r, t, k) => { if (!k) r.hold(true); if (past(r)) r.push(9, t, true) })
climb('finger creeps on', (r, t, k) => { if (!k) r.hold(true); r.push(past(r) ? 9 : 0.4, t, true) })
climb('finger lets go in mid-climb', (r, t, k) => { if (!k) r.hold(true); if (past(r)) r.push(9, t, true); else r.hold(false, 0) })
for (const kind of ['gentle', 'normal', 'hard']) { const ev = trackpad(kind); let i = 0; climb(`${kind} swipe`, (r, t) => { while (i < ev.length && ev[i][0] <= t) r.push(ev[i][1], ev[i++][0]) }, { quick: kind === 'hard' }) }
{ // Back is free: turned round in mid-climb he gets the calm again, and may stop on the way.
  const r = new Reel(); r.set(quiet.b); let t = 0, top = 0; const go = (n, f) => { for (let i = 0; i < n; i++) { t += 1000 / 60; f?.(); r.advance(1 / 60, t); top = Math.max(top, r.p) } }
  while (r.p < m.climb + 0.0015) go(1, () => r.push(9, t)); for (const [q, d] of trackpad('normal', -1)) { while (t < q + 5000 && t < 5000) t += 1000 / 60; go(1, () => r.push(d, t)) } go(400)
  const ok = Math.abs(r.p - quiet.a) < 2e-4 && top < m.burst; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', 'turned round in mid-climb', `top ${top.toFixed(4)}, ends ${r.p.toFixed(4)}`)
}
console.log(bad ? bad + ' failed' : 'all passed')
await vite.close(); process.exit(bad ? 1 : 0)
