// Shoot frames with a pointer stroke across them: node tools/cursor.mjs --p 0.02,0.46 [--size]
import { mkdirSync } from 'node:fs'
import { open, args, pad, ROOT } from './lib.mjs'
const a = args(); mkdirSync(ROOT + '/shots', { recursive: true })
const s = await open({ size: a.size ?? '1440x900', built: true })
for (const p of String(a.p ?? '0.02,0.46').split(',').map(Number)) {
  await s.page.evaluate((v) => window.__film.setProgress(v), p)
  await s.page.waitForTimeout(1500)
  for (let i = 0; i <= 26; i++) { const t = i / 26; await s.page.mouse.move(s.width * (0.2 + 0.5 * t), s.height * (0.62 - 0.3 * Math.sin(t * 3.4))); await s.page.waitForTimeout(14) }
  await s.page.screenshot({ path: `${ROOT}/shots/cursor-${s.width}x${s.height}-p${pad(p)}.png` })
}
if (s.errors.length) console.log('ERRORS', s.errors)
await s.close()
