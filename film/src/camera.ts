import * as THREE from 'three'
import { mix } from './core/rand'

const D = 180 / Math.PI

/** Monotone cubic through keys: passes every key exactly, never overshoots one, rests where told to. */
export class Curves {
  private d: number[][] = []
  constructor(private t: number[], private v: number[][], hold: boolean[]) {
    const n = t.length, ch = v[0].length
    for (let i = 0; i < n; i++) {
      const row: number[] = []
      for (let c = 0; c < ch; c++) {
        if (hold[i] || i === 0 || i === n - 1) { row.push(0); continue }
        const h0 = t[i] - t[i - 1], h1 = t[i + 1] - t[i], a = (v[i][c] - v[i - 1][c]) / h0, b = (v[i + 1][c] - v[i][c]) / h1
        const w0 = 2 * h1 + h0, w1 = h1 + 2 * h0
        row.push(a * b <= 0 ? 0 : (w0 + w1) / (w0 / a + w1 / b))
      }
      this.d.push(row)
    }
  }
  at(p: number): number[] {
    const { t, v, d } = this, n = t.length
    if (p <= t[0]) return v[0].slice()
    if (p >= t[n - 1]) return v[n - 1].slice()
    let i = 0
    while (p > t[i + 1]) i++
    const h = t[i + 1] - t[i], s = (p - t[i]) / h, s2 = s * s, s3 = s2 * s
    return v[i].map((_, c) => (2 * s3 - 3 * s2 + 1) * v[i][c] + (s3 - 2 * s2 + s) * h * d[i][c] + (3 * s2 - 2 * s3) * v[i + 1][c] + (s3 - s2) * h * d[i + 1][c])
  }
}

type V3 = [number, number, number]
export interface Key {
  p: number
  pos: V3
  /** What it looks at, or explicit yaw and pitch in degrees. */
  at?: V3
  yaw?: number
  pitch?: number
  roll?: number
  fov?: number
  /** Lens shift in half-screens: moves the picture without turning the camera. */
  shift?: [number, number]
  /** x of `pos` and `at` counts from the tram's tail. */
  rel?: boolean
  /** Travels with the runner: between such keys the lens keeps his exact path, not a guess drawn through the keys. */
  him?: boolean
  /** Where he is at this key. */
  h?: V3
  hold?: boolean
  /** Overrides for tall screens. */
  m?: Omit<Partial<Key>, 'p' | 'm' | 'hold'>
}

export class Track {
  private c: Curves
  constructor(keys: Key[], tall: boolean) {
    let yaw0 = 0
    const rows = keys.map((k0) => {
      const k = tall && k0.m ? { ...k0, ...k0.m } : k0
      let yaw = k.yaw ?? 0, pitch = k.pitch ?? 0
      if (k.at) {
        const dx = k.at[0] - k.pos[0], dy = k.at[1] - k.pos[1], dz = k.at[2] - k.pos[2]
        yaw = Math.atan2(-dx, -dz) * D; pitch = Math.atan2(dy, Math.hypot(dx, dz)) * D
      }
      while (yaw - yaw0 > 180) yaw -= 360
      while (yaw - yaw0 < -180) yaw += 360
      yaw0 = yaw
      return [k.pos[0], Math.log(Math.max(k.pos[1], 0.05)), k.pos[2], yaw, pitch, k.roll ?? 0, k.fov ?? 45, k.shift?.[0] ?? 0, k.shift?.[1] ?? 0, k.rel ? 1 : 0, k.him ? 1 : 0, ...(k.h ? k.pos.map((v, i) => v - k.h![i]) : [0, 0, 0])]
    })
    this.c = new Curves(keys.map((k) => k.p), rows, keys.map((k) => !!k.hold))
  }
  at(p: number) { return this.c.at(p) }
}

/** Framings are composed for 16:10. Narrow windows keep part of the width, wide ones keep the height. */
export function lens(fov: number, aspect: number) {
  const ref = 1.6, k = aspect < ref ? mix(1, ref / aspect, aspect < 0.8 ? 0.42 : 0.85) : 1
  return Math.tan(fov / D / 2) * k
}
const e = new THREE.Euler(0, 0, 0, 'YXZ')
export function pose(cam: THREE.PerspectiveCamera, s: number[], aspect: number, tramX: number, him: V3) {
  // Two routes at once: one through the world, one beside the man. The keys say which counts.
  const w = s[10], o = 1 - w
  cam.position.set(o * (s[0] + s[9] * tramX) + w * (him[0] + s[11]), Math.max(1.4, o * Math.exp(s[1]) + w * (him[1] + s[12])), o * s[2] + w * (him[2] + s[13]))
  e.set(s[4] / D, s[3] / D, s[5] / D)
  cam.quaternion.setFromEuler(e)
  cam.fov = 2 * Math.atan(lens(s[6], aspect)) * D
  cam.aspect = aspect
  cam.near = Math.max(0.3, Math.min(40, cam.position.y * 0.02)); cam.far = 9000
  cam.updateProjectionMatrix()
  cam.projectionMatrix.elements[8] -= s[7]; cam.projectionMatrix.elements[9] -= s[8]
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
  cam.updateMatrixWorld(true)
}
