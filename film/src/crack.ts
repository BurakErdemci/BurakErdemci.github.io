export type V2 = [number, number]

/**
 * One polyline, two lives: in the illustration it is the crack that shoots out of the key,
 * in the world it is the road. Art pixels (1536x1024, y down) map to metres so that the
 * long segment LA-LB runs straight along world -Z.
 */
export const ART = { w: 1536, h: 1024 }
export const KEY: V2 = [728, 884]
export const CRACK: V2[] = [
  [1420, 1500], [1330, 1290], [1190, 1190], [1010, 1040], [930, 1010], [846, 948], KEY, [648, 902], [566, 838], [528, 852], [470, 770],
  [225, 455], [256, 392], [150, 262], [166, 196], [60, 70], [70, 10], [-60, -160], [-20, -330], [-190, -600],
]
export const LA: V2 = CRACK[10], LB: V2 = CRACK[11]
export const KEY_INDEX = 6
export const M_PER_PX = 2.6
export const LA_Z = 330
export const ROAD_W = 25

const L = Math.hypot(LB[0] - LA[0], LB[1] - LA[1])
const ux = (LB[0] - LA[0]) / L, uy = (LB[1] - LA[1]) / L
/** Camera yaw at which the world, seen from straight above, lies exactly like the art. */
export const YAW0 = -(Math.atan2(-ux, -uy) * 180) / Math.PI

export function artToWorld(a: V2): V2 {
  const dx = a[0] - LA[0], dy = a[1] - LA[1]
  return [(-uy * dx + ux * dy) * M_PER_PX, LA_Z - (ux * dx + uy * dy) * M_PER_PX]
}
export function worldToArt(x: number, z: number): V2 {
  const s = x / M_PER_PX, a = (LA_Z - z) / M_PER_PX
  return [LA[0] + ux * a - uy * s, LA[1] + uy * a + ux * s]
}
/** Splinter branches: hairline cracks in the art, side streets in the world. */
export const BRANCHES: V2[][] = [
  [[566, 838], [500, 900], [430, 905], [380, 965]],
  [[388, 664], [330, 690], [262, 668]],
  [[312, 567], [372, 520], [380, 452], [440, 398]],
  [[256, 392], [330, 330], [352, 262]],
  [[150, 262], [70, 290], [20, 360]],
  [[846, 948], [900, 930], [985, 945]],
]
