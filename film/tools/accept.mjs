// ACCEPT BOTH CHANGES, pressed by the visitor with everything he has: node tools/accept.mjs [--built] [--shots dir]
// Real clicks, touches, wheel, keys and a focus ring in Chrome. Every way must take the key down, run to the merged picture and find the key up again on the way back.
import { mkdirSync } from 'node:fs'
import { open, args } from './lib.mjs'
import { trackpad } from './hand.mjs'
const a = args(), built = !!a.built, dir = typeof a.shots === 'string' ? a.shots : null; if (dir) mkdirSync(dir, { recursive: true })
let bad = 0; const ok = (v, ...t) => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', ...t) }, sleep = (ms) => new Promise((r) => setTimeout(r, ms))
/** The numbers of C.m: the built page has no modules to ask. */
const M = { fight: 1.69, quiet: 1.699, press: 1.7003, burst: 1.7066, merged: 1.709, stand: 1.714 }
async function stage(o) {
  const s = await open({ built, lazy: true, ...o }), P = s.page, cdp = await s.ctx.newCDPSession(P)
  await P.evaluate(() => window.__film.load()); await P.evaluate(() => { const L = window.__log = []; (function f() { const b = document.querySelector('#both'); L.push([performance.now(), window.__film.getState().p, !b.hidden]); requestAnimationFrame(f) })(); for (const e of ['pointerdown', 'wheel', 'keydown', 'touchstart']) addEventListener(e, () => { window.__at ??= performance.now() }, { capture: true, passive: true }) })
  const put = async (p) => { await P.evaluate((v) => window.__film.setProgress(v), p); await sleep(700) }, p = () => P.evaluate(() => window.__film.getState().p)
  const box = () => P.evaluate(() => { const b = document.querySelector('#both'), r = b.getBoundingClientRect(); return { hidden: b.hidden, x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, mine: !b.hidden && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b, name: b.getAttribute('aria-label') } })
  const mark = () => P.evaluate(() => { window.__log.length = 0; window.__at = undefined })
  /** Seconds after the first event of his hand at which the film is at the press and at the burst, and where it stands in the end. */
  const watch = async (max = 9000) => { const t = Date.now(); let e = 0; while (Date.now() - t < max) { await sleep(250); const q = await p(); if (q >= M.merged - 1e-4 && Math.abs(q - e) < 1e-6) break; e = q } return P.evaluate((M) => { const L = window.__log, t0 = window.__at, at = (q) => { const l = L.find((x) => x[0] >= t0 && x[1] >= q - 1e-7); return l ? +((l[0] - t0) / 1000).toFixed(2) : null }; return { press: at(M.press), burst: at(M.burst), end: +L.at(-1)[1].toFixed(4), back: L.some((x, i) => i && x[1] < L[i - 1][1] - 1e-6), key: L.at(-1)[2] } }, M) }
  const wheel = async (kind, d) => { const [x, y] = [s.width - 12, s.height * 0.5], t0 = performance.now(), sent = []; for (const [t, v] of Array.isArray(kind) ? kind : trackpad(kind, d)) { const w = t - (performance.now() - t0); if (w > 1) await sleep(w); sent.push(cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: v }).catch(() => {})) } await Promise.all(sent) }
  const finger = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const shot = (n) => (dir ? P.screenshot({ path: `${dir}/${n}.png` }) : null)
  return { ...s, P, put, p, box, mark, watch, wheel, finger, shot }
}
/** From press to burst as long as after an ordinary swipe; the first answer at once. */
const ran = (name, r, soon = 0.2, short = 3.2) => ok(r.press !== null && r.press <= soon && r.burst - r.press > short && r.burst - r.press < 4.4 && r.end >= M.merged - 2e-4 && r.end <= M.stand + 2e-4 && !r.back, `${name}: down after ${r.press} s, burst ${(r.burst - r.press).toFixed(2)} s later, stands at ${r.end}`)

for (const size of ['1288x760', '1000x650']) {
  const s = await stage({ size }), { P } = s; let b
  await s.put(M.fight); b = await s.box(); ok(b.hidden, `${size}: no key in the fight`)
  await s.put(M.quiet); b = await s.box(); ok(!b.hidden && b.mine && b.h >= 44, `${size}: the key waits, ${b.w.toFixed(0)}x${b.h.toFixed(0)}`, b.name)
  await s.shot(`${size}-1-waiting`); await P.mouse.move(b.x, b.y, { steps: 4 }); await sleep(350); await s.shot(`${size}-2-hover`)
  await s.mark(); await P.mouse.down(); await sleep(130); await s.shot(`${size}-3-pressed`); await P.mouse.up(); let r = await s.watch(); ran(`${size} click`, r); ok(!r.key, 'the key is gone from the merged picture'); await s.shot(`${size}-5-merged`)
  if (size === '1288x760') {
    await s.put(M.merged); await P.mouse.move(8, 400); await s.mark(); await s.wheel('normal', -1); await sleep(6500); b = await s.box(); ok(Math.abs((await s.p()) - M.quiet) < 2e-4 && !b.hidden && b.mine, 'back from the merged picture: the key is up', (await s.p()).toFixed(4))
    for (const kind of ['gentle', 'normal', 'hard']) { await s.put(M.quiet); await s.mark(); await s.wheel(kind, 1); ran(`${kind} swipe on the trackpad`, await s.watch(), 0.6, kind === 'hard' ? 2.8 : 3.2) }
    await s.put(M.quiet); await s.mark(); await s.wheel([[0, 100]], 1); ran('one notch of the wheel', await s.watch(), 0.95)
    for (const k of ['ArrowDown', 'PageDown', 'Space']) { await P.evaluate(() => document.activeElement?.blur()); await s.put(M.quiet); await s.mark(); await P.keyboard.press(k); ran(k, await s.watch()) }
    await s.put(M.quiet); await P.evaluate(() => document.querySelector('#plain').focus()); let hops = 0; for (; hops < 14; hops++) { await P.keyboard.press('Tab'); if (await P.evaluate(() => document.activeElement?.id === 'both')) break } ok(hops < 14, `Tab finds the key after ${hops + 1}`); await sleep(200); await s.shot(`${size}-6-focus`)
    await P.keyboard.press('Tab'); ok(await P.evaluate(() => document.activeElement?.closest('#klip-m')?.id === 'klip-m'), 'the links come after it'); await P.keyboard.press('Shift+Tab')
    await s.mark(); await P.keyboard.press('Enter'); ran('Enter', await s.watch()); ok(await P.evaluate(() => !!document.activeElement?.closest('#klip-m')), 'the keyboard is not lost')
    await s.put(M.quiet); await P.evaluate(() => document.querySelector('#both').focus()); await s.mark(); await P.keyboard.press('Space'); ran('Space on the key', await s.watch())
    await s.put(M.quiet); await s.mark(); await P.evaluate(() => { window.__at = performance.now(); document.querySelector('#both').click() }); ran('a screen reader', await s.watch())
    // Turned round in mid-climb, and then pressed again.
    await s.put(M.quiet); b = await s.box(); await P.mouse.click(b.x, b.y); await sleep(1800); await P.mouse.move(8, 400); await s.wheel('normal', -1); await sleep(4500); b = await s.box(); ok(Math.abs((await s.p()) - M.quiet) < 2e-4 && b.mine, 'turned round in the climb: the key is up'); await s.mark(); await P.mouse.click(b.x, b.y); ran('pressed again', await s.watch())
    // By itself: after its hold the key goes down; and a press during the hold does not end the flow.
    await s.put(M.fight); await P.mouse.move(8, 400); await s.mark(); await P.evaluate(() => { window.__at = performance.now(); window.__film.flow.play() }); { const t = Date.now(); while (Date.now() - t < 26000 && (await s.p()) < M.merged) await sleep(200) } r = await P.evaluate((M) => { const L = window.__log, at = (q) => L.find((x) => x[1] >= q - 1e-7)?.[0]; return [(at(M.press) - at(M.quiet)) / 1000, (at(M.burst) - at(M.press)) / 1000, window.__film.flow.state.on] }, M); ok(r[0] > 2.5 && r[0] < 6 && r[1] > 3 && r[1] < 4.6 && r[2], `by itself: stands ${r[0].toFixed(1)} s, then the climb ${r[1].toFixed(1)} s`)
    await P.evaluate(() => window.__film.flow.pause()); await s.put(M.quiet); await P.evaluate(() => window.__film.flow.play()); await sleep(100); b = await s.box(); await s.mark(); await P.mouse.click(b.x, b.y); ran('his press while it plays by itself', await s.watch()); ok(await P.evaluate(() => window.__film.flow.state.on), 'and it plays on')
    await P.evaluate(() => window.__film.flow.pause()); await s.put(1.6995); ok((await s.box()).mine, 'an address in the calm finds the key up')
  }
  ok(!s.errors.length, size, 'console', s.errors); await s.close()
}
for (const size of ['390x664', '390x844']) {
  const s = await stage({ size, dpr: 2, touch: true }), x = 195; await s.put(M.quiet); let b = await s.box()
  const clear = await s.P.evaluate(() => { const k = document.querySelector('#both').getBoundingClientRect(), w = document.querySelector('#klip-m').getBoundingClientRect(); return w.top - k.bottom })
  ok(b.mine && b.h >= 44 && clear > 0, `${size}: the key is ${b.w.toFixed(0)}x${b.h.toFixed(0)} at ${b.y.toFixed(0)}, ${clear.toFixed(0)} px above the words`); await s.shot(`${size}-1-waiting`)
  await s.mark(); await s.finger('touchStart', b.x, b.y); await sleep(130); await s.shot(`${size}-3-pressed`); await s.finger('touchEnd'); ran(`${size} thumb`, await s.watch()); await s.shot(`${size}-5-merged`)
  await s.put(M.quiet); await s.mark(); await s.P.touchscreen.tap(b.x, b.y); ran(`${size} quick tap`, await s.watch())
  // Swipes, also when the thumb happens to land on the key.
  for (const [name, y] of [['swipe', 250], ['swipe that starts on the key', b.y]]) { await s.put(M.quiet); await s.mark(); await s.finger('touchStart', x, y); for (let i = 1; i <= 10; i++) { await sleep(16); await s.finger('touchMove', x, y - i * 22) } await s.finger('touchEnd'); ran(`${size} ${name}`, await s.watch(), 0.6) }
  await s.put(M.quiet); await s.finger('touchStart', x, b.y); for (let i = 1; i <= 10; i++) { await sleep(16); await s.finger('touchMove', x, b.y + i * 22) } await s.finger('touchEnd'); await sleep(6000); ok((await s.p()) < M.fight, `${size}: a swipe back that starts on the key goes back`, (await s.p()).toFixed(4))
  ok(!s.errors.length, size, 'console', s.errors); await s.close()
}
{ const s = await stage({ size: '1288x760', reduced: true }); await s.put(1.6995); let b = await s.box(); ok(b.mine, 'reduced motion: the key waits'); await s.shot('calm-waiting'); await s.P.mouse.click(b.x, b.y); await sleep(600); ok((await s.p()) >= M.merged, 'reduced motion: a press cuts to the merged picture', (await s.p()).toFixed(4)); await s.P.keyboard.press('ArrowUp'); await sleep(500); ok((await s.box()).mine, 'and back'); await s.P.keyboard.press('ArrowDown'); await sleep(600); ok((await s.p()) >= M.merged, 'and with a key'); ok(!s.errors.length, 'console', s.errors); await s.close() }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0)
