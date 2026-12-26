import * as THREE from 'three'
import type { V2 } from './crack'
import { square } from './core/pin'

/** A leaf of road-white paper with four torn, inked edges. It can stand on the screen or lie in the world. */
export type Quad = [V2, V2, V2, V2]
export function sheet() {
  const u = { uView: { value: new THREE.Vector2(1, 1) }, uQ: { value: [0, 1, 2, 3].map(() => new THREE.Vector2()) }, uXray: { value: 0 }, uK: { value: 1 }, uTear: { value: 1 }, uH: { value: new THREE.Matrix3() }, uPrint: { value: null as THREE.Texture | null }, uInk: { value: 0 } }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false, transparent: true,
    // In the cursor's pass alpha marks lettering, and paper laid over it has to wipe the mark (see xray).
    blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `varying vec2 v; uniform vec2 uView; void main() { v = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5) * uView; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec2 v; uniform vec2 uQ[4]; uniform float uXray, uK, uTear, uInk; uniform mat3 uH; uniform sampler2D uPrint;
      float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        float x = 1e5;
        for (int k = 0; k < 4; k++) {
          vec2 a = uQ[k], b = uQ[k == 3 ? 0 : k + 1], d = normalize(b - a), n = vec2(-d.y, d.x);
          float s = dot(v - a, d) / uK, i = floor(s / 34.0), e = mix(h(i + float(k) * 57.0), h(i + 1.0 + float(k) * 57.0), fract(s / 34.0)) * 9.0 * uK * uTear;
          x = min(x, dot(v - a, n) - e);
        }
        float aa = fwidth(x) + 1e-4, a = clamp(x / aa + 0.5, 0.0, 1.0);
        if (a < 0.004) discard;
        vec3 c = mix(vec3(0.0392), vec3(0.957, 0.945, 0.918), clamp((x - mix(1.6, 6.0, uTear) * uK) / aa + 0.5, 0.0, 1.0));
        if (uXray > 0.5) { vec2 q = abs(fract(v / 24.0 - 0.5) - 0.5) * 24.0; c = vec3(0.957, 0.945, 0.918) * 0.25 * (1.0 - clamp(min(q.x, q.y), 0.0, 1.0)); }
        if (uInk > 0.5) { vec3 q = uH * vec3(v, 1.0); c = min(c, texture2D(uPrint, vec2(q.x, q.z - q.y) / q.z).rgb); }
        gl_FragColor = vec4(c, a);
      }`,
  }))
  mesh.frustumCulled = false; mesh.renderOrder = 30
  return {
    mesh, u,
    xray(on: boolean) { u.uXray.value = on ? 1 : 0; mesh.material.blendSrcAlpha = on ? THREE.ZeroFactor : THREE.OneFactor },
    /** Picture on the paper, pinned to its four corners in true perspective. */
    print(t: THREE.Texture | null, q: Quad | null, on: boolean) {
      u.uInk.value = t && q && on ? 1 : 0
      if (!t || !q) return
      u.uPrint.value = t
      u.uH.value.copy(square(q)).invert()
    },
    /** Corners clockwise from the top left. `front` puts it over a figure that stands behind the page. */
    set(W: number, H: number, q: Quad | null, tear: number, front: boolean) {
      mesh.visible = !!q
      if (!q) return
      mesh.renderOrder = front ? 32 : 30
      u.uView.value.set(W, H); q.forEach((p, i) => u.uQ.value[i].set(p[0], p[1])); u.uTear.value = tear
      u.uK.value = Math.max(0.7, Math.min(W, H) / 900)
    },
  }
}
