// Real-time capture of the BUILT site, driven by real wheel input.
// node tools/live.mjs [--size 1440x900] [--from 0] [--to 1] [--speed 1] [--tag x] [--intro] [--click] [--sheet 12] [--cols 8] [--w 240] [--cursor]
//   [--swipe normal --every 1800]: trackpad swipes with their momentum tail instead of one steady roll
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open, args, ROOT } from './lib.mjs'
import { trackpad } from './hand.mjs'
const a = args(), tag = a.tag ?? 'live', from = Number(a.from ?? 0)
const dir = `${ROOT}/shots/_live-${process.pid}`
mkdirSync(dir, { recursive: true })
const s = await open({ size: a.size ?? '1440x900', built: true, dpr: a.dpr ?? 1, touch: !!a.touch, hold: !!a.intro })
const to = Number(a.to ?? await s.page.evaluate(() => window.__film.END))
const cdp = await s.ctx.newCDPSession(s.page), shots = []
cdp.on('Page.screencastFrame', (f) => { shots.push([f.metadata.timestamp, f.data]); void cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
let rolled = 0
const roll = () => cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, everyNthFrame: 1 })
if (a.intro) { await roll(); await s.page.reload(); await s.page.waitForTimeout(Number(a.intro) > 0 ? Number(a.intro) * 1000 : 4000) }
else {
  await s.page.evaluate((v) => window.__film.setProgress(v), from); await s.page.waitForTimeout(500)
  await s.page.mouse.move(s.width * 0.5, s.height * 0.5); await s.page.waitForTimeout(700)
  await roll()
}
if (a.click) { await s.page.locator('#start').click(); await s.page.waitForTimeout(8500) }
else if (!a.intro) {
  const t0 = Date.now(), dir2 = Math.sign(to - from); let k = 0
  while (Date.now() - t0 < 150000) {
    if (a.swipe) {
      const t = Date.now(), every = Number(a.every ?? 1800)
      for (const [at, px] of trackpad(a.swipe, dir2)) { if (at > every - 60) break; const w = at - (Date.now() - t); if (w > 1) await s.page.waitForTimeout(w); void cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: s.width / 2, y: s.height / 2, deltaX: 0, deltaY: px }).catch(() => {}) }
      await s.page.waitForTimeout(Math.max(0, every - (Date.now() - t)))
      const p = await s.page.evaluate(() => window.__film.getState().p)
      if (dir2 > 0 ? p >= to - 0.0008 : p <= to + 0.0008) break
      continue
    }
    await s.page.mouse.wheel(0, 50 * dir2 * Number(a.speed ?? 1))
    if (a.cursor) { k += 0.1; await s.page.mouse.move(s.width * (0.5 + 0.33 * Math.sin(k)), s.height * (0.5 + 0.28 * Math.cos(k * 1.3))) }
    await s.page.waitForTimeout(26)
    const p = await s.page.evaluate(() => window.__film.getState().p)
    if (dir2 > 0 ? p >= to - 0.0008 : p <= from && p <= to + 0.0008) break
  }
  rolled = (Date.now() - t0) / 1000
  await s.page.waitForTimeout(Number(a.tail ?? 1200))
}
await cdp.send('Page.stopScreencast')
const travelled = await s.page.evaluate(() => scrollY)
const t0 = shots[0][0], list = []
shots.forEach(([, d], i) => { writeFileSync(`${dir}/${i}.jpg`, Buffer.from(d, 'base64')); list.push(`file '${dir}/${i}.jpg'`, `duration ${((shots[i + 1]?.[0] ?? shots[i][0] + 0.03) - shots[i][0]).toFixed(4)}`) })
writeFileSync(`${dir}/l.txt`, list.join('\n'))
const out = `${ROOT}/shots/${tag}.mp4`
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${dir}/l.txt`, '-vf', 'fps=60,pad=ceil(iw/2)*2:ceil(ih/2)*2', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', out])
const len = shots.at(-1)[0] - t0
console.log(out, len.toFixed(1) + 's', shots.length, 'frames', (shots.length / len).toFixed(1), 'fps', 'errors', s.errors.length, s.errors.slice(0, 3), rolled ? `scroll ${Math.round(travelled / rolled)} px/s` : '')
if (a.sheet) { const fps = Number(a.sheet), n = Math.ceil(len * fps), cols = Number(a.cols ?? 8); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-vf', `fps=${fps},scale=${a.w ?? 240}:-1,tile=${cols}x${Math.ceil(n / cols)}:padding=3:color=0x19E3FF`, '-frames:v', '1', `${ROOT}/shots/${tag}.png`]) }
rmSync(dir, { recursive: true })
await s.close()
