/** Small seeded generator: the city must be the same city on every visit. */
export function rng(seed: number) {
  let s = seed >>> 0
  const f = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  return Object.assign(f, {
    r: (a: number, b: number) => a + (b - a) * f(),
    i: (a: number, b: number) => Math.floor(a + (b - a + 1) * f()),
    pick: <T,>(a: readonly T[]) => a[Math.floor(f() * a.length)],
    chance: (p: number) => f() < p,
  })
}
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
export const smooth = (t: number) => t * t * (3 - 2 * t)
export const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
