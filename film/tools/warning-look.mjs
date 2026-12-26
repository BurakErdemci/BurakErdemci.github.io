// The warning before the first blast, as pictures: node tools/warning-look.mjs [--size 1440x900,390x844] [--reduced] -> shots/warning-<size>-<moment>.png
import { mkdirSync } from 'node:fs'
import { open, args, ROOT } from './lib.mjs'
const a = args(); mkdirSync(ROOT + '/shots', { recursive: true })
const MOMENTS = { arriving: ['count', 0.055], 3: ['count', 0.6], 2: ['count', 1.6], '1-kept': ['count', 2.6, true], loaded: ['loaded', 0.7], brief: ['brief', 0.6] }
for (const size of String(a.size ?? '1440x900,1000x650,390x844,844x390').split(',')) {
  const [w, h] = size.split('x').map(Number), s = await open({ size, touch: h < 500 || w < 500, reduced: !!a.reduced, query: 't=2' })
  await s.page.keyboard.press('m'); await s.page.evaluate(() => window.__film.setProgress(1.5215)); await s.page.waitForTimeout(500)
  for (const [n, [phase, t, kept = false]] of Object.entries(MOMENTS)) {
    await s.page.evaluate((f) => window.__film.warning.show(f), { phase, t, kept }); await s.page.waitForTimeout(90)
    await s.page.screenshot({ path: `${ROOT}/shots/warning-${a.reduced ? 'reduced-' : ''}${size}-${n}.png` })
  }
  if (s.errors.length) console.log('ERRORS', s.errors); await s.close()
}
