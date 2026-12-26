import type { Key } from '../../camera'
import type { V3 } from '../../core/kit'
import { smooth, span } from '../../core/rand'
import type { Leg } from '../../score'
import { C, STAND, STEP, late } from '../clips/score'

export const at = (t: number) => C.end + t
export const spot = (x: number, y: number, z = 0): V3 => late(STAND[0] + x, y, STAND[2] + z)
export const K = {
  start: C.end, strike: at(.05), open: at(.076), hold: at(.084), leave: at(.092),
  wild: at(.106), memory: at(.118), shoes: at(.128), reins: at(.138), audit: at(.148),
  tools: at(.153), go: at(.169), pull: at(.18), release: at(.209), vanish: at(.222), dusk: at(.225), end: at(.236),
}
export const drive = (p: number) => smooth(span(p, K.strike, at(.071)))
export const frameY = (p: number) => 14 + 5 * (1 - smooth(span(p, at(.049), at(.054))))
const foot = (x: number, y: number) => () => spot(x, y)
const plate = (p: number) => spot(113, frameY(p))
// The first hoof plants on the cut. From there the strip surges behind
// each beat, then runs out its last few metres while the horse is in flight.
export const stride = (p:number) => span(p,K.pull,K.release)*2.6
export const strain = (p:number) => Math.sin(stride(p)*Math.PI*2) * Math.sin(span(p,K.pull,K.release)*Math.PI)
export const feed = (p:number) => 113 + 138*smooth(span(p,K.leave,K.tools))
  + 20*smooth(span(p,K.go,K.pull)) + 111*span(p,K.pull,K.release) + 8*smooth(span(p,K.release,at(.217))) - 1.3*strain(p)
// Once the toe bites, a bolt must move the exposure and driver with it.
export const surge = (p:number) => 8*Math.sin(Math.PI*span(p,K.shoes,K.reins))**2
export const sway = (p:number) => 1.3*strain(p)
export const slope = (p:number) => .029*strain(p)

export const rise = (p:number) => smooth(span(p,K.leave,K.reins)) * (1-smooth(span(p,K.release,K.dusk)))
export const shake = (p:number) => {
  const t = span(p,at(.1),K.shoes)
  return 2.15*Math.sin(Math.PI*t)*Math.sin(8*Math.PI*t)
}
const ride = (p: number) => spot(feed(p)+surge(p), 14+shake(p)+sway(p))

export function sourceLegs(): Leg[] {
  return [
    { p0: K.start, p1: at(.0005), a: foot(STEP.x, STAND[1]), b: foot(STEP.x, STAND[1]), how: 'face' },
    { p0: at(.0005), p1: at(.015), a: foot(STEP.x, STAND[1]), b: foot(34, .6), how: 'run' },
    { p0: at(.015), p1: at(.034), a: foot(34, .6), b: foot(73, 14), how: 'jump', apex: 8, lead: .08, settle: .12 },
    { p0: at(.034), p1: at(.054), a: foot(73, 14), b: plate, how: 'stomp', apex: 13, lead: .1, settle: .23 },
    { p0: at(.054), p1: K.leave, a: plate, b: plate, how: 'stand' },
    { p0: K.leave, p1: K.reins, a: ride, b: ride, how: 'surf' },
    { p0: K.reins, p1: K.release, a: ride, b: ride, how: 'reins' },
    { p0: K.release, p1: K.dusk, a: ride, b: ride, how: 'surf' },
    { p0: K.dusk, p1: K.end + .001, a: ride, b: ride, how: 'face' },
  ]
}
export function sourceKeys(): Key[] {
  const side = (p: number, x: number): Key => ({
    p, pos: spot(x, 25, 92), at: spot(x, 32), fov: 52, hold: true,
    m: { pos: spot(x + 27, 25, 110), at: spot(x + 27, 12), fov: 43 },
  })
  const arch = (p:number, lead=20, roll=0, height=36, z=91, phone=46):Key => ({
    roll,
    p, pos: spot(feed(p)+lead, height, z), at: spot(feed(p)+lead, height), fov: 52, hold: true,
    m: { pos: spot(feed(p)+41, phone, 113), at: spot(feed(p)+41, phone), fov: 52 },
  })
  const chase = (p:number, z:number, roll:number):Key => ({
    p, pos:spot(feed(p)-21,30,z), at:spot(feed(p)+37,34), fov:47, roll, hold:true,
    m:{pos:spot(feed(p)-34,44,75), at:spot(feed(p)+36,30), fov:47},
  })
  return [
    { p: at(.015), pos: spot(-10, 12, 14), at: spot(55, 12), fov: 54, roll: -3 },
    { p: at(.033), pos: spot(52, 23, 42), at: spot(83, 18), fov: 51, roll: 4 },
    { p: at(.0425), pos: spot(88, 24, 48), at: spot(98, 25), fov: 51, roll: -1 },
    { p: at(.049), pos: spot(103, 20, 50), at: spot(111, 21), fov: 46, roll: -3 },
    side(K.open, 100), side(K.leave, 100),
    { ...arch(K.wild,40,4,43,93),hold:false },
    { ...arch(K.memory,39,-4,42,86),hold:false },
    { ...arch(K.shoes,44,0,36,84),hold:false },
    { ...arch(K.reins,39,0,38,90),hold:false },
    arch(K.tools,20,0,36,91,16), arch(K.go,20,0,36,91,16),
    arch(K.pull-1e-8,33,2,33,77,34),
    chase(K.pull,71,-3), chase(at(.195),64,-4), chase(K.release,63,-3),
    { p: at(.218), pos:spot(337,27,23), at:spot(463,46), fov:50, roll:-1 },
    { p: K.dusk, pos: spot(334, 26, 8), at: spot(477, 44), fov: 52, hold: true },
    { p: K.end, pos: spot(334, 26, 8), at: spot(477, 44), fov: 52, hold: true },
  ]
}
