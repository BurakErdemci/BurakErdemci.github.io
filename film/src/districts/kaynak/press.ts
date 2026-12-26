import { Kit, M, type Tone, type V2 } from '../../core/kit'
import { dress } from '../../core/materials'
import { spot } from './score'

export function part(name: string, draw: (k: Kit) => void) {
  const k = new Kit()
  draw(k)
  return dress(k.build(name))
}
export function place(c: ReturnType<typeof part>, x: number, y: number, z: number, scale = 1, angle = 0) {
  c.group.position.set(...spot(x, y, z))
  c.group.rotation.set(0, -Math.PI / 2, angle, 'YXZ')
  c.group.scale.setScalar(scale)
}
export const round = (x: number, y: number, r: number, n = 64): V2[] =>
  Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * Math.PI * 2 / n), y + r * Math.sin(i * Math.PI * 2 / n)])
export const rect = (x: number, y: number, w: number, h: number): V2[] => [[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
export function cut(k: Kit, p: V2[], tone: Tone, z = 0, depth = 0, holes: V2[][] = [], edge = 0) {
  k.extrude(p, holes, depth, M.slab, { front: tone, z, edges: edge > 0, w: edge, back: depth > 0 })
}

/** Draw in a 1000 x 600 cel. Cuts are separate sheets, in the order in which they were inked. */
export function pen(k: Kit, silhouette = false) {
  let z = 0
  const mark = (t: Tone, ...p: number[]) => {
    const pts: V2[] = []
    for (let i = 0; i < p.length; i += 2) pts.push([p[i] - 500, 300 - p[i+1]])
    cut(k, pts, silhouette ? 'ink' : t, z++)
  }
  const dot = (t: Tone, x: number, y: number, r: number, n = 36) => cut(k, round(x - 500, 300 - y, r, n), silhouette ? 'ink' : t, z++)
  const bolt = (x: number, y: number, r: number) => {
    dot('ink',x,y,r); dot('bone',x,y,r*.81); dot('ink',x,y,r*.69)
    dot('red',x,y,r*.48,8); dot('ink',x,y,r*.22,6)
  }
  return { mark, dot, bolt }
}
