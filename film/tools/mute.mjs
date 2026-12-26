// The promises about silence, in a live page: node tools/mute.mjs   (needs a built dist for --built)
import { open, args } from './lib.mjs'
const a = args(), s = await open({ built: !!a.built, lazy: true }), P = s.page
let bad = 0; const say = (ok, ...t) => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', ...t) }
const st = () => P.evaluate(() => window.__film.sound.state()), to = async (p, ms = 900) => { await P.evaluate((v) => window.__film.setProgress(v), p); await P.waitForTimeout(ms) }
const files = () => P.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name.split('/').pop()).filter((n) => /m4a|worker/.test(n)))
await P.waitForTimeout(3000)
say((await files()).length === 0, 'nothing of the sound in the first load', await files())
await to(1.65); await P.mouse.wheel(0, 40); await P.waitForTimeout(500)
say((await st()).ctx === null && (await files()).length === 0, 'whoever scrolls stays silent and loads nothing')
await P.keyboard.press('m'); await P.waitForTimeout(2500)
say((await st()).gate === 1, 'M turns it on'); 
// Listen behind the gate with the clock of the graph.
await P.evaluate(() => { const e = window.__film.sound.graph, n = e.ctx.createScriptProcessor(256, 2, 1); window.__hear = []; n.onaudioprocess = (q) => { let m = 0; for (const v of q.inputBuffer.getChannelData(0)) m = Math.max(m, Math.abs(v)); window.__hear.push([q.playbackTime, m]) }; e.gate.connect(n).connect(e.ctx.destination); for (const t of ['click', 'keydown']) addEventListener(t, () => { window.__at = e.ctx.currentTime }, true) })
for (const [how, act] of [['button', () => P.click('#ses')], ['M', () => P.keyboard.press('m')]]) {
  await P.waitForTimeout(1200); await P.evaluate(() => { window.__hear.length = 0 }); await P.waitForTimeout(250); await act(); await P.waitForTimeout(400)
  const r = await P.evaluate(() => { const last = window.__hear.filter((h) => h[1] > 1e-4).pop(), block = 256 / window.__film.sound.graph.ctx.sampleRate; return { loud: Math.max(...window.__hear.map((h) => h[1])), ms: Math.round((last[0] - window.__at) * 1000), block: Math.round(block * 1000) } })
  say(r.loud > 0.02 && r.ms <= 40, `${how}: last audible block ${r.ms} ms after the press (blocks of ${r.block} ms, their own delay included)`, 'context', (await st()).ctx, 'face', (await st()).face)
  const p0 = await P.evaluate(() => window.__film.getState().p); await P.mouse.wheel(0, 300); await P.waitForTimeout(700); say(Math.abs((await P.evaluate(() => window.__film.getState().p)) - p0) > 1e-4, 'the film goes on')
  await (how === 'M' ? P.keyboard.press('m') : P.click('#ses')); await to(1.65, 600)
}
await P.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }); await P.waitForTimeout(300)
say((await st()).gate === 0 && (await st()).ctx === 'suspended', 'hidden tab: silent and asleep')
await P.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')) }); await P.waitForTimeout(700); say((await st()).gate === 1, 'back in the tab: it goes on')
await P.evaluate(() => { document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault() }) ; document.querySelector('#klip-m a.go').click() }); await P.waitForTimeout(300)
say((await st()).gate === 0, 'a click on YouTube silences it'); await P.mouse.wheel(0, 30); await P.waitForTimeout(700); say((await st()).gate === 1, 'his next move in the film brings it back')
{ const peak = async () => { await P.evaluate(() => { const e = window.__film.sound.graph, a = (window.__out ??= (() => { const n = e.ctx.createAnalyser(); n.fftSize = 8192; e.out.connect(n); return n })()); void a }); let m = 0; for (let i = 0; i < 6; i++) { m = Math.max(m, await P.evaluate(() => { const b = new Float32Array(8192); window.__out.getFloatTimeDomainData(b); return Math.max(...b.map(Math.abs)) })); await P.waitForTimeout(60) } return m }
  const before = await peak(); await P.evaluate(() => dispatchEvent(new Event('windows:open'))); await P.waitForTimeout(900); const open = await peak(); await P.evaluate(() => dispatchEvent(new Event('windows:close'))); await P.waitForTimeout(2200); const after = await peak()
  say(before > 0.02 && open < 1e-3 && after > 0.02, `a film in a window: ${before.toFixed(2)} before, ${open.toFixed(4)} while it plays, ${after.toFixed(2)} afterwards`) }
{ await to(0.45, 1500); const st0 = await st(); await to(1.69, 40); const st1 = await st(); await P.waitForTimeout(700); const st2 = await st(); say(st0.theme.playing && !st1.theme.playing | 0 || !st2.theme.playing, 'a jump from the tower into a clip: the theme is gone', JSON.stringify([st0.theme.place, st2.theme.playing])); await to(2.2, 1500); say((await st()).theme.playing, 'and a jump to the tools brings it back at', (await st()).theme.place) ; await to(1.65, 800) }
await P.reload(); await P.waitForFunction(() => window.__film?.ready); await P.waitForTimeout(400); say((await st()).face === 'locked', 'remembered, and honest about it:', await P.textContent('#ses')); await P.mouse.wheel(0, 200); await P.waitForTimeout(600); say((await st()).face === 'locked', 'a wheel does not unlock it')
await P.click('#ses'); await P.waitForTimeout(500); say((await st()).face === 'on' && (await st()).ctx === 'running', 'a click does')
await to(0.02, 300); await P.keyboard.press('2'); await P.waitForTimeout(300); say((await st()).want === false, 'key 2 is SESSİZ'); await P.reload(); await P.waitForFunction(() => window.__film?.ready); say((await st()).face === 'off', 'and that is remembered too')
await to(0.01, 300); await P.focus('#sesli'); await P.keyboard.press('Enter'); await P.waitForTimeout(1500); say((await st()).face === 'on' && (await P.evaluate(() => window.__film.getState().p)) > 0.08, 'Enter on SESLİ starts film and sound')
const e = await P.evaluate(() => window.__film.errors); const c = s.errors.filter((x) => !/ScriptProcessor/.test(x)); say(!c.length && !e.length, 'console', c, e)
console.log(bad ? bad + ' failed' : 'all passed'); await s.close(); process.exit(bad ? 1 : 0)
