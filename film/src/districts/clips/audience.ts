import type { Chunk } from '../../core/kit'
import { smooth, span } from '../../core/rand'
import { toWorld } from '../../world/site'
import { LATER } from './score'

/** How high one of them holds his arms, 0 down to 1 as he was cut, given his place in the crowd: 0 the first to answer, 1 the last. */
export type Arms = (rank: number) => number
/** A pivot per spectator is copied to his faces and both ends of every ink stroke.
 * Keep the existing batches, and expose a new drawing only twelve times per second. */
export function audience(chunk: Chunk) {
  const batches = [chunk.fillGeo.getAttribute('position'), chunk.lineGeo.getAttribute('iA'), chunk.lineGeo.getAttribute('iB')]
  const seats: { x: number; phase: number; lag: number; strength: number; dx: number; dy: number; scale: number; swing: number; /** where he stands in the world, his place among those who answer, how high his arms are */ mid: number; rank: number; arm: number }[] = []
  const bySeat = new Map<number, number>()
  const ranges = batches.map((a, i) => {
    const pivot = (i ? chunk.lineGeo : chunk.fillGeo).getAttribute('aPivot')
    const runs: { from: number; to: number; id: number }[] = []
    for (let j = 0; j < a.count; j++) {
      const x = pivot.getX(j), z = pivot.getY(j), key = x * 1000 + z
      let id = bySeat.get(key)
      if (id === undefined) {
        id = seats.length
        const phase = Math.abs(Math.sin(17.43 * x + 31 * z))
        bySeat.set(key, id)
        seats.push({ x, phase, lag: (x - 860) * .017 + phase * .1, strength: .36 + phase * .84, dx: 0, dy: 0, scale: pivot.getZ(j), swing: 0, mid: toWorld(x + LATER.x, 0, z)[0], rank: Math.abs(Math.sin(x * 7.13 + z * 3.7)), arm: 1 })
      }
      if (runs[runs.length - 1]?.id !== id) runs.push({ from: j, to: j + 1, id })
      else runs[runs.length - 1].to++
    }
    return { a, runs, base: a.array.slice() }
  })
  // Those in the light answer first.
  { const { runs } = ranges[0], c = chunk.fillGeo.getAttribute('aCol').array; for (const { from, id } of runs) if (c[from * 4] > 204 && c[from * 4 + 1] < 76 && c[from * 4 + 2] > 127) seats[id].rank -= 1 }
  seats.slice().sort((a, b) => a.rank - b.rank).forEach((s, i, all) => { s.rank = i / all.length })
  let last = -1, level = -1, raised = ''
  /** `kick`: seconds since the ground was struck at `from`; it throws them up, the nearest first. `arms`: how high each holds his. */
  return (time: number, gain: number, kick = 99, from = 992, arms?: Arms) => {
    if (!chunk.group.visible) return
    const frame = Math.floor(time * 12)
    const thrown = kick < 1.4 ? Math.floor(kick * 12) : -1, key = gain + thrown * 7
    let now = ''
    if (arms || raised) for (const s of seats) { s.arm = arms ? Math.round(arms(s.rank) * 6) / 6 : 1; if (arms) now += s.arm * 6 }
    if (last === frame && level === key && raised === now) return
    last = frame; level = key; raised = now
    const t = frame / 12
    for (const s of seats) {
      const w = (t - s.lag + 9.6) % 9.6
      const roll = smooth(span(w, .03, .28)) * (1 - smooth(span(w, .28, .78)))
      const jump = Math.max(0, Math.sin((t + s.phase) * Math.PI * (s.phase > .67 ? 3 : 1.5)))
      s.dy = gain * s.strength * (1.16 * jump + roll * 2.36)
      s.swing = gain * (.56 * jump + .59 * roll)
      s.dx = gain * (Math.sin(t * 3 + s.phase * 11) * .53 + roll * .61)
      if (thrown >= 0) { const k = (thrown / 12 - Math.abs(s.x - from) * .0042 - s.phase * .06) / .46; if (k > 0 && k < 1) { s.dy += 4 * k * (1 - k) * (3.4 + 2.2 * s.strength); s.swing += 1.2 * (1 - k) } }
    }
    for (const { a, runs, base } of ranges) {
      const pos = a.array
      for (const { from, to, id } of runs) {
        const { dx, dy, scale, swing, mid, arm } = seats[id]
        // Only the two points of a hand lie this high and this far out: an arm comes down by turning them round the shoulder.
        const turn = (1 - arm) * 2.62, c = Math.cos(turn), n = Math.sin(turn)
        for (let j = from * 3; j < to * 3; j += 3) {
          let X = base[j], Y = base[j + 1]
          const out = X - mid, side = Math.sign(out)
          if (arm < 1 && Y - .2 > scale * 6.5 && Math.abs(out) > scale * .8) {
            const a = Math.abs(out) - .78 * scale, b = Y - .2 - 4.6 * scale
            X = mid + side * (.82 * scale + (a * c + b * n) * (1 - .55 * n)); Y = .2 + 4.6 * scale + b * c - a * n
          }
          pos[j] = X + dx * Math.min(1, Y / 6)
          pos[j + 1] = Y + dy + swing * Math.max(0, Y - .2 - scale * 6.2)
        }
      }
      a.needsUpdate = true
    }
  }
}
