import * as THREE from 'three'
import { BONES, ghost, over } from '../stuff'

/** The clip's own inks. Nothing else is printed in here. */
export const INK = /* glsl */ `
  const vec3 NAVY = vec3(0.072, 0.105, 0.236), DEEP = vec3(0.040, 0.062, 0.150), BLUE = vec3(0.114, 0.165, 0.369), STEEL = vec3(0.184, 0.275, 0.522);
  const vec3 GOLD = vec3(0.966, 0.814, 0.290), RUST = vec3(0.800, 0.620, 0.160), BONE = vec3(0.955, 0.925, 0.860), WHITE = vec3(0.995, 0.985, 0.955);`
type U = Record<string, { value: unknown }>
/** A flat print: `vert` sets vec3 P in street metres, `frag` sets vec3 c (and a, when `clear`). */
export function cel(geo: THREE.BufferGeometry, u: U, vert: string, frag: string, order: number, o: { clear?: boolean; screen?: boolean; test?: boolean } = {}) {
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    ...(o.clear ? over : { side: THREE.DoubleSide }), ...(o.test === false ? { depthTest: false, depthWrite: false } : {}),
    uniforms: { uXray: ghost, ...u },
    vertexShader: `${vert.replace('/*main*/', 'void main() { vec3 P;')} ${o.screen ? '' : 'gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.0);'} }`,
    fragmentShader: `${BONES} ${INK} ${frag.replace('/*main*/', 'void main() { vec3 c; float a = 1.0;')} ${o.clear ? 'if (a < 0.004) discard; gl_FragColor = vec4(uXray > 0.5 ? bones(c, a) * a : c * a, a);' : 'gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray);'} }`,
  }))
  m.frustumCulled = false; m.renderOrder = order
  return m
}
/** Attributes from rows of numbers: { name: [size, values] }. */
export function geo(a: Record<string, [number, number[]]>, index?: number[]) {
  const g = new THREE.BufferGeometry()
  for (const [k, [n, v]] of Object.entries(a)) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n))
  if (index) g.setIndex(index)
  return g
}
/** One square per row of `rows`; corner is -1..1. */
export function squares(rows: Record<string, [number, number[]]>, count: number) {
  const g = new THREE.InstancedBufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
  for (const [k, [n, v]] of Object.entries(rows)) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(v), n))
  g.instanceCount = count
  return g
}
