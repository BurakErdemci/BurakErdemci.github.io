import * as THREE from 'three'
import type { Quad } from '../sheet'

/** The unit square seen as this quad: corners clockwise from the top left. */
export function square(q: Quad) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = (x1 - x2) * (y3 - y2) - (x3 - x2) * (y1 - y2)
  const g = (sx * (y3 - y2) - (x3 - x2) * sy) / d, h = ((x1 - x2) * sy - sx * (y1 - y2)) / d
  return new THREE.Matrix3().set(x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1)
}
/** A plane-to-plane map as a CSS transform, for elements whose origin is their top left corner. */
export const css = (m: THREE.Matrix3) => { const e = m.elements.map((v) => (v / m.elements[8]).toFixed(9)); return `matrix3d(${e[0]},${e[1]},0,${e[2]},${e[3]},${e[4]},0,${e[5]},0,0,1,0,${e[6]},${e[7]},0,${e[8]})` }
