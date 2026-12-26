// A stretch under real swipes, frame by frame: node tools/takes.mjs --size 1440x900 --kind normal --out file.mp4 [--from 1.6955] [--fps 30] [--looks 3,5,6.5,6,4] [--port 4312]
// The hand goes through src/reel.ts, and the page runs on a clock of its own, so a busy machine cannot drop a frame.
import { mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createServer } from 'vite'
import { createRequire } from 'node:module'
import { args, ROOT } from './lib.mjs'
import { trackpad } from './hand.mjs'
const { chromium } = createRequire(import.meta.url)(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const a = args(), [width, height] = String(a.size ?? '1440x900').split('x').map(Number), kind = a.kind ?? 'normal', touch = width < 500, fps = Number(a.fps ?? 30), from = Number(a.from ?? 1.6955)
/** Seconds of looking before the first swipe and after each: two forward, two back. */
const looks = String(a.looks ?? '3,5,6.5,6,4').split(',').map(Number), dir = `${ROOT}/shots/_take-${process.pid}`
const srv = await createServer({ root: ROOT, logLevel: 'silent', server: { port: Number(a.port ?? 4312), host: '127.0.0.1', hmr: false } }); await srv.listen(); mkdirSync(dir, { recursive: true })
const { Reel } = await srv.ssrLoadModule('/src/reel.ts')

/** p for every frame. */
const film = []
{
  const r = new Reel(), ev = []; r.set(from); let t = looks[0] * 1000
  for (const [i, d] of [1, 1, -1, -1].entries()) {
    if (touch) {
      const long = { gentle: 130, normal: 260, hard: 430 }[kind], n = { gentle: 14, normal: 10, hard: 6 }[kind]
      ev.push([t, () => r.hold(true)]); for (let k = 1; k <= n; k++) ev.push([t + k * 16, (at) => r.push((d * long * 1.6) / n, at, true)]); ev.push([t + n * 16 + 1, () => r.hold(false, (d * long) / (n * 16))])
    } else for (const [at, px] of trackpad(kind, d)) ev.push([t + at, (q) => r.push(px, q)])
    t += looks[i + 1] * 1000
  }
  let i = 0, k = 0
  for (let q = 0; q < t; q += 1000 / 60, k++) { while (i < ev.length && ev[i][0] <= q) { const [at, f] = ev[i++]; f(at) } r.advance(1 / 60, q); if (k % (60 / fps) === 0) film.push(r.p) }
}
const b = await chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--hide-scrollbars', '--mute-audio'] }), errors = []
try {
  const ctx = await b.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch }), page = await ctx.newPage()
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(m.text().slice(0, 200)) }); page.on('pageerror', (e) => errors.push(e.message))
  // From the first __step on, time only passes when a frame is asked for.
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame.bind(window), now = performance.now.bind(performance); let held = null, queue = []
    window.requestAnimationFrame = (f) => (held === null ? raf(f) : (queue.push(f), queue.length)); performance.now = () => held ?? now()
    window.__step = (ms) => new Promise((r) => { const go = () => { held += ms; const q = queue; queue = []; for (const f of q) f(held); raf(() => raf(r)) }; if (held === null) { held = now(); raf(() => raf(go)) } else go() })
  })
  await page.goto(srv.resolvedUrls.local[0] + '?p=' + from); await page.waitForFunction(() => window.__film?.ready, null, { timeout: 120000 }); await page.evaluate(() => window.__film.load()); await page.waitForTimeout(2500)
  await page.evaluate(() => window.__step(1))
  for (const [i, p] of film.entries()) { await page.evaluate(async ([p, ms]) => { window.__film.setProgress(p); await window.__step(ms) }, [p, 1000 / fps]); await page.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 }) }
} finally { await b.close(); await srv.close() }
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', `${dir}/%05d.jpg`, '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', a.out])
rmSync(dir, { recursive: true })
console.log(a.out, film.length, 'frames', 'ends', film.at(-1).toFixed(4), errors.length ? errors.slice(0, 3) : 'no errors'); process.exit(0)
