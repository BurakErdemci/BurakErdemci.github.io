import * as THREE from 'three'
import { clamp } from '../../core/rand'
import book from './poses.json'
import { LAW } from '../../core/law'
import { BONES, ghost, over } from './stuff'

/**
 * Figures in whole drawings. A pose is held, and changed on the blow: before it the old drawing gathers itself, after it
 * the new one lands past its place and comes back. Only what hangs on her is late: hair, cuffs, strings, claws.
 * Drawings, their edge and the numbers come from tools/art/poses.py.
 */
type Capsule = readonly number[]
interface Sheet { size: number[]; foot: number[]; x: number; px: number; neck: number[]; left?: number[]; right?: number[]; head: number[]; hair: Capsule[]; hands: Capsule[]; strings: Capsule[]; /** The piece of the shell on her face: glass, it turns with the skull and never bends. */ glass?: number[][] }
export type PoseName = keyof typeof book
/** [second, drawing]; anything that is not in the book is the figure's own first picture. */
export type Cue = readonly [number, string]
const sheet = (n: string) => (book as unknown as Record<string, Sheet>)[n] as Sheet | undefined

/** One value per blow: how far the body is thrown and squeezed, and where the loose ends still are. Metres and radians. */
export interface Swing { skew: number; squash: number; lift: number; hx: number; hy: number; head: number; claw: number; flutter: number; phase: number }
export const rest = (): Swing => ({ skew: 0, squash: 1, lift: 0, hx: 0, hy: 0, head: 0, claw: 0, flutter: 0, phase: 0 })

/** Drawn on twos: twelve pictures a second, counted from the blow, so that the blow itself is never late. */
const FPS = 12
export const step12 = (t: number) => Math.floor(t * FPS + 1e-4) / FPS
/** From the old drawing (dx, dy: where its head was, seen from the new one) into the new one. `hard` 0..1. */
export function land(age: number, dx: number, dy: number, hard: number, s = rest()): Swing {
  const n = Math.round(age * FPS), over_ = [1, -.5, .22, -.08][n] ?? 0, d = Math.exp(-age * 4.6)
  s.skew += clamp(-dx * .0042, -.055, .055) * over_ * hard; s.squash *= 1 + clamp(-dy * .0024, -.075, .075) * over_ * hard
  s.hx += clamp(dx * .16, -2.6, 2.6) * d * Math.cos(age * 9.5); s.hy += clamp(dy * .13, -2.6, 2.6) * d * Math.cos(age * 8.2)
  s.head += clamp(dx * .006, -.13, .13) * ([.8, -.5, .2][n] ?? 0) * hard
  s.claw += ([-.16, .1, -.04][n] ?? 0) * hard
  return s
}
/** The two pictures before a blow: she sinks and leans away from where she is going. */
export function gather(left: number, dx: number, s: Swing) {
  const n = Math.ceil(left * FPS - 1e-4); if (n < 1 || n > 2) return s
  const k = n === 1 ? 1 : .5; s.squash *= 1 - .035 * k; s.skew += clamp(dx * .0011, -.03, .03) * k; s.claw += .1 * k
  return s
}

const capsule = (x: number, y: number, c: Capsule) => {
  const dx = c[2] - c[0], dy = c[3] - c[1], t = clamp(((x - c[0]) * dx + (y - c[1]) * dy) / (dx * dx + dy * dy || 1)), d = Math.hypot(x - c[0] - dx * t, y - c[1] - dy * t) / c[4], u = clamp(1.5 - 1.5 * d)
  return u * u * (3 - 2 * u)
}
const most = (x: number, y: number, list: Capsule[]) => list.reduce((m, c) => Math.max(m, capsule(x, y, c)), 0)

/** Distance to a closed outline, 0 inside. */
const away = (x: number, y: number, o: number[][]) => {
  let inside = false, d = 1e9
  o.forEach((a, i) => { const b = o[(i + 1) % o.length]; const u = b[0] - a[0], v = b[1] - a[1], t = clamp(((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v)); d = Math.min(d, Math.hypot(x - a[0] - u * t, y - a[1] - v * t)); if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside })
  return inside ? 0 : d
}

export class Figure {
  readonly meshes: Record<string, THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>> = {}
  readonly group = new THREE.Group()
  private share
  private shown = ''; private from = ''; private since = 0
  constructor(textures: Record<string, THREE.Texture>, order: number) {
    this.share = {
      uAt: { value: new THREE.Vector3() }, uScale: { value: 1 }, uBody: { value: new THREE.Vector4(0, 1, 0, 0) }, uLoose: { value: new THREE.Vector4() }, uClaw: { value: new THREE.Vector2() },
      uFloor: { value: -1e5 }, uXray: ghost, uCalm: LAW.uCalm,
    }
    for (const [name, map] of Object.entries(textures)) {
      const s = sheet(name)!, [w, h] = s.size, k = 1 / s.px, g = new THREE.PlaneGeometry(1, 1, 40, 56).translate(.5, .5, 0), at = g.getAttribute('position'), a = new Float32Array(at.count * 4), head = new Float32Array(at.count)
      for (let i = 0; i < at.count; i++) {
        const x = at.getX(i) * w, y = (1 - at.getY(i)) * h
        a.set([most(x, y, s.hair), s.hands[0] ? capsule(x, y, s.hands[0]) : 0, s.hands[1] ? capsule(x, y, s.hands[1]) : 0, most(x, y, s.strings)], i * 4)
        // The skull turns as one piece; the turn dies away inside the collar.
        head[i] = 1 - clamp((Math.hypot(x - s.head[0], y - s.head[1]) / s.head[2] - 1) / .55); head[i] = Math.max(head[i], a[i * 4])
        if (s.glass) { const k = clamp(away(x, y, s.glass) / 45 - .55); a[i * 4] *= k; head[i] = Math.max(head[i], 1 - k) }
      }
      g.setAttribute('aW', new THREE.BufferAttribute(a, 4)); g.setAttribute('aHead', new THREE.BufferAttribute(head, 1))
      const v = (q: number[] | undefined) => ({ value: q ? new THREE.Vector2((q[0] - s.foot[0]) * k + s.x, (s.foot[1] - q[1]) * k) : new THREE.Vector2() })
      const m = (this.meshes[name] = new THREE.Mesh(g, new THREE.ShaderMaterial({
        ...over, uniforms: { ...this.share, uMap: { value: map }, uSize: { value: new THREE.Vector2(w * k, h * k) }, uFoot: { value: new THREE.Vector2(s.foot[0] * k - s.x, s.foot[1] * k) }, uNeck: v(s.neck), uL: v(s.left), uR: v(s.right) },
        vertexShader: /* glsl */ `attribute vec4 aW; attribute float aHead; varying vec2 vUv; varying float vY; uniform vec3 uAt; uniform vec2 uSize, uFoot, uNeck, uL, uR, uClaw; uniform vec4 uBody, uLoose; uniform float uScale;
          vec2 turn(vec2 p, vec2 c, float a) { float s = sin(a), k = cos(a); p -= c; return c + vec2(k * p.x + s * p.y, k * p.y - s * p.x); }
          void main() {
            vUv = vec2(position.x, 1.0 - position.y); vec2 m = vec2(vUv.x * uSize.x - uFoot.x, uFoot.y - vUv.y * uSize.y);
            m = turn(m, uNeck, uBody.w * aHead);
            m += aW.x * (uLoose.xy + uLoose.z * vec2(sin(uLoose.w + m.y * 0.31), cos(uLoose.w * 1.4 + m.x * 0.27)));
            m = turn(m, uL, uClaw.x * aW.y); m = turn(m, uR, -uClaw.x * aW.z);
            m += aW.w * vec2(uLoose.x * 0.55 + uLoose.z * sin(uLoose.w), uLoose.y * 0.25);
            float h = max(m.y, 0.0), up = smoothstep(4.0, 34.0, h);
            m.y += uClaw.y * smoothstep(0.42, 0.7, h / uNeck.y); // the chest
            m.x += uBody.x * h * up; m.x = mix(m.x, m.x / sqrt(uBody.y), up); m.y = m.y > 0.0 ? m.y * uBody.y : m.y; m.y += uBody.z;
            m *= uScale; vec3 w = uAt + vec3(-m.x, m.y, 0.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
          }`,
        fragmentShader: /* glsl */ `varying vec2 vUv; varying float vY; uniform sampler2D uMap; uniform float uFloor; uniform vec4 uCalm; ${BONES}
          void main() {
            if (vY < uFloor) discard;
            vec4 t = texture2D(uMap, vUv);
            if (t.a < 0.01) discard;
            t.rgb *= 1. - .94 * uCalm.w;
            if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a;
            gl_FragColor = t;
          }`,
      })))
      m.frustumCulled = false; m.renderOrder = order; m.visible = false; this.group.add(m)
    }
  }
  xray(on: boolean) { for (const m of Object.values(this.meshes)) m.material.blendDstAlpha = on ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor }
  /** Where the head of a drawing is, metres from the point it stands on. */
  static head(n: string, first = new THREE.Vector2()) { const s = sheet(n); return s ? new THREE.Vector2((s.head[0] - s.foot[0]) / s.px + s.x, (s.foot[1] - s.head[1]) / s.px) : first }
  /** Seconds since this drawing was put up, by the clock: whoever comes in the middle of a hold sees it land all the same. */
  put(name: string, time: number, age: number) {
    if (name !== this.shown) { this.from = this.shown || name; this.shown = name; this.since = time - Math.min(age, 1 / FPS) }
    for (const [n, m] of Object.entries(this.meshes)) m.visible = n === name
    return { from: this.from, age: Math.min(age, time - this.since) }
  }
  hide() { if (!this.shown) return; this.shown = this.from = ''; for (const m of Object.values(this.meshes)) m.visible = false }
  place(at: THREE.Vector3 | readonly [number, number, number], scale = 1, floor = -1e5) { const [x, y, z] = at instanceof THREE.Vector3 ? at.toArray() : at; this.share.uAt.value.set(x, y, z); this.share.uScale.value = scale; this.share.uFloor.value = floor }
  move(s: Swing, chest = 0) { const u = this.share; u.uBody.value.set(s.skew, s.squash, s.lift, s.head); u.uLoose.value.set(s.hx, s.hy, s.flutter, s.phase); u.uClaw.value.set(s.claw, chest) }
}
/** The cue that runs at t, the one before it and the one after it; the list goes round after `length` seconds. */
export function cueAt(list: readonly Cue[], t: number, from: number, length: number) {
  const u = from + ((((t - from) % length) + length) % length); let i = list.length - 1
  while (i > 0 && list[i][0] > u) i--
  const next = list[(i + 1) % list.length], end = i + 1 < list.length ? next[0] : from + length
  return { name: list[i][1], age: u - list[i][0], left: end - u, next: next[1], t: u }
}
