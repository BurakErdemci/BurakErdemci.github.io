// Full scroll as an mp4: node tools/film.mjs [--size 1440x900] [--sec 42] [--fps 30] [--from 0] [--to 1]
// Frames are stepped, not recorded live, so the file shows the film and not the capture machine.
import { mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open, args, ROOT } from './lib.mjs'
const a = args(), fps = Number(a.fps ?? 30), sec = Number(a.sec ?? 42), n = Math.round(fps * sec), from = Number(a.from ?? 0), to = Number(a.to ?? 1)
const dir = `${ROOT}/shots/_film-${process.pid}`
mkdirSync(dir, { recursive: true })
const s = await open({ size: a.size ?? '1440x900', touch: !!a.touch })
for (let i = 0; i < n; i++) {
  await s.page.evaluate((v) => new Promise((r) => { window.__film.setProgress(v); requestAnimationFrame(() => requestAnimationFrame(r)) }), from + ((to - from) * i) / (n - 1))
  await s.page.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 })
}
console.log('errors', s.errors.length, s.errors)
await s.close()
const out = `${ROOT}/shots/${a.tag ?? 'film-' + (a.size ?? '1440x900')}.mp4`
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', `${dir}/%05d.jpg`, '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', out])
rmSync(dir, { recursive: true })
console.log(out)
