// node tools/sing.mjs [--built]: a sung line comes back for somebody who goes back to before it, and only for him. Real wheel, sound on.
import { open, args } from './lib.mjs'
const s = await open({ built: !!args().built, size: '1288x760' }), P = s.page
let bad = 0; const say = (ok, ...t) => { console.log(ok ? 'ok  ' : 'FAIL', ...t); if (!ok) bad++ }
const at = () => P.evaluate(() => { const b = window.__film.sound.graph?.band; return { p: window.__film.getState().p, sings: !!b?.mouth, sung: [...(b?.sung ?? [])], place: b?.place?.id } })
const set = async (p) => { await P.evaluate((q) => window.__film.setProgress(q), p); await P.waitForTimeout(900) }
/** Wheels until `p` is passed; says whether anybody sang on the way. */
const walk = async (p, dir) => {
  let sang = 0
  for (let i = 0; i < 160; i++) {
    const s = await at(); if (s.sings && !sang) sang = s.p
    if (dir > 0 ? s.p >= p : s.p <= p) break
    await P.mouse.wheel(0, dir * 60); await P.waitForTimeout(110)
  }
  for (let i = 0; i < 25 && !sang && dir > 0; i++) { await P.waitForTimeout(120); const s = await at(); if (s.sings) sang = s.p }
  return sang
}
await P.mouse.move(600, 420); await P.keyboard.press('m'); await P.waitForTimeout(1500)
await set(1.1); await P.waitForTimeout(6000)
const first = await walk(1.17, 1); say(first > 0, 'he sings on the way out of the book', first)
await set(1.1625); await P.mouse.wheel(0, -40); await P.waitForTimeout(1200)
{ const q = await at(); say(q.p < 1.1625 && (q.p < 1.151 || q.sung.includes('road')), 'a small step back inside the scene does not start him again', q.p.toFixed(4)) }
await walk(1.12, -1); await P.waitForTimeout(1500); say(!(await at()).sung.includes('road'), 'gone back to before it: it is owed again')
const again = await walk(1.17, 1); say(again > 0, 'and he sings it again', again)
await s.close?.(); process.exit(bad ? 1 : 0)
