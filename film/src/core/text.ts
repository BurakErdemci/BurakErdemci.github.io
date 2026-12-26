import glyphs from '../glyphs.json'
import { Kit, type Mat, type Tone, type V2 } from './kit'

export type Font = 'anton' | 'wide' | 'tight' | 'cut'
interface Glyph { w: number; c: number[][][] }
const FONT = glyphs as unknown as Record<Font, { cap: number; g: Record<string, Glyph> }>

/** Districts bring their own letters with them. */
export function addFont(name: Font, f: unknown) { FONT[name] = f as (typeof FONT)[Font] }

const area = (r: V2[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
const inside = (p: V2, r: V2[]) => {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c
  return c
}
/** Glyph as islands with holes, scaled so capitals are `cap` tall, origin at baseline left. */
export function glyph(ch: string, font: Font, cap: number) {
  const f = FONT[font], g = f.g[ch], s = cap / f.cap
  if (!g) throw new Error(`glyph ${ch} missing in ${font}`)
  const rings = g.c.map((r) => r.map((p) => [p[0] * s, p[1] * s] as V2))
  const outer = rings.filter((r) => !rings.some((q) => q !== r && Math.abs(area(q)) > Math.abs(area(r)) && inside(r[0], q)))
  return { w: g.w * s, islands: outer.map((o) => ({ outer: o, holes: rings.filter((r) => r !== o && !outer.includes(r) && inside(r[0], o)) })) }
}
export function textWidth(s: string, font: Font, cap: number, track = 0) {
  return [...s].reduce((w, ch) => w + glyph(ch, font, cap).w + track * cap, 0) - track * cap
}
export interface TextOpt { depth?: number; front?: Tone; edges?: boolean; w?: number; track?: number; align?: number; z?: number; edgeTone?: Tone }
/** Lay a line of letters in the local xy plane, facing +z. */
export function text(k: Kit, s: string, font: Font, cap: number, x: number, y: number, mt: Mat, o: TextOpt = {}) {
  let cx = x - textWidth(s, font, cap, o.track) * (o.align ?? 0)
  for (const ch of s) {
    const g = glyph(ch, font, cap)
    k.at(cx, y, 0).local(() => { for (const i of g.islands) k.extrude(i.outer, i.holes, o.depth ?? 0, mt, { front: o.front, edges: o.edges, w: o.w, z: o.z ?? 0.02, edgeTone: o.edgeTone }) })
    cx += g.w + (o.track ?? 0) * cap
  }
  return cx
}
