import { smooth, span } from '../core/rand'

/** Contacts in film progress. Keep the order here aligned with the seven exposures in tools/crew.mjs. */
export const G = {
  lift: (p: number) => 50 * (smooth(span(p, .8245, .831)) - smooth(span(p, .904, .917))),
  /** The request is typed; it stands until the crew jumps out. */
  prompt: .7815,
  release: .789,
  land: [.802, .812, .804, .807, .811, .809, .805],
  blows: [.813, .819, .8255],
  work: .82,
  test: .824,
  /** The five who are not needed stand on the decks behind the course. */
  seated: .8305,
  jump: .8315,
  miss: .8395,
  fall: .843,
  hand: .8475,
  /** The film rests here: one asks for help, six look at him. */
  call: .85,
  wait: .8535,
  return: .8537,
  ready: .8605,
  push: .862,
  fixed: .871,
  retry: .8735,
  safe: .881,
  last: .888,
  flag: .8945,
  play: .904,
  glass: .916,
  inside: .924,
  back: .933,
  editor: .949,
} as const

/**
 * An upright screen has no room beside the course but plenty above and below it, so there the three blocks stand
 * behind one another: the first one near, the last one far. Site x and z added to each block and all that belongs to it.
 */
export const UPRIGHT = [[1, 15], [0, 7], [1, -12]] as const
