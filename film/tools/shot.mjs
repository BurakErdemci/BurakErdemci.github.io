// node tools/shot.mjs --p 0.05,0.2 [--size 1440x900] [--dpr 1] [--t 2.0] [--quality low] [--touch] [--reduced] [--tag x]
import { mkdirSync } from 'node:fs'
import { open, args, pad, ROOT } from './lib.mjs'
const a = args()
mkdirSync(ROOT + '/shots', { recursive: true })
for (const size of String(a.size ?? '1440x900').split(',')) {
  const s = await open({ size, dpr: a.dpr ?? 1, query: `t=${a.t ?? 2}${a.quality ? '&quality=' + a.quality : ''}`, touch: !!a.touch, reduced: !!a.reduced, built: !!a.built })
  for (const p of String(a.p ?? '0').split(',').map(Number)) {
    await s.page.evaluate((v) => window.__film.setProgress(v), p)
    await s.page.waitForTimeout(a.wait ? Number(a.wait) : 140)
    const f = `${ROOT}/shots/${a.tag ? a.tag + '-' : ''}${size}-p${pad(p)}.png`
    await s.page.screenshot({ path: f })
    console.log(f)
  }
  const e = await s.page.evaluate(() => window.__film.errors)
  if (s.errors.length || e.length) console.log('ERRORS', s.errors, e)
  await s.close()
}
