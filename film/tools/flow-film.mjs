// A recording of the film that plays by itself. node tools/flow-film.mjs [--built] [--size 1440x900] [--out shots/flow.mp4]
//   default: every frame is stepped on a clock of its own (--fps 30), so the file shows the film and not the machine; silent.
//   --sound: live, picture from the screencast and sound from the page's own graph. The machine has to be quiet for this one.
// --p 1.4 starts there, --sec 20 stops after so long, --keep leaves the frames beside the file.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open, args, ROOT } from './lib.mjs'
const a = args(), size = a.size ?? '1440x900', out = a.out ?? `${ROOT}/shots/flow-${size}${a.sound ? '-sound' : ''}.mp4`, dir = out.replace(/\.mp4$/, '') + '-frames', fps = Number(a.fps ?? 30), most = Number(a.sec ?? 280)
mkdirSync(dir, { recursive: true })
const s = await open({ size, touch: size === '390x844', dpr: Number(a.dpr ?? 1), built: !!a.built }), P = s.page
const state = () => P.evaluate(() => ({ p: window.__film.getState().p, ...window.__film.flow.state }))
if (a.sound) { await P.keyboard.press('m'); await P.waitForTimeout(3500) }
if (a.p) await P.evaluate((v) => window.__film.setProgress(v), Number(a.p))
await P.waitForTimeout(1500)
const even = 'pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p', log = []
if (a.sound) {
  const c = await s.ctx.newCDPSession(P), [w, h] = size.split('x').map(Number), at = []
  c.on('Page.screencastFrame', (e) => { writeFileSync(`${dir}/${String(at.length).padStart(5, '0')}.jpg`, Buffer.from(e.data, 'base64')); at.push(e.metadata.timestamp); void c.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {}) })
  await c.send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: w, maxHeight: h })
  const t0 = await P.evaluate(() => { const g = window.__film.sound.graph, d = g.ctx.createMediaStreamDestination(); g.out.connect(d); const r = (window.__rec = new MediaRecorder(d.stream, { audioBitsPerSecond: 256000 })), l = (window.__parts = []); r.ondataavailable = (e) => l.push(e.data); return new Promise((ok) => { r.onstart = () => { ok(Date.now() / 1000); window.__film.flow.play() }; r.start(1000) }) })
  for (let k = ''; (Date.now() / 1000 - t0) < most;) { const q = await state(); if (q.phase + q.rest !== k) { k = q.phase + q.rest; log.push(`${(Date.now() / 1000 - t0).toFixed(1)} ${q.phase} ${q.rest} ${q.p.toFixed(4)}`) } if (!q.on) break; await P.waitForTimeout(100) }
  await P.waitForTimeout(2000); await c.send('Page.stopScreencast')
  const sound = await P.evaluate(async () => { const r = window.__rec; await new Promise((ok) => { r.onstop = ok; r.stop() }); const b = new Uint8Array(await new Blob(window.__parts).arrayBuffer()); let t = ''; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(t) })
  writeFileSync(dir + '/sound.webm', Buffer.from(sound, 'base64'))
  const first = at.findIndex((t) => t >= t0), list = at.slice(first).map((t, i, l) => `file '${String(first + i).padStart(5, '0')}.jpg'\nduration ${((l[i + 1] ?? t + 0.04) - t).toFixed(4)}`)
  writeFileSync(dir + '/list.txt', list.join('\n')); const gaps = at.slice(1).map((t, i) => t - at[i]); console.log(at.length, 'frames, longest gap', Math.max(...gaps).toFixed(2), 's')
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', dir + '/list.txt', '-i', dir + '/sound.webm', '-vf', `fps=30,${even}`, '-c:v', 'libx264', '-crf', '21', '-c:a', 'aac', '-b:a', '192k', '-shortest', out])
} else {
  // Scrolling the empty page under a fixed picture means nothing here, and an emulated phone photographs it half way.
  await P.evaluate(() => { const real = requestAnimationFrame.bind(window); let now = performance.now(), q = []; performance.now = () => now; window.scrollTo = () => {}; window.requestAnimationFrame = (f) => q.push(f); window.__tick = (ms, n) => { for (let i = 0; i < n; i++) { now += ms; const l = q; q = []; for (const f of l) f(now) } return new Promise((ok) => real(() => ok())) } })
  await P.evaluate(() => window.__tick(16.67, 6)); await P.evaluate(() => window.__film.flow.play())
  for (let i = 0, k = '', after = 0; i < most * fps && after < 2 * fps; i++) { await P.evaluate(([ms, n]) => window.__tick(ms, n), [1000 / 60, Math.max(1, Math.round(60 / fps))]); await P.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 86 }); const q = await state(); if (q.phase + q.rest !== k) { k = q.phase + q.rest; log.push(`${(i / fps).toFixed(1)} ${q.phase} ${q.rest} ${q.p.toFixed(4)}`) } if (!q.on) after++ }
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', dir + '/%05d.jpg', '-vf', even, '-c:v', 'libx264', '-crf', '20', out])
}
writeFileSync(out.replace(/\.mp4$/, '.txt'), log.join('\n') + '\n')
console.log(out, log.at(-1), 'errors', s.errors.length, s.errors.slice(0, 3)); await s.close()
if (!a.keep) rmSync(dir, { recursive: true })
