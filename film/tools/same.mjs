// Backwards must be the same film: compares frames reached from below and from above.
// Clips play on by themselves; --reduced holds each on one frame, so what is left is the film's own doing.
import { createHash } from 'node:crypto'
import { open, args } from './lib.mjs'
const s = await open({ built: true, query: 't=2', reduced: !!args().reduced }), ps = Array.from({ length: 61 }, (_, i) => i / 60).filter((p) => p < 0.77).concat([0.06, 0.079, 0.083, 0.088, 0.095, 0.105, 0.115, 0.122, 0.13, 1.06, 1.045, 1.06, 1.08, 1.1, 1.12, 1.135, 1.15, 1.17, 1.185, 1.415, 1.425, 1.45, 1.47, 1.482, 1.49, 1.497, 1.516, 1.525, 1.535, 1.5355, 1.537, 1.54, 1.545, 1.553, 1.575, 1.589, 1.592, 1.595, 1.598, 1.603, 1.61, 1.62, 1.68, 1.702, 1.716, 1.725, 1.925, 1.93, 1.94, 1.9445, 1.948, 1.951, 1.956, 1.96, 1.966, 1.971, 1.975, 1.978, 1.982, 1.987, 1.991, 2, 2.03, 2.05, 2.08, 2.114, 2.15, 2.183, 2.22, 2.255, 2.266]), H = {}
const finale = await s.page.evaluate(() => window.__film.districts.find(d => d.id === 'final'))
// Compare both sides of the shutter, the reach and the turn, as well as the holds.
for (const offset of [.001, .029, .071, .084, .088, .092, .12, .134, .145, .15, .155, .161]) ps.push(finale.start + offset)
ps.push(finale.end)
const shot = async (p) => { await s.page.evaluate((v) => new Promise((r) => { window.__film.setProgress(v); requestAnimationFrame(() => requestAnimationFrame(r)) }), p); return createHash('md5').update(await s.page.screenshot()).digest('hex') }
for (const p of ps) H[p] = await shot(p)
let bad = []
for (const p of [...ps].reverse()) if (await shot(p) !== H[p]) bad.push(p)
console.log('frames', ps.length, 'different on the way back', bad.length, bad, 'errors', s.errors.length)
// Jump at the end.
await s.page.evaluate(() => window.__film.setProgress(1)); await s.page.waitForTimeout(300); await s.page.mouse.click(200, 850); await s.page.waitForTimeout(60)
await s.close()
