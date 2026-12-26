// What the warning before the first blast promises, with real input and a real audio context: node tools/warning.mjs [--built] [--rules]. --rules: only on a clock of its own, for a busy machine
import { open, args } from './lib.mjs'
const a = args(); let bad = 0
const ok = (v, s, ...m) => { console.log(v ? 'ok  ' : 'FAIL', s, ...m); if (!v) bad++ }
const EDGE = 1.5215
async function visit({ sound = true, from = 1.4545, ...o } = {}) {
  const s = await open({ size: '1280x800', built: !!a.built, ...o })
  const st = () => s.page.evaluate(() => { const f = window.__film, w = f.warning.face(); return { p: f.getState().p, ...w, ctx: f.sound.state().ctx, shown: !document.querySelector('#blast').hidden, at: performance.now(), said: document.querySelector('#blast-say').textContent } })
  const until = async (f, ms = 9000) => { const t = Date.now(); let q; while (Date.now() - t < ms) { q = await st(); if (f(q)) return q; await s.page.waitForTimeout(25) } return { ...q, late: true } }
  // Like a hand: a burst that dies away.
  const swipe = async (d = 1) => { for (let i = 0; i < 14; i++) { await s.page.mouse.wheel(0, d * 46 * Math.exp(-i / 7)); await s.page.waitForTimeout(14) } }
  await s.page.mouse.move(640, 500)
  if (sound) { await s.page.keyboard.press('m'); await until((q) => q.ctx === 'running') }
  await s.page.evaluate((p) => window.__film.setProgress(p), from); await s.page.waitForTimeout(500)
  return { ...s, st, until, swipe }
}
// First the rules on a clock of their own: the real reel and the real count, whatever else the machine is doing.
{
  const s = await open({ size: '800x600', lazy: true })
  const R = await s.page.evaluate(async () => {
    const [{ Reel }, { Countdown, EDGE }] = await Promise.all([import('/src/reel.ts'), import('/src/warning.ts')]), out = {}
    const run = (name, fps, hand, { again = false } = {}) => {
      const reel = new Reel(), dt = 1 / fps, log = { zero: null, went: null, kept: null, end: 0, phases: [] }; let t = 0, ev = [], begun = null
      const warn = new Countdown({ heading: () => reel.heading(EDGE), trim: () => reel.trim(EDGE), go: () => reel.resume(), blow: () => {} }); warn.done = again
      const swipe = (at, d = 1, n = 14, v = 46, k = 7, every = 0.014) => { for (let i = 0; i < n; i++) ev.push([at + i * every, d * Math.max(2, v * Math.exp(-i / k))]) }
      reel.set(1.4545); swipe(0.1)
      while (t < 14) {
        ev = ev.filter(([at, d]) => { if (at > t) return true; reel.push(d, t * 1000); return false })
        reel.advance(dt, t * 1000, warn.gate(reel.p, true, reel.through) ?? undefined); warn.step(dt, reel.p, true, true, false, reel.through)
        const f = warn.face; if (log.phases.at(-1) !== f.phase) log.phases.push(f.phase)
        if (begun === null && (f.phase === 'count' || f.phase === 'brief')) { begun = t; hand((s, ...q) => swipe(t + s, ...q)) }
        if (begun !== null) { if (f.kept && log.kept === null) log.kept = +(t - begun).toFixed(2); if (f.phase === 'loaded' && log.zero === null) log.zero = +(t - begun).toFixed(2); if (reel.p > EDGE + 0.0003 && log.went === null) log.went = +(t - begun).toFixed(2) }
        t += dt
      }
      log.end = +reel.p.toFixed(4); (out[name] ??= []).push(log)
    }
    for (const fps of [120, 60, 20]) {
      run('none', fps, () => {}); run('early', fps, (s) => s(0.5)); run('twice', fps, (s) => { s(0.5); s(1.4) }); run('late', fps, (s) => s(2.75)); run('tail', fps, (s) => s(2.3, 1, 130, 60, 22, 0.014)); run('back', fps, (s) => s(1, -1)); run('after', fps, (s) => s(4.5)); run('again', fps, (s) => s(0.2), { again: true })
    }
    return { out, EDGE }
  })
  const all = (n, f) => R.out[n].every(f), show = (n) => R.out[n].map((l) => `${l.kept}/${l.zero}/${l.went}/${l.end}`).join(' ')
  ok(all('none', (l) => l.went === null && Math.abs(l.zero - 3) < 0.06 && l.end <= EDGE + 1e-4), 'rules, no push: loaded at 3 s, nothing goes (kept/zero/went/end at 120, 60, 20 fps)', show('none'))
  for (const n of ['early', 'twice', 'late', 'tail']) ok(all(n, (l) => l.kept !== null && l.went >= 2.95 && l.went < 3.3 && Math.abs(l.end - 1.584) < 0.0015), `rules, push ${n}: goes at zero, one picture`, show(n))
  ok(all('back', (l) => l.went === null && l.end < 1.51 && l.phases.at(-1) === 'off'), 'rules, back: free', show('back')); ok(all('after', (l) => l.went > 4.5 && l.went < 4.8), 'rules, push after zero: goes at once', show('after')); ok(all('again', (l) => l.went < 0.8 && !l.phases.includes('count')), 'rules, second pass: no wait', show('again')); await s.close()
}
const arrive = async (v) => { await v.swipe(); return v.until((q) => q.phase === 'count') }
{
  if (a.rules) { console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0) }
  const v = await visit(), q = await arrive(v)
  ok(q.phase === 'count' && q.shown && q.p < EDGE + 1e-4, 'the count begins in the sweet picture', q.p.toFixed(4)); ok(/Ses patlayacak/.test(q.said), 'said once, politely')
  ok(await v.page.evaluate(() => document.activeElement === document.body), 'focus stays where it was')
  const z = await v.until((q) => q.phase === 'loaded'), took = (z.at - q.at) / 1000 + q.t
  ok(Math.abs(took - 3) < 0.35, 'three real seconds', took.toFixed(2)); await v.page.waitForTimeout(2500); const w = await v.st()
  ok(w.phase === 'loaded' && w.p <= EDGE + 1e-4, 'nobody pushes: nothing fires, the tail of his swipe does not count', w.p.toFixed(4))
  await v.swipe(); const g = await v.until((q) => q.p > 1.5355); ok(!g.late, 'the next push sets it off'); const e = await v.until((q) => !q.shown); ok(!e.late, 'and the warning is gone')
  await v.until((q) => q.p > 1.56); await v.page.waitForTimeout(700); await v.swipe(-1); await v.until((q) => q.p < 1.53); await v.page.waitForTimeout(1600)
  await v.swipe(-1); await v.until((q) => q.p < 1.5); await v.page.waitForTimeout(1200); await v.swipe(); const b = await v.until((q) => q.phase === 'brief' || q.phase === 'count')
  ok(b.phase === 'brief', 'second pass: a reminder', b.phase); await v.page.waitForTimeout(250); await v.swipe(); const n = await v.until((q) => q.p > 1.5355, 3500); ok(!n.late, 'that holds nobody')
  ok(!v.errors.length, 'console', v.errors); await v.close()
}
{
  const v = await visit(); await arrive(v); await v.page.waitForTimeout(500); const hand = v.swipe().then(() => v.swipe()), q = await v.until((q) => q.kept || q.phase !== 'count'); await hand
  ok(q.phase === 'count' && q.p <= EDGE + 1e-4 && q.kept, 'a push in the count waits and is remembered', q.t.toFixed(2)); const g = await v.until((q) => q.p > EDGE + 0.0005, 4000)
  const took = (g.at - q.at) / 1000 + q.t; ok(!g.late && took > 2.95 && took < 3.6, 'and goes at zero', took.toFixed(2)); await v.page.waitForTimeout(6000); const r = await v.st(); ok(r.p < 1.5855, 'one picture further, not two', r.p.toFixed(4)); await v.close()
}
{
  // A trackpad goes on sending long after the fingers are gone, over the end of the count as well.
  const v = await visit(); await arrive(v); await v.until((q) => q.t > 2.3); let on = true; const hand = (async () => { for (let i = 0; i < 130; i++) { await v.page.mouse.wheel(0, Math.max(2, 60 * Math.exp(-i / 22))); await v.page.waitForTimeout(12) } on = false })()
  const g = await v.until((q) => q.p > 1.5355, 4500); ok(!g.late, 'a push whose tail outlasts the count still goes all the way', on ? 'tail still running' : 'tail over', g.p.toFixed(4)); await hand; await v.until((q) => q.p > 1.583, 5000); ok((await v.st()).p < 1.5855, 'and only one picture'); await v.close()
}
{
  const v = await visit(); await arrive(v); await v.page.waitForTimeout(500); await v.page.click('#blast button'); const q = await v.until((q) => !q.shown, 1000)
  ok(!q.late, 'SUSTUR clears it at once'); ok(await v.page.evaluate(() => !window.__film.sound.state().want), 'and mutes'); await v.swipe(); const g = await v.until((q) => q.p > EDGE + 0.001, 1500); ok(!g.late && g.phase === 'off', 'and the film is free'); await v.close()
}
{
  const v = await visit(); await arrive(v); await v.page.waitForTimeout(300); await v.swipe(); await v.page.keyboard.press('m'); const g = await v.until((q) => q.p > EDGE + 0.001, 1500); ok(!g.late, 'M after a push: no wait, the push goes on'); await v.close()
}
{
  const v = await visit(); await arrive(v); await v.page.waitForTimeout(700); await v.swipe(-1); const q = await v.until((q) => q.p < 1.505, 2500); ok(!q.late && !q.shown, 'back in the count is free', q.p.toFixed(4)); await v.page.waitForTimeout(1500)
  await v.swipe(); const c = await v.until((q) => q.phase === 'count' || q.phase === 'brief'); ok(c.phase === 'count', 'not heard to the end: it counts again')
  // The tab goes away in the middle of the count and comes back.
  await v.page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }); await v.page.waitForTimeout(400); const x = await v.st()
  await v.page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }); const y = await v.until((q) => q.phase === 'loaded', 5000); ok(!y.late, 'a tab that goes and comes back does not leave it stuck', x.phase, '->', y.phase); await v.close()
}
{
  const v = await visit({ sound: false }); let seen = false; await v.swipe(); await v.page.waitForTimeout(2200); seen ||= (await v.st()).shown; await v.swipe(); const g = await v.until((q) => { seen ||= q.shown; return q.p > EDGE + 0.001 }, 2500); ok(!g.late && !seen, 'without sound: never seen, never waited for'); await v.close()
}
{
  const v = await visit({ from: 1.0 }); let seen = false; await v.page.keyboard.press('End'); const g = await v.until((q) => { seen ||= q.phase === 'count'; return q.p > 1.7 }, 15000); ok(!g.late && !seen, 'End travels past it', g.p.toFixed(3))
  await v.page.evaluate(() => window.__film.setProgress(1.0)); await v.page.waitForTimeout(300); await v.page.click('nav .menu'); await v.page.waitForTimeout(1500)
  const id = await v.page.evaluate(() => { const l = [...document.querySelectorAll('a.station')].filter((n) => n.hash === '#/kaynak'); l[0]?.click(); return l.length })
  seen = false; const m = await v.until((q) => { seen ||= q.phase === 'count'; return q.p > 2 }, 9000); ok(id > 0 && !m.late && !seen, 'the menu travels past it', id, m.p.toFixed(3)); await v.close()
}
{
  const v = await visit({ reduced: true, from: 1.455 }); await v.swipe(); const q = await v.until((q) => q.phase === 'count'); ok(!q.late, 'reduced motion: same count', q.p?.toFixed(4)); const T = () => v.page.evaluate(() => ['.black', '.num', 'button'].map((n) => document.querySelector('#blast ' + n).style.transform).join() + document.querySelector('#film').style.transform)
  await v.until((q) => q.t > 1.02 && q.phase === 'count'); const u = await T(); await v.page.waitForTimeout(400); ok(u === (await T()) && (await v.st()).t < 2, 'within a number nothing moves'); const hand = v.swipe(), w = await v.until((q) => q.kept || q.phase !== 'count'); await hand; ok(w.phase === 'count' && w.p <= EDGE + 1e-4 && w.kept, 'a push waits here too'); const g = await v.until((q) => q.p > EDGE, 5000); ok(!g.late, 'and goes at zero', g.p.toFixed(3)); await v.close()
}
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0)
