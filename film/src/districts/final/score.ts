import { W as K } from '../pencereler/score'

const after = (t: number) => K.end + t
export const F = {
  start: K.end,
  room: after(.063), away: after(.071),
  blink: after(.088), answer: after(.112), read: after(.120),
  reach: after(.123), finger: after(.143), look: after(.150),
  line: after(.161), end: after(.170),
}
