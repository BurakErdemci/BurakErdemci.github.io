import { english } from '../../../words'
import * as THREE from 'three'
import { BONES, ghost } from '../stuff'
import { Kit, M } from '../../../core/kit'
import { dress } from '../../../core/materials'
import { text } from '../../../core/text'
import { SITE, toWorld } from '../../../world/site'
import { C, LATER, NOTE } from '../score'

/** One large sheet of the same paper; it carries the words. */
export function board() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(NOTE.s, NOTE.s), new THREE.ShaderMaterial({
    uniforms: { uXray: ghost }, side: THREE.DoubleSide, vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; ${BONES} void main() {
      vec2 e = min(vUv, 1.0 - vUv); float fold = vUv.x - vUv.y; vec3 c = vec3(0.96, 0.81, 0.29), n = vec3(0.1, 0.14, 0.33);
      if (fold > 0.88) discard; if (fold > 0.76) c = vec3(0.8, 0.6, 0.14); if (vUv.y > 0.93) c = vec3(0.9, 0.71, 0.18);
      if (min(e.x, e.y) < 0.008 || abs(fold - 0.76) < 0.006 || fold > 0.872) c = n;
      gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray); }`,
  }))
  m.frustumCulled = false; m.renderOrder = 5.5; return m
}

/** The title, stamped on the empty page beside the wave. Navy over a yellow plate that is a little off register, as in the clip. */
export function heading(tall: boolean) {
  const k = new Kit(), T = tall ? TITLE.tall : TITLE.wide
  k.at(SITE.x, 0, SITE.z + LATER.x, -Math.PI / 2)
  const navy = { ...M.red, top: 'red', lit: 'red', mid: 'red', dark: 'red', under: 'red' } as const
  T.lines.forEach((s, i) => k.lettering(() => k.at(T.x, T.y - i * T.cap * 1.2, NOTE.z - 2, 0, 0, T.tilt).local(() => {
    k.when({ t0: C.s.text[0] - 0.0022 + i * 0.0008, t1: C.s.text[0] - 0.0012 + i * 0.0008, grow: [1, 1, 1], pivot: toWorld(T.x + LATER.x, T.y - i * T.cap * 1.2, NOTE.z) }, () => {
      text(k, s, 'anton', T.cap, T.cap * 0.05, -T.cap * 0.05, { ...M.bone }, { align: T.align, track: 0.02, front: 'bone' })
      text(k, s, 'anton', T.cap, 0, 0, navy, { align: T.align, track: 0.02, front: 'red', z: 0.3 })
    })
  })))
  k.pop(); return dress(k.build(tall ? 'sabah-title-tall' : 'sabah-title'))
}
export const TITLE = {
  wide: { lines: ['HER SABAH', 'BAŞTAN'], x: 1222.5, y: english ? 79 : 75.5, cap: 9, align: 0.5, tilt: 0.02 },
  tall: { lines: ['HER SABAH', 'BAŞTAN'], x: 1166, y: english ? 115 : 123, cap: english ? 7.5 : 9.6, align: 0.5, tilt: 0.02 },
}
