import { Kit, M, env, type Mat, type Tone, type V3 } from '../core/kit'
import type { rng } from '../core/rand'
type R = ReturnType<typeof rng>

/** Windows on one wall of a box: panes in clusters, mostly asleep. Wall runs along local x at z=0 facing +z. */
export function windows(k: Kit, w: number, h: number, r: R, o: { fw?: number; fh?: number; tone: Tone; lit?: number; fill?: number; y0?: number; line?: Tone }) {
  const big = env.lite ? 1.5 : 1, fw = (o.fw ?? 3.2) * big, fh = (o.fh ?? 3.4) * (env.lite ? 1.3 : 1), nx = Math.max(1, Math.floor((w - 1) / fw)), ny = Math.max(1, Math.floor((h - (o.y0 ?? 1.5)) / fh))
  const mx = (w - nx * fw) / 2
  for (let j = 0; j < ny; j++) {
    const rowOff = r.chance(1 - (o.fill ?? 0.7))
    for (let i = 0; i < nx; i++) {
      if (rowOff || r.chance(0.16)) continue
      const x = -w / 2 + mx + i * fw + fw * 0.22, y = (o.y0 ?? 1.5) + j * fh + fh * 0.18, W = fw * 0.56, H = fh * 0.58
      const t = r.chance(o.lit ?? 0.03) ? 'bone' : o.tone
      k.face([[x, y, 0.09], [x + W, y, 0.09], [x + W, y + H, 0.09], [x, y + H, 0.09]], M.ink, t)
      if (o.line) k.line([x - 0.15, y - 0.05, 0.13], [x + W + 0.15, y - 0.05, 0.13], 0.09, o.line)
    }
  }
}

const SIDES = [0, Math.PI / 2, Math.PI, -Math.PI / 2]
/** Flat-roofed apartment block with floor bands, balconies and a lived-in roof. */
export function apartment(k: Kit, x: number, y: number, z: number, w: number, d: number, h: number, r: R, o: { mt?: Mat; detail?: number; sides?: number[]; ry?: number; lit?: number } = {}) {
  const mt = o.mt ?? r.pick([M.tower, M.slab, M.night, M.tower]), det = (o.detail ?? 1) * (env.lite ? 0.5 : 1)
  const dark = mt === M.night, hair: Tone = dark ? 'g2' : 'ink'
  k.at(x, y, z, o.ry ?? 0).local(() => {
    k.block(0, 0, 0, w, h, d, mt, { bottom: false })
    // Parapet and roof life.
    k.block(0, h, 0, w + 0.5, 0.9, d + 0.5, mt)
    if (det > 0.3) {
      const hx = r.r(-w * 0.25, w * 0.25), hz = r.r(-d * 0.25, d * 0.25)
      k.block(hx, h + 0.9, hz, r.r(2.6, 5), r.r(2.2, 4.4), r.r(2.6, 4.4), mt)
      if (r.chance(0.55)) { // water tank on legs
        const tx = -hx, tz = -hz
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.beam([tx + a * 0.9, h + 0.9, tz + b * 0.9], [tx + a * 0.9, h + 3, tz + b * 0.9], 0.18, M.ink)
        k.at(tx, h + 3, tz).local(() => k.lathe([[1.5, 0], [1.5, 2.1], [0, 2.8]], 8, mt, { rings: true }))
      }
      for (let i = 0, n = r.i(1, 3); i < n; i++) { // aerials
        const ax = r.r(-w * 0.45, w * 0.45), az = r.r(-d * 0.45, d * 0.45), ah = r.r(3, 8)
        k.line([ax, h + 0.9, az], [ax, h + ah, az], 0.13, 'ink')
        for (let j = 0; j < r.i(1, 3); j++) { const yy = h + ah - 0.3 - j * 0.6, s = 1.2 - j * 0.25; k.line([ax - s, yy, az], [ax + s, yy, az], 0.09, 'ink') }
      }
    }
    for (const s of o.sides ?? [0, 1, 3]) {
      const len = s % 2 ? d : w, off = s % 2 ? w / 2 : d / 2, a = SIDES[s]
      k.at(Math.sin(a) * off, 0, Math.cos(a) * off, a).local(() => {
        const fh = 3.4
        if (det > 0.5) for (let yy = fh; yy < h - 1; yy += fh) if (r.chance(0.72)) k.line([-len / 2, yy, 0.03], [len / 2, yy, 0.03], 0.07, hair)
        const style = r()
        if (style < 0.45 && det > 0.5) { // balcony stack
          const bw = Math.min(len * 0.42, 6.5), bx = r.r(-len / 2 + bw / 2, len / 2 - bw / 2)
          for (let yy = fh; yy < h - 2.5; yy += fh) {
            k.box(bx - bw / 2, yy - 0.2, 0, bw, 0.32, 1.6, mt, { w: 0.09 })
            k.rail([bx - bw / 2, yy + 0.12, 1.55], [bx + bw / 2, yy + 0.12, 1.55], 1.05, 0.55, 0.05, hair)
            k.face([[bx - bw * 0.35, yy + 0.2, 0.05], [bx + bw * 0.35, yy + 0.2, 0.05], [bx + bw * 0.35, yy + 2.5, 0.05], [bx - bw * 0.35, yy + 2.5, 0.05]], M.ink, dark ? 'g1' : 'ink')
          }
        } else windows(k, len, h - 1, r, { tone: dark ? 'g1' : 'ink', lit: o.lit ?? 0.03, fill: 0.62, fw: r.r(2.8, 4.2), line: det > 0.8 ? hair : undefined })
        if (r.chance(0.35) && det > 0.5) { const px = r.r(-len * 0.4, len * 0.4); k.line([px, 0, 0.12], [px, h, 0.12], 0.13, hair) }
      })
    }
  })
}

/** Small house with a hipped roof; the stacked-hill unit and, with a jutting upper floor, the old-town unit. */
export function house(k: Kit, x: number, y: number, z: number, w: number, d: number, h: number, r: R, o: { ry?: number; jut?: boolean; mt?: Mat; roof?: Mat } = {}) {
  const mt = o.mt ?? (r.chance(0.07) ? M.bone : r.pick([M.tower, M.slab, M.concrete, M.night])), dark = mt === M.night
  k.at(x, y, z, o.ry ?? 0).local(() => {
    const low = o.jut ? h * 0.45 : h
    k.block(0, 0, 0, w, low, d, mt, { bottom: false })
    let W = w, Dd = d
    if (o.jut) { W = w + 1.5; Dd = d + 1.7; k.block(0, low, 0, W, h - low, Dd, mt); for (let i = -1; i <= 1; i++) k.beam([i * w * 0.4, low - 1.3, d / 2], [i * w * 0.4, low, Dd / 2], 0.2, M.ink) }
    const e = 0.6, a = W / 2 + e, b = Dd / 2 + e, rh = Math.min(W, Dd) * 0.32, rx = Math.max(0, a - b), rz = Math.max(0, b - a), T = h, rf = o.roof ?? (dark ? M.night : r.pick([M.roof, M.night, M.tower]))
    const A: V3 = [-a, T, b], B: V3 = [a, T, b], C: V3 = [a, T, -b], Dq: V3 = [-a, T, -b], p: V3 = [-rx, T + rh, rz], q: V3 = [rx, T + rh, rz], s: V3 = [rx, T + rh, -rz], t: V3 = [-rx, T + rh, -rz]
    const flat = (mm: Mat): Mat => ({ ...mm, top: mm.lit })
    if (rx > 0) { k.face([A, B, q, p], flat(rf)); k.face([C, Dq, p, q], flat(rf)); k.face([B, C, q], flat(rf)); k.face([Dq, A, p], flat(rf)) }
    else { k.face([A, B, p], flat(rf)); k.face([C, Dq, t], flat(rf)); k.face([B, C, s, q], flat(rf)); k.face([Dq, A, p, t], flat(rf)) }
    k.poly([A, B, C, Dq], 0.13, rf.edge, true); k.line(A, p, 0.1, rf.edge); k.line(B, q, 0.1, rf.edge); k.line(C, s, 0.1, rf.edge); k.line(Dq, t, 0.1, rf.edge); k.line(p, rx > 0 ? q : t, 0.12, rf.edge)
    if (r.chance(0.5)) k.block(r.r(-W * 0.25, W * 0.25), T + rh * 0.3, r.r(-Dd * 0.2, Dd * 0.2), 0.9, rh + 0.9, 0.9, mt)
    for (const sd of [0, 1, 3]) { const len = sd % 2 ? Dd : W, off = sd % 2 ? W / 2 : Dd / 2, an = SIDES[sd]; k.at(Math.sin(an) * off, o.jut ? low : 0, Math.cos(an) * off, an).local(() => windows(k, len, o.jut ? h - low : h, r, { tone: dark ? 'g1' : 'ink', lit: 0.05, fill: 0.9, fw: 2.5, fh: 3, y0: 0.5 })) }
  })
}

/** Ottoman skyline pieces, slim and few. */
export function minaret(k: Kit, x: number, y: number, z: number, h: number, mt: Mat) {
  k.at(x, y, z).local(() => k.lathe([[h * 0.032, 0], [h * 0.03, h * 0.14], [h * 0.022, h * 0.18], [h * 0.02, h * 0.56], [h * 0.034, h * 0.585], [h * 0.034, h * 0.605], [h * 0.018, h * 0.61], [h * 0.017, h * 0.78], [h * 0.021, h * 0.785], [0, h]], 9, mt, { rings: true }))
}
export function dome(k: Kit, x: number, y: number, z: number, r: number, mt: Mat) {
  k.at(x, y, z).local(() => {
    const pr = (R: number, y0: number, q = 0.86) => Array.from({ length: 8 }, (_, i) => { const a = (i / 7) * Math.PI / 2; return [Math.cos(a) * R, y0 + Math.sin(a) * R * q] as [number, number] })
    k.block(0, 0, 0, r * 2.5, r * 0.9, r * 2.5, mt)
    k.lathe([[r * 1.02, r * 0.9], [r * 1.02, r * 1.25], ...pr(r, r * 1.25)], 16, mt, { rings: false })
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) k.at(a * r * 0.95, r * 0.55, b * r * 0.95).local(() => k.lathe(pr(r * 0.62, 0), 12, mt, { rings: false }))
    k.line([0, r * 2.1, 0], [0, r * 2.5, 0], r * 0.05, 'ink')
  })
}
export function lamp(k: Kit, x: number, z: number, dir: number, h = 10.5, y = 0) {
  k.beam([x, y, z], [x, y + h, z], 0.24, M.steel); k.beam([x, y + h, z], [x + dir * 3.2, y + h + 0.9, z], 0.18, M.steel)
  k.box(x + dir * 3.2 - 0.9, y + h + 0.75, z - 0.25, 1.8, 0.22, 0.5, M.steel, { w: 0.05 })
  k.block(x, y, z, 0.7, 0.9, 0.7, M.concrete)
}
/** Wooden power pole with cross arms; returns insulator points for wires. */
export function pole(k: Kit, x: number, y: number, z: number, h: number, ry = 0, tone: Mat = M.ink) {
  const pts: V3[] = [], c = Math.cos(ry), s = Math.sin(ry)
  k.beam([x, y, z], [x, y + h, z], 0.38, tone)
  for (const [dy, w] of [[-0.7, 2.3], [-2.1, 1.7]]) {
    k.beam([x - c * w, y + h + dy, z + s * w], [x + c * w, y + h + dy, z - s * w], 0.2, tone)
    for (const q of [-1, 1]) pts.push([x + q * c * w, y + h + dy + 0.35, z - q * s * w])
  }
  return pts
}
