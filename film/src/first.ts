import { english, words } from './words'
import { onlyOnCard } from './core/upload'
import * as THREE from 'three'
import sheet from './first.json'
import { clamp, mix, rng, smooth, span } from './core/rand'
import { glyph, textWidth, type Font } from './core/text'
import type { V2 } from './crack'
import { STRIKE } from './score'

/**
 * The first screen: he has typed a sentence, and the biggest word in it is already full. The word makes five windows; behind each
 * stands one of the worlds that are about to be made, and they are waiting for the key like everybody else. The visitor is watched from
 * the Ü or the centre of the O. When the key goes down the crack breaks these very letters, and the pieces fly past the lens.
 * All lengths here are CSS pixels of the window, y down.
 */
export interface Fit { s: number; x: number; y: number }
export const WORD = words.world, LINE = words.line, LAST = words.last, NAME = 'BURAK ERDEMCI', JOB = words.job
const TRACK = 0.02, LONG = textWidth(LINE, 'anton', 1, 0.018), BIG = 1.3, DOTS = 1.047 + 0.1786 * BIG
// Coordinates in cap heights. The notches have to survive both strokes and the cast shadow.
const cuts: Record<string, { width: number; path: V2[] }> = {
  W: { width: 0.84, path: [
    [0.012, 1], [0.18, 1], [0.255, 0.37], [0.342, 1], [0.498, 1], [0.585, 0.37],
    [0.66, 1], [0.828, 1], [0.695, 0], [0.51, 0], [0.42, 0.55], [0.33, 0], [0.145, 0],
  ] },
  L: { width: 0.55, path: [[0.04, 0], [0.04, 1], [0.285, 1], [0.285, 0.235], [0.525, 0.235], [0.525, 0]] },
}
function letter(ch: string, cap: number) {
  if (english && cuts[ch]) {
    const { width, path } = cuts[ch]
    return { w: width * cap, islands: [{ outer: path.map(([x, y]): V2 => [x * cap, y * cap]), holes: [] }] }
  }
  if (english && ch === 'O') {
    // A broad, round counter leaves a dark surround for the single split eye.
    const oval = (rx: number, ry: number, power: number) => Array.from({ length: 96 }, (_, i): V2 => {
      const a = i * Math.PI / 48, curve = (v: number) => Math.sign(v) * Math.abs(v) ** power
      return [cap * (0.39 + rx * curve(Math.cos(a))), cap * (0.5 + ry * curve(Math.sin(a)))]
    })
    return { w: 0.78 * cap, islands: [{ outer: oval(0.36, 0.508, 0.73), holes: [oval(0.21, 0.285, 0.91)] }] }
  }
  const g = glyph(ch, 'anton', cap)
  if (ch !== 'Ü') return g
  return { w: g.w, islands: g.islands.map((q) => { const xs = q.outer.map((v) => v[0]), y0 = Math.min(...q.outer.map((v) => v[1])); if (y0 < cap) return q; const out = Math.min(...xs) > g.w / 2 ? Math.min(...xs) : Math.max(...xs), m = (g.w / 2 + out) / 2 + (out > g.w / 2 ? 1 : -1) * cap * 0.02; return { holes: q.holes, outer: q.outer.map(([x, y]): V2 => [m + (x - m) * BIG + (out > g.w / 2 ? 1 : -1) * cap * 0.012, y0 + (y - y0) * BIG]) } }) }
}
const WIDE = english ? [...WORD].reduce((w, ch) => w + letter(ch, 1).w + TRACK, -TRACK) : textWidth(WORD, 'anton', 1, TRACK)
/** The pieces have left the picture before the camera falls. */
export const BREAK = [STRIKE + 0.0035, 0.1235] as const
/** How much shorter a phone's window is than a whole long screen, in widths: the bars of the browser take their part. */
export const squat = (W: number, H: number) => Math.max(0, 2.16 - H / W)
export function poster(W: number, H: number, f: Fit) {
  const tall = W / H < 0.9
  if (english) {
    const left = tall ? 16 : Math.max(26, W * 0.026)
    const right = tall ? W - left : f.x + 757 * f.s
    const foot = f.y + 458 * f.s
    const cap = Math.min((right - left) / WIDE, tall ? Math.min(H * 0.154, (W - 36) * 0.275) : (foot - H * 0.026) / 1.665)
    const x = tall ? (W - WIDE * cap) / 2 : Math.max(left, right - WIDE * cap)
    const line = cap * 0.30, tail = cap * (tall ? 0.23 : 0.175)
    const base = tall ? Math.max(76, H * 0.095) + cap * 1.67 : foot
    const last = base + cap * 0.19 + tail
    const name = tall ? { x, y: last + 42, cap: 17, job: 15.5 }
      : { x, y: last + cap * 0.36, cap: cap * 0.125, job: cap * 0.092 }
    return { tall, x, cap, base, line: { y: base - cap * (tall ? 1.19 : 1.21), cap: line }, last: { y: last, cap: tail }, name, W, H }
  }
  if (tall) {
    // A magazine cover: his hair stands in front of the title.
    // On a tablet there is room beside him instead.
    const x = W > 600 ? 26 : 18, wide = W > 600 ? f.x + 905 * f.s - x : W - 2 * x, cap = W > 600 ? wide / (WIDE + 0.05) : Math.min(wide / LONG * 3.75, 106 * Math.max(1, H / 844)) * (1 - 0.3 * squat(W, H)), line = wide / LONG * 0.96, y = Math.max(80, H * 0.095) + line, base = y + 24 + DOTS * cap, last = base + 18 + cap * 0.4
    return { tall, x, cap, base, line: { y, cap: line }, last: { y: last, cap: cap * 0.4 }, name: W > 600 ? { x, y: 42, cap: 21, job: 17 } : { x, y: last + 42, cap: 17, job: 15.5 }, W, H }
  }
  // Up to where his sleeve begins, and as large as the height allows.
  const right = f.x + 727 * f.s, left = Math.max(26, W * 0.03), base = f.y + 458 * f.s, cap = Math.min((right - left) / (WIDE + 0.05), (base - H * 0.026) / 1.665), x = Math.max(left, right - (WIDE + 0.05) * cap)
  const line = (cap * WIDE) / LONG * 0.955, last = base + cap * 0.555
  return { tall, x, cap, base, line: { y: base - cap * 1.42, cap: line }, last: { y: last, cap: cap * 0.4 }, name: { x, y: last + cap * 0.36, cap: cap * 0.125, job: cap * 0.092 }, W, H }
}
export type Poster = ReturnType<typeof poster>

const INK = '#0A0A0A', BONE = '#F4F1EA'
type G = CanvasRenderingContext2D
function outline(g: G, s: string, font: Font, cap: number, x: number, y: number, track: number) {
  g.beginPath(); let cx = x
  for (const ch of s) { const q = s.length === 1 ? letter(ch, cap) : glyph(ch, font, cap); for (const i of q.islands) for (const r of [i.outer, ...i.holes]) { r.forEach(([a, b], k) => (k ? g.lineTo(cx + a, y - b) : g.moveTo(cx + a, y - b))); g.closePath() } cx += q.w + track * cap }
  return cx - track * cap
}
const VERT = /* glsl */ `
  uniform vec2 uView, uKick; uniform vec4 uBox, uUv; uniform vec3 uSpin; varying vec2 vUv, vP, vQ;
  // uBox: middle and size. uSpin: turn, and the letter's own offset.
  void main() {
    vQ = position.xy; vUv = uUv.xy + position.xy * uUv.zw; vec2 q = (position.xy - 0.5) * uBox.zw; float s = sin(uSpin.x), c = cos(uSpin.x);
    vP = uBox.xy + vec2(c * q.x - s * q.y, s * q.x + c * q.y); vec2 px = vP + uKick;
    gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
  }`
const HEAD = /* glsl */ `varying vec2 vUv, vP, vQ; const vec3 INK = vec3(0.0392), BONE = vec3(0.957, 0.945, 0.918), RED = vec3(0.91, 0.0, 0.11);`
/** What stands behind each letter, flat, in the film's own colours of that place. q: caps from the letter's foot, y up. */
const WORLD = /* glsl */ `
  uniform sampler2D uMask; uniform vec4 uCell, uMaskUv; uniform float uId, uCap, uWide, uTime, uLit, uHot; uniform vec2 uLook;
  float hash(float n) { return fract(sin(n * 91.17) * 4371.3); }
  vec3 fan(vec2 q, vec2 o, float n, float turn, vec3 a, vec3 b) { vec2 d = q - o; if (length(d) < 0.035) return b; float t = atan(d.y, d.x) / 6.28318 * n + turn, w = fwidth(t); w = w > 0.5 ? 0.02 : w; return mix(a, b, smoothstep(-w, w, abs(fract(t) - 0.5) - 0.25)); }
  vec3 world(vec2 q) {
    if (uId < 0.5) {
      // The projector's wheel.
      vec2 d = q - vec2(${english ? '0.42' : '0.13'}, 0.5) + uLook * 0.01;
      ${english ? 'd *= 0.92;' : ''}
      float r = length(d), a = atan(d.y, d.x) + uTime * 0.5, w = 1.2 / uCap; vec3 c = RED;
      float teeth = step(0.5, fract(a / 6.28318 * 18.0)) * 0.03; c = mix(c, INK, smoothstep(w, -w, r - 0.52 - teeth)); c = mix(c, BONE, smoothstep(w, -w, r - 0.505)); c = mix(c, INK, smoothstep(w, -w, abs(r - 0.465) - 0.026));
      if (abs(r - 0.465) < 0.017 && fract(a / 6.28318 * 56.0) > 0.42) c = BONE;
      float k = a / 6.28318 * 15.0; vec2 h = vec2((fract(k) - 0.5) * 6.28318 / 15.0 * 0.39, r - 0.39); c = mix(c, RED, smoothstep(w, -w, length(h) - 0.02)); c = mix(c, INK, smoothstep(w, -w, abs(r - 0.33) - 0.003)); c = mix(c, RED, smoothstep(w, -w, r - ${english ? '0.048' : '0.17'}));
      return c;
    }
    if (uId < 1.5) {
      bool sweet = q.x < uWide * 0.5 + (q.y - 0.5) * 0.10 + (q.y > 1.0 ? 0.0 : 0.018 * (step(0.5, fract(q.y * 4.3)) - 0.5));
      if (q.y > 1.0) return sweet ? vec3(1.0, 0.94, 0.93) : INK;
      if (!sweet) return fan(q, vec2(uWide * 0.5, 0.12), 26.0, uTime * 0.05, INK, RED);
      vec3 c = q.y > 0.62 ? vec3(0.808, 0.753, 0.996) : q.y > 0.36 ? vec3(0.92, 0.80, 0.98) : vec3(1.0, 0.77, 0.885);
      vec2 g = abs(fract(q * 9.0) - 0.5); if (max(g.x, g.y) > 0.475) c = mix(c, vec3(1.0), 0.4);
      vec2 s = abs(q - vec2(0.12, 0.76 + 0.01 * sin(uTime * 1.3))); if (sqrt(s.x) + sqrt(s.y) < 0.24) c = vec3(1.0, 0.885, 0.55); s = abs(q - vec2(0.17, 0.47)); if (sqrt(s.x) + sqrt(s.y) < 0.17) c = vec3(1.0);
      return c;
    }
    if (uId < 2.5) {
      float b = floor(q.y * 15.0), off = (hash(b + floor(uTime * 1.6) * 0.37) - 0.5) * 0.07; bool ours = q.x < uWide * 0.5 - (q.y - 0.5) * 0.16 + off;
      vec3 c = ours ? vec3(0.12, 0.28, 1.0) : vec3(1.0, 0.32, 0.05); vec3 e = ours ? vec3(0.5, 0.88, 1.0) : vec3(1.0, 0.82, 0.3);
      vec2 d = q - vec2(ours ? 0.0 : uWide, 1.05); float t = atan(d.y, d.x) / 0.16 + uTime * 0.12; float w = clamp(fwidth(t), 0.0, 0.3); return mix(c, e, smoothstep(0.06 + w, 0.06, abs(fract(t) - 0.5)));
    }
    ${english ? `
    if (uId < 3.5) {
      // The stem under his cloak is lit from the floor of the gold hall.
      vec2 origin = vec2(0.1625, 0.235);
      vec3 gold = fan(q, origin, 22.0, 0.03 * uTime, vec3(1., .91, .64), vec3(.96, .68, .20));
      float dx = abs(q.x - origin.x);
      if (q.y > 0.235) {
        if (q.y >= 0.55) return gold;
        if (abs(q.y - 0.405 - dx * 0.25) < 0.013 && dx < 0.075) return gold;
        if (dx < 0.015 && q.y > 0.39) return vec3(.64, .34, 1.);
        if (dx < min(0.025, (q.y - 0.235) * 0.7)) return q.x < origin.x ? BONE : vec3(.64, .34, 1.);
        return dx < 0.078 + (q.y - 0.235) * 0.22 ? INK : gold;
      }
      vec2 tile = vec2((q.x - origin.x) / (0.36 - q.y), 0.51 / (0.36 - q.y));
      return min(fract(tile.x), fract(tile.y)) < 0.044 ? vec3(.65, .36, .08) : mix(gold, BONE, .4);
    }` : ''}
    if (uId < 3.5 && q.y < 0.36) {
      // The rest of him is cloak, and the sword he leans on.
      float x = abs(q.x - uWide * 0.5 - 0.008); return x < 0.007 || (x < 0.02 && fract(q.y * 11.0) < 0.22) ? vec3(0.545, 0.235, 0.94) : x > 0.036 && x < 0.052 ? vec3(0.984, 0.914, 0.753) : INK;
    }
    if (uId < 3.5) return fan(q, vec2(uWide * 0.5, 0.60), 24.0, uTime * 0.03, vec3(0.984, 0.914, 0.753), vec3(0.91, 0.66, 0.18));
    // The land out of the paper book, and the road through it.
    vec3 c = q.y > 0.80 ? vec3(0.525, 0.749, 0.862) : q.y > 0.66 ? vec3(0.64, 0.815, 0.894) : vec3(0.76, 0.886, 0.925);
    if (q.y < 0.55 + 0.03 * sin(q.x * 13.0)) c = vec3(0.725, 0.85, 0.54); if (q.y < 0.42 + 0.025 * sin(q.x * 9.0 + 2.0)) c = vec3(0.56, 0.773, 0.4);
    float x = q.x - uWide * 0.5, h = 0.56 - q.y; if (h > 0.0) { float half_ = 0.018 + h * 0.34; if (abs(x) < half_) c = vec3(0.54, 0.54, 0.59); if (abs(abs(x) - half_) < 0.006 + h * 0.03) c = BONE; if (abs(x) < 0.004 + h * 0.02 && fract(0.5 / (h + 0.09) + uTime * 0.9) > 0.5) c = BONE; }
    return c;
  }`
const over = { transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor } as const
const quad = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0)
// Extend the drawing surface, not the sprite. VERT keeps the original atlas coordinates.
const rimQuad = english ? new THREE.PlaneGeometry(1.12, 1.12).translate(0.5, 0.5, 0) : quad
type Uni = Record<string, { value: any }>
type Who = keyof typeof sheet.at
interface Actor { who: Who; id: number; m: THREE.Mesh; u: Uni; /** second drawing over the frame, where he leans out */ out?: { m: THREE.Mesh; u: Uni } }

export class First {
  readonly group = new THREE.Group(); readonly shards = new THREE.Group()
  /** Entrance: how far each letter's world has opened, 0 to 1. */
  readonly lit = [1, 1, 1, 1, 1]
  /** Seconds since the page has been left alone. */ alone = 0
  private view = { uView: { value: new THREE.Vector2(1, 1) }, uKick: { value: new THREE.Vector2() } }
  private clock = { uTime: { value: 0 }, uHot: { value: 0 }, uLook: { value: new THREE.Vector2() } }
  private plate = this.canvas(); private mask = this.canvas(); private text = this.canvas()
  private map = { value: null as THREE.Texture | null }
  private letters: { x: number; w: number; cell: [number, number, number, number]; world: Uni; frame: Uni; hop: number }[] = []
  private cast: Actor[] = []; private words: Uni; private caret: Uni
  private L!: Poster; private pad = 0
  private rt: THREE.WebGLRenderTarget | null = null; private shot = false
  private su = { uMap: { value: null as THREE.Texture | null }, uT: { value: 0 }, uView: this.view.uView, uPx: { value: 1 }, uFrom: { value: new THREE.Vector2() } }
  private glass = new THREE.BufferGeometry()
  private canvas() { const c = document.createElement('canvas'); c.width = c.height = 4; const t = new THREE.CanvasTexture(c); t.flipY = false; t.premultiplyAlpha = true; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return { c, t } }
  private mesh(u: Uni, frag: string, order: number, geometry = quad) { const m = new THREE.Mesh(geometry, new THREE.ShaderMaterial({ ...over, uniforms: u, vertexShader: VERT, fragmentShader: HEAD + frag })); m.frustumCulled = false; m.renderOrder = order; this.group.add(m); return m }
  private uni(): Uni { return { ...this.view, uBox: { value: new THREE.Vector4() }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uSpin: { value: new THREE.Vector3() } } }

  constructor() {
    // Keep the D legible where the last corner meets the sleeve.
    const o = english ? 22.1 : 20.2
    this.words = { ...this.uni(), uMap: { value: this.text.t } }; this.mesh(this.words, `uniform sampler2D uMap; void main() { gl_FragColor = texture2D(uMap, vUv); }`, o)
    this.caret = { ...this.uni(), uC: { value: new THREE.Vector4(1, 1, 1, 1) } }; this.mesh(this.caret, `uniform vec4 uC; void main() { gl_FragColor = uC; }`, o + 0.01)
    // Right to left: each frame throws its thickness to the left, and the neighbour stands in front of it.
    for (let i = 0; i < 5; i++) {
      const k = o + 0.1 + (4 - i) * 0.1
      const world: Uni = { ...this.uni(), ...this.clock, uMask: { value: this.mask.t }, uId: { value: i }, uCap: { value: 1 }, uWide: { value: 1 }, uLit: { value: 1 }, uFoot: { value: new THREE.Vector2() } }
      this.mesh(world, `${WORLD.replace('uniform vec4 uCell, uMaskUv;', '')} uniform vec2 uFoot;
        void main() {
          if (texture2D(uMask, vUv).a < 0.5) discard;
          vec2 q = vec2(vP.x - uFoot.x, uFoot.y - vP.y) / uCap; float s = q.x * 0.45 + 1.25 - q.y, e = uLit * 1.75 - s;
          // Until somebody has thought it, a letter is only a letter.
          vec3 c = e < 0.0 ? BONE : e < 0.05 && uLit < 1.0 ? INK : world(q + uLook * vec2(-0.012, 0.012));
          gl_FragColor = vec4(c, 1.0);
        }`, k)
      const frame: Uni = { ...this.uni(), uMap: { value: this.plate.t } }
      this.mesh(frame, `uniform sampler2D uMap; void main() { gl_FragColor = texture2D(uMap, vUv); }`, k + 0.05)
      this.letters.push({ x: 0, w: 0, cell: [0, 0, 1, 1], world, frame, hop: 0 })
    }
    const PIC = /* glsl */ `uniform sampler2D uMap, uMask; uniform vec4 uCellBox, uCellUv, uFree; uniform float uLit, uRim, uTo; uniform vec2 uSide; uniform vec2 uStep;
      ${english ? `
      // The outline can reach past the gutter into the next drawing on the sheet.
      uniform vec4 uUv;
      float rimAlpha(vec2 uv) {
        vec2 inset = min(uv - uUv.xy, uUv.xy + uUv.zw - uv);
        return texture2D(uMap, uv).a * step(0.0, min(inset.x, inset.y));
      }` : ''}
      vec4 pic() {
        vec4 t = texture2D(uMap, vUv); if (min(min(vQ.x, vQ.y), min(1.0 - vQ.x, 1.0 - vQ.y)) < 0.0) t = vec4(0.0);
        if (uRim > 0.0 && t.a < 0.99) {
          float o = 0.0;
          for (int i = 0; i < 12; i++) {
            float a = float(i) * 0.5236;
            vec2 uv = vUv + vec2(cos(a), sin(a)) * uStep * uRim;
            o = max(o, ${english ? 'rimAlpha(uv)' : 'texture2D(uMap, uv).a'});
          }
          t += vec4(BONE, 1.0) * smoothstep(0.35, 0.65, o) * (1.0 - t.a);
        }
        return t;
      }`
    const who = (w: Who, id: number, lean: boolean, z = 0) => {
      const [x, y, a, b] = sheet.at[w], [sw, sh] = sheet.size, uv = new THREE.Vector4(x / sw, y / sh, a / sw, b / sh), k = o + 0.1 + (4 - id) * 0.1 + 0.02 + z
      const u: Uni = { ...this.uni(), uUv: { value: uv }, uMap: this.map, uMask: { value: this.mask.t }, uCellBox: { value: new THREE.Vector4() }, uCellUv: { value: new THREE.Vector4() }, uFree: { value: new THREE.Vector4() }, uLit: { value: 1 }, uRim: { value: 0 }, uTo: { value: 1e5 }, uSide: { value: new THREE.Vector2(-1e5, 1e5) }, uStep: { value: new THREE.Vector2(1 / sw, 1 / sh) } }
      const eye = english && id === 1
      // Each half samples its own iris, but the eyelid and the centre of the pupil are shared.
      const m = this.mesh(u, eye ? `${PIC} void main() {
        vec2 p = (vP - uFree.xy) / uFree.z;
        if (uLit < 0.72 || vP.x < uSide.x || vP.x > uSide.y) discard;
        float lid = 0.169 * uFree.w * (1.0 - pow(abs(p.x) / 0.191, 1.65));
        if (abs(p.y) > lid) discard;
        vec4 paint = pic();
        float edge = smoothstep(0.007, 0.019, lid - abs(p.y));
        gl_FragColor = mix(vec4(BONE, 1.0), paint, edge);
      }` : `${PIC} void main() { vec2 q = (vP - uCellBox.xy) / uCellBox.zw; if (min(q.x, q.y) < 0.0 || max(q.x, q.y) > 1.0 || uLit < 0.72 || vP.y > uTo || vP.x < uSide.x || vP.x > uSide.y || texture2D(uMask, uCellUv.xy + q * uCellUv.zw).a < 0.5) discard; vec4 t = pic(); if (t.a < 0.01) discard; gl_FragColor = t; }`, k + (eye ? 0.06 : 0))
      const a1: Actor = { who: w, id, m, u }
      if (lean) { const v: Uni = { ...u, uRim: { value: 0 } }; a1.out = { u: v, m: this.mesh(v, `${PIC} void main() { if (uLit < 0.72 || vP.x < uFree.x || vP.y < uFree.y || vP.x > uFree.z || vP.y > uFree.w) discard; vec4 t = pic(); if (t.a < 0.01) discard; gl_FragColor = t; }`, o + 0.7 + z, w === 'hare' || w === 'fox' ? rimQuad : quad) } }
      this.cast.push(a1)
    }
    who('hare', 0, true, 0.005); who('sweet', 1, false); who('wrong', 1, false); who('blue', 2, false); who('orange', 2, false, 0.001); who('head', 3, true); who('fox', 4, true, 0.006)
    // Twice: while they still hang in the word they are behind his arm, once they fly they pass in front of him.
    for (const front of [0, 1]) { const m = new THREE.Mesh(this.glass, new THREE.ShaderMaterial({
      ...over, uniforms: { ...this.su, uFront: { value: front } },
      vertexShader: /* glsl */ `attribute vec2 aC, aV; attribute vec3 aX, aB; attribute vec4 aM; uniform vec2 uView, uFrom; uniform float uT, uFront; varying vec2 vS; varying vec3 vB; varying float vE;
        vec3 turn(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }
        void main() {
          float t = clamp((uT - aM.x) / (1.0 - aM.x), 0.0, 1.0); vE = smoothstep(aM.x * 0.45, aM.x * 0.45 + 0.03, uT); if ((t > 0.16) != (uFront > 0.5)) { gl_Position = vec4(2.0); return; } float a = aM.y * (t + 0.05 * (1.0 - exp(-t * 30.0))); vS = (aC + position.xy) / uView; vB = aB;
          vec3 w = turn(vec3(position.xy, 0.0), aX, a); float f = uView.y * 1.1;
          // Thrown at him who looks: they grow, pass the lens and are gone.
          vec2 c = aC + aV * (0.09 * (1.0 - exp(-t * 26.0)) + t * 0.45 + t * t * 0.55); c.y += uView.y * 0.5 * t * t; float z = f / max(f * 0.08, f - w.z - f * aM.z * t * (0.35 + 0.65 * t));
          vec2 px = uFrom + (c - uFrom) * mix(1.0, z, 0.45) + w.xy * z * (1.0 - smoothstep(0.8, 1.0, t));
          gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
        }`,
      fragmentShader: /* glsl */ `varying vec2 vS; varying vec3 vB; varying float vE; uniform sampler2D uMap; uniform float uT, uPx;
        void main() {
          vec4 t = texture2D(uMap, vec2(vS.x, 1.0 - vS.y)); if (t.a < 0.02) discard;
          vec3 q = vB / max(fwidth(vB), vec3(1e-6)); float e = min(q.x, min(q.y, q.z)) / uPx;
          t.rgb = mix(vec3(0.957, 0.945, 0.918) * t.a, t.rgb, max(1.0 - vE, clamp(e - 0.9, 0.0, 1.0)));
          gl_FragColor = t;
        }`,
    })); m.frustumCulled = false; m.renderOrder = front ? 29 : 21.5; this.shards.add(m) }
    this.shards.visible = false
  }
  async load(half: boolean) {
    let b = await createImageBitmap(await (await fetch('/art/first.webp')).blob(), { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' })
    if (half) b = await createImageBitmap(b, { premultiplyAlpha: 'none', resizeWidth: b.width >> 1, resizeHeight: b.height >> 1, resizeQuality: 'high' })
    const t = onlyOnCard(new THREE.Texture(b as unknown as HTMLImageElement)); t.flipY = false; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true
    this.map.value = t; return t
  }
  /** Set the type for this window. Letters are drawn once, sharp to the pixel; what stands in them is live. */
  resize(W: number, H: number, f: Fit, dpr: number) {
    const L = (this.L = poster(W, H, f)), { cap } = L, bone = Math.max(2.4, cap * 0.021), ink = bone + Math.max(1.6, cap * 0.013), deep = Math.max(5, cap * 0.06), pad = (this.pad = Math.ceil(ink + deep + 3))
    this.shot = false; this.view.uView.value.set(W, H); this.su.uPx.value = dpr
    let cx = L.x, ax = 0; const h = Math.ceil(DOTS * cap + 2 * pad), at: number[] = []
    this.letters.forEach((l, i) => { const g = letter(WORD[i], cap); l.x = cx; l.w = g.w; at.push(ax); l.cell = [ax, 0, Math.ceil(g.w + 2 * pad), h]; ax += l.cell[2] + 2; cx += g.w + TRACK * cap })
    const size = (q: { c: HTMLCanvasElement; t: THREE.Texture }, w: number, hh: number, k: number) => { q.c.width = Math.ceil(w * k); q.c.height = Math.ceil(hh * k); q.t.dispose(); q.t.needsUpdate = true; const g = q.c.getContext('2d')!; g.setTransform(k, 0, 0, k, 0, 0); g.lineJoin = 'round'; return g }
    const g = size(this.plate, ax, h, dpr), m = size(this.mask, ax, h, Math.min(1, dpr))
    this.letters.forEach((l, i) => {
      const x = at[i] + pad, y = DOTS * cap + pad, ch = WORD[i]
      g.strokeStyle = g.fillStyle = INK; g.lineWidth = 2 * ink
      if (english && ch === 'W') {
        // Block the red sky in the two deep cuts, as in the enclosed letters.
        g.fillRect(x + 0.13 * cap, y - cap, 0.58 * cap, cap * 0.65)
        g.fillRect(x + 0.27 * cap, y - cap * 0.55, cap * 0.3, cap * 0.55)
      }
      for (let d = deep; d >= 0; d -= 0.75) { outline(g, ch, 'anton', cap, x - d * 0.55, y + d, 0); g.stroke(); g.fill('evenodd') }
      // What a letter encloses is ink as well: nothing of the storm behind may be read as a part of it.
      g.beginPath(); for (const q of letter(ch, cap).islands) { q.outer.forEach(([a, b], k) => (k ? g.lineTo(x + a, y - b) : g.moveTo(x + a, y - b))); g.closePath() } g.fill()
      outline(g, ch, 'anton', cap, x, y, 0); g.strokeStyle = BONE; g.lineWidth = 2 * bone; g.stroke()
      g.globalCompositeOperation = 'destination-out'; g.fill('evenodd'); g.globalCompositeOperation = 'source-over'
      outline(m, ch, 'anton', cap, x, y, 0); m.fillStyle = m.strokeStyle = '#fff'; m.lineWidth = bone; m.fill('evenodd'); m.stroke()
      for (const u of [l.world, l.frame]) u.uUv.value.set(l.cell[0] / ax, 0, l.cell[2] / ax, 1)
      l.world.uCap.value = cap; l.world.uWide.value = l.w / cap
    })
    // The rest of the sentence, and whose it is.
    const T = this.rest(), t = size(this.text, T.w, T.h, dpr); t.translate(-T.x, -T.y)
    { // A label tied to it: whose sentence this is must be plain on red and in the middle of the splinters alike.
      t.font = `680 ${L.name.job.toFixed(1)}px Archivo`
      const c = L.name.cap, a = c * 0.5, w = Math.max(textWidth(NAME, 'anton', c, 0.02), t.measureText(JOB).width), y0 = L.name.y - c - a, y1 = L.name.y + L.name.job * 1.45 + a * 0.95, d = Math.max(3, c * 0.16)
      const tag = (x: number, y: number) => { t.beginPath(); t.moveTo(L.name.x - a + x, y0 + y); t.lineTo(L.name.x + w + a * 1.35 + x, y0 - a * 0.22 + y); t.lineTo(L.name.x + w + a + x, y1 + y); t.lineTo(L.name.x - a * 0.75 + x, y1 + a * 0.2 + y); t.closePath() }
      t.fillStyle = INK; for (let q = d; q > 0; q -= 0.75) { tag(-q * 0.55, q); t.fill() } tag(0, 0); t.fillStyle = BONE; t.fill(); t.strokeStyle = INK; t.lineWidth = Math.max(1.5, c * 0.07); t.stroke()
    }
    t.fillStyle = INK; outline(t, NAME, 'anton', L.name.cap, L.name.x, L.name.y, 0.02); t.fill('evenodd')
    t.font = `680 ${L.name.job.toFixed(1)}px Archivo`; t.fillText(JOB, L.name.x, L.name.y + L.name.job * 1.45)
    { const c = L.line.cap, a = c * 0.36, w = textWidth(LINE, 'anton', c, 0.018), y = L.line.y; t.beginPath(); t.moveTo(L.x - a, y - c - a * 1.15); t.lineTo(L.x + w + a * 1.5, y - c - a * 1.55); t.lineTo(L.x + w + a * 1.1, y + a * 1.2); t.lineTo(L.x - a * 0.7, y + a * 1.45); t.closePath(); t.fillStyle = INK; t.fill(); outline(t, LINE, 'anton', c, L.x, y, 0.018); t.fillStyle = BONE; t.fill('evenodd') }
    { const c = L.last.cap
      if (english) {
        const end = L.x + textWidth(LAST, 'anton', c, TRACK) + c * 0.49
        t.beginPath(); t.moveTo(L.x - c * 0.3, L.last.y - c * 1.27)
        t.lineTo(end, L.last.y - c * 1.34); t.lineTo(end - c * 0.05, L.last.y + c * 0.27)
        t.lineTo(L.x - c * 0.21, L.last.y + c * 0.36); t.closePath(); t.fillStyle = INK; t.fill()
      }
      for (let d = c * 0.1; d > 0; d -= 0.75) { outline(t, LAST, 'anton', c, L.x - d * 0.55, L.last.y + d, 0.02); t.fillStyle = INK; t.fill('evenodd') } outline(t, LAST, 'anton', c, L.x, L.last.y, 0.02); t.fillStyle = BONE; t.fill('evenodd') }
    this.words.uBox.value.set(T.x + T.w / 2, T.y + T.h / 2, T.w, T.h)
    this.cut(W, H, f)
  }
  private rest() { const L = this.L, y = Math.min(L.line.y - L.line.cap * 1.75, L.name.y - L.name.cap * 2); return { x: 0, y, w: Math.ceil(L.x + Math.max(WIDE * L.cap, LONG * L.line.cap) + L.cap * 0.2), h: Math.ceil(Math.max(L.name.y + L.name.job * 2.2, L.last.y + L.last.cap * (english ? 0.4 : 0.2)) - y) } }
  /** Lettering has no bones: while the cursor's picture is drawn it is not there. */
  private hid = [false, false]
  ghost(on: boolean) { if (on) { this.hid = [this.group.visible, this.shards.visible]; this.group.visible = this.shards.visible = false } else [this.group.visible, this.shards.visible] = this.hid }
  /** Where the words are, for whatever has to keep off them. */
  box() { const T = this.rest(); return new DOMRect(this.L.x - 8, T.y, T.w - this.L.x + 8, T.h) }

  /** The glass: rings round the place where the crack runs into the word. */
  private cut(W: number, H: number, f: Fit) {
    const r = rng(604), L = this.L, T = this.rest(), E: V2 = [f.x + 236 * f.s, f.y + 440 * f.s], N = 15, P: V2[][] = [], S: number[] = [], o: Record<string, number[]> = { position: [], aC: [], aV: [], aX: [], aB: [], aM: [] }
    if (L.tall) { E[0] = L.x + L.cap * 1.1; E[1] = L.base }
    for (let R = L.cap * 0.2; R < Math.hypot(T.w, T.h) * 1.3; R *= 1.55) { S.push(R); P.push(Array.from({ length: N }, (_, j) => { const a = ((j + r.r(-0.32, 0.32)) / N) * 6.28319, l = R * r.r(0.84, 1.18); return [E[0] + Math.cos(a) * l, E[1] + Math.sin(a) * l] as V2 })) }
    const cell = (c: V2[], ring: number) => {
      if (c.every((v) => v[0] < T.x) || c.every((v) => v[0] > T.x + T.w) || c.every((v) => v[1] < T.y) || c.every((v) => v[1] > T.y + T.h)) return
      const mx = c.reduce((s, v) => s + v[0], 0) / c.length, my = c.reduce((s, v) => s + v[1], 0) / c.length, dx = mx - E[0], dy = my - E[1], l = Math.hypot(dx, dy) || 1, k = r.r(0.55, 1.2), v: V2 = [(dx / l) * W * 0.34 * k + W * 0.16, (dy / l) * H * 0.5 * k - H * 0.1]
      const ax = new THREE.Vector3(r.r(-1, 1), r.r(-1, 1), r.r(-0.5, 0.5)).normalize(), wait = Math.min(0.34, 0.02 + ring * 0.05 + r.r(0, 0.05)), spin = r.r(2, 6) * (r.chance(0.5) ? 1 : -1), z = r.r(0.3, 0.9)
      for (let i = 1; i < c.length - 1; i++) for (const [j, b] of [[0, 0], [i, 1], [i + 1, 2]]) { o.position.push(c[j][0] - mx, c[j][1] - my, 0); o.aC.push(mx, my); o.aV.push(...v); o.aX.push(ax.x, ax.y, ax.z); o.aM.push(wait, spin, z, 0); o.aB.push(b === 0 ? 1 : 0, b === 1 || i < c.length - 2 ? 1 : 0, b === 2 || i > 1 ? 1 : 0) }
    }
    for (let j = 0; j < N; j++) cell([E, P[0][j], P[0][(j + 1) % N]], 0)
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < N; j++) { const n = (j + 1) % N, a = P[i][j], b = P[i + 1][j], c = P[i + 1][n], d = P[i][n], q = r(); if (q < 0.3) { cell([a, b, c], i); cell([a, c, d], i) } else if (q < 0.6) { cell([a, b, d], i); cell([b, c, d], i) } else cell([a, b, c, d], i) }
    this.su.uFrom.value.set(...E); const g = this.glass; g.dispose(); for (const k in o) g.setAttribute(k, new THREE.Float32BufferAttribute(o[k], k === 'aM' ? 4 : k === 'aC' || k === 'aV' ? 2 : 3))
  }

  /** `jolt` 0..1: his finger has just touched the key without pressing it. `look`: where the eyes go, -1..1. */
  update(p: number, time: number, look: THREE.Vector2, hot: number, jolt: (delay: number) => number, kick: THREE.Vector2) {
    const L = this.L, { cap } = L, pad = this.pad, broken = p >= BREAK[0]
    this.group.visible = p < BREAK[0]; this.shards.visible = broken && p < BREAK[1]; this.su.uT.value = span(p, ...BREAK)
    if (p >= BREAK[1]) return
    this.clock.uTime.value = time; this.clock.uHot.value = hot; this.clock.uLook.value.copy(look); this.view.uKick.value.copy(kick)
    // The finger comes down: they crouch under it.
    const duck = smooth(span(p, 0.05, 0.068)), tour = this.tour()
    this.letters.forEach((l, i) => {
      const j = jolt((4 - i) * 0.045), y = -j * cap * 0.085 - hot * cap * 0.012 * (1 + Math.sin(time * 9 + i * 1.7)) + duck * cap * 0.02, x0 = l.x - pad, y0 = L.base - DOTS * cap - pad + y; l.hop = y
      for (const u of [l.world, l.frame]) { u.uBox.value.set(x0 + l.cell[2] / 2, y0 + l.cell[3] / 2, l.cell[2], l.cell[3]) }
      l.world.uFoot.value.set(l.x, L.base + y); l.world.uLit.value = this.lit[i]
    })
    const put = (a: Actor, x: number, y: number, h: number, turn = 0, free?: [number, number, number, number], flip = 1) => {
      const [, , w, hh] = sheet.at[a.who], l = this.letters[a.id]
      a.u.uBox.value.set(x, y, ((h * w) / hh) * flip, h); a.u.uSpin.value.x = turn; a.u.uLit.value = this.lit[a.id]
      a.u.uCellBox.value.set(l.x - pad, L.base - DOTS * cap - pad + l.hop, l.cell[2], l.cell[3]); a.u.uCellUv.value.copy(l.frame.uUv.value)
      if (a.out) { a.out.m.visible = !!free; if (free) a.u.uFree.value.set(...free) }
      return hh / h
    }
    const mid = (i: number) => this.letters[i].x + this.letters[i].w / 2, foot = (i: number) => L.base + this.letters[i].hop, [hare, sweet, wrong, blue, orange, head, fox] = this.cast, lx = look.x, ly = look.y
    if (english) {
      const t = time * 7.5
      // Leap across the lower right stroke, below the two notches and clear of the pupil.
      const x = mid(0) + cap * (0.258 + 0.018 * lx + 0.02 * hot)
      const y = foot(0) - cap * (0.243 + 0.023 * Math.abs(Math.sin(t)))
      const px = put(hare, x, y, cap * 0.486, -0.1 + 0.04 * Math.sin(t), [0, 0, L.W, L.H])
      hare.out!.u.uRim.value = px * cap * 0.012
      const cx = mid(1), cy = foot(1) - cap * 0.50
      const blink = time % 4.3 > 4.17 ? 0.09 : 1
      for (const actor of [sweet, wrong]) {
        // Iris centres in the two original 200 px high portraits.
        const [dx, dy] = actor === sweet ? [-5, 29] : [6, 24]
        const h = cap * 0.825
        put(actor, cx + dx * h / 200 + lx * cap * 0.018, cy + dy * h / 200 + ly * cap * 0.018, h)
        actor.u.uFree.value.set(cx, cy, cap, blink)
      }
      sweet.u.uSide.value.y = wrong.u.uSide.value.x = cx
    } else {
      { // Runs on the spot; when the key is near he stretches for it.
        const t = time * 7.5, run = Math.sin(t), stretch = 0.03 * Math.sin(time * 0.9), x = mid(0) + cap * (0.13 + stretch + 0.03 * lx + 0.05 * hot), y = foot(0) - cap * (0.42 + 0.034 * Math.abs(run)), px = put(hare, x, y, cap * 0.50, -0.05 + 0.06 * Math.sin(t + 0.7), [mid(0) - cap * 0.34, 0, mid(0) + cap * 0.62, L.H]); hare.out!.u.uRim.value = px * cap * 0.012 }
      { // Two dots, two eyes. They look at the visitor's hand, at the key when he is on it, and at anything that drives past.
        const dot = foot(1) - cap * (1.047 + 0.0893 * BIG), dx = cap * 0.14, e = clamp(lx, -1, 1) * cap * 0.034, v = clamp(ly, -1, 1) * cap * 0.026, h = cap * 0.52, lid = (q: number) => { const c = time % q; return c > q - 0.13 ? 0.12 : 1 }
        put(sweet, mid(1) - dx + e + h * 0.007, dot + v + h * 0.135 * lid(4.3), h * lid(4.3)); put(wrong, mid(1) + dx + e, dot + v + h * 0.125, h); sweet.u.uSide.value.y = wrong.u.uSide.value.x = mid(1); sweet.u.uTo.value = wrong.u.uTo.value = foot(1) - cap * 1.01 }
    }
    put(blue, this.letters[2].x + cap * (0.13 + 0.012 * lx), foot(2) - cap * (0.63 + 0.012 * Math.sin(time * 3.1)), cap * 0.80, 0.03 * Math.sin(time * 3.1)); put(orange, this.letters[2].x + this.letters[2].w - cap * (0.12 - 0.012 * lx), foot(2) - cap * (0.40 + 0.012 * Math.sin(time * 3.1 + 1.6)), cap * 0.80, -0.03 * Math.sin(time * 3.1 + 1.6))
    { // His horns do not fit into any letter.
      const up = 0.02 * Math.sin(time * 1.1) + 0.05 * hot + 0.03 * jolt(0.1), y = foot(3) - cap * ((english ? 0.80 : 0.70) + up); put(head, (english ? this.letters[3].x + cap * 0.1625 : mid(3)) + lx * cap * 0.008, y, cap * (english ? 0.64 : 0.80), 0, [mid(3) - cap * 0.5, 0, mid(3) + cap * 0.5, y + cap * 0.092]) }
    { const b = 0.004 * Math.sin(time * 34), x = mid(4) - cap * (0.005 - 0.012 * lx), y = foot(4) - cap * (english ? 0.68 : L.tall ? 0.66 : 0.40 + b), h = cap * 0.36
      if (!tour) put(fox, x, y, h, 0, [0, 0, L.W, L.H])
      else { const [d, q] = tour, road = L.base - cap * 0.10; put(fox, q < 0 ? mix(x, L.W * 0.62, d) : mix(-cap * 0.4, x, d), mix(road, y, q < 0 ? 1 - smooth(span(d, 0, 0.12)) : smooth(span(d, 0.9, 1))) - Math.abs(Math.sin(time * 17)) * cap * 0.012, h * 0.92, 0.03 * Math.sin(time * 17), [-L.W, 0, L.W, L.H]) }
      fox.out!.u.uRim.value = (sheet.at.fox[3] / h) * cap * 0.012 }
    { const c = L.last.cap, x = L.x + textWidth(LAST, 'anton', c, 0.02) + c * 0.16, on = hot > 0.5 || p > 0.045 || time % 1.2 < 0.72 ? 1 : 0.22, w = c * (0.09 + 0.05 * hot); this.caret.uBox.value.set(x + w / 2, L.last.y - c * 0.46, w, c * 1.16); this.caret.uC.value.set(0.957 * on, 0.945 * on, 0.918 * on, on) }
  }
  /** Left alone for ten seconds, the fox gets bored: out behind him, round the picture, and back in from the other side. [way, leg] */
  private tour(): [number, number] | null { const t = this.alone < 10 ? -1 : (this.alone - 10) % 16; return t < 0 || t > 5.2 ? null : t < 1.1 ? [(t / 1.1) ** 2, -1] : t < 2 ? [1, -1] : [1 - (1 - (t - 2) / 3.2) ** 1.7, 1] }
  /** Where the fox is, for the eyes: null at home. */
  get gone(): number | null { const t = this.tour(); return t ? (t[1] < 0 ? mix(0.3, 1.4, t[0]) : mix(-1.6, 0.5, t[0])) : null }
  /** Before the frame is drawn: the unbroken words as a picture of their own, for the pieces to carry. */
  shoot(r: THREE.WebGLRenderer, cam: THREE.Camera, p: number) {
    if (p > 0.3) { this.rt?.dispose(); this.rt = null; return }
    const s = r.getDrawingBufferSize(new THREE.Vector2())
    if (!this.rt || this.rt.width !== s.x || this.rt.height !== s.y) { this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(s.x, s.y, { depthBuffer: false, generateMipmaps: false }); r.initRenderTarget(this.rt); this.shot = false }
    this.su.uMap.value = this.rt.texture
    // One picture for the whole blow: what breaks stands still in the moment it breaks.
    if (!this.shards.visible) { this.shot = false; return }
    if (this.shot) return
    this.shot = true
    this.group.visible = true; r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); r.render(this.group, cam); r.setRenderTarget(null); this.group.visible = false
  }
}
