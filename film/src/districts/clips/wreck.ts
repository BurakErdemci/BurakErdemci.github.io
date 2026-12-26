import * as THREE from 'three'
import type { V2 } from '../../core/kit'
import { mix, rng, smooth, span } from '../../core/rand'
import { C, SLOW, STRUCK, Z, blow, late } from './score'
import { BONES, cards, ghost, over } from './stuff'

/**
 * What the fight does to the place: the hole and the cracks in the road, slabs, clouds of dust as round as in the clip,
 * and what is cut off him. All of it is thrown by p alone, so it flies back into its place when the visitor turns round.
 */
const cleave = blow('cleave').p, sweep = blow('sweep').p, wings = blow('wings').p, horn = blow('horn').p, knee = blow('knee').p, crash = blow('crash').p
const SEC = 0.0085, FAST = 0.015
/** Under the red law there is no gold: what lies about goes grey with the floor, and the ground closes before he walks on. */
const law = { value: 0 }, healed = (p: number) => smooth(span(p, 1.9995, 2.0085))
const PAINT = /* glsl */ `uniform float uLaw; vec3 paint(float i) { vec3 c = i < 0.5 ? vec3(0.04, 0.03, 0.03) : i < 1.5 ? vec3(0.98, 0.945, 0.84) : i < 2.5 ? vec3(0.91, 0.66, 0.18) : vec3(0.62, 0.42, 0.1); return uLaw > 0.5 && i > 0.5 ? i < 1.5 ? vec3(0.957, 0.945, 0.918) : i < 2.5 ? vec3(0.62) : vec3(0.29) : c; }`

/** Cut out of the kneeling drawing, thousandths of the picture: one horn and five of the pipes from the wing the blow takes. */
const PIECES: { cut: V2[]; at: V2; v: V2; spin: number; rest: number }[] = [
  { cut: [[522, 82], [546, 82], [570, 140], [570, 195], [546, 236], [536, 238], [531, 226], [532, 206], [540, 192], [544, 176], [544, 130]], at: [-6, 128], v: [62, 78], spin: -9, rest: -1.9 },
  { cut: [[838, 14], [808, 12], [704, 154], [713, 163], [713, 178], [706, 190], [776, 128], [824, 78], [838, 60]], at: [52, 108], v: [58, 84], spin: -7, rest: 0.6 },
  { cut: [[846, 84], [824, 78], [776, 128], [706, 190], [709, 205], [709, 222], [778, 182], [828, 147], [846, 122]], at: [56, 100], v: [92, 56], spin: -5, rest: -0.4 },
  { cut: [[840, 158], [828, 147], [778, 182], [709, 222], [706, 236], [709, 247], [776, 231], [824, 216], [840, 198]], at: [58, 92], v: [74, 38], spin: 6, rest: 0.15 },
  { cut: [[826, 224], [824, 216], [776, 231], [709, 247], [703, 262], [704, 270], [766, 277], [812, 276], [826, 256]], at: [56, 84], v: [110, 24], spin: -8, rest: 0.3 },
  { cut: [[805, 286], [766, 277], [704, 270], [704, 290], [700, 294], [747, 317], [786, 330], [805, 312]], at: [52, 76], v: [52, 20], spin: 7, rest: -0.2 },
]
function pieces(map: THREE.Texture) {
  const pos: number[] = [], w = 236.4, h = 164, n = PIECES.length, u = { uMap: { value: map }, uXray: ghost, uPiece: { value: PIECES.map(() => new THREE.Vector4()) }, uO: { value: new THREE.Vector3() } }
  const mid = PIECES.map(({ cut }) => cut.reduce<V2>((a, q) => [a[0] + q[0] / cut.length, a[1] + q[1] / cut.length], [0, 0]))
  PIECES.forEach(({ cut }, i) => {
    const out = cut.map((q) => new THREE.Vector2(q[0], q[1])); if (THREE.ShapeUtils.area(out) < 0) out.reverse()
    for (const f of THREE.ShapeUtils.triangulateShape(out, [])) for (const j of f) pos.push(out[j].x / 1000, out[j].y / 1000, i)
  })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  const m = new THREE.ShaderMaterial({
    ...over, uniforms: u, depthTest: false,
    vertexShader: /* glsl */ `varying vec2 v; uniform vec4 uPiece[${n}]; uniform vec3 uO; const vec2 MID[${n}] = vec2[${n}](${mid.map((q) => `vec2(${(q[0] / 1000).toFixed(4)}, ${(q[1] / 1000).toFixed(4)})`).join(', ')});
      void main() { v = position.xy; int i = int(position.z + 0.5); vec4 a = uPiece[i]; vec2 m = (v - MID[i]) * vec2(${w.toFixed(1)}, ${(-h).toFixed(1)}) * a.w; float s = sin(a.z), c = cos(a.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(uO + vec3(-(a.x + c * m.x - s * m.y), a.y + s * m.x + c * m.y, 0.0), 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 v; uniform sampler2D uMap; ${BONES} void main() { vec4 t = texture2D(uMap, v); if (t.a < 0.01) discard; if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a; gl_FragColor = t; }`,
  })
  cards.push(m)
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5.15
  return {
    mesh,
    update(p: number) {
      const gone = smooth(span(p, C.day[0] - 0.001, C.day[0] + 0.0065)); mesh.visible = p > wings && gone < 1; u.uO.value.set(...late(1526, 0, Z))
      PIECES.forEach((q, i) => {
        // Up, over, down behind the kneeling court, one flat bounce.
        const s = Math.max(0, p - (i ? wings + 0.0003 : horn + 0.0003)) / FAST * (i ? 1.15 : 0.95), G = 330, land = (q.v[1] + Math.sqrt(q.v[1] ** 2 + 2 * G * (q.at[1] - 7))) / G, air = Math.min(s, land), after = span(s, land, land + 0.16)
        const out = s > 0 ? 1 - gone : 0
        u.uPiece.value[i].set(q.at[0] + q.v[0] * (air + 0.1 * after), q.at[1] + q.v[1] * air - 0.5 * G * air * air + 5 * Math.sin(after * Math.PI), s < land ? q.spin * air : mix(q.spin * land, Math.round((q.spin * land - q.rest) / Math.PI) * Math.PI + q.rest, after), out)
      })
    },
  }
}

/** The road where the blade went in. It opens with the blow and stays open. */
function scar() {
  const pos: number[] = [], r = rng(77), [X, , z0] = STRUCK, y = 0.62
  const put = (x: number, z: number, i: number, y1 = y) => { pos.push(...late(x, y1, z), i, Math.hypot(x - X, (z - z0) * 1.2)) }
  const tri = (a: V2, b: V2, c: V2, i: number, y1?: number) => { for (const q of [a, b, c]) put(q[0], q[1], i, y1) }
  for (let k = 0; k < 13; k++) {
    // Long along the road, short across it: from here the lens sees the road almost edge on.
    let a = (k / 13) * 6.283 + r.r(-0.18, 0.18), x = X + Math.cos(a) * 3, z = z0 + Math.sin(a) * 3; const L = r.r(3, 5) * (Math.abs(Math.cos(a)) > 0.6 ? 1.7 : 1), n = 5
    for (let j = 0; j < n; j++) {
      a += r.r(-0.55, 0.55); const w = 1.5 * (1 - j / n), w2 = 1.5 * (1 - (j + 1) / n), nx = -Math.sin(a), nz = Math.cos(a), x2 = x + Math.cos(a) * L, z2 = z + Math.sin(a) * L
      const A: V2 = [x + nx * w, z + nz * w], B: V2 = [x - nx * w, z - nz * w], D: V2 = [x2 + nx * w2, z2 + nz * w2], E: V2 = [x2 - nx * w2, z2 - nz * w2]
      tri(A, B, D, 0); tri(B, E, D, 0)
      const g = 0.42 * (1 - j / n); tri([A[0] + nx * g, A[1] + nz * g], A, D, 3, y - 0.04); tri([A[0] + nx * g, A[1] + nz * g], D, [D[0] + nx * g, D[1] + nz * g], 3, y - 0.04)
      x = x2; z = z2
    }
  }
  const N = 15, ring = Array.from({ length: N }, (_, i): V2 => { const a = (i / N) * 6.283, R = r.r(4.6, 7.4); return [X + Math.cos(a) * R * 1.35, z0 + Math.sin(a) * R] })
  ring.forEach((q, i) => { const b = ring[(i + 1) % N], o = (v: V2, k: number): V2 => [X + (v[0] - X) * k, z0 + (v[1] - z0) * k]; tri([X, z0], q, b, 0, y + 0.03); tri(q, o(q, 1.17), b, i % 3 ? 3 : 2, y + 0.02); tri(b, o(q, 1.17), o(b, 1.17), i % 3 ? 3 : 2, y + 0.02) })
  const g = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(new Float32Array(pos), 5); g.setAttribute('position', new THREE.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('a', new THREE.InterleavedBufferAttribute(b, 2, 3))
  const u = { uR: { value: 0 }, uLaw: law, uXray: ghost }
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    ...over, uniforms: u,
    vertexShader: `attribute vec2 a; varying vec2 v; void main() { v = a; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 v; uniform float uR; ${PAINT} ${BONES} void main() { if (v.y > uR) discard; vec3 c = paint(v.x); gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0); }`,
  }))
  cards.push(mesh.material as THREE.ShaderMaterial); mesh.frustumCulled = false; mesh.renderOrder = 5.49
  return { mesh, update(p: number) { mesh.visible = p > cleave - 0.0001 && p < C.day[1]; u.uR.value = (1 - healed(p)) * (9 + 26 * span(p, cleave - 0.0001, cleave + SEC * 0.07) + 14 * smooth(span(p, cleave + SEC * 0.07, cleave + SEC * 0.4))) } }
}

/** Slabs and dust, drawn anew for each p in one batch. Metres on a plane that faces the lens. */
function thrown() {
  const MAX = 9000, pos = new THREE.BufferAttribute(new Float32Array(MAX * 4), 4), g = new THREE.BufferGeometry(); g.setAttribute('at', pos); g.setAttribute('position', pos)
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    ...over, uniforms: { uXray: ghost, uLaw: law },
    vertexShader: `attribute vec4 at; varying float v; void main() { v = at.w; gl_Position = projectionMatrix * viewMatrix * vec4(at.xyz, 1.0); }`,
    fragmentShader: `varying float v; ${PAINT} ${BONES} void main() { vec3 c = paint(v); gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0); }`,
  }))
  ;(mesh.geometry as THREE.BufferGeometry).boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9)
  cards.push(mesh.material as THREE.ShaderMaterial); mesh.frustumCulled = false; mesh.renderOrder = 5.7
  let n = 0
  const put = (x: number, y: number, z: number, i: number) => { const w = late(x, y, z); if (n < MAX) pos.setXYZW(n++, w[0], w[1], w[2], i) }
  const poly = (x: number, y: number, z: number, q: V2[], k: number, i: number, dy = 0) => { for (let j = 1; j < q.length - 1; j++) for (const s of [q[0], q[j], q[j + 1]]) put(x, y + s[1] * k + dy, z + s[0] * k, i) }
  const r = rng(5), disc: V2[] = Array.from({ length: 15 }, (_, i) => [Math.cos((i / 15) * 6.283), Math.sin((i / 15) * 6.283)])
  const slabs = Array.from({ length: 24 }, (_, i) => {
    const side = i % 2 ? 1 : -1, sides = r.i(4, 5), a0 = r.r(0, 6), shape = Array.from({ length: sides }, (_, j): V2 => { const a = a0 + (j / sides) * 6.283 + r.r(-0.3, 0.3); return [Math.cos(a) * r.r(0.75, 1.15), Math.sin(a) * r.r(0.4, 0.75)] })
    return { shape, size: i < 5 ? r.r(3.4, 5) : r.r(1, 2.7), x: STRUCK[0] + r.r(-8, 12), z: side * r.r(3, 7), vz: side * (side > 0 ? r.r(5, 18) : r.r(8, 44)), vy: i < 5 ? r.r(40, 62) : r.r(46, 104), spin: r.r(-9, 9), top: r.pick([1, 1, 2] as const) }
  })
  // Dust runs away along the ground: big and low near the blow, then smaller and smaller heads, never the same left and right.
  const puffs = (count: number, seed: number, w: number, h: number, size: number, gap = 0.27) => { const q = rng(seed); return Array.from({ length: count }, (_, i) => { const side = i % 3 === 1 ? 1 : i % 3 === 2 ? -1 : q.chance(0.5) ? 1 : -1, f = i / count; return { z: side * (gap + (1 - gap) * f) * w * q.r(0.8, 1.15), y: h * q.r(-0.1, 1) * (1 - 0.75 * f), s: size * (1.05 - 0.72 * f) * q.r(0.6, 1.15), d: q.r(0, 0.1) + 0.25 * f } }) }
  const CLOUDS = [
    { p: cleave, len: SEC * 0.42, x: STRUCK[0] + 4, z: 0, y: 1, q: puffs(26, 11, 44, 4, 3.3), sec: SEC },
    { p: sweep, len: SEC * 0.3, x: 1430, z: 34, y: 1, q: puffs(13, 8, 44, 4, 4), sec: SEC },
    { p: knee + 0.0015, len: FAST * 0.34, x: 1512, z: 34, y: 4, q: puffs(16, 4, 84, 5, 7.5), sec: FAST },
    { p: blow('stuck').p, len: SLOW * 0.34, x: 1424, z: -21, y: 0.5, q: puffs(9, 21, 15, 2.5, 2.6), sec: SLOW },
    // It bursts out from under him at both ends. In the middle nothing stands between him and the visitor.
    { p: crash, len: FAST * 0.3, x: 1470, z: 4, y: 0, q: puffs(26, 6, 104, 4, 7.5, 0.62), sec: FAST },
  ]
  return {
    mesh,
    update(p: number) {
      n = 0
      if (p >= cleave && p < C.day[1]) for (const s of slabs) {
        // Out of the road already in the drawing of the contact.
        const t = 0.05 + (p - cleave) / SEC * 1.25, G = 210, land = (2 * s.vy) / G, a = Math.min(t, land), after = span(t, land, land + 0.1), y = 0.8 + s.vy * a - 0.5 * G * a * a + 1.2 * Math.sin(after * Math.PI), turn = s.spin * a, c = Math.cos(turn), d = Math.sin(turn)
        const size = s.size * (1 - healed(p)); if (size < 0.05) continue
        const flat = s.shape.map(([x, y]): V2 => [x, t < land ? y * (0.55 + 0.45 * Math.abs(Math.cos(turn * 0.7))) : y * 0.62]).map(([x, y]): V2 => [c * x - d * y, d * x + c * y]), z = Z + s.z + s.vz * (a + 0.12 * after)
        poly(s.x, y, z, flat, size + 0.34, 0, -0.5); poly(s.x, y, z, flat, size, 3, -0.45); poly(s.x, y, z, flat, size * 0.94, s.top, 0.12)
      }
      for (const c of CLOUDS) {
        const t = 0.04 + (p - c.p) / c.len; if (p < c.p || t >= 1) continue
        // Rings behind, faces in front, so that a heap of them has one outline.
        for (const pass of [0, 1, 2]) for (const q of c.q) {
          const u = span(t, q.d * 0.6, 1); if (u <= 0) continue
          const out = 1 - (1 - u) ** 3, k = q.s * Math.min(1, 0.45 + u * 6) * (1 - smooth(span(u, 0.3, 1))); if (k < 0.3) continue
          const z = Z + c.z + q.z * (0.6 + 0.4 * out), y = c.y + q.y + q.s * 0.55 * out
          if (pass === 0) poly(c.x, y, z, disc, k + q.s * 0.07 + 0.25, 0); else if (pass === 1) poly(c.x, y, z, disc, k, 2); else poly(c.x, y + k * 0.12, z - k * 0.12, disc, k * 0.86, 1)
        }
      }
      mesh.visible = n > 0; g.setDrawRange(0, n); pos.clearUpdateRanges(); pos.addUpdateRange(0, n * 4); pos.needsUpdate = n > 0
    },
  }
}

/** The kneeling court is thrown up by the two heaviest blows. Metres, for a knight this far from the place. */
export function quake(p: number, away: number) {
  let y = 0
  for (const [at, len, h] of [[cleave, SEC * 0.3, 6], [knee + 0.0015, FAST * 0.2, 3], [crash, FAST * 0.3, 9]]) { const u = span(p, at + away * 0.000006, at + away * 0.000006 + len); y += h * 4 * u * (1 - u) }
  return y
}
export function wreck(map: THREE.Texture) {
  const group = new THREE.Group(), a = pieces(map), b = scar(), c = thrown(); group.add(a.mesh, b.mesh, c.mesh)
  return { group, update(p: number) { group.visible = p > cleave - 0.001 && p < C.day[1]; if (group.visible) { law.value = p > C.day[0] + 0.0045 ? 1 : 0; a.update(p); b.update(p); c.update(p) } } }
}
