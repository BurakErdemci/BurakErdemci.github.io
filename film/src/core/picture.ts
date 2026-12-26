import * as THREE from 'three'
import { BRANCHES, CRACK, KEY_INDEX, LA, LA_Z, LB, M_PER_PX, type V2 } from '../crack'
import { mix } from './rand'

/**
 * The illustration as a function of position. The flat layers on screen, the land and the roofs
 * all read the same picture and the same crack, which is why one can turn into the other.
 */
const SEG = CRACK.length - 1
const arc: number[] = CRACK.map(() => 0)
const len = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1])
for (let i = KEY_INDEX - 1; i >= 0; i--) arc[i] = arc[i + 1] + len(CRACK[i], CRACK[i + 1])
for (let i = KEY_INDEX + 1; i < CRACK.length; i++) arc[i] = arc[i - 1] + len(CRACK[i], CRACK[i - 1])
const twigs = BRANCHES.flatMap((b) => {
  // A branch starts splitting when the main crack reaches its root.
  let s = 0, bd = 1e9
  for (let i = 0; i < SEG; i++) for (let t = 0; t <= 1; t += 0.05) { const d = len([mix(CRACK[i][0], CRACK[i + 1][0], t), mix(CRACK[i][1], CRACK[i + 1][1], t)], b[0]); if (d < bd) { bd = d; s = mix(arc[i], arc[i + 1], t) } }
  return b.slice(1).map((q, i) => { const l = len(q, b[i]), o = { ab: new THREE.Vector4(...b[i], ...q), s: new THREE.Vector2(s, s + l) }; s += l; return o })
})
const T = twigs.length
const l = len(LA, LB), ux = (LB[0] - LA[0]) / l, uy = (LB[1] - LA[1]) / l

/** Coarse distance to the crack. Most pixels are nowhere near it and must not pay for thirty segments. */
const NEAR = { x: -700, y: -900, w: 3000, h: 2800, n: 200 }
function nearMap() {
  const d = new Float32Array(NEAR.n * NEAR.n), all = [...CRACK.slice(1).map((q, i) => [...CRACK[i], ...q]), ...twigs.map((t) => t.ab.toArray())]
  for (let j = 0; j < NEAR.n; j++) for (let i = 0; i < NEAR.n; i++) {
    const x = NEAR.x + ((i + 0.5) / NEAR.n) * NEAR.w, y = NEAR.y + ((j + 0.5) / NEAR.n) * NEAR.h
    let m = 1e9
    for (const [ax, ay, bx, by] of all) { const dx = bx - ax, dy = by - ay, h = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x - ax - dx * h, y - ay - dy * h)) }
    d[j * NEAR.n + i] = m
  }
  const t = new THREE.DataTexture(Uint16Array.from(d, (v) => THREE.DataUtils.toHalfFloat(v)), NEAR.n, NEAR.n, THREE.RedFormat, THREE.HalfFloatType)
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true
  return t
}
const none = new THREE.Texture()
export const picture = {
  uC: { value: CRACK.map((c) => new THREE.Vector2(...c)) }, uArc: { value: arc }, uT: { value: twigs.map((t) => t.ab) }, uTs: { value: twigs.map((t) => t.s) },
  uNear: { value: nearMap() as THREE.Texture },
  /** How far the crack has run, and its half width in picture pixels. */
  uD: { value: 0 }, uOpen: { value: 0 }, /** How far black roofs have settled into their own tone. */ uPaint: { value: 0 },
  uBack: { value: none }, uBackR: { value: new THREE.Vector4() }, uBackT: { value: new THREE.Vector4(0, 0, 1, 1) },
  uKeys: { value: none }, uKeysR: { value: new THREE.Vector4() }, uFront: { value: none }, uFrontR: { value: new THREE.Vector4() },
  uCap: { value: none }, uCapR: { value: new THREE.Vector4() }, uCapY: { value: 0 },
}
export const CRACK_GLSL = /* glsl */ `
  uniform vec2 uC[${SEG + 1}]; uniform float uArc[${SEG + 1}]; uniform vec4 uT[${T}]; uniform vec2 uTs[${T}]; uniform float uD, uOpen; uniform sampler2D uNear;
  const vec3 INK = vec3(0.0392), BONE = vec3(0.957, 0.945, 0.918), RED = vec3(0.91, 0.0, 0.11);
  float h1(float n) { return fract(sin(n * 91.17) * 4371.3); }
  // Torn edge: straight facets of uneven length, different on each lip.
  float jag(float s, float side) { float x = s / 17.0 + side * 37.0, i = floor(x); return mix(h1(i), h1(i + 1.0), x - i); }
  float crack(vec2 p) {
    float m = 1e4;
    for (int i = 0; i < ${SEG}; i++) {
      vec2 a = uC[i], b = uC[i + 1], d = b - a; float h = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0);
      vec2 r = p - a - d * h; float s = mix(uArc[i], uArc[i + 1], h), side = step(0.0, d.x * r.y - d.y * r.x);
      float w = uOpen * smoothstep(0.0, 190.0, uD - s) * (0.62 + 0.76 * jag(s + float(i) * 13.0, side));
      m = min(m, length(r) - w + (uD > s ? 0.0 : 50.0));
    }
    for (int i = 0; i < ${T}; i++) {
      vec2 a = uT[i].xy, d = uT[i].zw - a; float h = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0), s = mix(uTs[i].x, uTs[i].y, h);
      float w = min(uOpen, 9.0) * 0.42 * smoothstep(0.0, 120.0, uD - s) * (1.0 - 0.8 * (s - uTs[i].x + 60.0 * float(i % 3)) / 330.0);
      m = min(m, length(p - a - d * h) - max(w, 0.0) + (uD > s ? 0.0 : 50.0));
    }
    return m;
  }
  /** Cut the crack out of colour c. Alpha 0 means open. px: screen pixels per picture pixel. */
  vec4 torn(vec2 a, vec3 c, float px) {
    if (uD <= 0.0) return vec4(c, 1.0);
    float th = min(1.0 + px * 0.8, 7.0);
    // Grid cells are 15 wide, so the coarse value can be off by about 11.
    if (texture2D(uNear, (a - vec2(${NEAR.x.toFixed(1)}, ${NEAR.y.toFixed(1)})) / vec2(${NEAR.w.toFixed(1)}, ${NEAR.h.toFixed(1)})).r > uOpen * 1.4 + 12.0 + th * 1.7 / px) return vec4(c, 1.0);
    float sd = crack(a) * px;
    if (sd < 0.0) {
      // Lit thickness of the broken plate on the far lip.
      float wall = crack(a - vec2(3.4, 4.6) * min(uOpen / 9.0, 2.2)) * px;
      if (wall < 0.0 || uOpen < 4.0) return vec4(INK, 0.0);
      return vec4(mix(INK, BONE, step(1.6, wall)), 1.0);
    }
    if (sd < th * 1.7) return vec4(sd < th * 0.75 ? BONE : INK, 1.0);
    return vec4(c, 1.0);
  }`
/** Magnified paint pulled back to a hard edge: each texel is pushed to the nearer side of its own neighbourhood. */
export const CRISP_GLSL = /* glsl */ `
  vec4 crisp(sampler2D t, vec2 uv) {
    vec4 c = texture2D(t, uv);
    vec2 sz = vec2(textureSize(t, 0)), e = 1.6 / sz; float mag = 1.0 / max(length(fwidth(uv) * sz), 1e-4);
    if (mag < 1.05) return c;
    vec4 p = texture2D(t, uv + vec2(e.x, 0.0)), q = texture2D(t, uv - vec2(e.x, 0.0)), r = texture2D(t, uv + vec2(0.0, e.y)), s = texture2D(t, uv - vec2(0.0, e.y));
    vec4 lo = min(c, min(min(p, q), min(r, s))), hi = max(c, max(max(p, q), max(r, s)));
    vec4 k = clamp((c - (lo + hi) * 0.5) / max(hi - lo, vec4(0.02)) * min(mag * 1.7, 9.0) + 0.5, 0.0, 1.0);
    return mix(c, mix(lo, hi, k), clamp((mag - 1.05) * 2.0, 0.0, 1.0));
  }`
export const PICTURE = /* glsl */ `
  uniform sampler2D uBack, uKeys, uFront, uCap; uniform vec4 uBackR, uBackT, uKeysR, uFrontR, uCapR; uniform float uPaint, uCapY;
  ${CRACK_GLSL} ${CRISP_GLSL}
  vec2 toArt(vec2 xz) { float s = xz.x / ${M_PER_PX.toFixed(3)}, al = (${LA_Z.toFixed(1)} - xz.y) / ${M_PER_PX.toFixed(3)}; return vec2(${LA[0].toFixed(3)} + ${ux.toFixed(6)} * al - ${uy.toFixed(6)} * s, ${LA[1].toFixed(3)} + ${uy.toFixed(6)} * al + ${ux.toFixed(6)} * s); }
  vec3 over(vec3 c, sampler2D t, vec4 r, vec2 a) {
    vec2 uv = (a - r.xy) / r.zw; vec4 k = crisp(t, clamp(uv, 0.0, 1.0));
    return all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0))) ? k.rgb + c * (1.0 - k.a) : c;
  }
  vec3 flatTone(vec2 rg) {
    vec2 k = clamp((rg - vec2(0.48, 0.5)) / max(fwidth(rg) * 1.1, vec2(0.02)) + 0.5, 0.0, 1.0);
    return mix(INK, mix(RED, BONE, k.y), k.x);
  }
  vec3 picture(vec2 a) {
    vec2 uv = ((a - uBackT.xy) / uBackT.zw - uBackR.xy) / uBackR.zw;
    vec3 c = flatTone(texture2D(uBack, clamp(uv, 0.002, 0.998)).rg);
    c = over(c, uKeys, uKeysR, a); c = over(c, uCap, uCapR, a - vec2(0.0, uCapY)); return over(c, uFront, uFrontR, a);
  }`
