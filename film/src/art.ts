import { english, words } from './words'
import { onlyOnCard } from './core/upload'
import * as THREE from 'three'
import { YAW0, type V2 } from './crack'
import { CRACK_GLSL, CRISP_GLSL, picture as pic } from './core/picture'
import { clamp, mix, rng, smooth, span } from './core/rand'
import { First, squat } from './first'
import { DIVE0, FOCUS, STRIKE } from './score'
import { PLAY_GLSL, printPlay } from './playkey'
import { KEYS_GLSL, printKeys } from './sound/keys'

/** The illustration on screen. Units: 1536x1024 picture pixels. */
interface Manifest {
  canvas: V2
  layers: Record<string, { src: string; z: number; pivot: V2 }>
  present: { src: string; canvas: V2; palm: V2; pivot: V2 }
}
const view = {
  uView: { value: new THREE.Vector2(1, 1) }, uF: { value: new THREE.Vector2(...FOCUS) }, uFs: { value: new THREE.Vector2() },
  uS: { value: 1 }, uZ: { value: 1 }, uRot: { value: 0 }, uKick: { value: new THREE.Vector2() },
}
const shared = { ...view, uXray: { value: 0 }, uNear: pic.uNear, uC: pic.uC, uArc: pic.uArc, uT: pic.uT, uTs: pic.uTs, uD: pic.uD, uOpen: pic.uOpen, uBurst: { value: 9 }, uGlint: { value: -9 }, uHot: { value: 0 }, /** The two keys that choose the sound, 0 up to 1 down. */ uPick: { value: new THREE.Vector2() }, /** and the one that plays the film */ uPlay: { value: 0 } }
const PLACE = /* glsl */ `
  uniform vec2 uView, uF, uFs, uKick; uniform float uS, uZ, uRot;
  vec4 place(vec2 a, float depth, vec2 par) {
    vec2 d = (a - uF) * uS * pow(uZ, depth); float c = cos(uRot), s = sin(uRot);
    vec2 px = uFs + uKick + par + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
    return vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
  }`
const VERT = /* glsl */ `
  ${PLACE}
  uniform vec2 uPivot, uOff, uPar, uLs; uniform vec4 uRect; uniform float uDepth, uLr;
  varying vec2 vUv, vA, vL, vC;
  void main() {
    vUv = position.xy; vL = uRect.xy + position.xy * uRect.zw;
    vec2 a = (vL - uPivot) * uLs; float c = cos(uLr), s = sin(uLr);
    vA = vec2(c * a.x - s * a.y, s * a.x + c * a.y) + uPivot + uOff;
    // The crack is one place on the screen, however near a layer is.
    vC = uF + (vA - uF) * pow(uZ, uDepth - 1.0);
    gl_Position = place(vA, uDepth, uPar);
  }`
const FRAG = /* glsl */ `
  ${CRACK_GLSL} ${CRISP_GLSL} ${KEYS_GLSL} ${PLAY_GLSL}
  uniform sampler2D uTex; uniform float uS, uZ, uCut, uXray, uSolid, uBurst, uGlint, uHot, uLegend, uFace, uPicks; uniform vec2 uTexel;
  varying vec2 vUv, vA, vL, vC;
  float lens(vec2 p, vec2 c, vec2 r) { return length((p - c) / r); }
  void main() {
    // First second: the picture bursts out of the key along the same torn edge the crack will use.
    float rim = 1e3;
    if (uSolid > 0.5 && uBurst < 3.0) {
      vec2 d = vA - vec2(728.0, 884.0); float an = atan(d.y, d.x) / 6.2832 * 46.0, i = floor(an), f = fract(an);
      vec2 nd = mod(vec2(i, i + 1.0), 46.0), hh = vec2(h1(nd.x), h1(nd.y)) * mix(vec2(1.0), vec2(0.25), mod(nd, 2.0));
      float spike = mix(hh.x, hh.y, f);
      float R = uBurst * 1500.0 * (0.42 + 1.2 * spike) - 14.0;
      rim = R - length(d);
      if (rim < 0.0) discard;
    }
    vec4 t = crisp(uTex, vUv);
    if (uPicks > 0.5 && uPick.x + uPick.y > 0.002) { vec3 k = pressed(vL); t = k.z > 0.5 ? vec4(INK * t.a, t.a) : crisp(uTex, (k.xy - uRectK.xy) / uRectK.zw); }
    if (uPicks > 0.5 && uPlay > 0.002) { vec3 k = play(vL); if (k.z > 0.5) t = vec4(INK * t.a, t.a); else if (k.y != vL.y) t = crisp(uTex, (k.xy - uRectK.xy) / uRectK.zw); }
    if (uXray > 0.5) {
      vec2 e = uTexel * 1.5; vec4 L = vec4(0.3, 0.59, 0.11, 0.6);
      float g = length(vec2(dot(texture2D(uTex, vUv + vec2(e.x, 0.0)) - texture2D(uTex, vUv - vec2(e.x, 0.0)), L), dot(texture2D(uTex, vUv + vec2(0.0, e.y)) - texture2D(uTex, vUv - vec2(0.0, e.y)), L)));
      float k = clamp(g * 1.7 - 0.12, 0.0, 1.0);
      // Construction grid that belongs to the picture, not to the screen.
      vec2 q = abs(fract(vA / 48.0 - 0.5) - 0.5) * 48.0 * uS * uZ; k = max(k, uSolid * 0.2 * (1.0 - clamp(min(q.x, q.y), 0.0, 1.0)));
      gl_FragColor = vec4(vec3(0.957, 0.945, 0.918) * k, max(k, t.a * 0.55));
      return;
    }
    if (t.a < 0.004) discard;
    if (uSolid > 0.5) {
      vec2 k = clamp((t.rg - vec2(0.48, 0.5)) / max(fwidth(t.rg) * 1.1, vec2(0.02)) + 0.5, 0.0, 1.0);
      t.rgb = mix(INK, mix(RED, BONE, k.y), k.x);
      if (rim < 9.0) t.rgb = BONE; else if (rim < 15.0) t.rgb = INK;
    }
    if (uFace > 0.5) {
      // A hard reflection crosses both lenses.
      float l = min(lens(vL, vec2(1067.5, 179.0), vec2(30.5, 27.0)), lens(vL, vec2(1154.6, 203.6), vec2(29.0, 27.0)));
      float x = (vL.x + vL.y * 0.75 - 1246.0) / 60.0, g = max(step(abs(x - uGlint), 0.13), step(abs(x - uGlint - 0.34), 0.05));
      t.rgb = mix(t.rgb, BONE, g * (1.0 - smoothstep(0.94, 1.0, l)) * t.a);
    }
    if (uLegend > 0.5) {
      // Return, printed in the plane of the keycap.
      vec2 d = vL - vec2(732.0, 886.6), X = vec2(75.5, 3.15), Y = vec2(6.0, 22.5); float det = X.x * Y.y - X.y * Y.x;
      vec2 q = vec2(d.x * Y.y - d.y * Y.x, X.x * d.y - X.y * d.x) / det / (uHot < 0.0 ? 1.0 : 1.22);
      float elbow = max(abs(q.x - .35) - .092, abs(q.y + .23) - .49);
      float bar = max(abs(q.x - .05) - .39, abs(q.y - .10) - .16);
      float head = max(q.x + .18, abs(q.y - .10) * .58 - q.x - .56);
      float s = min(min(elbow, bar), head), aa = fwidth(s) + 1e-4;
      // Under a hand the whole cap answers.
      t.rgb = mix(t.rgb, RED * t.a, max(uHot, 0.0) * smoothstep(0.62, 0.74, t.g));
      t.rgb = mix(t.rgb, (uHot < 0.0 ? INK : mix(RED, BONE, uHot)) * t.a, (1.0 - clamp(s / aa + 0.5, 0.0, 1.0)) * t.a);
    }
    if (uCut > 0.5) { vec4 c = torn(vC, t.rgb / t.a, uS * uZ); if (c.a < 0.5) discard; t.rgb = c.rgb * t.a; }
    gl_FragColor = t;
  }`

interface Opt { depth: number; cut: boolean; order: number; par: number }
const SPEC: Record<string, Opt> = {
  // Depth 1 falls exactly with the land. Everything else is nearer and leaves sooner, before it can go soft.
  back: { depth: 1, cut: true, order: 20, par: 0 },
  body: { depth: 2.1, cut: true, order: 22, par: -5 },
  keyboard: { depth: 1, cut: true, order: 23, par: 0 },
  key: { depth: 1, cut: true, order: 24, par: 0 },
  'keyboard-front': { depth: 1, cut: true, order: 25, par: 0 },
  impact: { depth: 1.05, cut: false, order: 26, par: 0 },
  hand: { depth: 2.5, cut: false, order: 27, par: -6 },
  'shards-front': { depth: 2.9, cut: false, order: 28, par: -16 },
}
type Uni = Record<string, { value: any }>
export interface Sprite { mesh: THREE.Mesh; u: Uni; rect: THREE.Vector4; opt: Opt; tex: THREE.Texture }

const quad = new THREE.BufferGeometry()
quad.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3])
/** Premultiplied paint over what is there; alpha is left alone, it marks lettering for the cursor layer. */
const PAINT = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor } as const

/** Load a layer and keep only the part that has paint on it; the full canvas would cost 25 MB of memory each. */
async function sprite(src: string, pivot: V2, opt: Opt, half: boolean, flags: { solid?: boolean; legend?: boolean; face?: boolean; picks?: boolean } = {}): Promise<Sprite> {
  const full = await createImageBitmap(await (await fetch(src)).blob())
  const W = full.width, c = new OffscreenCanvas(384, 256), g = c.getContext('2d', { willReadFrequently: true })!
  g.drawImage(full, 0, 0, 384, 256)
  const d = g.getImageData(0, 0, 384, 256).data
  let x0 = 384, y0 = 256, x1 = 0, y1 = 0
  for (let y = 0; y < 256; y++) for (let x = 0; x < 384; x++) if (d[(y * 384 + x) * 4 + 3] > 0) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
  x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(384, x1 + 3); y1 = Math.min(256, y1 + 3)
  const k = W / 384, sx = x0 * k, sy = y0 * k, sw = (x1 - x0) * k, sh = (y1 - y0) * k, z = half ? 0.5 : 1
  let bmp = await createImageBitmap(full, sx, sy, sw, sh, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none', resizeWidth: Math.round(sw * z), resizeHeight: Math.round(sh * z), resizeQuality: 'high' })
  if (flags.picks) {
    const k = new OffscreenCanvas(bmp.width, bmp.height), q = k.getContext('2d')!
    q.drawImage(bmp, 0, 0); bmp.close(); q.scale(z * (3072 / W), z * (3072 / W)); q.translate((-sx * 3072) / W, (-sy * 3072) / W); printKeys(q); printPlay(q)
    bmp = await createImageBitmap(k, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' })
  }
  full.close()
  const tex = onlyOnCard(new THREE.Texture(bmp as unknown as HTMLImageElement))
  tex.flipY = false; tex.premultiplyAlpha = false; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 8; tex.needsUpdate = true
  const s = 1536 / W, rect = new THREE.Vector4(sx * s, sy * s, sw * s, sh * s)
  const u: Uni = {
    ...shared, uTex: { value: tex }, uRect: { value: rect }, uPivot: { value: new THREE.Vector2(pivot[0] * s, pivot[1] * s) }, uOff: { value: new THREE.Vector2() }, uPar: { value: new THREE.Vector2() },
    uLs: { value: new THREE.Vector2(1, 1) }, uLr: { value: 0 }, uDepth: { value: opt.depth }, uCut: { value: opt.cut ? 1 : 0 }, uSolid: { value: flags.solid ? 1 : 0 }, uTexel: { value: new THREE.Vector2(1 / bmp.width, 1 / bmp.height) },
    uLegend: { value: flags.legend ? 1 : 0 }, uFace: { value: flags.face ? 1 : 0 }, uPicks: { value: flags.picks ? 1 : 0 }, uRectK: { value: rect },
  }
  const mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, ...PAINT }))
  mesh.frustumCulled = false; mesh.renderOrder = opt.order
  return { mesh, u, rect, opt, tex }
}

/** Loose splinters in the red and black air, cut in the same three tones, each at its own depth. */
function drift() {
  const r = rng(61), pos: number[] = [], mid: number[] = [], dat: number[] = [], col: number[] = []
  const spots: [number, number, number][] = [[92, 640, 54], [250, 560, 34], [560, 330, 26], [40, 830, 40], [1290, 300, 44], [1330, 560, 30], [1420, 150, 36], [860, 90, 24], [700, 480, 20], [430, 470, 16], [1230, 90, 20], [1400, 420, 22], [180, 760, 20]]
  spots.forEach(([x, y, s], i) => {
    const n = 4, a0 = r() * 6.28, long = r.r(1.9, 3.8), dir = Math.atan2(y - 655, x - 785), pts: V2[] = []
    for (let k = 0; k < n; k++) { const u = [long, 0.25, -long * 0.8, -0.1][k] * r.r(0.85, 1.1) + a0 * 0.03, v = [0.1, 0.62, -0.05, -0.55][k] * r.r(0.8, 1.2); pts.push([(u * Math.cos(dir) - v * Math.sin(dir)) * s * 0.5, (u * Math.sin(dir) + v * Math.cos(dir)) * s * 0.5]) }
    const depth = r.r(1.5, 3.4), seed = r(), fill = i % 4 === 1 ? 1 : i % 3 === 0 ? 2 : 0
    for (const [k, tone] of [[1.0, fill === 2 ? 0 : 2], [0.8, fill]] as [number, number][]) for (let j = 1; j < n - 1; j++) for (const q of [pts[0], pts[j], pts[j + 1]]) { pos.push(q[0] * k, q[1] * k, 0); mid.push(x, y); dat.push(depth, seed); col.push(tone) }
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aM', new THREE.Float32BufferAttribute(mid, 2)); g.setAttribute('aD', new THREE.Float32BufferAttribute(dat, 2)); g.setAttribute('aC', new THREE.Float32BufferAttribute(col, 1))
  const u = { ...shared, uTime: { value: 0 }, uPtr: { value: new THREE.Vector2() }, uFly: { value: 0 }, uIn: { value: 1 } }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide,
    vertexShader: `${PLACE} attribute vec2 aM, aD; attribute float aC; uniform float uTime, uFly, uIn; uniform vec2 uPtr; varying float vC;
      void main() {
        float w = aD.y * 6.28, a = 0.16 * sin(uTime * (0.35 + aD.y * 0.3) + w) + uFly * (aD.y - 0.5) * 2.2; vC = aC;
        // One of them lies where the full stop is; it only appears when the word has gone.
        vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * (abs(aM.x - 92.0) < 1.0 ? uFly : 1.0), out1 = normalize(aM - vec2(728.0, 884.0));
        vec2 c = aM + vec2(sin(uTime * 0.41 + w), cos(uTime * 0.53 + w * 2.0)) * 5.0 * (aD.x - 1.0) + out1 * (uFly * 90.0 * aD.x - (1.0 - uIn) * 700.0 * (1.2 - aD.y * 0.4));
        gl_Position = place(c + p, aD.x, uPtr * -11.0 * (aD.x - 1.0));
      }`,
    fragmentShader: `varying float vC; uniform float uXray; void main() { vec3 c = vC < 0.5 ? vec3(0.0392) : vC < 1.5 ? vec3(0.91, 0.0, 0.11) : vec3(0.957, 0.945, 0.918); gl_FragColor = uXray > 0.5 ? vec4(vec3(0.957, 0.945, 0.918) * step(1.5, vC) * 0.6, 1.0) : vec4(c, 1.0); }`,
  }))
  m.frustumCulled = false; m.renderOrder = 20.1
  return { m, u }
}

const STRIKE_END = STRIKE + 0.0045
const REST = -47
/** He is impatient: two light knocks on Return every few seconds, without going down for real. */
const tap = (t: number) => { const c = ((t % 3.4) + 3.4) % 3.4, k = c < 0.34 ? c / 0.34 : c > 0.4 && c < 0.8 ? (c - 0.4) / 0.4 : 0; return Math.sin(k * Math.PI) ** 1.6 }
function finger(p: number, t: number, knock: number) {
  const idle = mix(REST + Math.sin(t * 1.5) * 2.4, -2, Math.max(tap(t), knock))
  if (p < 0.052) return mix(idle, REST, smooth(span(p, 0.03, 0.052)))
  if (p < 0.069) return mix(REST, -59, smooth(span(p, 0.052, 0.066)))
  if (p < STRIKE_END) return mix(-59, 10, span(p, 0.069, STRIKE_END) ** 2.2)
  return mix(10, 5, smooth(span(p, 0.088, 0.105)))
}

export class Art {
  readonly group = new THREE.Group()
  private s: Record<string, Sprite> = {}
  private bits = drift()
  /** The sentence he typed, and the worlds that stand in it. */ readonly first = new First()
  present!: Sprite
  palm: V2 = [107, 235]
  /** Screen position of the dive's focus, for the lens of the world camera. */
  readonly focus = new THREE.Vector2()
  /** Entrance, 0 to 1 each: burst of the field, man arriving, first knock on the key. */
  readonly intro = { burst: 1, man: 1, knock: 0, bits: 1 }
  hot = false; private warm = 0; private was = 0
  /** Where the visitor's hand was last, and when. */ readonly hand = { x: 0, y: 0, at: -1e9 }
  private look = new THREE.Vector2()
  async load(half: boolean) {
    const first = this.first.load(half)
    // The words on the two sound keys are painted into the picture, so the face has to be there first.
    await document.fonts.load('800 40px Archivo', words.sound + words.silent + words.play).catch(() => {})
    const m = (await (await fetch('/art/manifest.json')).json()) as Manifest
    const names = Object.keys(m.layers)
    const all = await Promise.all(names.map((n) => sprite('/art/' + m.layers[n].src, m.layers[n].pivot, SPEC[n] ?? { ...SPEC.body, order: 20 + m.layers[n].z }, half, { solid: n === 'back', legend: n === 'key', face: n === 'body', picks: n === 'keyboard' || n === 'keyboard-front' })))
    names.forEach((n, i) => { this.s[n] = all[i]; this.group.add(all[i].mesh) })
    this.group.add(this.bits.m, this.first.group, this.first.shards)
    for (const [n, t, r] of [['back', pic.uBack, pic.uBackR], ['keyboard', pic.uKeys, pic.uKeysR], ['keyboard-front', pic.uFront, pic.uFrontR], ['key', pic.uCap, pic.uCapR]] as const) { t.value = this.s[n].tex; r.value.copy(this.s[n].rect) }
    this.present = await sprite('/art/' + m.present.src, m.present.pivot, { depth: 1, cut: false, order: 31, par: 0 }, half)
    await first
    const k = 1536 / m.present.canvas[0]
    this.palm = [m.present.palm[0] * k, m.present.palm[1] * k]
  }
  /** Picture scale for this window: the man fits the height below the menu, the red field covers the rest. */
  static fit(W: number, H: number) {
    // On a short phone he makes room for the sentence. In Turkish his hair may touch DÜNYA as it does on a long one, but his face may not cover it, nor his sleeve his name.
    const top = W / H >= 0.9 ? 54 : english ? Math.max(76, H * 0.095) + Math.min((W - 36) * 0.72, H * 0.34) : W > 600 ? 54 : W * (0.487 + 0.2 * squat(W, H)) + Math.max(0, 390 - W) * 0.5
    const s = Math.min((H - top) / 1004, W / 600)
    const right = W + 12 - 1536 * s, mid = W / 2 - 912 * s
    return { s, x: W / H < 0.9 ? Math.max(right, mid) : right, y: H + (english && W / H < 0.9 ? 3 : 12) - 1024 * s }
  }
  /** Where the red field lies behind him, in picture units: offset and scale. It covers window and picture both. */
  static field(W: number, H: number) {
    const f = Art.fit(W, H), tall = W / H < 0.9
    const x0 = Math.min(0, -f.x / f.s) - 24, x1 = Math.max(1536, (W - f.x) / f.s) + 24, y0 = Math.min(0, -f.y / f.s) - 24, y1 = Math.max(1024, (H - f.y) / f.s) + 24
    // Tall windows see only a strip of the field; it is slid so the calm red sits above his head.
    const k = tall ? 1.42 : Math.max((x1 - x0) / 1536, (y1 - y0) / 1024)
    return { k, x: tall ? 330 : clamp(0, x1 - 1536 * k, x0), y: tall ? y1 - 1024 * k : clamp(0, y1 - 1024 * k, y0) }
  }
  update(p: number, time: number, W: number, H: number, camH: number, h0: number, yaw: number, ptr: THREE.Vector2) {
    const f = Art.fit(W, H), I = this.intro
    const Z = p < DIVE0 ? 1 : Math.max(1, h0 / camH)
    const F0x = f.x + FOCUS[0] * f.s, F0y = f.y + FOCUS[1] * f.s, to = 1 - Z ** -1.35
    this.focus.set(mix(F0x, W / 2, to), mix(F0y, H / 2, to))
    pic.uD.value = p < STRIKE + 0.002 ? 0 : 2600 * (1 - (1 - span(p, STRIKE + 0.002, 0.121)) ** 1.9)
    // The gash stays a gash while the picture is read; then its ink runs out between the rising blocks.
    pic.uOpen.value = p < 0.118 ? mix(4, 9, span(p, STRIKE, 0.118)) : p < 0.196 ? mix(9, 11.5, smooth(span(p, 0.118, DIVE0))) : 11.5 + 500 * span(p, 0.196, 0.246) ** 3
    pic.uPaint.value = smooth(span(p, 0.186, 0.225))
    const hand = finger(p, time, I.knock) + (p < 0.052 ? this.warm * 22 * (1 - Math.max(tap(time), I.knock)) * (1 - smooth(span(p, 0.03, 0.052))) : 0)
    pic.uCapY.value = clamp(hand, 0, 9.5)
    shared.uView.value.set(W, H); shared.uFs.value.copy(this.focus); shared.uS.value = f.s; shared.uZ.value = Z
    shared.uRot.value = ((yaw - YAW0) * Math.PI) / 180
    // Red field: covers window and picture both, wherever the man had to be placed.
    const b = this.s.back, pv = b.u.uPivot.value as THREE.Vector2
    {
      const { k, x: ox, y: oy } = Art.field(W, H), wx = pv.x * (1 - k), wy = pv.y * (1 - k)
      const punch = 1 + 0.045 * Math.exp(-Math.max(0, p - STRIKE) / 0.012) * (p > STRIKE && p < DIVE0 ? 1 : 0) * (1 - span(p, 0.115, DIVE0))
      b.u.uLs.value.set(k * punch, k * punch); b.u.uOff.value.set(ox - wx, oy - wy)
      pic.uBackT.value.set(ox, oy, k, k)
    }
    this.group.visible = p < 0.2 && Z < 9
    this.sentence(p, time)
    if (!this.group.visible) return
    // From here the land under the camera shows the same picture, to the pixel. The keys stay on the
    // screen only as long as they still have to cover his jacket.
    const flat = p < DIVE0
    for (const n of ['back', 'keyboard', 'key', 'keyboard-front']) this.s[n].mesh.visible = flat || (n !== 'back' && p < 0.163)
    const kick = p > STRIKE_END && p < 0.12 ? Math.exp(-(p - STRIKE_END) / 0.0065) * Math.cos((p - STRIKE_END) / 0.0021) : 0
    shared.uKick.value.set(kick * 5 * f.s, kick * 17 * f.s)
    shared.uBurst.value = I.burst >= 1 ? 9 : I.burst * 1.6
    shared.uGlint.value = -2.2 + 4.4 * span((time + 1.2) % 5.7, 0, 0.75)
    // Red under a hand, and red for everybody at the moment it goes down.
    shared.uHot.value = p >= 0.1 ? -1 : (this.warm > 0.5 || p > 0.066 || (p < 0.03 && Math.max(tap(time), I.knock) > 0.55)) ? 1 : 0 /* once the crack has run it is an ordinary drawn key, as the land below shows it */
    const calm = 1 - smooth(span(p, 0.1, DIVE0))
    for (const k in this.s) this.s[k].u.uPar.value.set(ptr.x * this.s[k].opt.par * calm, ptr.y * this.s[k].opt.par * 0.6 * calm)
    const L = this.s, breath = Math.sin(time * 1.5), rise = (1 - I.man) * 760, on = I.man > 0
    for (const n of ['body', 'hand', 'keyboard', 'keyboard-front', 'key', 'shards-front']) if (!on) L[n].mesh.visible = false; else if (n === 'body' || n === 'hand' || n === 'shards-front') L[n].mesh.visible = true
    L.body.u.uLs.value.set(1, 1 + 0.0035 * breath); L.body.u.uOff.value.set(0, rise + Math.max(0, hand) * 0.35)
    const flex = p < 0.069 ? smooth(span(p, 0.052, 0.066)) : 1 - span(p, 0.069, STRIKE_END)
    L.hand.u.uOff.value.set(flex * 4, hand + rise * 1.12); L.hand.u.uLr.value = p < 0.052 ? 0.006 * breath : -0.035 * flex
    L.key.u.uOff.value.set(0, pic.uCapY.value + clamp(hand + 6, 0, 4) * (p < 0.05 ? 1 : 0) + rise * 0.7)
    for (const n of ['keyboard', 'keyboard-front']) L[n].u.uOff.value.set(0, rise * 0.7)
    const burst = p < STRIKE + 0.001 ? 0 : (0.3 + 0.75 * (1 - (1 - span(p, STRIKE + 0.001, STRIKE + 0.009)) ** 3)) * (1 - smooth(span(p, 0.09, 0.112)))
    // A knock is a small one of the same strokes.
    const spark = p < 0.03 ? 0.2 * smooth(span(Math.max(tap(time), I.knock), 0.5, 0.95)) : 0, hit = Math.max(burst, spark)
    L.impact.mesh.visible = hit > 0.001; L.impact.u.uLs.value.set(hit, hit)
    const fly = 1 - (1 - span(p, STRIKE, 0.12)) ** 3
    L['shards-front'].u.uLs.value.setScalar(0.9 + 0.75 * fly); L['shards-front'].u.uOff.value.set(-20 * fly, 30 * (1 - fly) + Math.sin(time * 0.8) * 5 + rise * 1.6 - 60 * fly)
    L['shards-front'].u.uLr.value = 0.02 * Math.sin(time * 0.6) - 0.08 * fly
    const u = this.bits.u
    u.uTime.value = time; u.uPtr.value.copy(ptr).multiplyScalar(calm); u.uFly.value = fly; u.uIn.value = I.bits
    this.bits.m.visible = I.bits > 0.05
  }
  /** He looks at the keys, the worlds look at whoever is there. */
  private sentence(p: number, time: number) {
    const dt = clamp(time - this.was, 0, 0.1), F = this.first; this.was = time
    // The button is gone as soon as it is pressed; the key must not forget the hand on its way down.
    if (p < 0.012 || p > 0.1) this.warm += ((this.hot ? 1 : 0) - this.warm) * (dt ? 1 - Math.exp(-dt * 14) : 1)
    F.alone = p > 0.02 || this.hot ? 0 : time - this.hand.at > 9000 ? F.alone + dt : clamp(time - this.hand.at, 0, 9e3)
    // Nobody's hand to follow: the eyes go to the key and back.
    const idle = time - this.hand.at > 4, g = F.gone, to = g !== null ? [g, 0.9] : this.hot || p > 0.03 ? [1, 1] : idle ? (time % 7 > 4.2 ? [0.95, 0.95] : [0.25, 0.1]) : [clamp((this.hand.x + 0.45) * 1.3, -1, 1), clamp((this.hand.y + 0.55) * 1.3, -1, 1)]
    const k = dt ? 1 - Math.exp(-dt * 12) : 1; this.look.x += (to[0] - this.look.x) * k; this.look.y += (to[1] - this.look.y) * k
    F.update(p, time, this.look, this.warm, (d) => (p < 0.03 ? Math.max(tap(time - d), this.intro.knock) : 0), shared.uKick.value)
  }
  /** Place the second pose: palm at a screen point, `s` pixels per picture unit. */
  placePresent(W: number, H: number, s: number, x: number, y: number, visible: boolean) {
    const u = this.present.u
    this.present.mesh.visible = visible
    if (!visible) return
    u.uView = { value: new THREE.Vector2(W, H) }; u.uF = { value: new THREE.Vector2(...this.palm) }; u.uFs = { value: new THREE.Vector2(x, y) }; u.uS = { value: s }; u.uZ = { value: 1 }; u.uRot = { value: 0 }; u.uKick = { value: new THREE.Vector2() }
  }
  /** Travel of the two sound keys, 0 to 1 each. */
  get cap(): { value: number } { return shared.uPlay }
  get picks() { return shared.uPick.value }
  xray(on: boolean) { shared.uXray.value = on ? 1 : 0; this.first.ghost(on) }
}
