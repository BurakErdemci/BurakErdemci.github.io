import type { Leg } from '../../score'
import { K, spot } from '../kaynak/score'

const after = (t: number) => K.end + t
export const W = {
  start: K.end, lift: after(.002), strike: after(.016), lit: after(.062), hold: after(.067), leave: after(.072), end: after(.144),
}

export function windowLegs(): Leg[] {
  const key = () => spot(390,14)
  return [
    { p0: W.lift, p1: W.strike, a: key, b: key, how: 'stomp', apex: 3, lead: .22, settle: .16 },
    { p0: W.strike, p1: after(.023), a: key, b: key, how: 'stand' },
    { p0: after(.023), p1: W.end + .001, a: key, b: key, how: 'face' },
  ]
}
