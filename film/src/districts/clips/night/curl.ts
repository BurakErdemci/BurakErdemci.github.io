import * as THREE from 'three'
import { clamp } from '../../../core/rand'

/**
 * The street as one line. It starts as the flat ground and is rolled up into the wave; whatever stands on the street is
 * placed by its distance along this line and its height above it, so houses, lamps and foam all go where the line goes.
 * Points are in wave heights R, from the foot of the wave (0, 0), x to the right, y up.
 */
type P2 = readonly [number, number]
const BACK = [-9.5, -7, -5, -3.2, -2.2]
const back = (...y: number[]): P2[] => BACK.map((x, i) => [x, y[i]])
/** Same number of points in each, and point n is the same drop of water in all of them. The hanging one is the owner's own outline. */
const SHAPES: P2[][] = [
  [...back(0, 0, 0, 0, 0), ...Array.from({ length: 19 }, (_, i): P2 => [-1.6 + (3.25 * i) / 18, 0])],
  [...back(0.16, 0.26, 0.4, 0.6, 0.76), [-1.52, 0.9], [-1.14, 0.98], [-0.78, 1.02], [-0.44, 1.01], [-0.14, 0.95], [0.12, 0.86], [0.3, 0.78], [0.4, 0.72], [0.48, 0.66], [0.55, 0.59], [0.62, 0.51], [0.7, 0.43], [0.78, 0.34], [0.88, 0.25], [1, 0.17], [1.15, 0.09], [1.34, 0.03], [1.5, -0.1], [1.65, -0.3]],
  [...back(0.5, 0.7, 0.92, 1.16, 1.32), [-1.6, 1.43], [-1, 1.53], [-0.46, 1.62], [0, 1.65], [0.32, 1.61], [0.52, 1.5], [0.6, 1.38], [0.54, 1.3], [0.44, 1.24], [0.34, 1.16], [0.22, 1.02], [0.1, 0.84], [0.02, 0.62], [0.05, 0.42], [0.2, 0.23], [0.55, 0.1], [1.05, 0.03], [1.42, -0.12], [1.6, -0.4]],
  [...back(0.75, 0.98, 1.2, 1.42, 1.53), [-1.6, 1.59], [-1, 1.65], [-0.45, 1.68], [0.05, 1.66], [0.45, 1.57], [0.8, 1.35], [0.97, 1.04], [0.95, 0.76], [0.8, 0.8], [0.66, 0.97], [0.4, 1.06], [0.15, 0.95], [0.04, 0.7], [0.06, 0.44], [0.24, 0.24], [0.58, 0.1], [1.1, 0.03], [1.45, -0.12], [1.6, -0.4]],
  [...back(0.72, 0.94, 1.14, 1.3, 1.38), [-1.55, 1.42], [-0.95, 1.44], [-0.36, 1.42], [0.2, 1.33], [0.72, 1.12], [1.2, 0.8], [1.52, 0.42], [1.66, 0.08], [1.52, 0.2], [1.34, 0.42], [1.08, 0.6], [0.82, 0.62], [0.62, 0.5], [0.56, 0.32], [0.68, 0.16], [0.95, 0.07], [1.35, 0.01], [1.7, -0.12], [1.9, -0.4]],
  [...back(0.5, 0.62, 0.7, 0.74, 0.74), [-1.4, 0.73], [-0.7, 0.7], [0, 0.66], [0.7, 0.6], [1.3, 0.52], [1.9, 0.42], [2.4, 0.3], [2.75, 0.16], [2.8, 0.13], [2.84, 0.1], [2.88, 0.08], [2.92, 0.06], [2.96, 0.05], [3, 0.03], [3.05, 0.02], [3.1, 0], [3.2, -0.03], [3.3, -0.12], [3.4, -0.4]],
]
const SEG = 14, N = (SHAPES[0].length - 1) * SEG + 1
/** Places on the line, as indices: first drop of the crest, its top, the tip of the lip, the deepest point of the hollow, the end. */
export const S = { crest: 5 * SEG, top: 7 * SEG, apex: 8 * SEG, tip: 12 * SEG, deep: 17 * SEG, foot: 20 * SEG, end: N - 1 } as const
const COLS = 1024, STEP = 0.85
/** Height of the road's surface. */
export const FLOOR = 0.5

const hash = (i: number, s: number) => { let h = Math.imul(i | 0, 374761393) ^ Math.imul(s | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
export const noise = (x: number, s: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i, s) * (1 - u) + hash(i + 1, s) * u }

export class Curl {
  /** Row 0: the line by its own index. Row 1: the same line in even steps of distance, for things that must keep their length. Texel: x, y, direction, distance. */
  readonly data = new Float32Array(COLS * 2 * 4)
  readonly tex = new THREE.DataTexture(this.data, COLS, 2, THREE.RGBAFormat, THREE.FloatType)
  readonly u = { uCurl: { value: this.tex }, uR: { value: 46 }, uLeft: { value: 0 } }
  private cx = new Float32Array(N); private cy = new Float32Array(N)
  constructor() { this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.generateMipmaps = false }

  /**
   * `g`: 0 flat, 1 a swell, 2 a wall, 3 hanging, 4 the lip is down, 5 run out. `foot`, `R`: where it stands and how large, in metres.
   * `up` makes it steeper for tall windows, `t` keeps it alive, `sway` is how much.
   */
  set(g: number, foot: number, R: number, t: number, up = 1, sway = 1) {
    const i0 = clamp(Math.floor(g), 0, SHAPES.length - 2), k = clamp(g - i0), A = SHAPES[i0], B = SHAPES[i0 + 1], { cx, cy, data: d } = this
    // The lip never comes down while he looks: it breathes, by several slow clocks that never meet.
    const live = sway * Math.max(0, 1 - Math.abs(g - 3)), dip = live * (0.022 * Math.sin(t * 0.83) + 0.013 * Math.sin(t * 1.37 + 1)), reach = live * (0.02 * Math.sin(t * 0.61 + 2) + 0.011 * Math.sin(t * 1.73))
    const at = (n: number, a: 0 | 1) => {
      const q = clamp(n, 0, A.length - 1), v = A[q][a] + (B[q][a] - A[q][a]) * k, w = Math.exp(-(((q - 11.6) / 2.4) ** 2)), top = Math.exp(-(((q - 8) / 2.6) ** 2))
      return a ? v + w * dip + top * live * 0.012 * Math.sin(t * 0.71 + 4) : v + w * reach
    }
    for (let n = 0, i = 0; n < A.length - 1; n++) for (let s = 0; s < SEG; s++, i++) {
      const f = s / SEG, f2 = f * f, f3 = f2 * f
      for (const a of [0, 1] as const) { const p0 = at(n - 1, a), p1 = at(n, a), p2 = at(n + 1, a), p3 = at(n + 2, a), v = 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f2 + (3 * p1 - p0 - 3 * p2 + p3) * f3); (a ? cy : cx)[i] = v }
    }
    cx[N - 1] = at(A.length - 1, 0); cy[N - 1] = at(A.length - 1, 1)
    const wet = clamp(g) * R; let arc = 0, was = 0
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1), dx = cx[b] - cx[a], dy = (cy[b] - cy[a]) * up
      let dir = Math.atan2(dy, dx); while (dir - was > Math.PI) dir -= 2 * Math.PI; while (dir - was < -Math.PI) dir += 2 * Math.PI; was = dir
      if (i) arc += Math.hypot(cx[i] - cx[i - 1], (cy[i] - cy[i - 1]) * up) * R
      const l = wet * (0.026 * (noise(arc / (0.17 * R) - t * 0.35 * sway, 1) - 0.5) + 0.011 * (noise(arc / (0.05 * R) - t * 0.9 * sway, 2) - 0.5) + 0.02 * clamp((-1.4 - cx[i]) / 2) * Math.sin(cx[i] * 2.3 - t * 0.7 * sway))
      d[i * 4] = foot + cx[i] * R - Math.sin(dir) * l; d[i * 4 + 1] = FLOOR + cy[i] * R * up + Math.cos(dir) * l; d[i * 4 + 2] = dir; d[i * 4 + 3] = arc
    }
    // Even steps, and flat ground for as far as anybody can see behind the end.
    for (let c = 0, i = 0; c < COLS; c++) {
      const a = c * STEP, o = (COLS + c) * 4; d[o + 3] = a
      if (a >= arc) { const e = (N - 1) * 4; d[o] = d[e] + a - arc; d[o + 1] = FLOOR; d[o + 2] = 0; continue }
      while (i < N - 2 && d[(i + 1) * 4 + 3] < a) i++
      const q = i * 4, f = clamp((a - d[q + 3]) / Math.max(1e-6, d[q + 7] - d[q + 3])); for (let j = 0; j < 3; j++) d[o + j] = d[q + j] + (d[q + 4 + j] - d[q + j]) * f
      if (d[o + 1] < FLOOR) { d[o + 1] = FLOOR; d[o + 2] = 0 }
    }
    this.u.uR.value = R; this.u.uLeft.value = foot + BACK[0] * R
    this.tex.needsUpdate = true
  }
  /** Place and direction at an index. */
  at(s: number) { const i = clamp(Math.floor(s), 0, N - 2), f = s - i, d = this.data, q = i * 4, m = (j: number) => d[q + j] + (d[q + 4 + j] - d[q + j]) * f; return { x: m(0), y: m(1), dir: m(2) } }
  /** Where the notes ride, in metres of the flat street: from behind the crest to the tip. */
  get arcs() { const d = this.data, l = this.u.uLeft.value; return { x: l + d[(S.crest - 60) * 4 + 3], y: l + d[S.tip * 4 + 3] } }
  /** Where the thing that stood at x has been drawn to by now. */
  now(x: number) { const f = clamp((x - this.u.uLeft.value) / STEP, 0, COLS - 2), i = Math.floor(f), q = (COLS + i) * 4; return this.data[q] + (this.data[q + 4] - this.data[q]) * (f - i) }
  /** Index at which the back of the wave passes over x. */
  over(x: number) { let i = 0; while (i < S.apex && this.data[(i + 1) * 4] < x) i++; const a = this.data[i * 4], b = this.data[i * 4 + 4]; return i + clamp((x - a) / Math.max(1e-6, b - a)) }
}
export const CURL_GLSL = /* glsl */ `
  uniform sampler2D uCurl; uniform float uR, uLeft;
  vec4 texel(float i, int r) { float f = floor(i); return mix(texelFetch(uCurl, ivec2(int(f), r), 0), texelFetch(uCurl, ivec2(int(f) + 1, r), 0), i - f); }
  /** x, y, direction and distance at index s. */
  vec4 line(float s) { return texel(clamp(s, 0.0, ${(N - 1.001).toFixed(3)}), 0); }
  /** The same for the thing that stood at x while the street was flat. */
  vec4 street(float x) { return texel(clamp((x - uLeft) / ${STEP.toFixed(3)}, 0.0, ${(COLS - 2).toFixed(1)}), 1); }
  vec2 up(vec4 c) { return vec2(-sin(c.z), cos(c.z)); }
  float rnd(float n) { return fract(sin(n * 91.17) * 4371.3); }`
