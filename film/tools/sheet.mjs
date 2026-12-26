// Contact sheet of consecutive frames: node tools/sheet.mjs --from 0.1 --to 0.3 --n 24 [--cols 6] [--size 1440x900] [--w 480]
import { mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open, args, ROOT } from './lib.mjs'
const a = args()
const from = Number(a.from ?? 0), to = Number(a.to ?? 1), n = Number(a.n ?? 24), cols = Number(a.cols ?? 6)
const dir = `${ROOT}/shots/_sheet-${process.pid}`
mkdirSync(dir, { recursive: true })
const s = await open({ size: a.size ?? '1440x900', query: 't=2', touch: !!a.touch })
for (let i = 0; i < n; i++) {
  await s.page.evaluate((v) => window.__film.setProgress(v), from + ((to - from) * i) / (n - 1))
  await s.page.waitForTimeout(90)
  await s.page.screenshot({ path: `${dir}/${String(i).padStart(3, '0')}.png` })
}
if (s.errors.length) console.log('ERRORS', s.errors)
await s.close()
const out = `${ROOT}/shots/${a.tag ?? `sheet-${from}-${to}`}.png`
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dir}/%03d.png`, '-vf', `scale=${a.w ?? 480}:-1,tile=${cols}x${Math.ceil(n / cols)}:padding=4:color=0x19E3FF`, '-frames:v', '1', out])
rmSync(dir, { recursive: true })
console.log(out)
