import { onlyOnCard } from './core/upload'
import * as THREE from 'three'
import { T, hisKart } from './districts/popup/score'
import { CRISP_GLSL } from './core/picture'
import { LAW } from './core/law'
import { clamp, span } from './core/rand'
import { HOP, flight, hopY, legAt, legFor, play, tallAt, type Leg } from './score'
import { KEY_T } from './world/site'

/** The runner: drawn frames from the art lane, stood up in the city as a cut-out that always faces the lens. */
interface Atlas { unit: number; sheets: Record<string, { src: string; size: [number, number]; lazy?: boolean }>; frames: Record<string, number[]>; sheetOf: Record<string, string>; clips: Record<string, { frames: string[]; fps: number; stride: number }> }
let atlas: Atlas
const tex: Record<string, THREE.Texture> = {}
const u = { uCalm: LAW.uCalm, uListen:{value:new THREE.Vector3()}, uTex: { value: null as THREE.Texture | null }, uUv: { value: new THREE.Vector4() }, uBox: { value: new THREE.Vector4() }, uXray: { value: 0 }, uPad: { value: new THREE.Vector2() }, uGrow: { value: new THREE.Vector2() }, uLod: { value: 0 }, uPull: { value: 0.975 } }
export const figureMat = new THREE.ShaderMaterial({
  uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  vertexShader: `varying vec2 vQ; uniform vec4 uBox; uniform vec2 uPad; uniform float uPull; void main() { vQ = position.xy * (1.0 + 2.0 * uPad) - uPad; vec4 mv = modelViewMatrix * vec4(uBox.x + vQ.x * uBox.z, uBox.y - vQ.y * uBox.w, 0.0, 1.0); mv.xyz *= uPull; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: /* glsl */ `
    varying vec2 vQ; uniform vec3 uListen; uniform vec4 uCalm; uniform sampler2D uTex; uniform vec4 uUv; uniform vec2 uGrow; uniform float uXray, uLod; ${CRISP_GLSL}
    // Level is given, not derived: at the rim of a frame derivatives jump and the sheet would bleed in as a box.
    float edge(vec2 q) { return all(greaterThan(q, vec2(0.0))) && all(lessThan(q, vec2(1.0))) ? textureLod(uTex, uUv.xy + q * uUv.zw, uLod).a : 0.0; }
    void main() {
      vec2 q=vQ;
      if(uListen.z>0.){
        // A rigid head turn around the collar. The hem stays on the seat.
        float a=uListen.x*(1.-smoothstep(.32,.47,q.y));
        float c=cos(a),s=sin(a);
        vec2 centre=vec2(.485,.38);
        q=centre+mat2(c,s,-s,c)*(q-centre);
        q.y+=uListen.y*(1.-smoothstep(.28,.89,q.y));
      }
      vec2 uv = uUv.xy + clamp(q, 0.0, 1.0) * uUv.zw;
      vec4 t = uLod > 0.0 ? textureLod(uTex, uv, uLod) : crisp(uTex, uv);
      if (any(lessThan(q, vec2(0.0))) || any(greaterThan(q, vec2(1.0)))) t = vec4(0.0);
      // Small, his drawn border thins to nothing. It is grown here so it never falls under a readable width.
      if (uGrow.x > 0.0 && t.a < 0.99) {
        float o = 0.0;
        for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; vec2 d = vec2(cos(a), sin(a)); o = max(o, max(edge(q + d * uGrow), edge(q + d * uGrow * 0.5))); }
        t += vec4(0.957, 0.945, 0.918, 1.0) * o * (1.0 - t.a);
      }
      if (t.a < 0.01) discard;
      t.rgb *= mix(vec3(1.0), vec3(0.2, 0.21, 0.32), uCalm.w);
      if (uXray > 0.5) { float l = dot(t.rgb, vec3(0.33)), g = length(vec2(dFdx(l), dFdy(l))) + length(vec2(dFdx(t.a), dFdy(t.a))); t.rgb = mix(vec3(0.05, 0.047, 0.047), vec3(0.957, 0.945, 0.918), clamp(g * 2.2, 0.0, 1.0)) * t.a; }
      gl_FragColor = t;
    }`,
})
const quad = new THREE.BufferGeometry()
quad.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3])
const man = new THREE.Mesh(quad, figureMat)
man.renderOrder = 6; man.frustumCulled = false
/** Where he touches the world. A hard ellipse, like every other shadow in the film. */
const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.ShaderMaterial({ vertexShader: `void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); mv.xyz *= 0.982; gl_Position = projectionMatrix * mv; }`, fragmentShader: `void main() { gl_FragColor = vec4(vec3(0.0392), 1.0); }`, depthWrite: false }))
disc.renderOrder = 5; disc.frustumCulled = false
export const figure = new THREE.Group()
figure.add(disc, man)

/** Sheets marked lazy belong to a later district and come with it. */
let small = false
export async function loadRunner(half: boolean) {
  small = half
  atlas = await (await fetch('/art/runner/runner.json')).json()
  await sheets(false)
}
export async function sheets(lazy: boolean) {
  await Promise.all(Object.entries(atlas.sheets).filter(([, s]) => !!s.lazy === lazy).map(async ([k, s]) => {
    const b = await (await fetch('/art/runner/' + s.src)).blob(), z = small ? 0.5 : 1
    const bmp = await createImageBitmap(b, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none', resizeWidth: s.size[0] * z, resizeHeight: s.size[1] * z, resizeQuality: 'high' })
    const t = onlyOnCard(new THREE.Texture(bmp as unknown as HTMLImageElement))
    t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true
    tex[k] = t
  }))
}
export const runnerTextures = () => Object.values(tex)

const root = new THREE.Vector3(), R = new THREE.Vector3(), Up = new THREE.Vector3(), Z = new THREE.Vector3(), ahead = new THREE.Vector3(), basis = new THREE.Matrix4()
const loop = (clip: string, n: number) => { const f = atlas.clips[clip].frames; return f[((Math.floor(n) % f.length) + f.length) % f.length] }
const pick = (u: number, steps: [number, string][]) => { for (const [e, n] of steps) if (u < e) return n; return steps[steps.length - 1][1] }

/**
 * Poses follow the ground he covers, but never faster than a drawn run can be read: a hard flick of
 * the wheel makes him cover more ground per pose. Without a clock (dt 0) the pose is pure distance.
 */
const RATE = 15
const gait = { leg: null as Leg | null, want: 0, phase: 0 }
function stride(l: Leg, want: number, dt: number) {
  if (dt === 0) { gait.leg = null; return want }
  if (gait.leg !== l || gait.want === want) { gait.leg = l; gait.want = gait.phase = want }
  const step = want - gait.want, cap = RATE * dt
  gait.want = want; gait.phase += Math.max(-cap, Math.min(cap, step))
  return gait.phase
}
function pose(l: Leg, p: number, time: number, side: boolean, dt: number, along: number): string {
  const t = span(p, l.p0, l.p1)
  if (l.how === 'run') {
    // Strides are counted on the surface he runs on, so feet hold the ground even on a moving roof.
    const a = l.a(p), b = l.b(p), d = Math.hypot(b[0] - a[0], b[2] - a[2]) * t
    const name = side ? 'run-side' : 'run-back', clip = atlas.clips[name]
    return loop(name, stride(l, (d / (tallAt(p) * clip.stride)) * clip.frames.length, dt))
  }
  if (l.how === 'drive') {
    // Drawn for three angles from the side: 0, 34 and 68 degrees.
    if (p < T.seat + 0.0014) return 'jump-in-2'
    if (along > 0.93) return p < T.go + 0.001 ? 'drive-side-3' : 'drive-side-1'
    if (along > 0.63) return 'jump-in-2'
    const w = hisKart(p).turn
    return w < -0.07 ? 'drive-back-1' : w > 0.07 ? 'drive-back-2' : p > 1.387 && p < 1.4 ? 'drive-back-3' : 'drive-back-0'
  }
  // The last player left: seen from behind, looking up at him.
  if (l.how === 'face') return loop('face-up', time * 4)
  if (l.how === 'reins') return 'ride-side-0'
  if (l.how === 'surf') return loop(side ? 'ride-side' : 'ride-back', time * 7)
  if (l.how === 'proud') {
    const h = play.hop
    if (p >= KEY_T && h !== null) return pick(h, [[0.1, 'stomp-hit'], [HOP, 'stomp-up'], [HOP + 0.12, 'stomp-hit'], [9, 'stomp-rise']])
    return 'stomp-proud'
  }
  if (l.how === 'stand') {
    if (l.p0 > KEY_T && p < KEY_T + 0.012) return p < KEY_T + 0.007 ? 'stomp-hit' : 'stomp-rise'
    return loop('perch', time * 1.3)
  }
  const lead = l.lead ?? 0, end = 1 - (l.settle ?? 0), k = flight(l, t)
  if (t < lead) return t < lead * 0.55 ? 'leap-rise' : 'leap-land'
  if (t >= end && l.into) return `${l.into}-1`
  if (t >= end) return l.how === 'stomp' ? 'stomp-hit' : t < end + (1 - end) * 0.6 ? 'leap-land' : 'leap-rise'
  if (l.into && k > 0.6) return `${l.into}-0`
  if (l.how === 'stomp') return pick(k, [[0.14, 'leap-takeoff'], [0.42, 'leap-stretch'], [0.56, 'leap-tuck'], [2, 'stomp-up']])
  return (l.apex ?? 0) > 10 ? pick(k, [[0.07, 'leap-takeoff'], [0.58, 'leap-stretch'], [0.74, 'leap-tuck'], [2, 'leap-fall']]) : pick(k, [[0.18, 'leap-takeoff'], [0.68, 'leap-stretch'], [2, 'leap-fall']])
}

let salute:number|null=null
export function runner(p: number, time: number, cam: THREE.PerspectiveCamera, dt: number, resY: number, dpr: number, song:number|null=null) {
  const l = legFor(p)
  figure.visible = !!l && !!atlas
  if (!l || !atlas) return
  root.set(...legAt(l, p))
  const A = l.a(p), B = l.b(p), ground = root.y
  cam.matrixWorld.extractBasis(R, Up, Z)
  if (l.how === 'surf') ahead.set(1, 0, 0); else if (l.how === 'drive' || l.how === 'face') ahead.set(0, 0, 1); else ahead.set(B[0] - A[0], 0, B[2] - A[2])
  const len = ahead.length(), along = len > 1e-4 ? ahead.dot(R) / len : 1, side = Math.abs(along) > 0.62
  let name=pose(l,p,time,side,dt,along)
  const duet=p>=1.709&&p<=1.7145
  if(!duet)salute=null
  u.uListen.value.set(0,0,0)
  if(name==='drive-back-0' && time>0 && (p>1.51&&p<1.586 || p>1.66&&p<1.718)){
    const gain=p<1.6?span(p,1.51,1.518)*(1-span(p,1.58,1.586)):span(p,1.66,1.674)*(1-span(p,1.7145,1.718))
    const t=Math.floor((song??time)*12)/12
    const look=p<1.6?.08:.16*Math.cos(1.28*t)
    const nod=Math.max(0,Math.cos(t*Math.PI*(p<1.6?2.85:3)))
    u.uListen.value.set((look-.075*nod)*gain,gain*(.011*Math.sin(t*2.1)-.032*nod),1)
    if(duet){
      salute??=time
      const since=time-salute
      if(since>.58&&since<1.37){name='drive-back-3';u.uListen.value.z=0}
    }
  }
  const f = atlas.frames[name], sheet = atlas.sheetOf[name], size = atlas.sheets[sheet].size
  // A jump straight to a district can arrive before its lazy sheet does.
  if (!tex[sheet]) { figure.visible = false; return }
  if (l.how === 'proud') root.y += hopY()
  const tall = tallAt(p), k = tall / atlas.unit
  u.uTex.value = tex[sheet]; u.uUv.value.set(f[0] / size[0], f[1] / size[1], f[2] / size[0], f[3] / size[1]); u.uBox.value.set(-f[4] * k, f[5] * k, f[2] * k, f[3] * k)
  const px = (tall * resY) / (2 * Math.tan((cam.fov * Math.PI) / 360) * root.distanceTo(cam.position)), grow = (Math.max(0, 2.7 * dpr - px * 0.0135) / px) * atlas.unit
  u.uLod.value = Math.max(0, Math.log2((atlas.unit * (tex[sheet].image as ImageBitmap).width) / (size[0] * px)) - 0.35)
  u.uGrow.value.set(grow / f[2], grow / f[3]); u.uPad.value.set((grow + 1) / f[2], (grow + 1) / f[3])
  // Upright in the world whatever the lens rolls; leaning a little into the arc while he flies.
  Up.set(0, 1, 0).addScaledVector(Z, -Z.y).normalize(); R.crossVectors(Up, Z)
  const t = span(p, l.p0, l.p1), air = (l.how === 'jump' || l.how === 'stomp') ? flight(l, t) : 0, flying = air > 0 && air < 1
  // In a swerve he hangs into the bend with the kart.
  const lean = flying ? (0.5 - air) * (l.into ? 0.1 : 0.36) : l.how === 'drive' ? -0.8 * hisKart(p).turn : 0
  // A step toward the lens keeps his feet out of the ground. In the kart its near side has to cover his legs instead.
  u.uPull.value = name === 'jump-in-1' ? 1.012 : l.how === 'drive' ? 0.998 : 0.975
  basis.makeBasis(R, Up, Z); man.quaternion.setFromRotationMatrix(basis); man.rotateZ(lean)
  man.position.copy(root)
  // Shadow stays on whatever he left or is about to reach, and thins out with height.
  const near = flying ? Math.max(1 - air / 0.2, 1 - (1 - air) / 0.4, 0) : 1, hop = l.how === 'proud' ? 1 - 0.5 * clamp(hopY() / 6) : 1
  disc.visible = near > 0.02 && l.how !== 'drive'
  // It waits where he will land: shadow and feet have to meet.
  if (flying) { const q = air < 0.5 ? A : B; disc.position.set(q[0], q[1] + 0.05, q[2]) } else disc.position.set(root.x, ground + 0.05, root.z)
  // Seen edge-on or from below a flat ellipse vanishes, and with it the contact. It keeps a pen's width.
  const pen = (tall / px) * 2.5 * dpr
  disc.quaternion.copy(man.quaternion); if (lean) disc.rotateZ(-lean)
  disc.scale.set(tall * 0.3 * near * hop, Math.max(pen, tall * 0.27 * 0.42 * Math.abs(Z.y)) * Math.min(1, near * 1.6), 1)
}
