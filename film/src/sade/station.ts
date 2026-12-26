import { DISTRICTS } from '../districts'
import { C } from '../districts/clips/score'
import { G } from '../world/timing'

/** Screens of the plain view that show less than a whole district, each up to its p. */
const WITHIN: Record<string, [number, string][]> = {
  gamachine: [[G.glass, '#gamachine'], [G.editor, '#vesper'], [Infinity, '#gamachine']],
  klipler: [[C.w.on, '#klipler'], [C.m.on, '#yaw'], [C.s.on, '#merge'], [C.v.on, '#sabah'], [Infinity, '#vorathul']],
}

/** Where the plain view shows this moment of the film. The last stop of a scene lies on the edge of the next one and still belongs to it. The film's own addresses are understood there too (sade/sade.ts). */
export function station(p: number) {
  const district = [...DISTRICTS].reverse().find((d) => d.start < p - 1e-5)
  if (!district) return ''
  return WITHIN[district.id]?.find(([end]) => p < end)?.[1] ?? '#/' + district.id
}
