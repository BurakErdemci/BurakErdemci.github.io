import { span } from '../../core/rand'

// Attacks from the owner's alignment, with the long vowels carried to the audible release.
// A gate, not a transcription. Each pair is the last consonant and the next breath.
const chorus = [
  160.4, 160.68, 161.12, 161.7, 161.88, 162.14, 162.34, 162.68, 163.3, 163.48, 163.72, 164, 164.26, 164.46, 164.76,
  164.92, 165.14, 165.2, 165.56, 166.12, 166.42, 166.86, 166.94, 167.08, 167.78, 168.18, 168.4, 168.56, 168.9, 169.12,
  170.6, 170.74, 171.46, 171.8, 172.14, 172.48, 172.74, 173.12, 173.24, 173.48, 173.74, 173.98, 174.36, 175, 175.3, 175.64,
  175.9, 176.36, 177.16, 177.24, 177.58, 178.06, 178.64, 179.26, 179.82, 182.68,
]
const breaths = [161.7, 163.3, 164.76, 166.86, 167.78, 170.6, 172.14, 177.16, 182.68]
export function voice(t: number) {
  const i = chorus.findIndex(s => s > t)
  if (i < 1 || breaths.includes(chorus[i - 1])) return 2
  const a = chorus[i - 1], duration = chorus[i] - a
  if (duration > .16 && t - a < Math.min(.09, duration * .28)) return 3
  return duration > .46 || (i % 5 === 1) ? 1 : 0
}

export function accent(t: number, at: number, rise: number, fall: number) {
  return span(t, at - rise, at) * (1 - span(t, at, at + fall))
}
export function sing(t: number) {
  const thrust = accent(t, 172.55, .24, .32) + accent(t, 173.85, .18, .32) + accent(t, 178.48, .20, .57) + accent(t, 162, .23, .26) + accent(t, 163.57, .17, .25)
  const high = span(t, 179.82, 182.55) + .65 * accent(t, 170.24, 1.12, .45)
  const inhale = accent(t, 167.96, .24, .4) + accent(t, 172.29, .19, .21) + accent(t, 177.17, .29, .21)
  return { thrust, high, inhale }
}
