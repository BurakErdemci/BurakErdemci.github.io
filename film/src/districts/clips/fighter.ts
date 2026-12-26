import * as THREE from 'three'
import { mix, smooth, span } from '../../core/rand'
import { C, SLOW, Z, late, spring, tabletTilt } from './score'
import { BONES, cards, ghost, over } from './stuff'

/**
 * Vorathul fights. Fourteen key drawings, one at a time, each held; between two of them there is no in-between but the
 * smear of the blade. What moves inside a hold is small and stepped, cloak and pipes come late. Every position is a
 * function of p, so the fight runs backwards as it ran forwards. Only his breath takes time, and the dead do not breathe.
 * The drawings: tools/art/vorathul.py, which also prints the boxes below.
 */
export const DRAWINGS = ['rise', 'wind', 'slam', 'cock', 'sweep', 'look', 'arm', 'guard', 'horn', 'last-try', 'knee', 'struck', 'topple', 'down', 'sword', 'arc'] as const
export type Drawing = (typeof DRAWINGS)[number]
/** Which part of its plate the file holds, the point of the plate that stands on the ground, metres per plate pixel. */
const PLATES: Record<Drawing | 'ready', { box: [number, number, number, number]; pin: [number, number]; m: number; /** Where the sword lies: steel does not hang after anything. Shares of the picture. */ steel?: [number, number, number, number] }> = {
  ready: { box: [0, 0, 2848, 1976], pin: [1424, 1936], m: 0.083 },
  rise: { box: [13, 9, 1521, 970], pin: [771, 958], m: 0.158 },
  wind: { box: [10, 2, 1523, 1023], pin: [690, 1008], m: 0.17, steel: [.36, 0, 1, .17] },
  slam: { box: [8, 5, 1015, 1533], pin: [515, 1040], m: 0.15 },
  cock: { box: [12, 8, 1530, 1012], pin: [560, 1000], m: 0.165, steel: [.48, .4, 1, 1] },
  sweep: { box: [27, 9, 1531, 1010], pin: [760, 1000], m: 0.18, steel: [0, .72, 1, .92] },
  look: { box: [19, 4, 1485, 1020], pin: [735, 1000], m: 0.16 },
  arm: { box: [72, 213, 944, 1442], pin: [560, 1430], m: 0.112, steel: [0, .5, .34, 1] },
  guard: { box: [24, 12, 1413, 1009], pin: [960, 1000], m: 0.145, steel: [0, 0, .32, .52] },
  horn: { box: [16, 10, 1522, 1016], pin: [720, 1000], m: 0.145, steel: [0, .5, .46, 1] },
  'last-try': { box: [41, 15, 1504, 1011], pin: [900, 995], m: 0.145, steel: [0, .5, .46, 1] },
  knee: { box: [11, 9, 1521, 994], pin: [760, 950], m: 0.155, steel: [.1, 0, .36, 1] },
  struck: { box: [57, 31, 1467, 948], pin: [775, 930], m: 0.155 },
  topple: { box: [20, 10, 1515, 1018], pin: [780, 1005], m: 0.14 },
  down: { box: [3, 62, 2169, 670], pin: [1060, 640], m: 0.122 },
  sword: { box: [294, 8, 729, 1526], pin: [512, 1320], m: 0.058 },
  arc: { box: [31, 179, 1223, 1253], pin: [200, 1060], m: 0.2 },
}

/** One cut-out that can show any of the drawings. */
class Cel {
  readonly mesh: THREE.Mesh
  readonly u = {
    uMap: { value: null as THREE.Texture | null }, uAt: { value: new THREE.Vector3() }, uSize: { value: new THREE.Vector2(1, 1) }, uPin: { value: new THREE.Vector2() },
    uTurn: { value: 0 }, uScale: { value: new THREE.Vector2(1, 1) }, uLag: { value: new THREE.Vector2() }, uSteel: { value: new THREE.Vector4(2, 2, 2, 2) }, uBreath: { value: 0 }, uWave: { value: 0 }, uTime: { value: 0 },
    /** Below this height of the picture it is in the ground. */ uSunk: { value: 2 }, /** How much of a trail has dried up. */ uDry: { value: 0 }, uInk: { value: 0 }, uXray: ghost,
    /** In front of the road: 1, depth of the board and right edge of the board on the screen, -1 to 1, depth of everything else. */ uFront: { value: new THREE.Vector4() },
  }
  constructor(private maps: Record<string, THREE.Texture>, order: number) {
    const m = new THREE.ShaderMaterial({
      ...over, uniforms: this.u,
      vertexShader: /* glsl */ `varying vec2 v, vN; uniform vec3 uAt; uniform vec2 uSize, uPin, uScale, uLag; uniform vec4 uSteel; uniform float uTurn, uBreath, uWave, uTime;
        void main() {
          v = position.xy; vec2 m = vec2(v.x - uPin.x, uPin.y - v.y) * uSize;
          float far = smoothstep(0.14, 0.5, abs(v.x - uPin.x)), high = clamp(m.y / uSize.y, 0.0, 1.0);
          vec2 out_ = max(uSteel.xy - v, v - uSteel.zw); far *= smoothstep(0.0, 0.1, max(out_.x, out_.y));
          // Helmet, trunk and hands are rigid. Cloak ends and pipes hang after them.
          m += uLag * far * far * (0.35 + 0.65 * high);
          m += uWave * far * vec2(sin(uTime * 1.3 + v.y * 6.0), sin(uTime * 1.7 + v.x * 8.0));
          m.y += uBreath * smoothstep(0.18, 0.62, high);
          m *= uScale; float s = sin(uTurn), c = cos(uTurn); m = vec2(c * m.x - s * m.y, s * m.x + c * m.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(uAt + vec3(-m.x, m.y, 0.0), 1.0); vN = gl_Position.xw;
        }`,
      fragmentShader: /* glsl */ `varying vec2 v, vN; uniform sampler2D uMap; uniform float uSunk, uDry, uInk; uniform vec4 uFront; ${BONES}
        void main() {
          gl_FragDepth = uFront.x < 0.5 ? gl_FragCoord.z : vN.x / vN.y < uFront.z ? uFront.y : uFront.w;
          // The edge of the hole it stands in is broken stone.
          if (v.y > uSunk + 0.006 * abs(fract(v.x * 31.0) - 0.5)) discard;
          vec4 t = texture2D(uMap, v);
          if (uDry > 0.0) {
            // A brush runs dry from its thin end, bristle by bristle.
            float way = atan(v.x - 0.08, 0.95 - v.y) / 1.5708, hair = fract(sin(floor(length((v - vec2(0.1, 0.1)) * vec2(1.0, 0.9)) * 46.0) * 91.7) * 437.5);
            if (1.0 - way < uDry * 1.5 - 0.5 * hair) discard;
          }
          if (t.a < 0.01) discard;
          t.rgb = mix(t.rgb, (t.b > t.g + 0.3 ? vec3(0.91, 0.0, 0.11) : vec3(0.0392)) * t.a, uInk);
          if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a;
          gl_FragColor = t;
        }`,
    })
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 24, 24).translate(0.5, 0.5, 0), m)
    cards.push(m); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; this.mesh.visible = false
  }
  show(n: Drawing | 'ready', x: number, y: number, z: number, o: Partial<Move> = {}) {
    const { box: [x0, y0, x1, y1], pin, m, steel } = PLATES[n], u = this.u, k = o.scale ?? 1
    u.uMap.value = this.maps[n]; u.uSize.value.set((x1 - x0) * m, (y1 - y0) * m); u.uPin.value.set((pin[0] - x0) / (x1 - x0), (pin[1] - y0) / (y1 - y0))
    u.uAt.value.set(...late(x, y + (o.y ?? 0), z + (o.x ?? 0))); u.uTurn.value = o.turn ?? 0; u.uScale.value.set(k * (o.wide ?? 1), k * (o.tall ?? 1)); u.uLag.value.set(...(o.lag ?? [0, 0])); if (steel) u.uSteel.value.set(...steel); else u.uSteel.value.set(2, 2, 2, 2); this.mesh.visible = true
  }
}

/** Metres on his plane (x to the right of the picture), radians anticlockwise. */
interface Move { x: number; y: number; turn: number; scale: number; wide: number; tall: number; lag: [number, number] }
interface Beat { p: number; pose: Drawing | 'ready'; /** `t`: film since this drawing came, `u`: the same as a share of its hold. */ move: (t: number, u: number) => Partial<Move>; /** The blow lands this much later; the steps are counted from there, so contact is never a step late. */ on?: number; /** In front of road and court. */ front?: boolean; sunk?: number; /** Film second here, if it is not the usual one. */ sec?: number }

const [cleave, parry, sweep, wings, horn, stumble, knee, last, stuck, crash] = C.v.blows.map((b) => b.p)
/** A film second in the exchange at the start, and from the hand on. */
const SEC = 0.0085, FAST = 0.015
/** Struck: away at once, back past the place, still. `d` is how long it rings. */
const ring = (t: number, d: number) => { const u = t / d; return u <= 0 ? 0 : u >= 1 ? 0 : Math.cos(u * 11) * (1 - u) ** 2 }
/** Arrives and overshoots. 1 at the start, 0 when it stands. */
const come = (t: number, d: number) => 1 - spring(Math.min(1, t / d))
const fall = (t: number, d: number) => 1 - Math.min(1, t / d) ** 2
export const BEATS: Beat[] = [
  { p: 0, pose: 'ready', move: () => ({}) },
  { p: 1.9231, pose: 'rise', move: (t, u) => ({ y: -9 * come(t, SEC * 0.1) + 5 * u, tall: 0.95 + 0.08 * u, lag: [0, -9 * u] }) },
  // He grows for as long as it takes to be afraid.
  { p: 1.9239, pose: 'wind', move: (t, u) => ({ y: -16 * come(t, SEC * 0.09), scale: 0.97 + 0.055 * u, turn: -0.03 * u, lag: [0, -26 * come(t, SEC * 0.2) + 7 * u] }) },
  { p: 1.9261, pose: 'slam', on: cleave - 1.9261, front: true, sunk: 0.8, move: (t) => {
    const down = cleave - 1.9261, k = fall(t, down), a = t - down
    return { y: 46 * k + 4.5 * ring(a, SEC * 0.2) - (a > parry - cleave ? 0.8 * ring(a - (parry - cleave), SEC * 0.09) : 0), x: 14 * k, turn: 0.1 * k, tall: 1 + 0.12 * k - 0.05 * ring(a, SEC * 0.13), lag: [0, a < 0 ? 30 : 30 * come(a, SEC * 0.26)] }
  } },
  { p: 1.9288, pose: 'rise', move: (t, u) => ({ y: -15 * come(t, SEC * 0.09) + 3 * u, turn: 0.035 * come(t, SEC * 0.09), lag: [0, -18 * come(t, SEC * 0.14)] }) },
  { p: 1.9297, pose: 'cock', front: true, move: (t, u) => ({ x: -34 * come(t, SEC * 0.09) - 14 + 9 * u, y: -3 * u, turn: -0.03 * u, lag: [-24 * come(t, SEC * 0.18), -5 * u] }) },
  { p: 1.9318, pose: 'sweep', on: sweep - 1.9318, front: true, move: (t, u) => {
    const at = sweep - 1.9318, k = fall(t, at), a = t - at
    return { x: 70 * k - 13 * smooth(span(a, 0, SEC * 0.25)) + 3 * ring(a, SEC * 0.14), y: -21 - 3 * u, scale: 1.04, lag: [a < 0 ? 24 : 24 * come(a, SEC * 0.3), 0] }
  } },
  { p: 1.9344, pose: 'look', move: (t) => { const torn = span(t + 1.9344, ...C.v.tear); return { y: -11 * come(t, FAST * 0.09) + 2.6 * smooth(torn) + 1.1 * Math.sin(torn * 44) * (1 - torn) * Math.min(1, torn * 9), turn: -0.022 * smooth(torn), lag: [0, -13 * come(t, FAST * 0.15)] } } },
  // Smaller, in three jerks, like something being typed over.
  { p: 1.9429, pose: 'arm', move: (t) => ({ y: 6 * come(t, FAST * 0.07), scale: [1.2, 1.11, 1.02, 0.93][Math.min(3, Math.floor(t / 0.001))], lag: [0, 10 * come(t, FAST * 0.12)] }) },
  { p: wings, pose: 'guard', move: (t, u) => ({ x: 6 + 17 * (1 - fall(t - 0.0008, FAST * 0.09)) * (t > 0.0008 ? 1 : 0) - 9 * u, y: 5 * ring(t - 0.0008, FAST * 0.2), turn: -0.05 * ring(t - 0.0008, FAST * 0.24) - 0.02, lag: [-34 * come(t, FAST * 0.24), 8 * come(t, FAST * 0.2)] }) },
  { p: horn, pose: 'horn', move: (t, u) => ({ x: 12 - 24 * (t > 0.0008 ? 1 - fall(t - 0.0008, FAST * 0.08) : 0) + 18 * u, y: -5 * u, turn: 0.075 * (t > 0.0008 ? 1 - come(t - 0.0008, FAST * 0.13) : 0) - 0.03 * u, lag: [30 * come(t, FAST * 0.2), 0] }) },
  { p: 1.9558, pose: 'last-try', on: stumble - 1.9558, front: true, move: (t) => { const on = stumble - 1.9558, k = 1 - Math.min(1, t / on), a = Math.max(0, t - on); return { x: 44 + 24 * k * k - 6 * span(a, 0, 0.0036), y: 5 * Math.abs(Math.sin(k * 6)) - 7 * smooth(span(a, 0.0008, 0.0036)), turn: -0.06 * k + 0.07 * smooth(span(a, 0.0006, 0.0036)), lag: [18 * k + 10 * come(a, FAST * 0.12), 0] } } },
  { p: knee, pose: 'knee', on: 0.0016, front: true, move: (t, u) => { const d = 0.0011, k = t < 0.0005 ? 1 : fall(t - 0.0005, d), a = t - 0.0005 - d; return { x: 14, y: 24 * k + 5 * ring(a, FAST * 0.2) - 2 * u, turn: 0.055 * k - 0.02 * ring(a, FAST * 0.2), tall: 1 - 0.06 * ring(a, FAST * 0.14), lag: [0, a < 0 ? 26 : 26 * come(a, FAST * 0.2)] } } },
  // Struck, still; thrown open; and then he stands there. Toward the end the weight goes over to the side he will fall to.
  { p: last, pose: 'struck', sec: SLOW, move: (t, u) => { const a = t - SLOW * 0.1; return { y: 2 + 12 * (a > 0 ? 1 - come(a, SLOW * 0.16) : 0) - 5 * smooth(span(u, 0.55, 1)), x: 7 * span(u, 0.6, 1) ** 2, turn: 0.022 * smooth(span(u, 0.12, 0.55)) - 0.075 * span(u, 0.6, 1) ** 2, scale: 1.02, lag: [0, a < 0 ? 16 : 16 * come(a, SLOW * 0.3)] } } },
  // Both of these are printed the other way round: he falls away from the board, and his helmet comes to lie in the open.
  { p: 1.9709, pose: 'topple', sec: SLOW, front: true, move: (_, u) => { const k = u ** 2.6; return { wide: -1, x: 26 * k - 4, y: 20 - 34 * k, turn: 0.42 - 0.74 * k, lag: [-16 * k, 14 * k] } } },
  { p: crash, pose: 'down', front: true, move: (t) => ({ wide: -1, x: 18, y: -9 + 7 * Math.max(0, ring(t, FAST * 0.22)), tall: 1 - 0.09 * ring(t, FAST * 0.15), lag: [0, 13 * come(t, FAST * 0.2)] }) },
]

/** While the board folds back it needs more room in front of him; flat on the ground he may step on it. */
const folding = (p: number) => { const a = tabletTilt(p); return a > 0.02 && a < 1.45 }

export class Fighter {
  readonly group = new THREE.Group()
  private body: Cel; private blade: Cel; private trail: Cel
  constructor(readonly maps: Record<string, THREE.Texture>) {
    this.body = new Cel(maps, 5); this.blade = new Cel(maps, 5.5); this.trail = new Cel(maps, 5.48)
    this.group.add(this.body.mesh, this.blade.mesh, this.trail.mesh)
  }
  /** `rest`: 0 in the arena, 1 when he is a line of hills on the horizon. */
  update(p: number, time: number, cam: THREE.PerspectiveCamera, tall: boolean, rest: number, day: boolean) {
    this.group.visible = p >= C.v.out[1]
    if (!this.group.visible) return
    let i = BEATS.length - 1
    while (p < BEATS[i].p) i--
    const b = BEATS[i], end = BEATS[i + 1]?.p ?? C.fall[0], tick = (b.sec ?? (p < C.v.grip[0] ? SEC : FAST)) / 16
    // Drawn on twos: inside a hold he moves in steps of the film, not of the screen.
    const t = Math.min(end, p) - b.p, from = b.on && t >= b.on - 1e-7 ? b.on : 0, s = from + Math.floor((t - from) / tick + 1e-4) * tick, c = this.body, u = c.u
    c.show(b.pose, mix(1530, 2720, rest), mix(-5, -150, rest), Z, b.move(s, s / (end - b.p)))
    u.uScale.value.multiplyScalar(mix(1, 4.6, rest))
    const alive = p < last ? 1 : 0, beat = Math.floor(time * 8) / 8
    u.uTime.value = beat; u.uBreath.value = alive * 1.5 * (Math.sin(beat * 1.75) + 0.3 * Math.sin(beat * 3.2)); u.uWave.value = alive * 1.3
    u.uSunk.value = b.sunk && p >= cleave ? b.sunk : 2; u.uInk.value = day ? 1 : 0; c.mesh.renderOrder = b.front ? 5.5 : 5
    this.near(c, p, !!b.front, cam, tall)

    // The smear: there for the drawing of the blow, dry two drawings later.
    const cut = p < 1.929 ? { from: 1.9261, hit: cleave, x: 1530, y: -25, z: 4, k: 0.96, turn: 0.92, flat: 1.12 } : p < 1.94 ? { from: 1.9318, hit: sweep, x: 1530, y: -10, z: -70, k: 1.18, turn: 0.03, flat: 0.44 } : { from: 1.9562, hit: stumble, x: 1530, y: 0, z: -34, k: 0.6, turn: 0.2, flat: 0.8 }
    const live = p >= cut.from && p < cut.hit + SEC * 0.12; this.trail.mesh.visible = live
    if (live) { this.trail.show('arc', cut.x, cut.y, Z + cut.z, { scale: cut.k, tall: cut.flat, turn: cut.turn }); this.trail.u.uDry.value = 0.02 + span(p, cut.hit - SEC * 0.02, cut.hit + SEC * 0.12); this.near(this.trail, p, true, cam, tall) }

    // The sword leaves him before he falls, and stays standing where it came down.
    const up = p >= last && p < 2.0085; this.blade.mesh.visible = up
    if (up) {
      const k = span(p, last + SLOW * 0.08, stuck), a = p - stuck, h = 4 * k * (1 - k)
      this.blade.show('sword', mix(1522, 1428, k), mix(96, 0, k * k) + 46 * h, Z + mix(-52, -21, k), { turn: k < 1 ? 2.4 + k * (Math.PI * 4 - 2.4 - 0.12) : -0.12 + 0.1 * ring(a, SLOW * 0.55) })
      // The ground takes it before the next picture.
      const deep = 100 * smooth(span(p, 1.9995, 2.0085)); this.blade.u.uAt.value.y -= deep; this.blade.u.uSunk.value = k < 1 ? 2 : 0.865 - deep / this.blade.u.uSize.value.y; this.blade.u.uInk.value = day ? 1 : 0; this.near(this.blade, p, k < 1, cam, tall)
    }
  }
  private v = new THREE.Vector3()
  /** A lunge comes past the road's edge, but never over the board with the words. */
  private near(c: Cel, p: number, on: boolean, cam: THREE.PerspectiveCamera, tall: boolean) {
    const at = (x: number, y: number, z: number) => this.v.set(...late(x, y, z)).project(cam), f = c.u.uFront.value
    if (!on) { f.set(0, 0, 0, 0); return }
    f.set(1, at(folding(p) ? 1448 : 1421, 10, Z).z * 0.5 + 0.5, tall ? -9 : at(1412, 1, Z - 29).x, at(1345, 10, Z).z * 0.5 + 0.5)
  }
}
