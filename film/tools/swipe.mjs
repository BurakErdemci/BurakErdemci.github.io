// What a hand sees: swipes through the real hand model (src/reel.ts), every frame photographed on a clock that waits for it.
// node tools/swipe.mjs [--size 1440x900] [--from 1.7185] [--swipes 3] [--kind normal|hard|gentle] [--every 5200] [--back] [--fps 60] [--tag name] [--sheet 10]
import { mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createServer } from 'vite'
import { open, args, ROOT } from './lib.mjs'
import { trackpad } from './hand.mjs'
const a = args(), size = a.size ?? '1440x900', fps = Number(a.fps ?? 60), n = Number(a.swipes ?? 3), every = Number(a.every ?? 5200), dir = a.back ? -1 : 1
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } })
const { Reel } = await vite.ssrLoadModule('/src/reel.ts')
const ev = Array.from({ length: n }, (_, i) => trackpad(a.kind ?? 'normal', dir, 500 + i * every)).flat(), r = new Reel(), way = []
r.set(Number(a.from ?? 1.7185))
for (let k = 0, i = 0, t = 0; t < 500 + n * every; k++, t = (k * 1000) / fps) { let sum = 0, at = 0; while (i < ev.length && ev[i][0] <= t) { sum += ev[i][1]; at = ev[i++][0] } if (sum) r.push(sum, at); r.advance(1 / fps, t); way.push(r.p) }
await vite.close()
const s = await open({ size, touch: !!a.touch, dpr: a.dpr ?? 1, built: !!a.built })
await s.page.evaluate(() => { window.__t = 20000; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => raf(() => f(window.__t)) })
const tmp = `${ROOT}/shots/_swipe-${process.pid}`; mkdirSync(tmp, { recursive: true })
for (const [k, p] of way.entries()) {
  await s.page.evaluate(([v, t]) => new Promise((ok) => { window.__t = t; window.__film.setProgress(v); requestAnimationFrame(() => requestAnimationFrame(ok)) }), [p, 20000 + (k * 1000) / fps])
  await s.page.screenshot({ path: `${tmp}/${String(k).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 })
}
console.log('errors', s.errors.length, s.errors.slice(0, 4)); await s.close()
const out = `${ROOT}/shots/${a.tag ?? 'swipe-' + size}`
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', `${tmp}/%05d.jpg`, '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', out + '.mp4'])
rmSync(tmp, { recursive: true }); console.log(out + '.mp4')
