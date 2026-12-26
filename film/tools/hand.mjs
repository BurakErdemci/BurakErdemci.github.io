// What a hand sends, as [ms, px] events.
/**
 * A two-finger swipe on a MacBook: the fingers speed up for about 130 ms and lift, then macOS goes on sending ever
 * smaller deltas for a second or more. Totals: gentle about 300 px, normal 800, hard 2600.
 */
export function trackpad(kind, dir = 1, at = 0) {
  const top = { gentle: 0.8, normal: 2.1, hard: 7 }[kind], push = kind === 'gentle' ? 170 : 130, ev = [], step = 1000 / 60
  let rest = 0
  // A little unevenness, the same every time: events never arrive as cleanly as the formula.
  for (let t = step, k = 0; ; t += step, k++) {
    const v = (t < push ? top * (0.12 + 0.88 * (t / push) ** 1.4) : top * Math.exp(-(t - push) / 325)) * (1 + 0.09 * Math.sin(k * 2.3))
    rest += v * step
    const px = Math.round(rest); rest -= px
    if (px) ev.push([at + t, dir * px])
    if (t > push && v * step < 0.6) break
  }
  return Object.assign(ev, { lift: push })
}
/** Clicks of a mouse wheel, 100 px each. */
export const notches = (n, gap, dir = 1, at = 0) => Array.from({ length: n }, (_, i) => [at + i * gap, dir * 100])
