import * as THREE from 'three'
import cast from './cast.json'
import { cel } from './cel'

export type Pose = keyof typeof cast.rect
/** One drawing out of the sheet. `wet`: the part of it under the crest is printed the other way round, navy with a pale line. */
export class Figure {
  readonly mesh; readonly u
  constructor(sheet: THREE.Texture, order: number, wet = false) {
    this.u = { uSheet: { value: sheet }, uRect: { value: new THREE.Vector4() }, uAt: { value: new THREE.Vector4() }, uFoot: { value: new THREE.Vector3() }, uSize: { value: new THREE.Vector2(...cast.size) }, uLine: { value: new THREE.Vector4(0, -1e4, 0, 1) } }
    this.mesh = cel(new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0), this.u, /* glsl */ `varying vec2 vT, vP; uniform vec4 uRect, uAt; uniform vec3 uFoot;
      /*main*/ vec2 q = vec2(position.x, 1.0 - position.y) * uRect.zw; vT = uRect.xy + q; vec2 m = vec2(q.x - uFoot.x, uFoot.y - q.y) * abs(uAt.w); if (uAt.w < 0.0) m.x = -m.x; float C = cos(uFoot.z), S = sin(uFoot.z); P = uAt.xyz + vec3(C * m.x - S * m.y, S * m.x + C * m.y, 0.0); vP = P.xy;`,
      /* glsl */ `varying vec2 vT, vP; uniform sampler2D uSheet; uniform vec2 uSize; uniform vec4 uLine, uRect;
      vec4 px(vec2 q) { return texture2D(uSheet, clamp(q, uRect.xy + 0.5, uRect.xy + uRect.zw - 0.5) / uSize); }
      /*main*/ vec4 t = px(vT); a = t.a; c = t.rgb / max(t.a, 0.001);
        ${wet ? /* glsl */ `if (dot(vP - uLine.xy, uLine.zw) > 0.0) discard;
          float k = 1e9; for (int i = 0; i < 10; i++) { float w = float(i) * 0.6283; vec4 q = px(vT + 2.6 * vec2(cos(w), sin(w))); k = min(k, q.a < 0.5 ? 1.0 : dot(q.rgb, vec3(0.34))); } c = mix(WHITE, vec3(0.150, 0.193, 0.340), smoothstep(0.42, 0.56, k));` : ''}`, order, { clear: true })
    this.mesh.visible = false
  }
  /** Stands (or hangs) at x, y, z with `h` metres for the full height of a standing figure; a negative height turns it round. */
  put(id: Pose, x: number, y: number, z: number, h: number, turn = 0) {
    const [a, b, w, t, fx, fy] = cast.rect[id]; this.u.uRect.value.set(a, b, w, t); this.u.uFoot.value.set(fx, fy, turn)
    this.u.uAt.value.set(x, y, z, h / TALL[id]); this.mesh.visible = true
  }
}
/** Pixels from sole to crown of the standing figure each drawing was made for, so nobody grows when the pose changes. */
const TALL: Record<Pose, number> = { run1: 720, run2: 720, run3: 720, leap: 760, swept: 830, arun: 440, give: 636, hail1: 712, hail2: 712, stand: 712, lamp: 624, tree: 554 }
