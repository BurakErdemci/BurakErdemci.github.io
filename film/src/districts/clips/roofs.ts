import * as THREE from 'three'
import { clamp, mix, smooth, span } from '../../core/rand'
import { Figure, cueAt, gather, land, rest, step12 } from './acts'
import { BLUE, ORANGE, ROUND } from './fight'
import { C, LATER, MERGE, cruise, late, shove, Z } from './score'
import { M, type Mat } from '../../core/kit'
import { STAGE, make } from './sets'
import { Card, cutout } from './stuff'
export { BLOWS, lastBlow, type Blow } from './fight'

/** The drawings each of them fights in. A mouth is part of a drawing: it changes with the pose and never by itself. */
export const FIGHT = { blue: { lunge: 'b-lunge', kick: 'b-kick', whip: 'b-whip', recoil: 'b-recoil', high: 'b-high', stand: 'b-stand' }, orange: { lunge: 'o-lunge', raise: 'o-raise', whip: 'o-whip', recoil: 'o-recoil', roar: 'o-roar', stand: 'o-base' } } as const
const BOOK: Record<string, string>[] = [FIGHT.blue, FIGHT.orange]
/**
 * In a wide window the near roofs hid their boots and they looked pasted on. So each has a deck of black flight cases on the front of
 * the near houses, at the height of the eaves: both soles stand on its edge and are seen to leave it. A tall window sees the roofs whole.
 */
const DECK = { x: 888.6, y: 18.5, z0: 11.5, z1: 36 }
export const decks = () => make('decks', (k) => {
  const { x, y, z0, z1 } = DECK, slab: Mat = { ...M.ink, top: 'ink', lit: 'ink', mid: 'ink', dark: 'ink', under: 'ink', edge: 'g3', w: .2 }, steel: Mat = { ...M.steel, dark: 'ink', lit: 'ink', mid: 'ink', edge: 'g3', w: .1 }
  for (const s of [-1, 1]) {
    k.box(x, y - 1.3, s < 0 ? Z - z1 : Z + z0, 6, 1.3, z1 - z0, slab, { w: .13 })
    // Seams of the cases; brackets back to the wall of the house.
    for (let q = z0 + 3.4; q < z1; q += 3.4) k.beam([x - .06, y - 1.2, Z + s * q], [x - .06, y - .1, Z + s * q], .09, { ...M.ink, dark: 'g3', lit: 'g3', mid: 'g3', edge: 'g3' })
    for (let q = z0 + .8; q < z1; q += 6.8) k.beam([x + .4, y - 1.3, Z + s * q], [x + 5, y - 6, Z + s * q], .3, steel, { edges: true })
  }
})
/** [breath, times a second, shaking, hair in the wind] */
const TEMPER: Record<string, readonly [number, number, number, number]> = { lunge: [.5, 3, .8, .5], kick: [0, 1, .45, .5], whip: [.6, 1.5, .3, 1], recoil: [.8, 1.5, .3, .45], high: [.5, 1.5, 0, .35], raise: [0, 1, .5, .4], roar: [.6, 3, 1, .7], stand: [.9, .75, 0, .3] }

/** Where the lens stands while the two fight, along the road. */
const REST = cruise(1.6955).x - LATER.x - 38
export class Roofs {
  private pair; private fighters
  private started: number | null = null
  private hushed: { time: number; song: number } | null = null
  /** Where the fight is now, for `lastBlow`: the second of the song, heard or counted. */
  second = ROUND.from
  /** Set it and the fight stops: the blow hangs in the air for a quarter of a second, then both sink into their first picture and only breathe. Half a second in all. */
  quiet = false
  constructor(group: THREE.Group, blue: THREE.Texture, orange: THREE.Texture, poses: Record<string, THREE.Texture>) {
    poses = { ...poses, 'o-base': orange }
    this.pair = [blue, orange].map((texture, i) => {
      const c = new Card(texture, 72, 5, { seg: 48, actor: true })
      group.add(c.mesh)
      c.u.uMouth.value.set(i ? .498 : .59, i ? .164 : .146)
      return c
    })
    this.fighters = BOOK.map((book) => { const f = new Figure(Object.fromEntries(Object.values(book).map((n) => [n, poses[n]])), 5); group.add(f.group); return f })
  }
  /** One drawing stands for all: they share a program, which has to be ready before the first blow. */
  get warm() { return Object.values(this.fighters[0].meshes).slice(0, 1) }
  xray(on: boolean) { for (const f of this.fighters) f.xray(on) }
  update(p: number, time: number, second: number | null, tall: boolean, calm: boolean, cam: THREE.PerspectiveCamera) {
    const m = C.m, out = span(p, ...m.out)
    if (out <= 0 || p >= 1.702) {
      if (this.started !== null) { for (const c of this.pair) c.mesh.visible = false; for (const f of this.fighters) f.hide(); this.started = null }
      return
    }
    if (this.started === null) this.started = time
    const song = second !== null && second < 70 ? second : ROUND.from + ((time - this.started) % ROUND.length)
    this.second = song
    if (!this.quiet) this.hushed = null; else if (!this.hushed) this.hushed = { time, song }
    const held = this.hushed ? time - this.hushed.time : 0
    const e = 1 - (1 - out) ** 2.2
    // On the deck: hair just under the row of buttons, the outer arm just inside the window. Measured from where the lens rests, so they do not grow while he rolls up.
    const P = cam.projectionMatrix.elements, dist = DECK.x - REST, px = (P[5] * innerHeight) / 2 / dist
    const eaves = innerHeight / 2 * (1 - Math.tan(Math.atan((DECK.y - 12) / dist) - Math.atan(29 / 138)) * P[5]), kd = clamp((eaves - 58) / (px * 70), .09, .19)
    const at = tall ? { x: STAGE.x, y: STAGE.y, z: 42, k: .64 } : { x: DECK.x, y: DECK.y, z: dist / P[0] - 25 * kd, k: kd }
    const fit = mix(.55, 1, e) * mix(.89, at.k, e)
    const bend = smooth(span(p, 1.674, 1.694)) * (1 - smooth(span(p, 1.697, 1.702)))
    const jump = smooth(span(p, 1.6985, 1.702))
    // Outside of this stretch they fly in, or are on their way to the microphone: both in their first pictures.
    const fighting = out >= 1 && p < m.merge[0] - .0003
    for (let j = 0; j < 2; j++) {
      const blue = j === 0, side = blue ? -1 : 1, c = this.pair[j], f = this.fighters[j], book = BOOK[j]
      const x = mix(MERGE.x - 1, at.x, e), y = mix(MERGE.y - MERGE.h * .42, at.y, e) + Math.sin(e * Math.PI) * 14 + jump * (tall ? 21 : 2)
      const z = Z + side * mix(MERGE.w * .39, at.z, e) + shove(p) * (tall ? .18 : .035) - side * jump * (tall ? 9 : 5)
      c.mesh.visible = !fighting
      if (fighting) {
        const cue = cueAt(blue ? BLUE : ORANGE, this.hushed ? this.hushed.song : song, ROUND.from, ROUND.length), sunk = calm || held > .25, name = sunk ? 'stand' : cue.name
        const { from, age } = f.put(book[name], time, calm ? 9 : sunk ? held - .25 : cue.age), t = step12(age), n = Math.round(t * 12), here = Figure.head(book[name]), was = Figure.head(from)
        const s = calm ? rest() : land(t, was.x - here.x, was.y - here.y, sunk ? .35 : 1), q = TEMPER[name]
        if (!this.hushed && !calm) gather(cue.left, Figure.head(book[cue.next]).x - here.x, s)
        const grown = calm || held > 0 && !sunk ? 0 : Math.min(1, age * 3), jit = (k: number) => (Math.sin(n * 12.9898 + (k + j * 5) * 78.233) * 43758.5453) % 1
        s.skew += jit(1) * .006 * q[2] * grown; s.head += jit(2) * .03 * q[2] * grown; s.flutter = q[3] * grown; s.phase = n * 1.9 + j
        s.claw += .05 * Math.sin(n * 1.1) * grown
        // Struck, she slides back over the deck; who lunges starts from behind; a leg that comes up lifts her for one drawing.
        const slide = calm ? 0 : name === 'recoil' ? -3.4 * Math.exp(-n * .7) : name === 'lunge' ? -4.5 * (n === 0 ? 1 : 0) : 0
        if ((name === 'kick' || name === 'raise') && n < 1) s.lift += 1.1
        f.place(late(x, y, z - side * slide * fit), fit); f.move(s, Math.max(0, Math.sin(t * q[1] * 6.283)) * q[0] * grown)
        continue
      }
      f.hide()
      c.put(x, y, z, fit)
      c.u.uTurn.value = 0; c.u.uHole.value.y = -1e5
      c.u.uBody.value.set(side, 0, side * .065 * bend, side * .125 * bend)
      // Meet the next exposure by the mouth, not by the size of its bounding box.
      const shoulder = tall ? .337 : .29
      c.u.uJump.value.set(jump, side * (tall ? .51 : .54), 1 - 2 * shoulder, innerHeight / innerWidth)
      c.u.uLimb.value.set(0, 0, 0, -.9 * bend * fit)
    }
  }
}
/** All but orange's first picture, which the street loads anyway. */
export const loadFight = async (dir: string, half: boolean): Promise<Record<string, THREE.Texture>> =>
  Object.fromEntries(await Promise.all(BOOK.flatMap((b) => Object.values(b)).filter((n) => n !== 'o-base').map(async (n) => [n, await cutout(`${dir}pose-${n}.webp`, half)] as const)))
