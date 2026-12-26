import * as THREE from 'three'

export const HEX = { ink: 0x0a0a0a, g1: 0x232326, g2: 0x4b4b50, g3: 0x9d9b96, bone: 0xf4f1ea, red: 0xe8001c,
  // Two tones that only a law gives a meaning (see law.ts): the way he takes, and the accent.
  way: 0xe9e5dc, acc: 0xff10ff,
  // Printed colours of Pop-Up Racers. They live inside its book and nowhere else in the film.
  sky0: 0x86bfdc, sky1: 0xa3d0e4, sky2: 0xc2e2ec, sky3: 0xe0f0ee, leaf0: 0x4e8a3a, leaf1: 0x6aae55, leaf2: 0x8fc566, leaf3: 0xb9d98a, rock0: 0x5f7fb0, rock1: 0x7d9ac4,
  sun0: 0xf2c14e, sun1: 0xf7dc8e, tar: 0x8d8a96, brick: 0xc7432f, wood: 0x8a5a3b, wall: 0xf3e2c4, sea: 0x4f7fb8, l1: 0xe2523d, l2: 0x3f7fc4, l3: 0xf0a92e, l4: 0x6aa84f } as const
export type Tone = keyof typeof HEX
const RGB = Object.fromEntries(
  Object.entries(HEX).map(([k, h]) => [k, [(h >> 16) & 255, (h >> 8) & 255, h & 255]]),
) as Record<Tone, [number, number, number]>

/** One graphic sun for the whole film: faces are sorted into tones against it, shadows fall along it. */
export const SUN = new THREE.Vector3(-0.62, 0.78, 0.36).normalize()

export interface Mat { top: Tone; lit: Tone; mid: Tone; dark: Tone; under: Tone; edge: Tone; w: number }
const mat = (top: Tone, lit: Tone, mid: Tone, dark: Tone, under: Tone, edge: Tone, w = 0.1): Mat => ({ top, lit, mid, dark, under, edge, w })
export const M = {
  concrete: mat('g3', 'g3', 'g2', 'g1', 'ink', 'ink', 0.12),
  slab: mat('g3', 'g2', 'g1', 'ink', 'ink', 'ink', 0.12),
  tower: mat('g2', 'g2', 'g1', 'ink', 'ink', 'ink', 0.1),
  night: mat('g1', 'g1', 'ink', 'ink', 'ink', 'g2', 0.07),
  ink: mat('ink', 'ink', 'ink', 'ink', 'ink', 'g2', 0.05),
  steel: mat('g2', 'g1', 'ink', 'ink', 'ink', 'g2', 0.05),
  bone: mat('bone', 'bone', 'g3', 'g2', 'g2', 'ink', 0.12),
  paper: mat('bone', 'bone', 'bone', 'g3', 'g3', 'ink', 0.1),
  red: mat('red', 'red', 'red', 'ink', 'ink', 'ink', 0.1),
  roof: mat('ink', 'ink', 'ink', 'ink', 'ink', 'g2', 0.07),
} satisfies Record<string, Mat>

/** How a part arrives. Everything is a function of film progress, evaluated in the vertex shader. */
export interface Anim {
  t0: number
  t1: number
  /** 1 on an axis means that axis scales up from zero around the pivot. */
  grow?: [number, number, number]
  /** Offset it travels in from. */
  from?: [number, number, number]
  /** Folds up like a card: lies flat, then turns about its foot. 1 lay backwards, -1 lay toward the visitor. */
  fold?: 1 | -1
  pivot?: [number, number, number]
}
const STILL: Anim = { t0: -2, t1: -1 }

export type V2 = [number, number]
export type V3 = [number, number, number]

/** Set before the sets are built: phones get the same silhouettes with less drawn on them. */
export const env = { lite: false }

class Faces { p: number[] = []; c: number[] = []; aP: number[] = []; aF: number[] = []; aG: number[] = []; aT: number[] = [] }

export class Kit {
  private solid = new Faces(); private words = new Faces()
  /** While on, faces are lettering: they keep their face when the pointer opens the city. */
  word = false
  /** While on, faces that look at the sky carry the illustration, seen from straight above. */
  paint = false
  private la: number[] = []; private lb: number[] = []; private lc: number[] = []; private lw: number[] = []
  private lP: number[] = []; private lF: number[] = []; private lG: number[] = []; private lT: number[] = []
  anim: Anim = STILL
  readonly m = new THREE.Matrix4()
  private stack: THREE.Matrix4[] = []
  /** Multiplies every edge weight; lets a far set carry thinner lines than a near one. */
  ink = 1

  push(fn?: (m: THREE.Matrix4) => void) { this.stack.push(this.m.clone()); fn?.(this.m); return this }
  pop() { this.m.copy(this.stack.pop()!); return this }
  at(x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) {
    this.stack.push(this.m.clone())
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1)))
    return this
  }
  local(fn: () => void) { fn(); this.pop() }
  when(a: Anim, fn: () => void) { const o = this.anim; this.anim = a; fn(); this.anim = o }

  lettering(fn: () => void) { this.word = true; fn(); this.word = false }
  private A(P: number[], F: number[], G: number[], T: number[]) {
    const a = this.anim
    P.push(...(a.pivot ?? [0, 0, 0])); F.push(...(a.from ?? [0, 0, 0])); G.push(...(a.fold ? [2, a.fold, 0] : a.grow ?? [0, 0, 0])); T.push(a.t0, a.t1)
  }

  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, tone: Tone, sky = false) {
    const rgb = RGB[tone], f = this.word ? this.words : this.solid
    for (const v of [a, b, c]) { f.p.push(v.x, v.y, v.z); f.c.push(rgb[0], rgb[1], rgb[2], this.paint && sky ? 0 : 255); this.A(f.aP, f.aF, f.aG, f.aT) }
  }
  private w(v: V3) { return new THREE.Vector3(...v).applyMatrix4(this.m) }

  /** Tone for a world-space normal. */
  tone(n: THREE.Vector3, mt: Mat): Tone {
    if (n.y > 0.72) return mt.top
    if (n.y < -0.5) return mt.under
    const h = Math.hypot(n.x, n.z) || 1
    const d = (n.x * SUN.x + n.z * SUN.z) / (h * Math.hypot(SUN.x, SUN.z))
    return d > 0.42 ? mt.lit : d > -0.35 ? mt.mid : mt.dark
  }
  /** Convex polygon, counter-clockwise from outside. Tone chosen from its normal unless given. */
  face(pts: V3[], mt: Mat, tone?: Tone) {
    const v = pts.map((q) => this.w(q))
    const n = new THREE.Vector3().subVectors(v[1], v[0]).cross(new THREE.Vector3().subVectors(v[2], v[0])).normalize()
    const t = tone ?? this.tone(n, mt)
    for (let i = 1; i < v.length - 1; i++) this.tri(v[0], v[i], v[i + 1], t, n.y > 0.55)
  }
  line(a: V3, b: V3, w = 0.1, tone: Tone = 'ink') {
    const A = this.w(a), B = this.w(b), rgb = RGB[tone]
    this.la.push(A.x, A.y, A.z); this.lb.push(B.x, B.y, B.z)
    this.lc.push(rgb[0], rgb[1], rgb[2], 255); this.lw.push(w * this.ink)
    this.A(this.lP, this.lF, this.lG, this.lT)
  }
  poly(pts: V3[], w = 0.1, tone: Tone = 'ink', closed = false) {
    for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) this.line(pts[i], pts[(i + 1) % pts.length], w, tone)
  }

  /** Axis-aligned box in the local frame, given by its minimum corner and size. */
  box(x: number, y: number, z: number, sx: number, sy: number, sz: number, mt: Mat, o: { edges?: boolean; bottom?: boolean; top?: Tone; w?: number } = {}) {
    const X = x + sx, Y = y + sy, Z = z + sz
    this.face([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], mt)
    this.face([[X, y, z], [x, y, z], [x, Y, z], [X, Y, z]], mt)
    this.face([[X, y, Z], [X, y, z], [X, Y, z], [X, Y, Z]], mt)
    this.face([[x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z]], mt)
    this.face([[x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]], mt, o.top)
    if (o.bottom !== false) this.face([[x, y, z], [X, y, z], [X, y, Z], [x, y, Z]], mt)
    if (o.edges === false) return
    const w = o.w ?? mt.w, e = mt.edge
    this.poly([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], w, e, true)
    this.line([x, y, z], [x, Y, z], w, e); this.line([X, y, z], [X, Y, z], w, e)
    this.line([X, y, Z], [X, Y, Z], w, e); this.line([x, y, Z], [x, Y, Z], w, e)
    if (o.bottom !== false) this.poly([[x, y, z], [X, y, z], [X, y, Z], [x, y, Z]], w, e, true)
  }
  /** Box centred on x/z, standing on y. */
  block(x: number, y: number, z: number, sx: number, sy: number, sz: number, mt: Mat, o?: Parameters<Kit['box']>[7]) { this.box(x - sx / 2, y, z - sz / 2, sx, sy, sz, mt, o) }

  /** Beam of square section between two points. */
  beam(a: V3, b: V3, s: number, mt: Mat, o: { edges?: boolean; sy?: number } = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = new THREE.Vector3().subVectors(B, A)
    const len = d.length()
    d.normalize()
    const up = Math.abs(d.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)
    const X = new THREE.Vector3().crossVectors(up, d).normalize(), Y = new THREE.Vector3().crossVectors(d, X)
    this.stack.push(this.m.clone())
    this.m.multiply(new THREE.Matrix4().makeBasis(X, Y, d).setPosition(A))
    const h = o.sy ?? s
    this.box(-s / 2, -h / 2, 0, s, h, len, mt, { edges: o.edges ?? false, w: s * 0.18 })
    this.pop()
  }
  /** Round body from a profile of [radius, y]; facets fall into flat tone bands like cut paper. */
  lathe(profile: V2[], seg: number, mt: Mat, o: { rings?: boolean; a0?: number; a1?: number; ribs?: number; ringTone?: Tone } = {}) {
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2, P = (r: number, y: number, k: number): V3 => {
      const a = a0 + ((a1 - a0) * k) / seg
      return [Math.sin(a) * r, y, Math.cos(a) * r]
    }
    for (let i = 0; i < profile.length - 1; i++) {
      const [r0, y0] = profile[i], [r1, y1] = profile[i + 1]
      for (let k = 0; k < seg; k++) {
        const q: V3[] = r1 < 1e-4 ? [P(r0, y0, k), P(r0, y0, k + 1), P(r1, y1, k)] : r0 < 1e-4 ? [P(r0, y0, k), P(r1, y1, k + 1), P(r1, y1, k)] : [P(r0, y0, k), P(r0, y0, k + 1), P(r1, y1, k + 1), P(r1, y1, k)]
        this.face(q, mt)
      }
    }
    if (o.rings !== false) for (const [r, y] of profile) if (r > 1e-3) for (let k = 0; k < seg; k++) this.line(P(r, y, k), P(r, y, k + 1), mt.w, o.ringTone ?? mt.edge)
    if (o.ribs) for (let k = 0; k < seg; k += o.ribs) for (let i = 0; i < profile.length - 1; i++) this.line(P(profile[i][0], profile[i][1], k), P(profile[i + 1][0], profile[i + 1][1], k), mt.w * 0.6, mt.edge)
  }
  /** Flat outline (with holes) pushed out along local +z. */
  extrude(outer: V2[], holes: V2[][], depth: number, mt: Mat, o: { front?: Tone; edges?: boolean; back?: boolean; w?: number; edgeTone?: Tone; z?: number; cull?: number } = {}) {
    const area = (r: V2[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
    const ccw = area(outer) < 0 ? [...outer].reverse() : outer
    const hs = holes.map((h) => (area(h) > 0 ? [...h].reverse() : h))
    const z = o.z ?? 0
    const v = (r: V2[]) => r.map((q) => new THREE.Vector2(q[0], q[1]))
    const idx = THREE.ShapeUtils.triangulateShape(v(ccw), hs.map(v))
    const all = [ccw, ...hs].flat()
    for (const [a, b, c] of idx) {
      const f = [a, b, c].map((i) => [all[i][0], all[i][1], z + depth] as V3)
      this.face(f, mt, o.front)
      if (o.back) this.face([f[0], f[2], f[1]].map((q) => [q[0], q[1], z] as V3), mt)
    }
    for (const r of [ccw, ...hs]) for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], prev = r[(i + r.length - 1) % r.length]
      if (depth > 0) this.face([[a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + depth], [a[0], a[1], z + depth]], mt)
      if (o.edges) {
        const w = o.w ?? mt.w, e = o.edgeTone ?? mt.edge
        this.line([a[0], a[1], z + depth], [b[0], b[1], z + depth], w, e)
        // Only real corners get a depth edge; curve facets would turn into a comb.
        const ux = a[0] - prev[0], uy = a[1] - prev[1], vx = b[0] - a[0], vy = b[1] - a[1]
        const cs = (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy) || 1)
        if (depth > 0 && cs < 0.8) this.line([a[0], a[1], z], [a[0], a[1], z + depth], w, e)
      }
    }
  }
  /** Hanging or swept cable as a chain of ink strokes, thick enough to also carry a body. */
  cable(a: V3, b: V3, sag: number, n: number, w: number, tone: Tone, staged?: (k: number) => Anim) {
    let prev = a
    for (let k = 1; k <= n; k++) {
      const t = k / n
      const q: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]
      const seg = prev
      if (staged) this.when(staged((k - 1) / n), () => this.line(seg, q, w, tone))
      else this.line(seg, q, w, tone)
      prev = q
    }
  }
  /** Railing along a segment: posts, two rails. */
  rail(a: V3, b: V3, h: number, gap: number, w: number, tone: Tone) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / (env.lite ? gap * 2.5 : gap)))
    const P = (t: number, y: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + y, a[2] + (b[2] - a[2]) * t]
    this.line(P(0, h), P(1, h), w * 1.5, tone); this.line(P(0, h * 0.55), P(1, h * 0.55), w, tone)
    for (let i = 0; i <= n; i++) this.line(P(i / n, 0), P(i / n, h), w, tone)
  }

  build(name: string): Chunk {
    const geo = (s: Faces) => {
      const g = new THREE.BufferGeometry(), f = (k: string, a: number[], n: number) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n))
      f('position', s.p, 3); f('aPivot', s.aP, 3); f('aFrom', s.aF, 3); f('aGrow', s.aG, 3); f('aT', s.aT, 2)
      g.setAttribute('aCol', new THREE.BufferAttribute(new Uint8Array(s.c), 4, true))
      return g
    }
    const l = new THREE.InstancedBufferGeometry()
    l.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3))
    l.setIndex([0, 1, 2, 0, 2, 3])
    const li = (k: string, a: number[], n: number) => l.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(a), n))
    li('iA', this.la, 3); li('iB', this.lb, 3); li('iW', this.lw, 1); li('aPivot', this.lP, 3); li('aFrom', this.lF, 3); li('aGrow', this.lG, 3); li('aT', this.lT, 2)
    l.setAttribute('iCol', new THREE.InstancedBufferAttribute(new Uint8Array(this.lc), 4, true))
    l.instanceCount = this.lw.length
    return new Chunk(name, geo(this.solid), l, this.words.p.length ? geo(this.words) : undefined)
  }
}

/** One set of the film: a single fill draw, a single line draw, optionally a shadow draw. */
export class Chunk {
  readonly group = new THREE.Group()
  range: [number, number] = [-1, 2]
  shadow?: THREE.Mesh
  fill!: THREE.Mesh
  lines!: THREE.Mesh
  words?: THREE.Mesh
  constructor(readonly name: string, readonly fillGeo: THREE.BufferGeometry, readonly lineGeo: THREE.InstancedBufferGeometry, readonly wordGeo?: THREE.BufferGeometry) { this.group.name = name }
}
