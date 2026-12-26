/**
 * The fight on the roofs, written once for everybody who feels it: seconds of the song the fight runs on (43.798 to 65.128,
 * then round again; `Roofs.second` says where it is, heard or counted). Blue stands on the left, orange on the right.
 */
export const ROUND = { from: 43.798, length: 21.33 }
export interface Blow { who: 'blue' | 'orange'; /** second of the song */ at: number; /** 0 to 1 */ hard: number }
export const BLOWS: Blow[] = ([
  [44.558, 'orange', 1], [46.55, 'blue', 1], [47.547, 'orange', .8], [48.211, 'blue', .7], [49.207, 'blue', .5], [49.871, 'orange', .6], [51.2, 'blue', .9], [51.864, 'orange', .9],
  [53.192, 'orange', .6], [53.857, 'blue', .8], [55.517, 'orange', 1], [56.181, 'blue', .5], [57.178, 'blue', 1], [57.842, 'orange', .7], [58.506, 'blue', .7],
  [59.502, 'blue', .6], [59.834, 'orange', .6], [60.499, 'orange', .8], [61.163, 'blue', .9], [62.823, 'orange', 1], [63.487, 'blue', .6], [64.816, 'orange', .9],
] as const).map(([at, who, hard]) => ({ at, who, hard }))
/** The blow that was struck last at this second of the song, and how many seconds ago. */
export function lastBlow(second: number): Blow & { since: number } {
  const u = ((((second - ROUND.from) % ROUND.length) + ROUND.length) % ROUND.length) + ROUND.from
  let i = BLOWS.length - 1; while (i > 0 && BLOWS[i].at > u) i--
  const b = BLOWS[i]; return { ...b, since: b.at <= u ? u - b.at : u - b.at + ROUND.length }
}

/** [second, drawing] for each of them. Who strikes gathers on the beat before; who is struck is thrown one drawing later. */
type Hold = readonly [number, string]
const late = (list: Hold[]): Hold[] => list.map(([t, n]) => [n === 'recoil' ? t + .083 : t, n])
export const BLUE = late([
  [43.798, 'stand'], [44.226, 'high'], [44.558, 'recoil'], [45.554, 'high'], [46.218, 'stand'], [46.55, 'kick'], [47.215, 'stand'], [47.547, 'recoil'], [48.211, 'lunge'], [48.875, 'high'], [49.207, 'whip'], [49.871, 'recoil'],
  [50.536, 'high'], [51.2, 'kick'], [51.864, 'recoil'], [52.528, 'high'], [53.192, 'recoil'], [53.857, 'lunge'], [54.521, 'stand'], [55.185, 'high'], [55.517, 'recoil'], [56.181, 'whip'], [56.845, 'stand'], [57.178, 'kick'],
  [57.842, 'recoil'], [58.506, 'lunge'], [59.17, 'high'], [59.502, 'whip'], [60.499, 'recoil'], [61.163, 'kick'], [61.827, 'stand'], [62.159, 'high'], [62.823, 'recoil'], [63.487, 'lunge'], [64.152, 'stand'], [64.484, 'high'], [64.816, 'recoil'],
])
export const ORANGE = late([
  [43.798, 'stand'], [44.226, 'raise'], [44.558, 'lunge'], [45.554, 'stand'], [46.218, 'raise'], [46.55, 'recoil'], [47.215, 'raise'], [47.547, 'roar'], [48.211, 'recoil'], [48.875, 'stand'], [49.207, 'recoil'], [49.539, 'raise'], [49.871, 'whip'],
  [50.868, 'stand'], [51.2, 'recoil'], [51.864, 'lunge'], [52.86, 'raise'], [53.192, 'roar'], [53.857, 'recoil'], [54.521, 'stand'], [55.185, 'raise'], [55.517, 'roar'], [56.181, 'recoil'], [56.845, 'stand'], [57.178, 'recoil'],
  [57.842, 'lunge'], [58.506, 'recoil'], [59.17, 'raise'], [59.834, 'whip'], [60.499, 'lunge'], [61.163, 'recoil'], [61.827, 'stand'], [62.159, 'raise'], [62.823, 'roar'], [63.487, 'recoil'], [64.152, 'stand'], [64.484, 'raise'], [64.816, 'lunge'],
])
