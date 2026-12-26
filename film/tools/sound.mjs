// The sound of a visit, without a loudspeaker: node tools/sound.mjs [--video] [--fps 30] [--size 1280x800] [--pace fast] [--hold <p>,<seconds>]
// A scripted hand drives the real reel (src/reel.ts); the film position of every frame drives the real graph
// (src/sound/engine.ts) in an OfflineAudioContext. Writes shots/sound-visit.wav and .json (p per frame, marks), one m4a per
// clip as it is heard, and measures them. --video also films the page at the same positions and lays the sound under it.
import { mkdirSync, readdirSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open, args, ROOT } from './lib.mjs'
const a = args(), out = ROOT + '/shots', SR = 48000, FPS = 60, NAME = a.hold ? 'hold-' + String(a.hold).replace(',', '-') : a.pace === 'fast' ? 'sound-fast' : 'sound-visit'
mkdirSync(out, { recursive: true })
const s = await open({ size: a.size ?? '1280x800', lazy: true })
const songs = readdirSync(ROOT + '/public/sound', { recursive: true }).filter((f) => f.endsWith('.m4a')).map((f) => '/sound/' + f)
const run = await s.page.evaluate(async ({ SR, FPS, songs, pace, hold }) => {
  const [{ Reel }, { RESTS, HANDS }, { Engine }, { VOICES, BEDS, RATE }, { C }, { END }, S, { K }, { F }, { Countdown, EDGE, FROM }, { G }] = await Promise.all(['reel', 'rests', 'sound/engine', 'sound/voices', 'districts/clips/score', 'districts/index', 'sound/score', 'districts/kaynak/score', 'districts/final/score', 'warning', 'world/timing'].map((f) => import(`/src/${f}.ts`)))
  // The hand. It swipes, waits at every picture, stays with the songs, turns round at the end.
  const reel = new Reel(), P = [], marks = [], dt = 1 / FPS
  let t = 0, dir = 1, quiet = 0, undo = 0, events = []
  const swipe = (d, n = 14, v = 46) => { for (let i = 0; i < n; i++) events.push([t + i * 0.016, d * v * Math.exp(-i / 7)]) }
  const stay = (p) => pace === 'fast' ? 0.12 : dir > 0 ? (p > G.work - 1e-4 && p < G.test + 1e-3 ? 1.2 : p > G.call - 1e-4 && p < G.wait + 1e-3 ? 2.6 : p > G.inside - 1e-4 && p < G.back + 1e-3 ? 4.2 : p > FROM - 1e-4 && p < EDGE + 1e-3 ? 3.75 : p > K.open - 1e-4 && p < K.leave + 1e-3 ? 13 : p > K.tools - 1e-4 && p < K.go + 1e-3 ? 7 : p > K.dusk - 1e-4 && p < F.start + 0.002 ? 11 : p > F.start && p < F.away + 1e-3 ? 5 : p > F.blink && p < F.read + 1e-3 ? 6 : p > 0.27 && p < 0.3 ? 3.5 : p > 0.45 && p < 0.49 ? 3.5 : p > 0.98 && p < 1.002 ? 9 : p > 1.29 && p < 1.32 ? 8 : p > 1.24 && p < 1.256 ? 4 : p > C.w.on && p <= C.w.crack[0] + 0.002 ? 9 : p >= C.w.text[0] && p < C.w.off ? 13 : p > C.m.merge[1] - 1e-3 && p < C.m.off ? 13.5 : p > C.m.text[0] && p < C.m.off ? 5 : p > C.s.trace[1] && p < C.s.door ? 11 : p > C.s.text[0] && p < C.s.break ? 7 : p > C.v.claw[0] && p < C.v.out[0] ? 7 : p > K.dusk - 1e-4 && p < F.start + 0.002 ? 11 : p > F.start && p < F.away + 1e-3 ? 5 : p > F.blink && p < F.read + 1e-3 ? 6 : p > C.v.text[0] && p < C.fall[0] ? 5 : p > C.dusk[1] && p < C.w.on ? 3 : RESTS.find((r) => p >= r.a - 0.001 && p <= r.b + 0.001)?.text ? 5 : 1.8) : p > C.w.on && p < C.w.off ? 4 : 0.45
  // The warning before the first blast, by its own rules; its blows and its picture are played back with the film.
  const faces = [], hush = [], blows = {}, warn = new Countdown({ heading: () => reel.heading(EDGE), trim: () => reel.trim(EDGE), go: () => reel.resume(), blow: (n) => { blows[P.length] = n } })
  const go = 0.299, { toClock } = await import('/src/reel.ts'); let fast = true
  reel.go(9e9); reel.set(0); { const { toClock } = await import('/src/reel.ts'), { STRIKE } = await import('/src/score.ts'); reel.go(toClock(go), 2.3); var slow = () => { if (fast && reel.p > STRIKE + 0.004) { fast = false; reel.go(toClock(go), 6.4) } } }
  marks.push([0, 'SESLİ is pressed'])
  // Somebody walks to `hold` and forgets the page.
  if (hold) { const from = Math.max(0.0745, hold[0] - 0.03); for (let i = 0; i < hold[1] * FPS; i++) P.push(Math.min(hold[0], from + i * 0.0004)) }
  while (!hold && t < 420) {
    const now = t * 1000
    events = events.filter(([at, d]) => { if (at > t) return true; reel.push(d, now); return false })
    slow(); reel.advance(dt, now, warn.gate(reel.p, true, reel.through) ?? undefined); warn.step(dt, reel.p, true, true, false, reel.through); faces.push({ ...warn.face }); hush.push(warn.hush && reel.p < S.LEAVE); P.push(reel.p); t += dt
    const byHand = HANDS.some(([x, y]) => reel.p >= x - 0.0002 && reel.p <= y + 0.0002)
    if (reel.moving && !byHand) { quiet = 0; continue }
    quiet += dt
    if (byHand && quiet > stay(reel.p)) { swipe(dir, 5, 20); quiet = stay(reel.p) - 0.5; continue }
    if (events.length || quiet < stay(reel.p)) continue
    if (dir > 0 && reel.p >= END - 1e-4) { if (quiet < 8) continue; dir = -1; marks.push([t, 'GERİ AL']); undo = P.length; reel.go(toClock(0), 5.4); reel.advance(dt, now); quiet = 0; continue }
    if (undo && !reel.moving) break
    if (dir < 0 && reel.p <= 0.0445) break
    swipe(dir); quiet = 0
  }
  const names = { crack: S.LEAVE, drop: C.w.break[0], merge: C.m.split, press: C.m.merge[0], sabah: C.s.law[0], heart: C.s.trace[0], door: C.s.door, run: C.s.run[0], rise: C.s.rise[0], crest: C.s.rise[1], break: C.s.break, morning: C.s.morning, ...Object.fromEntries(C.v.blows.map((b) => [b.id, b.p])), peel: C.v.tear[0], hammer: G.blows[0], fall: G.fall, play: G.play, glass: G.glass, home: G.back, shutter: G.editor, vorathul: C.v.law[0], strike: C.v.out[0], bar: C.fall[0], hush: C.m.hush[0], hit: C.m.burst, sword: 1.9724, reach: F.reach, look: F.look, sign: C.sign[0] }
  for (let i = 1; i < P.length; i++) for (const [k, v] of Object.entries(names)) if ((P[i - 1] < v) !== (P[i] < v)) marks.push([i / FPS, k + (P[i] > P[i - 1] ? '' : ' back')])
  // The graph.
  const ctx = new OfflineAudioContext(2, Math.ceil((P.length / FPS) * SR), SR), files = new Map()
  for (const f of songs) files.set(f, await (f.includes('/theme/') ? new OfflineAudioContext(1, 1, 32000) : ctx).decodeAudioData(await (await fetch(f)).arrayBuffer()))
  const e = new Engine(ctx, (f) => Promise.resolve(files.get(f))), theme = []; let was = ''
  for (const [k, f] of Object.entries({ ...VOICES, ...BEDS })) e.give(k, f(RATE))
  e.open(0.02); e.play('tap', 0.8)
  const busy = P.map((p) => S.SONGS.filter((q) => S.stageOf(q, p) > 0).length)
  for (let i = 1; i < P.length; i++) ctx.suspend(Math.round((i / FPS) * SR / 128) * 128 / SR).then(async () => { if (i === undo) e.rewind(); e.hush(!!hush[i]); if (i in blows) e.blow(blows[i]); e.update(P[i], 1 / FPS); { const q = e.band.state(), k = q.playing ? `${q.place}${q.closing ? ' (ending)' : ''}` : '-'; if (k !== was) { theme.push([+(i / FPS).toFixed(2), k, q.bar, +P[i].toFixed(4)]); was = k } } await Promise.resolve(); await Promise.resolve(); ctx.resume() })
  const buf = await ctx.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), I = new Int16Array(L.length * 2); let peak = 0
  for (let i = 0; i < L.length; i++) { peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); I[2 * i] = Math.max(-1, Math.min(1, L[i])) * 32767; I[2 * i + 1] = Math.max(-1, Math.min(1, R[i])) * 32767 }
  // Out through a download: too large for one evaluate result.
  const u = new Uint8Array(I.buffer), parts = []; for (let i = 0; i < u.length; i += 0x60000) { let q = ''; const c = u.subarray(i, i + 0x60000); for (let j = 0; j < c.length; j += 0x8000) q += String.fromCharCode(...c.subarray(j, j + 0x8000)); parts.push(btoa(q)) }
  window.__pcm = parts
  for (const [i, n] of Object.entries(blows)) marks.push([i / FPS, n ? 'count ' + n : 'loaded'])
  return { faces, exits: e.exits, theme, P, marks: marks.sort((x, y) => x[0] - y[0]), peak, n: parts.length, most: Math.max(...busy), stage: S.SONGS.map((q) => P.map((p) => +S.stageOf(q, p).toFixed(2))) }
}, { SR, FPS, songs, pace: a.pace ?? 'calm', hold: a.hold ? String(a.hold).split(',').map(Number) : null })
const pcm = []; for (let i = 0; i < run.n; i++) pcm.push(Buffer.from(await s.page.evaluate((k) => window.__pcm[k], i), 'base64'))
const raw = `${out}/${NAME}.pcm`, wav = `${out}/${NAME}.wav`; writeFileSync(raw, Buffer.concat(pcm))
const ff = (...q) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...q]); ff('-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', raw, wav); rmSync(raw)
writeFileSync(`${out}/${NAME}.json`, JSON.stringify({ fps: FPS, ...run }))
if (!a.hold && a.pace !== 'fast') {
const spots = { opening: ['key', 'role'], tram: ['role', 'site'], gamachine: ['site', 'cover'], book: ['cover', '-'], source: ['rails', 'last'], end: ['last', 'rewind'] }
for (const [n, [x, y]] of Object.entries(spots)) { const i = run.theme.findIndex(([t, k]) => t > 0.1 && k === x), z = run.theme.findIndex(([, k], j) => j > i && k === y); if (i >= 0) { const b = z < 0 ? run.theme[i][0] + 18 : run.theme[z][0] + 0.3; ff('-ss', String(run.theme[i][0]), '-t', String(b - run.theme[i][0]), '-i', wav, '-c:a', 'aac', '-b:a', '192k', `${out}/theme-${n}.m4a`) } }
// Each clip as it is heard on the way there: from the first muffled note to the last.
run.stage.forEach((st, i) => { const from = st.findIndex((v) => v > 0), n = st.slice(from).findIndex((v) => v === 0); ff('-ss', String(from / FPS), '-t', String((n < 0 ? st.length - from : n) / FPS + 0.4), '-i', wav, '-c:a', 'aac', '-b:a', '192k', `${out}/sound-${['wrong', 'merge', 'sabah', 'vorathul'][i]}.m4a`) })
}
console.log('visit', (run.P.length / FPS).toFixed(1) + ' s', 'sample peak', (20 * Math.log10(run.peak)).toFixed(1) + ' dBFS', 'songs at once', run.most)
console.log(run.theme.map(([t, k, b, p]) => `${t} ${k} bar ${b} @${p}`).join(' | '))
console.log('exits', JSON.stringify(run.exits))
console.log(run.marks.map(([t, n]) => `${t.toFixed(2)} ${n}`).join(' | '))
if (a.video) {
  const fps = Number(a.fps ?? 30), dir = `${out}/_visit-${process.pid}`; mkdirSync(dir, { recursive: true })
  await s.page.evaluate(() => window.__film.load()); await s.page.keyboard.press('m') // the button in the picture says what is heard
  for (let i = 0; i * FPS / fps < run.P.length; i++) {
    await s.page.evaluate(([v, f]) => new Promise((r) => { window.__film.setProgress(v); window.__film.warning.show(f); requestAnimationFrame(() => requestAnimationFrame(r)) }), [run.P[Math.round((i * FPS) / fps)], run.faces[Math.round((i * FPS) / fps)] ?? { phase: 'off', t: 0, kept: false }])
    await s.page.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 86 })
  }
  ff('-framerate', String(fps), '-i', `${dir}/%05d.jpg`, '-i', wav, '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', `${out}/${NAME}.mp4`)
  rmSync(dir, { recursive: true }); console.log(`${out}/${NAME}.mp4`)
}
if (s.errors.length) console.log('ERRORS', s.errors)
await s.close()
