// The film that plays by itself. node tools/flow.mjs --table: the cut on a clock of its own, no browser: every rest, its hold, the way to it, the running time.
// node tools/flow.mjs [--built] [--only name,name]: everything it promises, in a live page with real input. --run [--sound] [--size 1440x900]: the whole film live, timed.
import { createServer } from 'vite'
import { open, args, ROOT } from './lib.mjs'
const a = args(); let bad = 0
const ok = (v, s, ...m) => { console.log(v ? 'ok  ' : 'FAIL', s, ...m); if (!v) bad++ }

/* ---- the cut ---- */
async function table() {
  const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } })
  const load = (f) => vite.ssrLoadModule(f), { Reel, toClock } = await load('/src/reel.ts'), { RESTS, HANDS } = await load('/src/rests.ts'), { END } = await load('/src/districts/index.ts'), { Flow } = await load('/src/flow.ts'), { HOLDS, restAt, timed, strokes } = await load('/src/holds.ts')
  const reel = new Reel(), dt = 1 / 60, log = []; let t = 0
  const flow = new Flow({ p: () => reel.p, stills: () => null, go: (p, s) => reel.go(toClock(p), s), brake: () => reel.brake(), walking: () => reel.walking, begin: () => reel.go(toClock(0.299), 8.2), home: () => {}, waits: () => null, counting: () => false, phrase: () => 0, letters: () => 60, changed: () => {} })
  flow.play(); let at = '', since = 0
  while (flow.on && t < 900) { flow.step(dt); reel.advance(dt, t * 1000); t += dt; const s = flow.state(), k = s.phase + s.rest; if (k !== at) { log.push([at, t - since]); at = k; since = t } }
  const sum = (k) => log.filter(([q]) => q.startsWith(k)).reduce((n, q) => n + q[1], 0), of = (k) => log.find(([q]) => q === k)?.[1]
  console.log('  #        p          way    hold')
  RESTS.forEach((r, i) => console.log(String(i).padStart(3), `${r.a.toFixed(4)}-${r.b.toFixed(4)}`, String((of('move' + (i - 1)) ?? of('fight' + (i - 1)) ?? 0).toFixed(1)).padStart(6), String((of('hold' + i) ?? 0).toFixed(1)).padStart(6), i && i < RESTS.length - 1 && !timed(i) ? '  not timed: goes by its words' : '', r.text ? '  page' : ''))
  for (const h of HOLDS) if (restAt(h.at) < 0) console.log('     line without a rest:', h.at.toFixed(4), h.hold)
  console.log(`running time ${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}  moves ${(sum('move')).toFixed(0)} s, pictures ${sum('hold').toFixed(0)} s, fights ${sum('fight').toFixed(0)} s`)
  ok(!flow.on && Math.abs(reel.p - END) < 1e-6, 'it ends at the desk'); ok(t > 150 && t < 215, 'about three minutes', t.toFixed(0))
  ok(RESTS.slice(1, -1).every((_, i) => of('hold' + (i + 1)) > 0.5), 'no rest is skipped')
  for (const [x, y] of HANDS) ok(strokes(x).length > 1 && strokes(x).every((s) => s.p > x && s.p <= y + 1e-6), 'a stretch for the hand is played in strokes', strokes(x).map((s) => s.p.toFixed(4)).join(' '))
  await vite.close()
}
await table()
if (a.table) { console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0) }

/* ---- live ---- */
const flowing = (q) => q.on && !q.waits
async function visit({ from = null, ...o } = {}) {
  const s = await open({ size: '1288x760', built: !!a.built, ...o }), P = s.page
  const st = () => P.evaluate(() => ({ p: window.__film.getState().p, ...window.__film.flow.state, face: document.querySelector('#akis').dataset.face, said: [...document.querySelectorAll('p.sr[role=status]')].map((e) => e.textContent).join('|') }))
  const until = async (f, ms = 12000) => { const t = Date.now(); let q; while (Date.now() - t < ms) { q = await st(); if (f(q)) return q; await P.waitForTimeout(30) } return { ...q, late: true } }
  const still = async (ms = 700) => { const x = await st(); await P.waitForTimeout(ms); const y = await st(); return Math.abs(x.p - y.p) < 2e-5 }
  // Sent by the page itself: on a busy machine the driver leaves holes that no trackpad makes, and a hole is a second swipe.
  const swipe = async (d = 1, n = 14, top = 46, k = 7) => { await P.evaluate(([d, n, top, k]) => new Promise((r) => { let i = 0; const go = () => { if (i >= n) return r(); dispatchEvent(new WheelEvent('wheel', { deltaY: d * Math.max(2, top * Math.exp(-i / k)), cancelable: true, bubbles: true })); i++; setTimeout(go, 14) }; go() }), [d, n, top, k]) }
  const to = async (p, ms = 500) => { await P.evaluate((v) => window.__film.setProgress(v), p); await P.waitForTimeout(ms) }
  await P.mouse.move(640, 300)
  if (from !== null) await to(from)
  return { ...s, st, until, still, swipe, to, async end() { const e = [...s.errors, ...(await P.evaluate(() => window.__film.errors))]; ok(!e.length, 'console', e.slice(0, 3)); await s.close() } }
}
const RUN = {
  async start() {
    const v = await visit(), P = v.page
    await P.waitForTimeout(1500); let q = await v.st(); ok(!q.on && q.p === 0, 'nobody asked: nothing moves')
    const hit = await P.evaluate(() => { const b = document.querySelector('#oynat').getBoundingClientRect(), e = document.elementFromPoint(b.x + b.width / 2, Math.min(innerHeight - 4, b.y + b.height / 2)); return e?.id }); ok(hit === 'oynat', 'the cap is there and reachable', hit)
    { const b = await P.locator('#oynat').boundingBox(); await P.mouse.click(b.x + b.width / 2, Math.min(756, b.y + b.height / 2)) }
    q = await v.until((q) => q.p > 0.1, 4000); ok(q.on && !q.late, 'one press on the cap and it plays'); ok(/Film kendi akıyor/.test(q.said), 'said once', q.said)
    ok(await P.evaluate(() => document.activeElement === document.body || document.activeElement.id === 'oynat' || document.activeElement.id === 'akis'), 'focus is not carried anywhere')
    q = await v.until((q) => q.phase === 'hold' && q.rest === 1, 14000); ok(!q.late, 'it stands in the city'); q = await v.until((q) => q.rest === 2 && q.phase === 'hold', 14000); ok(!q.late, 'and goes on by itself')
    ok(await P.evaluate(() => document.documentElement.classList.contains('watching')), 'the row has stepped back'); await P.mouse.move(400, 310); await P.waitForTimeout(350)
    ok(await P.evaluate(() => !document.documentElement.classList.contains('watching') && document.querySelector('nav .menu').getBoundingClientRect().top > 0), 'and comes back with the pointer')
    ok((await P.evaluate(() => window.__film.sound.state().want)) === true, 'play means with sound, if he has not chosen'); await v.end()
    const w = await visit(); await w.page.waitForTimeout(1200)
    await w.page.keyboard.press('m'); await w.page.keyboard.press('m'); await w.page.keyboard.press('3'); q = await w.until((q) => q.p > 0.05, 4000)
    ok(q.on && (await w.page.evaluate(() => window.__film.sound.state().want)) === false, 'who has chosen silence keeps it'); await w.end()
  },
  async takeover() {
    for (const [name, act, dir] of [['wheel on', (v) => v.swipe(1), 1], ['wheel back', (v) => v.swipe(-1), -1], ['arrow down', (v) => v.page.keyboard.press('ArrowDown'), 1], ['arrow up', (v) => v.page.keyboard.press('ArrowUp'), -1], ['page down', (v) => v.page.keyboard.press('PageDown'), 1]]) {
      const v = await visit({ from: 0.612 }); await v.page.keyboard.press('o'); await v.until((q) => q.phase === 'move' && q.p > 0.68)
      await v.page.evaluate(() => { const l = (window.__path = []); const f = () => { l.push(window.__film.getState().p); requestAnimationFrame(f) }; f() }); const x = await v.st(); await act(v); const q = await v.until((q) => !q.on, 500); await v.page.waitForTimeout(7000)
      const y = await v.st(), path = await v.page.evaluate(() => window.__path), step = Math.max(...path.slice(1).map((p, i) => Math.abs(p - path[i]))), turned = path.findIndex((p, i) => i && p < path[i - 1])
      ok(!q.late && !y.on, `${name}: it is his at once`, x.p.toFixed(3)); ok(dir > 0 ? Math.abs(y.p - 0.824) < 1e-3 && turned < 0 : Math.abs(y.p - 0.586) < 1e-3, '  one picture in his direction', y.p.toFixed(4)); ok(step < 0.012, '  no jump', step.toFixed(4)); ok(await v.still(1500) && y.face === 'held', '  and it does not start again by itself', y.face)
      await v.page.keyboard.press('o'); const z = await v.until((q) => q.on && q.phase === 'move' && Math.abs(q.p - y.p) > 0.01, 6000); ok(!z.late, '  O lets it flow on from there'); await v.end()
    }
    // The tail of an older swipe does not take the film out of its own hands; a new push does.
    const v = await visit({ from: 0.299 }); await v.swipe(); await v.until((q) => q.p > 0.33); let on = true; const tail = v.swipe(1, 60, 40, 20).then(() => { on = false }); await v.page.waitForTimeout(150); await v.page.keyboard.press('o'); await tail; let q = await v.st(); ok(q.on && !on, 'the tail of an older swipe does not stop it'); await v.page.waitForTimeout(400); await v.swipe(); q = await v.st(); ok(!q.on, 'a new one does'); await v.end()
  },
  async pause() {
    const v = await visit({ from: 0.612 }), P = v.page; await P.keyboard.press('o'); await v.until((q) => q.p > 0.72 && q.phase === 'move'); await P.keyboard.press('Space'); await P.waitForTimeout(1100); let q = await v.st()
    ok(!q.on && (await v.still()), 'Space pauses in the middle of a move', q.p.toFixed(4)); const p = q.p; await P.keyboard.press('Space'); q = await v.until((q) => q.p > p + 0.005, 4000); ok(q.on && !q.late, 'and Space again: it goes on from there')
    await P.click('#akis'); await P.waitForTimeout(1100); q = await v.st(); ok(!q.on && (await v.still()) && q.face === 'held', 'the key in the row pauses too'); await P.keyboard.press('ArrowUp'); await P.waitForTimeout(3500); q = await v.st(); await P.locator('body').focus().catch(() => {}); await P.evaluate(() => document.activeElement.blur()); await P.keyboard.press('Space'); await P.waitForTimeout(500); const r = await v.st(); ok(!r.on && r.p > q.p, 'after his own step Space is a step again')
    await v.to(1.9225); await P.keyboard.press('o'); q = await v.until((q) => q.phase === 'fight' && q.p > 1.94); ok(!q.late, 'the fight is played'); await P.keyboard.press('o'); await P.waitForTimeout(1100); q = await v.st(); ok(!q.on && q.p < 1.977 && (await v.still()), 'pause in the fight', q.p.toFixed(4))
    const l = q.p; await P.keyboard.press('o'); q = await v.until((q) => q.p > 1.977, 12000); ok(!q.late && q.p > l, 'and on to the last blow'); await v.end()
  },
  async waiting() {
    const v = await visit({ from: 1.001 }), P = v.page; await P.keyboard.press('o'); await v.until((q) => q.phase === 'move'); await v.to(1.0005, 200); await v.until((q) => q.phase === 'hold')
    const go = await P.locator('#gama a.go').boundingBox(); await P.mouse.move(go.x + 30, go.y + 20, { steps: 4 }); let q = await v.until((q) => q.waits === 'link', 1500); ok(!q.late, 'it waits while he is on a link'); await P.waitForTimeout(10000); q = await v.st(); ok(q.on && q.waits === 'link' && q.p < 1.002, 'as long as he likes', q.p.toFixed(4))
    await P.mouse.move(500, 700, { steps: 3 }); q = await v.until((q) => q.p > 1.01, 16000); ok(!q.late, 'and goes on when he leaves')
    // A pointer that lies still where a button appears is nobody's hand.
    await v.to(0.95, 200); await P.mouse.move(go.x + 31, go.y + 21); q = await v.until((q) => q.p > 1.01, 20000); ok(!q.late, 'a resting pointer under a button that appears does not hold it')
    await v.to(1.3, 300); q = await v.until((q) => q.phase === 'hold'); await P.mouse.move(900, 600); await P.waitForTimeout(300); await P.click('[popovertarget=cv]'); q = await v.until((q) => q.waits === 'cv', 1500); ok(!q.late, 'the CV list open: it waits'); await P.waitForTimeout(8000); ok((await v.st()).p < 1.319, 'all the time'); await P.keyboard.press('Escape'); await P.mouse.move(700, 600); q = await v.until((q) => q.p > 1.33, 9000); ok(!q.late, 'closed: it goes on')
    await P.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }) }); q = await v.until((q) => q.waits === 'hidden', 1500); await P.waitForTimeout(1200); const h = (await v.st()).p; ok(!q.late && (await v.still(1500)), 'hidden tab: it stands'); await P.evaluate(() => { delete document.hidden }); q = await v.until((q) => q.p > h + 0.003, 6000); ok(!q.late, 'back: it goes on')
    // By keyboard onto a link.
    await v.to(1.0005, 200); await P.focus('nav .menu'); await P.keyboard.press('Tab'); q = await v.until((q) => q.waits === 'link', 1500); ok(!q.late, 'a link reached with Tab holds it'); for (let i = await P.locator('#gama a').count(); i--;) await P.keyboard.press('Tab'); q = await v.until((q) => q.p > 1.01, 14000); ok(!q.late, 'beyond the links it goes on')
    await v.to(1.0005, 200); await P.evaluate(() => document.querySelector('#gama a.go').addEventListener('click', (e) => e.preventDefault())); await P.click('#gama a.go'); q = await v.st(); ok(!q.on, 'a press on a page is his hand: it stops'); await v.end()
  },
  async window() {
    const v = await visit({ from: 2.333 }), P = v.page; await P.keyboard.press('o'); await v.to(2.333, 300); await v.until((q) => q.phase === 'hold'); await P.click('#pencereler button.slack'); let q = await v.until((q) => q.waits === 'window', 3000); ok(!q.late && q.on, 'a film in a window: it waits'); await P.waitForTimeout(5000); ok((await v.st()).p < 2.3385, 'until that one is over'); await P.keyboard.press('Escape'); await P.waitForTimeout(700); await P.mouse.move(20, 740, { steps: 3 }); q = await v.until((q) => q.p > 2.36, 12000); ok(!q.late && q.on, 'and then it goes on', q.waits, q.p.toFixed(4)); await v.end()
  },
  async menu() {
    const v = await visit({ from: 0.489 }), P = v.page, D = await P.evaluate(() => window.__film.districts)
    for (const d of D) { await P.evaluate(() => { window.__film.flow.pause(); window.__film.setProgress(0.489) }); await P.waitForTimeout(500); await P.evaluate(() => window.__film.flow.play()); await P.waitForTimeout(200); await P.click('nav .menu'); let q = await v.until((q) => q.waits === 'menu', 3000); const w = q.late; await P.waitForTimeout(700); await P.evaluate((id) => [...document.querySelectorAll('a.station')].find((n) => n.hash === '#/' + id).click(), d.id); q = await v.until((q) => !q.waits && Math.abs(q.p - d.hold) < 0.012, 9000); const here = !q.late
      if (d.id === 'final') { q = await v.until((q) => !q.on, 2000); ok(!w && here && !q.late, 'menu > final: there it ends'); continue }
      await P.mouse.move(640, 742); q = await v.until((q) => q.on && q.p > d.hold + 0.02, 16000); ok(!w && here && !q.late, `menu > ${d.id}: arrives, stands, flows on`, q.p.toFixed(3)) }
    await v.to(0.489); await P.evaluate(() => window.__film.flow.play()); await P.click('nav .menu'); await P.waitForTimeout(600); await P.keyboard.press('Escape'); await P.mouse.move(640, 700); const q = await v.until((q) => q.p > 0.5, 9000); ok(!q.late, 'menu closed without a trip: it goes on'); await v.end()
  },
  async address() {
    const v = await visit({ query: 'p=1.3#/kaynak' }), P = v.page; let q = await v.st(); ok(!q.on && Math.abs(q.p - 2.114) < 0.01, 'a direct address stands still', q.p.toFixed(3)); await P.keyboard.press('o'); q = await v.until((q) => q.p > 2.13, 6000); ok(!q.late, 'and flows from there')
    await v.to(2.53); q = await v.until((q) => !q.on && q.face === 'end', 12000); ok(!q.late && Math.abs(q.p - 2.58) < 1e-3, 'it ends at the desk', q.p.toFixed(4)); ok(/Film bitti/.test(q.said), 'and says so'); ok(await v.still(2500), 'and stands'); await P.evaluate(() => document.activeElement.blur()); await P.keyboard.press('o'); q = await v.until((q) => q.p < 0.01, 14000); ok(!q.late, 'BAŞTAN runs home'); q = await v.until((q) => q.on && q.p > 0.12, 9000); ok(!q.late, 'and begins again'); await v.end()
  },
  async touch() {
    const v = await visit({ size: '390x844', touch: true }), P = v.page
    const row = await P.evaluate(() => { const n = document.querySelector('nav').getBoundingClientRect(), b = [...document.querySelectorAll('nav button')].map((e) => e.getBoundingClientRect()); return { left: Math.min(...b.map((q) => q.left)), right: Math.max(...b.map((q) => q.right)), small: Math.min(...b.map((q) => Math.min(q.width, q.height))), clash: b.some((q, i) => i && q.left < b[i - 1].right), n } }); ok(row.left >= 0 && row.right <= 390 && row.small >= 43.9 && !row.clash, 'the row fits', JSON.stringify([row.left, row.right, row.small]))
    { const b = await P.locator('#oynat').boundingBox(); await P.touchscreen.tap(b.x + b.width / 2, Math.min(838, b.y + b.height / 2)) } let q = await v.until((q) => q.on && q.p > 0.35, 14000); ok(!q.late, 'a tap on the cap plays it')
    await P.touchscreen.tap(200, 500); await P.waitForTimeout(200); q = await v.st(); ok(q.on && (await P.evaluate(() => !document.documentElement.classList.contains('watching'))), 'a tap on the picture only brings the row back')
    const c = await v.ctx.newCDPSession(P), t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y }] }); await v.until((q) => q.phase === 'move'); await t('touchStart', 600); for (let i = 1; i < 12; i++) { await t('touchMove', 600 - i * 14); await P.waitForTimeout(14) } await t('touchEnd'); q = await v.st(); ok(!q.on, 'a drag takes it over'); await P.waitForTimeout(6000); ok(await v.still(), 'and it stays his'); await P.touchscreen.tap(...(await P.locator('#akis').boundingBox().then((b) => [b.x + 20, b.y + 20]))); q = await v.until((q) => q.on && q.phase === 'move', 5000); ok(!q.late, 'the key lets it flow on'); await v.end()
  },
  async sound() {
    const v = await visit({ from: 1.461 }), P = v.page; await P.keyboard.press('m'); await P.waitForTimeout(1500); await P.keyboard.press('o'); let q = await v.until((q) => q.p > 1.5105, 9000); await P.waitForTimeout(800)
    const w = await P.evaluate(() => ({ ...window.__film.warning.face(), words: document.querySelector('#blast .red b').textContent, said: document.querySelector('#blast-say').textContent })); ok(w.phase === 'count' && w.words === 'HAZIR OL' && /saniye sonra başlıyor/.test(w.said), 'the warning counts, and tells a watcher the truth', w.words); const t0 = Date.now() - w.t * 1000
    q = await v.until((q) => q.p > 1.5355, 9000); ok(!q.late && q.on, 'then it goes by itself', ((Date.now() - t0) / 1000).toFixed(1), 's after the count began'); q = await v.until((q) => q.rest === 17 && q.phase === 'hold', 20000); ok(!q.late, 'and on into the next clip'); await v.end()
  },
  async calm() {
    const v = await visit({ reduced: true }), P = v.page; await P.keyboard.press('o'); const seen = new Set(); let q; const t = Date.now(); while (Date.now() - t < 26000) { q = await v.st(); seen.add(q.p.toFixed(4)); await P.waitForTimeout(40) } ok(q.on && seen.size >= 6 && seen.size < 16, 'reduced motion: a slide show, cuts only', [...seen].join(' ')); await P.keyboard.press('ArrowDown'); await P.waitForTimeout(300); const x = await v.st(); ok(!x.on && (await v.still(5000)), 'his key takes it over'); await v.end()
  },
}
if (a.run) {
  const v = await visit({ size: a.size ?? '1440x900', touch: a.size === '390x844' }), P = v.page; if (a.sound) { await P.keyboard.press('m'); await P.waitForTimeout(1500) }
  await P.evaluate(() => window.__film.flow.play()); const t = Date.now(); let k = '', since = t, q; const log = []
  while (Date.now() - t < 330000) { q = await v.st(); const n = q.phase + q.rest; if (n !== k) { log.push(`${k}:${((Date.now() - since) / 1000).toFixed(1)}`); k = n; since = Date.now() } if (!q.on) break; await P.waitForTimeout(40) }
  console.log(log.join(' ')); ok(!q.on && q.p > 2.579, 'the whole film, live', a.sound ? 'with sound' : 'silent', ((Date.now() - t) / 1000).toFixed(0) + ' s', JSON.stringify(await P.evaluate(() => { const { slowAt, ...f } = window.__film.perf(); return f }))); await v.end()
} else for (const [n, f] of Object.entries(RUN)) if (!a.only || String(a.only).split(',').includes(n)) { console.log('--', n); await f().catch((e) => ok(false, n, e.message)) }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0)
