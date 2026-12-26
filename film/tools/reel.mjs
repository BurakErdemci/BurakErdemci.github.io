// The hand model without a browser: MacBook trackpad swipes (a short push, then the momentum tail macOS keeps sending)
// and mouse notches against src/reel.ts. node tools/reel.mjs
import { createServer } from 'vite'
import { ROOT } from './lib.mjs'
import { trackpad, notches } from './hand.mjs'
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } })
const { Reel, toClock } = await vite.ssrLoadModule('/src/reel.ts'), { RESTS, HANDS } = await vite.ssrLoadModule('/src/rests.ts'), { END } = await vite.ssrLoadModule('/src/districts/index.ts')

/** Plays [ms, px] events at `fps`; returns [ms, p] per frame. */
export function run(events, { p = 0, fps = 60, tail = 6000, until } = {}) {
  const r = new Reel(); r.set(p)
  const log = [[0, p]], dt = 1000 / fps, end = (events.at(-1)?.[0] ?? 0) + tail
  let i = 0
  for (let t = dt; t < end; t += dt) {
    // As the browser does it: everything since the last frame arrives as one event.
    let sum = 0, at = 0
    while (i < events.length && events[i][0] <= t) { if (sum && Math.sign(events[i][1]) !== Math.sign(sum)) { r.push(sum, at); sum = 0 } sum += events[i][1]; at = events[i++][0] }
    if (sum) r.push(sum, at)
    r.advance(dt / 1000, t); log.push([t, r.p])
    if (until?.(r.p, t)) break
  }
  return log
}
const rest = (p) => RESTS.findIndex((r) => p >= r.a - 1e-3 && p <= r.b + 1e-3), last = (l) => l.at(-1)[1]
const settle = (l, from) => { const e = last(l); return +(((l.findLast((x) => Math.abs(x[1] - e) > 2e-4)?.[0] ?? from) - from) / 1000).toFixed(2) }
const byHand = (p) => HANDS.some(([a, b]) => p >= a && p <= b)
let bad = 0
const check = (name, ok, note = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, note) }

console.log('film', toClock(END).toFixed(1), 's in', RESTS.length - 1, 'transitions:', RESTS.slice(1).map((r, i) => (toClock(r.b) - toClock(RESTS[i].b)).toFixed(1)).join(' '))
for (const kind of ['gentle', 'normal', 'hard']) {
  const wrong = []
  for (let i = 0; i < RESTS.length - 1; i++) {
    const f = run(trackpad(kind), { p: RESTS[i].b }), b = run(trackpad(kind, -1), { p: RESTS[i + 1].a })
    if (rest(last(f)) !== i + 1 && !byHand(last(f))) wrong.push(`${i}>${rest(last(f))}@${last(f).toFixed(3)}`)
    if (rest(last(b)) !== i && !byHand(last(b))) wrong.push(`${i + 1}<${rest(last(b))}@${last(b).toFixed(3)}`)
    if (f.some((x, k) => k && x[1] < f[k - 1][1]) || b.some((x, k) => k && x[1] > b[k - 1][1])) wrong.push(`${i} wrong way`)
  }
  check(`one ${kind} swipe is one picture, both ways, everywhere`, !wrong.length, wrong.join(' '))
}
for (const [name, pause] of [['at once', 0], ['in the tail', 500], ['late in the tail', 900]]) for (const [a, b] of [['hard', 'gentle'], ['normal', 'normal'], ['hard', 'hard']]) {
  const from = RESTS[1].b, one = trackpad(a), cut = one.lift + pause + 1, two = trackpad(b, 1, cut + 60), ev = [...one.filter((e) => e[0] < cut), ...two]
  const l = run(ev, { p: from }), n = rest(last(l))
  check(`second swipe ${name}: ${a} then ${b}`, n >= 2 && n <= 3, `rest 1 > ${n}`)
  const back = run([...one.filter((e) => e[0] < cut), ...trackpad(b, -1, cut + 60)], { p: from }), t0 = cut + 60
  const at = back.findIndex((x) => x[0] >= t0), turn = back.findIndex((x, k) => k > at && x[1] < back[k - 1][1])
  check(`reversal ${name}: ${a} then ${b}`, turn - at <= 2, `${turn - at} frames, back at rest ${rest(last(back))}`)
}
// A swipe in the tail, after the film has already come to rest, has to open it.
{
  // The tram now runs all the way to the key. Use the short approach to the tram for a tail that outlasts the glide.
  const one = trackpad('hard'), cut = 1500, from = 3
  const l = run([...one.filter((e) => e[0] < cut), ...trackpad('gentle', 1, cut + 70)], { p: RESTS[from].b })
  const atCut = l.find(([ms]) => ms >= cut)[1]
  check('new swipe at the rest, tail still running', Math.abs(atCut - RESTS[from + 1].b) < 1e-4 && rest(last(l)) === from + 2, `rest ${from} > ${atCut} > ${rest(last(l))}`)
}
{ // Whatever he does on the way in, a page never stops half way: the film always comes to rest on a stop.
  const off = []
  for (let i = 0; i < RESTS.length - 1; i++) for (let wait = 0; wait < 3600; wait += 100) for (const kind of ['gentle', 'normal', 'hard']) {
    const ev = [...trackpad('hard').filter((e) => e[0] < wait), ...trackpad(kind, 1, wait + 40)], e = last(run(ev, { p: RESTS[i].b }))
    if (!byHand(e) && !RESTS.some((r) => Math.abs(e - (r.one ? r.a : r.b)) < 1e-4)) off.push(`${RESTS[i].b}+${wait}${kind}:${e.toFixed(4)}`)
  }
  check('two swipes at any distance always end on a rest', !off.length, `${off.length} ${off.slice(0, 5).join(' ')}`)
}
for (const kind of ['gentle', 'normal', 'hard']) for (const page of RESTS.filter((r) => r.text)) {
  const i = RESTS.indexOf(page), ev = [...trackpad(kind)], a = run(ev, { p: RESTS[i - 1].b })
  // On the way to the fallen giant a swipe may also end inside the fight, where only the hand moves the film.
  check(`${kind} swipe stops on the page ${page.b}`, rest(last(a)) === i || (last(a) < page.a && byHand(last(a))))
}
for (const pace of [650, 900, 1300, 1800, 2600]) for (const kind of ['gentle', 'normal', 'hard']) {
  let n = 0, r = 0; const ev = []; for (let k = 0; k < 130; k++) { const s = trackpad(kind, 1, k * pace); ev.push(...s.filter((e) => e[0] < (k + 1) * pace - 50)) }
  const seen = new Set(), l = run(ev, { until: (p) => { const q = RESTS.findIndex((x) => x.text && p >= x.a && p <= x.b); if (q >= 0) seen.add(q); return p >= END - 1e-6 } })
  if (l.at(-1)[1] < END - 1e-6) check(`${kind} swipes every ${pace} ms reach the end`, false, `stuck at ${last(l).toFixed(3)}`)
  if (seen.size < RESTS.filter((x) => x.text).length) check('every page is seen', false)
  console.log(`     whole film, ${kind} swipe every ${pace} ms: ${Math.ceil(l.at(-1)[0] / pace)} swipes, ${(l.at(-1)[0] / 1000).toFixed(0)} s`)
}
for (const [n, gap, pause] of [[1, 0, 1000], [3, 60, 1000], [5, 45, 900], [1, 0, 250]]) {
  const ev = []; for (let k = 0, t = 0; k < 200; k++) { for (const e of notches(n, gap, 1, t)) ev.push(e); t += n * gap + pause }
  const l = run(ev, { until: (p) => p >= END - 1e-6 }); console.log(`     whole film, ${n} notch(es) every ${n * gap + pause} ms: ${ev.filter((e) => e[0] <= l.at(-1)[0]).length} notches, ${(l.at(-1)[0] / 1000).toFixed(0)} s`)
}
{ // Slow scrubbing: 3 px per frame, no throw, and it stops when he pauses.
  const ev = Array.from({ length: 60 }, (_, i) => [i * 16, 3]), l = run(ev, { p: RESTS[2].b, tail: 400 }), v = l.slice(5, 55).map((x, i) => x[1] - l[i + 4][1])
  check('slow scrub moves every frame and waits', v.every((x) => x > 0) && Math.abs(l.at(-1)[1] - l.at(-10)[1]) < 1e-4, `p ${RESTS[2].b} > ${last(l).toFixed(4)}`)
}
{ // Swipes that follow each other: the film never sags between them.
  const l = run([...trackpad('normal').filter((e) => e[0] < 940), ...trackpad('normal', 1, 1000)], { p: RESTS[1].b, tail: 0 }).filter((x) => x[0] > 300 && x[0] < 1300), v = l.slice(3).map((x, i) => (toClock(x[1]) - toClock(l[i][1])) / 0.05)
  check('second swipe adds to the glide', Math.min(...v) > 0.85, `slowest ${Math.min(...v).toFixed(2)} film s/s`)
}
{ const ev = [...trackpad('normal').filter((e) => e[0] < 600), ...Array.from({ length: 50 }, (_, i) => [700 + i * 16, 3])], l = run(ev, { p: RESTS[1].b, tail: 0 }).slice(-12)
  check('a slow scrub takes over a running glide', (toClock(l.at(-1)[1]) - toClock(l[0][1])) / 0.183 < 0.6, `${((toClock(l.at(-1)[1]) - toClock(l[0][1])) / 0.183).toFixed(2)} film s/s`) }
{ const l = [], base = run(trackpad('normal'), { p: RESTS[1].b, fps: 120 }); for (const fps of [60, 30, 20]) { const x = run(trackpad('normal'), { p: RESTS[1].b, fps }); l.push([fps, Math.max(...x.map(([t, p]) => Math.abs(toClock(p) - toClock(base[Math.min(base.length - 1, Math.round(t / (1000 / 120)))][1]))))]) }
  check('same film at 60, 30 and 20 fps as at 120', l.every((x) => x[1] < 0.12), l.map((x) => `${x[0]}: ${x[1].toFixed(3)} s off`).join(', ')) }
{ const first = RESTS.slice(0, -1).map((r, i) => { const l = run(trackpad('normal'), { p: r.b }); return l.findIndex((x) => x[1] !== r.b) }); check('first frame after input moves', Math.max(...first) <= 1, first.join(' ')) }
{ const t = RESTS.slice(0, -1).map((r) => settle(run(trackpad('normal'), { p: r.b }), 0)); console.log('     one normal swipe, seconds until the next picture stands:', t.join(' ')) }
{ // The fight with Vorathul: whoever pushes inside it ends on the fallen giant, and only the push after that leaves. As a hand does it
  // (one swipe, a pause) and as a stalled machine does it (the same swipe with a hole in it, so that its second half looks like a new gesture).
  const page = RESTS.find((r) => HANDS.some(([a, b]) => a < r.a && r.a - b < 0.02 && r.a > b)), [a0] = HANDS.at(-1), off = [], stuck = []
  const burst = (d, gap, hole = 0) => d.map((v, i) => [i * gap + (i > 2 ? hole : 0), v]), kinds = { gentle: trackpad('gentle'), normal: trackpad('normal'), hard: trackpad('hard') }
  for (const [n, d] of [['light', [40, 90, 120, 90, 50, 20]], ['wheel', [60, 140, 190, 150, 90, 50, 20, 8]], ['heavy', [120, 260, 340, 260, 160, 90, 40, 15]]]) for (const [gap, hole] of [[16, 0], [45, 0], [66, 0], [80, 0], [16, 180], [16, 240], [16, 300]]) kinds[n + gap + '+' + hole] = burst(d, gap, hole)
  let tried = 0
  for (let p = a0; p < page.a - 0.0001; p += 0.0005) for (const [n, ev] of Object.entries(kinds)) {
    const l = run(ev, { p }), e = last(l), stood = l.filter((x) => Math.abs(x[1] - page.b) < 1e-4).length * 1000 / 60; tried++
    // After a hole so long that he has already been lying there, the second half is the next push.
    if (e > page.b + 1e-4 && !(n.includes('+') && !n.endsWith('+0') && stood > 250)) off.push(`${p.toFixed(4)}${n}:${e.toFixed(4)}`)
  }
  for (const [n, ev] of Object.entries(kinds)) { const e = last(run(ev, { p: page.b })); if (!(e > page.b + 0.01)) stuck.push(n) }
  check('no push inside the fight passes the fallen giant', !off.length, `${tried} starts to ${page.b.toFixed(4)}, ${off.length} past it ${off.slice(0, 5).join(' ')}`)
  check('and the next push leaves him', !stuck.length, stuck.join(' '))
}
await vite.close()
console.log(bad ? `${bad} FAILED` : 'all passed'); process.exitCode = bad ? 1 : 0
