import * as THREE from 'three'
import { toWorld } from '../../world/site'
import { BONES, ghost, over } from './stuff'
import { GIRL, Z } from './score'
import { Figure, type Cue, cueAt, gather, land, rest, step12, type Swing } from './acts'

/**
 * What she does while the visitor reads. Seconds of the song, 59.25 to 86.7, then round again: blows on the drums, open
 * mouths on the words, and where the band drops out she stops dead. The one stamp the whole clip waits for is at 77.72:
 * the band is silent from 76.97, she hangs on one leg for as long, and both come down together.
 */
const SONG = { from: 59.25, length: 27.453 }
const HOLDS: Cue[] = [
  [59.25, 'stand'], [60.306, 'hunch'], [61.357, 'scream'], [62.408, 'hunch'], [62.758, 'lean'], [63.809, 'scream'], [64.51, 'hunch'], [64.86, 'stand'],
  [65.561, 'snap'], [66.608, 'hunch'], [66.955, 'scream'], [68.691, 'hunch'], [69.386, 'raise'], [69.733, 'stomp'], [70.427, 'hunch'], [70.775, 'scream'],
  [72.163, 'lean'], [73.205, 'hunch'], [73.552, 'scream'], [74.594, 'stand'], [75.288, 'snap'], [76.677, 'hunch'], [76.97, 'raise'], [77.719, 'stomp'],
  [78.413, 'lean'], [79.455, 'hunch'], [79.802, 'scream'], [80.843, 'stand'], [81.538, 'snap'], [82.922, 'hunch'], [83.266, 'raise'], [83.61, 'stomp'], [84.299, 'hunch'], [84.643, 'scream'], [86.019, 'hunch'], [86.363, 'lean'],
]
/** Syllables inside the long screams: there are two drawings of it, and each word tears her from one into the other. */
const WORDS = [61.707, 62.058, 64.159, 67.303, 67.66, 67.997, 68.344, 71.08, 71.32, 71.56, 71.82, 73.899, 74.247, 80.149, 80.496, 84.987, 85.331, 85.675]
const CUES: Cue[] = HOLDS.flatMap(([t, n], i): Cue[] => n !== 'scream' ? [[t, n]] : [[t, n], ...WORDS.filter((w) => w > t + .1 && w < HOLDS[i + 1][0] - .1).map((w, k): Cue => [w, k % 2 ? 'scream' : 'cry'])])
/** Where her head is in her first picture, metres over the road. */
const STAND = new THREE.Vector2(-1, 82)
export const RAGE = ['hunch', 'scream', 'cry', 'lean', 'raise', 'stomp', 'snap'] as const
/** How she fills a hold: breath (metres, times a second), a scream that shakes her, claws that open and close, hair in the wind of it. */
const still = { breath: 0, rate: 1, shake: 0, claw: 0, flutter: 0 }
const TEMPER: Record<string, typeof still> = {
  hunch: { breath: 1.9, rate: 1.45, shake: .25, claw: .12, flutter: .25 },
  scream: { breath: .5, rate: 2.9, shake: 1, claw: .08, flutter: .7 }, cry: { breath: .5, rate: 2.9, shake: 1, claw: .08, flutter: .7 },
  lean: { breath: .7, rate: 2.9, shake: .8, claw: .12, flutter: .6 },
  raise: { breath: 0, rate: 2, shake: .5, claw: .1, flutter: .3 },
  stomp: { breath: 1.4, rate: 1.45, shake: 0, claw: .05, flutter: .5 },
  // Nothing at all: that is the point of her.
  snap: still,
}
/** Seconds since the last stamp, or since a whole song ago. The road, the people on it and the letters read it. */
export function stamped(second: number | null) {
  if (second === null) return 99
  let last = 99; for (const [t, n] of HOLDS) if (n === 'stomp') { const d = (((second - t) % SONG.length) + SONG.length) % SONG.length; last = Math.min(last, d) }
  return last
}
/** How far the ground is off its place, -1 to 1, in the drawings after a stamp. */
export const quake = (since: number) => [1, -.7, .45, -.25, .1][Math.floor(since * 12)] ?? 0

/** Ink thrown up round the shoe: three drawings, each with its own spikes, then nothing. */
function burst() {
  const u = { uAge: { value: 9 }, uXray: ghost }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(74, 40).translate(0, 17, 0), new THREE.ShaderMaterial({
    // Over the people whom it throws up, under her.
    ...over, depthTest: false, uniforms: u, vertexShader: `varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 q; uniform float uAge; ${BONES} float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        float n = floor(uAge), a = atan(q.y * 1.5, q.x) / 3.14159 * 15.0, i = floor(a), f = abs(fract(a) - 0.5) * 2.0, k = h(i + n * 31.0), r = length(q * vec2(0.62, 1.0)), R = (9.0 + 17.0 * k) * (0.78 + 0.28 * n) * (1.0 - 0.8 * f), r0 = 4.5 * n + 3.0 * h(i + 7.0);
        if (q.y < -2.0 || n > 2.5 || r > R || r < r0) discard;
        vec3 c = r > R - 0.75 - 0.5 * f ? vec3(0.0392) : k > 0.62 ? vec3(0.0392) : vec3(0.957, 0.945, 0.918);
        gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0);
      }`,
  }))
  m.frustumCulled = false; m.visible = false; m.renderOrder = 4.9; return { m, u }
}

export class Rage {
  readonly figure; readonly ink = burst()
  /** For her first picture, which lives in wrong.ts: it takes the same blow when she comes back to it. */
  first: Swing = rest()
  constructor(textures: Record<string, THREE.Texture>) {
    this.figure = new Figure(textures, 5); this.figure.place(toWorld(GIRL.x, .4, Z))
    const [x, y, z] = toWorld(GIRL.x - 1, .4, Z); this.ink.m.position.set(x + 27, y, z); this.figure.group.add(this.ink.m)
  }
  /** True while she is in one of the drawings; false: her first picture stands. */
  update(open: boolean, second: number, time: number): boolean {
    const f = this.figure; this.ink.m.visible = false; if (!open) { f.hide(); this.first = rest(); return false }
    const c = cueAt(CUES, second, SONG.from, SONG.length), { from, age } = f.put(c.name, time, c.age), here = Figure.head(c.name, STAND), was = Figure.head(from, STAND), next = Figure.head(c.next, STAND), t = step12(age), n = Math.round(t * 12)
    const s = land(t, was.x - here.x, was.y - here.y, c.name === 'snap' ? .5 : 1), q = TEMPER[c.name]
    if (c.name !== 'snap') gather(c.left, next.x - here.x, s)
    if (!q) { this.first = s; return false }
    const jit = (k: number) => (Math.sin(n * 12.9898 + k * 78.233) * 43758.5453) % 1, grown = Math.min(1, age * 3), chest = Math.max(0, Math.sin(t * q.rate * 6.283)) * q.breath * grown
    s.skew += jit(1) * .0065 * q.shake * grown; s.head += jit(2) * .032 * q.shake * grown; s.lift += Math.abs(jit(3)) * .25 * q.shake * grown
    s.claw += q.claw * Math.sin(t * q.rate * 4.1 + 1) * grown; s.flutter = q.flutter * grown; s.phase = n * 1.9
    // The neck gives twice more, a little, long after everything has stopped.
    if (c.name === 'snap') s.head -= (age > .58 ? .07 : 0) + (age > .98 ? .08 : 0)
    if (c.name === 'raise') s.lift += n < 2 ? .8 : 0
    if (c.name === 'stomp') { s.squash *= [.9, 1.05, .985][n] ?? 1; this.ink.m.visible = n < 3; this.ink.u.uAge.value = n }
    f.move(s, chest); return true
  }
}

/** In the sweet city she greets once, with her whole weight: down, from one foot to the other and back, a last small bounce. Seconds since they met. */
const HELLO: Cue[] = [[0, 'stand'], [.7, 'dip'], [.95, 'wave'], [1.45, 'wave2'], [1.95, 'wave'], [2.45, 'dip'], [2.7, 'stand']]
export const SWEET = ['dip', 'wave', 'wave2'] as const
export class Hello {
  readonly figure
  first: Swing = rest()
  constructor(textures: Record<string, THREE.Texture>) { this.figure = new Figure(textures, 5); this.figure.place(toWorld(GIRL.x, .4, Z)) }
  update(open: boolean, met: number, time: number): boolean {
    const f = this.figure; if (!open || met <= 0 || met > 3.6) { f.hide(); this.first = rest(); return false }
    const c = cueAt(HELLO, met, 0, 1e3), { from, age } = f.put(c.name, time, c.age), here = Figure.head(c.name, STAND), was = Figure.head(from, STAND), next = Figure.head(c.next, STAND), t = step12(age), n = Math.round(t * 12)
    const s = gather(c.left, next.x - here.x, land(t, was.x - here.x, was.y - here.y, .55))
    if (c.name === 'stand') { this.first = s; return false }
    if (c.name !== 'dip') { s.claw += [.1, .16, -.02, -.12, .06, .1][n % 6]; s.lift += [.9, .3][n] ?? 0 }
    f.move(s); return true
  }
}
