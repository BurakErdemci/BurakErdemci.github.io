import * as THREE from 'three'
import { U } from '../core/materials'
import { rng } from '../core/rand'
import { TOWER } from './tower'

/** Gulls: the only thing in the sky, and the only motion while the name holds. */
export function gulls() {
  const r = rng(5), n = 26
  const g = new THREE.InstancedBufferGeometry()
  // Two bent wings and a sliver of body, seen as a brush tick.
  const w = [[0, 0, 0.18], [0.9, 0.34, 0.12], [0.86, 0.3, -0.16], [0, -0.05, -0.2], [2, 0.08, -0.3]]
  const tri = (s: number) => [[0, 1, 2], [0, 2, 3], [1, 4, 2]].flatMap((t) => (s > 0 ? t : [...t].reverse()).flatMap((i) => [w[i][0] * s, w[i][1], w[i][2]]))
  g.setAttribute('position', new THREE.Float32BufferAttribute([...tri(1), ...tri(-1)], 3))
  const c: number[] = [], o: number[] = []
  for (let i = 0; i < n; i++) {
    if (i < 11) { c.push(TOWER.x + r.r(-14, 14), r.r(84, 112), TOWER.z + r.r(-10, 10)); o.push(r.r(34, 70), r.r(0, 6.28), r.r(0.09, 0.17) * (r.chance(0.8) ? 1 : -1), r.r(1.1, 1.8)) }
    else { c.push(150 + (i - 11) * 31 + r.r(-8, 8), 106 - (i - 11) * 2 + r.r(-9, 13), -248 + r.r(-34, 4)); o.push(r.r(5, 14), r.r(0, 6.28), r.r(0.25, 0.4), r.r(0.8, 1.3)) }
  }
  g.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(c), 3)); g.setAttribute('iO', new THREE.InstancedBufferAttribute(new Float32Array(o), 4))
  g.instanceCount = n
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: U,
    vertexShader: /* glsl */ `attribute vec3 iC; attribute vec4 iO; uniform float uTime; varying float vT;
      void main() {
        float a = iO.y + uTime * iO.z, f = sin(uTime * 4.6 + iO.y * 9.0) * smoothstep(-0.3, 0.6, sin(uTime * 0.5 + iO.y * 3.0));
        vec3 p = position * iO.w * 1.25; p.y += abs(position.x) * abs(position.x) * 0.24 * f * iO.w;
        float s = sign(iO.z), b = 0.35 * s; p.xy = mat2(cos(b), sin(b), -sin(b), cos(b)) * p.xy;
        vec2 d = vec2(-sin(a), cos(a)) * s;
        vec3 q = vec3(cos(a) * iO.x, sin(uTime * 0.4 + iO.y) * 2.0, sin(a) * iO.x);
        q += vec3(-d.y, 0.0, d.x) * p.x + vec3(d.x, 0.0, d.y) * p.z + vec3(0.0, p.y, 0.0);
        vT = step(2.4, iO.y * 0.9);
        // None may cross right in front of the lens.
        vec4 m0 = modelViewMatrix * vec4(iC + vec3(cos(a), 0.0, sin(a)) * iO.x, 1.0);
        gl_Position = length(m0.xyz) < 44.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(iC + q, 1.0);
      }`,
    fragmentShader: `varying float vT; void main() { gl_FragColor = vec4(mix(vec3(0.0392), vec3(0.957, 0.945, 0.918), vT), 1.0); }`,
  }))
  m.frustumCulled = false; m.renderOrder = 2
  return m
}
