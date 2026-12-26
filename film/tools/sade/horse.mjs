// Draws the film's cut-outs (acilis-filmi/src/districts/kaynak) as SVG: same polygons, no 3D.
// Usage: node tools/sade/horse.mjs, after a change to stallion.ts, ravens.ts or hare.ts.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { film as labels, translate } from '../words.ts'
import { stripTypeScriptTypes } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const film = join(dirname(fileURLToPath(import.meta.url)), '../..')
const from = join(film, 'src/districts/kaynak')
const out = join(film, 'public/sade')
const dir = mkdtempSync(join(film, '.sade-svg-'))
const HEX = { ink: '#0A0A0A', g1: '#232326', g2: '#4B4B50', g3: '#9D9B96', bone: '#F4F1EA', red: '#E8001C' }

const press = `
export const words = {}
import glyphs from './glyphs.json' with { type: 'json' }
const F = glyphs.anton
export class Pen {
  m = [0, 0, 0, 0]; paths = []; n = 0
  at(x = 0, y = 0, z = 0, _a = 0, _b = 0, r = 0) {
    const self = this
    return { local(fn) { const o = self.m, [c, s] = [Math.cos(o[0]), Math.sin(o[0])]
      self.m = [o[0] + r, o[1] + x * c - y * s, o[2] + x * s + y * c, o[3] + z]; fn(); self.m = o } }
  }
  lettering(fn) { fn() }
  put(rings, tone, z) {
    const [a, x, y, w] = this.m, c = Math.cos(a), s = Math.sin(a)
    const d = rings.map(r => 'M' + r.map(([u, v]) => [500 + x + u * c - v * s, 300 - (y + u * s + v * c)].map(q => +q.toFixed(1)).join(' ')).join('L') + 'Z').join('')
    this.paths.push({ z: w + z, n: this.n++, tone, d })
  }
}
export const round = (x, y, r, n = 64) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * Math.PI * 2 / n), y + r * Math.sin(i * Math.PI * 2 / n)])
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
export function cut(k, p, tone, z = 0, _d = 0, holes = []) { k.put([p, ...holes], tone, z) }
export function pen(k, silhouette = false) {
  let z = 0
  const mark = (t, ...p) => { const q = []; for (let i = 0; i < p.length; i += 2) q.push([p[i] - 500, 300 - p[i + 1]]); cut(k, q, silhouette ? 'ink' : t, z++) }
  const dot = (t, x, y, r, n = 36) => cut(k, round(x - 500, 300 - y, r, n), silhouette ? 'ink' : t, z++)
  const bolt = (x, y, r) => { dot('ink', x, y, r); dot('bone', x, y, r * .81); dot('ink', x, y, r * .69); dot('red', x, y, r * .48, 8); dot('ink', x, y, r * .22, 6) }
  return { mark, dot, bolt }
}
export const part = () => {}, place = () => {}
export const textWidth = (s, _f, cap, track = 0) => [...s].reduce((w, ch) => w + F.g[ch].w * cap / F.cap + track * cap, 0) - track * cap
export function text(k, s, f, cap, x, y, _m, o = {}) {
  let cx = x - textWidth(s, f, cap, o.track) * (o.align ?? 0)
  for (const ch of s) { const g = F.g[ch], q = cap / F.cap
    k.put(g.c.map(r => r.map(([a, b]) => [cx + a * q, y + b * q])), o.front, o.z ?? .02); cx += g.w * q + (o.track ?? 0) * cap }
}
export const M = {}, env = {}
export class Kit {}
`
try {
  writeFileSync(join(dir, 'press.mjs'), press)
  writeFileSync(join(dir, 'glyphs.json'), readFileSync(join(film, 'src/glyphs.json')))
  for (const f of ['stallion', 'misprint', 'ravens', 'hare', 'gallop']) {
    const js = stripTypeScriptTypes(readFileSync(join(from, f + '.ts'), 'utf8'), { mode: 'transform' })
      .replace(/'\.\.\/\.\.\/core\/(kit|text)'/g, "'./press.mjs'").replace(/'\.\/(press|stallion|misprint|gallop)'/g, "'./$1.mjs'")
      .replace("'../../words'", "'./press.mjs'")
      .replace("'../../core/rand'", "'./press.mjs'").replace(/import \{ rng[^\n]*\n/, '')
    writeFileSync(join(dir, f + '.mjs'), js)
  }
  const load = f => import(pathToFileURL(join(dir, f + '.mjs')))
  const { Pen, words } = await load('press')
  const S = await load('stallion'), W = await load('misprint'), R = await load('ravens'), H = await load('hare'), { gallop } = await load('gallop')
  /** Neighbours of one colour become one path. */
  const paint = fn => {
    const k = new Pen(); fn(k)
    const p = k.paths.sort((a, b) => a.z - b.z || a.n - b.n)
    let s = '', t = '', d = ''
    const flush = () => { if (d) s += `<path fill="${HEX[t]}" d="${d}"/>` }
    for (const q of p) { if (q.tone !== t) { flush(); t = q.tone; d = '' } d += q.d }
    flush(); return s
  }
  const g = (cls, body, extra = '') => `<g class="${cls}"${extra}>${body}</g>`
  const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" fill-rule="evenodd">${body}</svg>`
  const pose = (near, silhouette) => gallop.map((p, i) => g('pose p' + i, paint(k => S.legs(k, p, near, true, silhouette)), i ? ' style="display:none"' : '')).join('')
  // The boot is pinned to the cannon bone, as in team.ts.
  const boots = gallop.map(p => { const [, a, b] = p[1]
    const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = -(Math.atan2(b[0] - a[0], b[1] - a[1]) - Math.atan2(-11, 115)) * 180 / Math.PI
    return [+(x - 663.5).toFixed(1), +(y - 495.5).toFixed(1), +r.toFixed(1)] })
  const cap = 24
  for (const lang of ['tr', 'en']) {
    Object.assign(words, translate(labels, lang))
    writeFileSync(join(out, lang === 'en' ? 'horse-en.svg' : 'horse.svg'), svg('-40 -140 1080 780',
    g('second', paint(W.backward), ' style="display:none"') + g('far', pose(false)) + g('body', paint(S.horse)) + g('near', pose(true))
    + g('fifth', paint(W.fifth), ' style="display:none"') + g('hoof', paint(W.stray), ' style="display:none"')
    + g('head', paint(S.head) + g('bit', paint(S.bridle)))
    + g('memory', paint(k => S.pad(k, cap))) + g('tools', g('boot', paint(k => S.shoes(k, cap))))
    + g('rules', paint(k => S.drivingLines(k, cap))) + g('audit', paint(k => S.collar(k, cap)))))
  }
  writeFileSync(join(out, 'horse.json'), JSON.stringify({ boots }))
  writeFileSync(join(out, 'raven.svg'), svg('-1480 -1000 2520 2420', [0, 1, 2, 3].map(i => g('pose p' + i, paint(k => R.raven(k, false, i)), i !== 1 ? ' style="display:none"' : '')).join('')))
  writeFileSync(join(out, 'hare.svg'), svg('-10 -10 1020 610', paint(H.hare)))
} finally { rmSync(dir, { recursive: true }) }
