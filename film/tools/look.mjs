// Free camera for composing: node tools/look.mjs '[{"n":"a","p":0.33,"pos":[0,40,60],"at":[0,10,-200],"fov":45,"roll":0}]' [--size]
import { mkdirSync } from 'node:fs'
import { open, args, ROOT } from './lib.mjs'
const a = args()
mkdirSync(ROOT + '/shots', { recursive: true })
const s = await open({ size: a.size ?? '1440x900', query: 't=2' })
for (const v of JSON.parse(process.argv[2])) {
  await s.page.evaluate((v) => { window.__film.setProgress(v.p); window.__film.cam({ pos: v.pos, at: v.at, roll: v.roll ?? 0, fov: v.fov ?? 45 }) }, v)
  await s.page.waitForTimeout(60)
  await s.page.screenshot({ path: `${ROOT}/shots/look-${v.n}.png` })
  console.log(v.n, JSON.stringify(await s.page.evaluate(() => window.__film.getState())))
}
if (s.errors.length) console.log('ERRORS', s.errors)
await s.close()
