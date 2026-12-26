import * as THREE from 'three'
import { mix, smooth, span } from '../../core/rand'
import type { Quad } from '../../sheet'
import { bothAt } from './board'
import { cel } from './duet'
import seat from './hush.json'
import { acetate, microphone } from './ink'
import type { Finger } from '../../accept'
import { C, spring } from './score'
import { BONES, cards, ghost, over, portraits } from './stuff'

/**
 * The calm before the merge. One line of light runs up the road and on into the sky; the two stand on either side of it,
 * each with her palm against it. His push presses the key, and the same line becomes the stand they both take hold of.
 */
const { hush, ready, press, rise, burst } = C.m
/** What the street does, by p alone: how far it is out, how many windows burn, how dark the people in it are, and whose arms are up. */
export function mood(p: number) {
  if (p <= hush[0] || p >= 1.709) return { dark: 0, lamps: 1, dim: 0, arms: undefined, stir: 1 }
  const h = span(p, ...hush), r = span(p, ...rise), hit = p >= burst
  return {
    dark: span(h, 0.03, 0.42), lamps: hit ? 1.1 : r > 0 ? span(r, 0.02, 0.88) ** 0.5 : 1.05 * (1 - span(h, 0.03, 0.42)),
    dim: hit ? 0 : Math.round(span(h, 0.05, 0.4) * 4) / 4,
    // One arm, then ten, and on the hit everybody.
    arms: hit ? undefined : (rank: number) => {
      if (r <= 0) return 1 - smooth(span(h, 0.06 + 0.3 * rank, 0.3 + 0.3 * rank))
      const at = rank === 0 ? 0.16 : 0.34 + 1.05 * Math.sqrt(rank)
      // The rest of the street draws breath with them: shoulders and elbows, not yet a hand in the air.
      return Math.max(smooth(span(r, at, at + 0.07)), 0.34 * smooth(span(r, 0.5 + 0.2 * rank, 0.74 + 0.14 * rank)))
    },
    stir: hit ? 1 : r > 0 ? 0.06 + 0.3 * span(r, 0.3, 0.85) * (1 - span(r, 0.86, 0.9)) : 1 - 0.94 * smooth(span(h, 0, 0.4)),
  }
}

/** Words of the quiet verse: [second, whose, shape of the mouth]. 1 parted, 2 round, 0 closed. */
const VERSE: [number, 'b' | 'o' | 'x', number][] = [
  [142.44, 'b', 1], [142.8, 'b', 0], [143.12, 'b', 2], [143.38, 'b', 1], [143.58, 'b', 0], [143.78, 'b', 1], [144.16, 'b', 2], [144.62, 'b', 0],
  [144.9, 'o', 1], [145.3, 'o', 0], [145.68, 'o', 2], [146.2, 'o', 1], [146.52, 'o', 2], [146.82, 'o', 0], [147.04, 'o', 1], [147.38, 'o', 2], [147.7, 'o', 1], [148.06, 'o', 2], [148.9, 'o', 0],
  [149.3, 'b', 1], [150.42, 'b', 0], [150.5, 'b', 1], [150.94, 'b', 1], [151.5, 'b', 0], [151.9, 'b', 2], [152.76, 'b', 1], [153.04, 'b', 0], [153.3, 'b', 1], [153.82, 'b', 2], [154.4, 'b', 0],
]
const VERSE_AT = 142.0, VERSE_LONG = 15.4
function lips(t: number, who: 'b' | 'o') { let m = 0; for (const [at, w, s] of VERSE) { if (at > t) break; if (w === who || w === 'x') m = s } return m }

const GRID = 26
function singer(tex: Record<'calm' | 'breath' | 'voice' | 'round', THREE.Texture>, side: -1 | 1) {
  const s = side < 0 ? seat.blue : seat.orange, [w, h] = s.size
  const u = {
    uCalmMap: { value: tex.calm }, uBreathMap: { value: tex.breath }, uVoice: { value: tex.voice }, uRound: { value: tex.round }, uXray: ghost,
    uBox: { value: new THREE.Vector4() }, uSize: { value: new THREE.Vector2(w, h) }, uFace: { value: new THREE.Vector4(...s.face as [number, number, number, number]) },
    uPin: { value: new THREE.Vector2() }, /** pose, face, breath, hair */ uAct: { value: new THREE.Vector4() }, /** light: how far it reaches, and how low it burns */ uGlow: { value: new THREE.Vector2(1, 1) },
    uCrop: { value: new THREE.Vector3() }, uView: { value: new THREE.Vector2() }, uSide: { value: side },
  }
  const mat = new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: /* glsl */ `
      uniform vec4 uBox, uAct; uniform vec2 uSize, uPin, uView; uniform float uSide; varying vec2 vUV, vAt; varying float vFar;
      void main() {
        vec2 uv = vec2(position.x + .5, .5 - position.y), d = uv * uSize - uPin; vUV = uv;
        float far = max(0., d.x * uSide), up = 1. - smoothstep(900., 1500., uv.y * uSize.y);
        // Ribs and shoulders lift; the palm stays where it lies on the line.
        d.y -= uAct.z * up * smoothstep(60., 330., far);
        d.x -= uSide * uAct.z * .35 * up * smoothstep(150., 420., far) * (1. - smoothstep(420., 800., far));
        // Hair follows late, and only at its ends.
        float tip = smoothstep(480., 1150., far) * smoothstep(300., 1500., uv.y * uSize.y);
        d += tip * vec2(uSide * 26., -9.) * uAct.w * (1. + .5 * sin(uv.y * 9.));
        vAt = uBox.xy + d * uBox.z; vFar = far;
        gl_Position = vec4(vAt / uView * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uCalmMap, uBreathMap, uVoice, uRound; uniform vec4 uAct, uFace; uniform vec2 uSize, uGlow, uView; uniform vec3 uCrop; uniform float uSide;
      varying vec2 vUV, vAt; varying float vFar; ${BONES}
      vec4 cel(vec2 uv) { return uAct.x > .5 ? texture2D(uBreathMap, uv, -.5) : texture2D(uCalmMap, uv, -.5); }
      void main() {
        // The board covers her; beside it she ends on the same slant as in the merged picture.
        if (vAt.y > uCrop.x - max(0., abs(vAt.x - uView.x * .5) - uCrop.y) * uCrop.z) discard;
        vec4 t = cel(vUV);
        vec2 f = (vUV * uSize - uFace.xy) / uFace.zw;
        // Other drawings of the same face, never a shape on top of it.
        vec2 fx = dFdx(f) * .7, fy = dFdy(f) * .7;
        if (uAct.x < .5 && uAct.y > .5 && min(f.x, f.y) > .01 && max(f.x, f.y) < .99) t = uAct.y > 1.5 ? textureGrad(uRound, f, fx, fy) : textureGrad(uVoice, f, fx, fy);
        if (t.a < .99) {
          vec2 px = fwidth(vUV) * 1.25;
          float rim = max(max(cel(vUV + vec2(px.x, 0.)).a, cel(vUV - vec2(px.x, 0.)).a), max(cel(vUV + vec2(0., px.y)).a, cel(vUV - vec2(0., px.y)).a));
          t += vec4(.02, .012, .05, 1.) * smoothstep(.2, .75, rim) * (1. - t.a);
        }
        if (t.a < .02) discard;
        // Two low lights: what faces the line is lit, behind the ear it falls into one flat shadow, the ends of the hair into the next.
        float l = dot(t.rgb, vec3(.35, .45, .2)) / max(t.a, .01), reach = vFar / uSize.x - l * .16 + (vUV.y - .45) * .22;
        vec3 shade = uSide < 0. ? vec3(.36, .40, .72) : vec3(.66, .34, .36);
        float lit = reach < uGlow.x * .40 ? 1. : 0., deep = reach < uGlow.x * .74 ? 1. : .5;
        t.rgb *= mix(shade * deep, vec3(1.), lit) * uGlow.y;
        if (uXray > .5) t.rgb = bones(t.rgb, t.a) * t.a;
        gl_FragColor = t;
      }`,
  })
  portraits.push(mat)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, GRID, GRID * 1.5), mat)
  mesh.frustumCulled = false; mesh.renderOrder = side < 0 ? 5.4 : 5.3
  return { mesh, u, seat: s }
}

/** Behind them: one disc, cut by the line into her colour and hers. Under it the dust of the fight comes down. */
function disc() {
  const u = { uView: { value: new THREE.Vector2() }, uAt: { value: new THREE.Vector4() }, uOpen: { value: new THREE.Vector4() }, uTime: { value: 0 }, uXray: ghost }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: /* glsl */ `
      uniform vec2 uView; uniform vec4 uAt, uOpen; uniform float uTime, uXray;
      float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        if (uXray > .5) discard;
        vec2 px = uView / uOpen.zw, q = vec2(gl_FragCoord.x, uOpen.w - gl_FragCoord.y) * px;
        if (q.y > uAt.w) discard;
        float side = q.x < uAt.x ? -1. : 1.;
        // Each half comes with its singer.
        vec2 d = (q - uAt.xy - vec2(side * uOpen.x, 0.)) / uAt.z; if (d.x * side < 0.) discard;
        float r = length(d), e = fwidth(r), heat = uOpen.y;
        vec4 c = vec4(0.);
        vec3 a = side < 0. ? mix(vec3(.035, .095, .42), vec3(.16, .52, 1.), heat) : mix(vec3(.40, .085, .01), vec3(1., .46, .08), heat);
        vec3 b = side < 0. ? mix(vec3(.018, .045, .21), vec3(.05, .2, .72), heat) : mix(vec3(.19, .035, .008), vec3(.72, .17, .02), heat);
        c = mix(c, vec4(b, 1.), clamp((1. - r) / e + .5, 0., 1.)); c = mix(c, vec4(a, 1.), clamp((.78 - r) / e + .5, 0., 1.));
        gl_FragColor = c;
        if (c.a < .01) discard;
      }`,
  }))
  mesh.frustumCulled = false; mesh.renderOrder = 4.9
  return { mesh, u }
}
/** Paper dust: eighteen flat flakes, each on its own slow way down. */
function dust() {
  const n = 18, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 0, -1, 0, 1, 0, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
  g.setAttribute('iSeed', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => i + 1)), 1)); g.instanceCount = n
  const u = { uView: { value: new THREE.Vector2() }, uAt: { value: new THREE.Vector4() }, uTime: { value: 0 }, uShow: { value: 0 }, uXray: ghost }
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: /* glsl */ `attribute float iSeed; uniform vec2 uView; uniform vec4 uAt; uniform float uTime, uShow; varying vec3 vC; float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        float s = iSeed, life = fract(h(s) + uTime * (.018 + .02 * h(s + 3.))), side = mod(s, 2.) < .5 ? -1. : 1., big = uAt.z * (.006 + .009 * h(s + 9.)) * uShow;
        vec2 c = uAt.xy + vec2(side * (.10 + 1.1 * h(s + 5.)) + .05 * sin(uTime * .5 + s), -1.05 + 2.1 * life) * uAt.z;
        float a = uTime * (.3 + .5 * h(s + 2.)) + s, k = .35 + .65 * abs(cos(uTime * .7 + s)); vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * (position.xy * vec2(1., k)) * big * smoothstep(0., .1, life) * (1. - smoothstep(.85, 1., life));
        vC = side < 0. ? vec3(.38, .72, 1.) : vec3(1., .62, .26); if (c.y > uAt.w) p *= 0.;
        gl_Position = vec4((c + p) / uView * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
      }`,
    fragmentShader: 'varying vec3 vC; uniform float uXray; void main() { if (uXray > .5) discard; gl_FragColor = vec4(vC, 1.); }',
  }))
  mesh.frustumCulled = false; mesh.renderOrder = 4.95; return { mesh, u }
}

/** The line itself: her blue, a white heart, her orange. Thin as light in the quiet, thick as a stand when it is taken hold of. */
function beam() {
  const u = { uView: { value: new THREE.Vector2() }, uAt: { value: new THREE.Vector4() }, uWide: { value: 1 }, uPole: { value: 0 }, uXray: ghost }
  const mat = new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: `uniform vec2 uView; uniform vec4 uAt; varying float vX; void main() { vX = position.x * 60.; gl_Position = vec4(vec2(uAt.x + vX, mix(uAt.y, uAt.z, .5 - position.y)) / uView * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`,
    fragmentShader: /* glsl */ `varying float vX; uniform float uWide, uPole; ${BONES}
      void main() {
        float a = abs(vX) / uWide, e = fwidth(a), ink = 1. + .7 * uPole;
        if (a > ink + e) discard;
        vec3 c = vX < 0. ? vec3(.40, .81, 1.) : vec3(1., .58, .19);
        c = mix(c, vec3(1., .97, .88), (1. - uPole) * clamp((.46 - a) / e + .5, 0., 1.));
        c = mix(c, vec3(.04, .027, .11), clamp((a - 1.) / e + .5, 0., 1.) * uPole);
        float k = clamp((ink - a) / e + .5, 0., 1.);
        gl_FragColor = vec4((uXray > .5 ? bones(c, 1.) : c) * k, k);
      }`,
  })
  portraits.push(mat)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); mesh.frustumCulled = false; mesh.renderOrder = 4.92
  return { mesh, u }
}

/**
 * The key: a cap like those under his finger at the beginning, seen from the front, half hers and half hers. It stands out of the
 * dark on a tall skirt, breathes, and sends a ring out with every breath. At the bottom both halves are one colour.
 */
function keycap() {
  const word = acetate(1560, 296, (g) => { g.fillStyle = '#fff'; g.font = '171px Anton'; g.textAlign = 'center'; g.fillText('ACCEPT BOTH CHANGES', 780, 218) })
  const u = {
    uWord: { value: word }, uXray: ghost, uView: { value: new THREE.Vector2() }, /** middle of the foot, width and height of the face */ uAt: { value: new THREE.Vector4() },
    /** how far the face stands over its foot now, and at rest */ uUp: { value: new THREE.Vector2() }, /** brightness 0 to 1, one colour 0 or 1, two rings in pixels */ uGlow: { value: new THREE.Vector4() },
  }
  const mat = new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: `uniform vec2 uView; uniform vec4 uAt; varying vec2 vP; void main() { vP = position.xy * (uAt.zw * vec2(1., 2.2) + vec2(uAt.w * 3.)) ; vec2 at = uAt.xy + vec2(vP.x, -vP.y); vP.y = -vP.y; gl_Position = vec4(at / uView * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform sampler2D uWord; uniform vec4 uAt, uGlow; uniform vec2 uUp; ${BONES}
      float box(vec2 p, vec2 c, vec2 h) { vec2 d = abs(p - c) - h; return max(d.x, d.y); }
      float on(float d) { return clamp(.5 - d / fwidth(vP.x), 0., 1.); }
      void main() {
        float w = uAt.z * .5, h = uAt.w, side = vP.x < 0. ? 0. : 1., pen = max(2., h * .045); const vec3 INK = vec3(.02, .012, .05);
        vec4 c = vec4(0.);
        // Rings: a thin frame that leaves the key and gets thinner on its way.
        vec2 mid = vec2(0., -uUp.y - h * .5 + uUp.y * .5), half_ = vec2(w + h * .1, h * .5 + uUp.y * .5);
        for (int i = 0; i < 2; i++) { float e = i == 0 ? uGlow.z : uGlow.w; if (e > 0.) { float d = abs(box(vP, mid, half_ + e)) - pen * .8 * (1. - e / (h * (i == 0 ? .52 : .84))); c = mix(c, vec4(i == 1 ? vec3(1., .80, .35) : mix(vec3(.36, .68, 1.), vec3(1., .56, .22), side), 1.), on(d)); } }
        // The skirt, wider at the foot; what is left of it is how far the key can still go.
        float y = clamp(-vP.y / (uUp.x + h * .12), 0., 1.), lean = w + mix(h * .13, h * .03, y), skirt = max(abs(vP.x) - lean, max(vP.y, -vP.y - uUp.x - h * .5));
        c = mix(c, vec4(INK, 1.), on(skirt - pen));
        vec3 wall = mix(vec3(.09, .22, .66), vec3(.58, .19, .025), side); wall = mix(wall, vec3(.66, .38, .08), uGlow.y);
        // Its lower half turns under, away from what light there is.
        if (vP.y > -uUp.y * .42) wall *= .62;
        c = mix(c, vec4(wall * (.75 + .25 * uGlow.x), 1.), on(skirt));
        // The face.
        vec2 f = vec2(vP.x, vP.y + uUp.x + h * .5); float face = max(abs(f.x) - w, abs(f.y) - h * .5);
        vec3 top = mix(mix(vec3(.13, .37, .86), vec3(.40, .72, 1.), uGlow.x), mix(vec3(.80, .27, .03), vec3(1., .60, .24), uGlow.x), side); top = mix(top, vec3(1., .80, .35), uGlow.y);
        c = mix(c, vec4(INK, 1.), on(face - pen * .5)); c = mix(c, vec4(top, 1.), on(face));
        // Printed as those on his keyboard are: a line inside the edge, then the word.
        c.rgb = mix(c.rgb, INK, on(abs(face + h * .115) - pen * .42));
        vec2 uv = vec2(f.x / uAt.z + .5, f.y / (uAt.z * .18974) + .5); if (abs(uv.y - .5) < .5 && abs(uv.x - .5) < .5) c.rgb = mix(c.rgb, INK, texture2D(uWord, uv, -.5).a);
        if (c.a < .01) discard;
        if (uXray > .5) c.rgb = bones(c.rgb, 1.) * c.a;
        gl_FragColor = c;
      }`,
  })
  cards.push(mat)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); mesh.frustumCulled = false; mesh.renderOrder = 5.9
  return { mesh, u }
}
function plate() {
  // No sheet of black: the night of the street, hers and hers, is ground enough for the words.
  return acetate(1280, 214, (g) => { for (const [x, c] of [[0, '#04081c'], [640, '#120502']] as const) { g.fillStyle = c; g.fillRect(x, 0, 640, 214) } })
}

export type Cast = Record<'calm' | 'breath' | 'voice' | 'round', THREE.Texture>
export class Hush {
  readonly group = new THREE.Group()
  panel: Quad | null = null
  /** The second of the song, when it is heard. */ song: number | null = null
  /** When something of it was last heard. */ private heard = -1e9
  private blue; private orange; private disc = disc(); private dust = dust(); private beam = beam(); private road = beam()
  private mic = cel(microphone(), 5.6); private cap = keycap(); private plate = cel(plate(), 5.88)
  private since: number | null = null
  /** His hand on the key (accept.ts). */ finger: Finger = { hot: false, sink: 0 }
  /** Where the key can be pressed, in pixels, once it stands there. */ key: { x: number; y: number; w: number; h: number } | null = null
  /** The words of the board step back behind the key. */ back = false
  constructor(blue: Cast, orange: Cast) {
    this.blue = singer(blue, -1); this.orange = singer(orange, 1)
    this.group.add(this.disc.mesh, this.beam.mesh, this.road.mesh, this.orange.mesh, this.blue.mesh, this.dust.mesh, this.mic.mesh, this.plate.mesh, this.cap.mesh)
    this.group.visible = false
  }
  get textures() { return [this.blue, this.orange].flatMap((s) => [s.u.uCalmMap.value, s.u.uBreathMap.value, s.u.uVoice.value, s.u.uRound.value]).concat([this.mic, this.plate].map((c) => c.u.uMap.value), [this.cap.u.uWord.value]) }
  /** `wall` is where the words hung in the fight, on the screen: the plate is what stays of that board. */
  update(p: number, tall: boolean, time: number, calm: boolean, wall: Quad | null) {
    this.panel = this.key = null; this.back = false
    this.group.visible = p >= C.m.text[0] && p < burst
    if (!this.group.visible) { this.since = null; return }
    const W = innerWidth, H = innerHeight, c = W / 2, view = [W, H] as const
    const h = span(p, ...hush), r = calm ? 0 : span(p, ...rise), quiet = p > hush[0]
    // The line on the road, there since the board has stood empty.
    const foot = (tall ? 0.582 : 0.7) * H, edge = (tall ? 0.645 : 0.785) * H, size = (tall ? 0.47 : 0.94) * (tall ? Math.min(W / 390, H / 775) : Math.min(W / 1110, H / 900))
    const wide = mix(mix(4.5, tall ? 1.7 : 2.3, smooth(span(h, 0.1, 0.5))) * size / (tall ? 0.47 : 0.8), size * 7, smooth(span(r, 0.1, 0.5)))
    this.road.mesh.visible = p >= 1.674
    this.road.u.uView.value.set(...view); this.road.u.uAt.value.set(c, foot - 1, foot + (edge - foot) * smooth(span(p, 1.674, 1.689)), 0); this.road.u.uWide.value = wide; this.road.u.uPole.value = 1 - smooth(span(h, 0.1, 0.4)) + smooth(span(r, 0.1, 0.4))
    for (const o of [this.disc.mesh, this.beam.mesh, this.orange.mesh, this.blue.mesh, this.dust.mesh, this.mic.mesh, this.plate.mesh, this.cap.mesh]) o.visible = quiet
    if (!quiet) { this.since = null; return }
    if (h < 0.9 && r <= 0) this.since = null; else this.since ??= time
    const frame = (n: number) => (calm ? 0 : Math.floor(time * n) / n), t = frame(12), slow = frame(8)

    /* ---- Where everything stands ---- */
    const y0 = tall ? 0.135 * H : Math.max(70, 0.075 * H), k = tall ? Math.min(W / 1720, (0.47 * H) / 1640) : (0.555 * H) / 1500
    const kw = tall ? Math.min(W * 0.84, 0.5 * H) : Math.min(0.33 * W, 0.5 * H), kh = Math.max(46, kw * 0.19), ky = (tall ? 0.56 : 0.592) * H, crop = ky + kh * 0.6
    // How far down the key is: by his finger, or by a hand that pushes the film; past the press it stays down.
    const sink = p >= press ? 1 : Math.max(this.finger.sink, span(p, ready + 0.00002, press) ** 1.5), awake = p >= press || sink > 0 || this.finger.hot

    /* ---- Who sings, who listens ---- */
    if (this.song !== null) this.heard = time
    // Whoever hears the song sees it sung. Where it holds its breath, they do, with closed lips; only without sound does the clock count.
    const at = this.song !== null && this.song > 140 && this.song < 160.3 ? this.song : time - this.heard < 4 ? VERSE_AT : VERSE_AT + ((time - (this.since ?? time)) % VERSE_LONG)
    const lung = calm ? 0 : Math.sin(slow * 1.55), hair = calm ? 0 : Math.sin(slow * 0.9 - 0.7)
    // Three exposures out of the dark, then she is there. The palm arrives last.
    const come = h < 0.44 ? -1 : h < 0.55 ? 1 : h < 0.66 ? 0.42 : h < 0.78 ? 0.12 : 0
    const inhale = smooth(span(r, 0.38, 0.88)), pose = r > 0.42 ? 1 : 0
    for (const s of [this.blue, this.orange]) {
      const side = s === this.blue ? -1 : 1, u = s.u, me = side < 0 ? 'b' : 'o'
      s.mesh.visible = come >= 0
      const pin = pose ? s.seat.fist : [s.seat.palm[0], s.seat.palm[1]]
      u.uPin.value.set(pin[0], pin[1]); u.uView.value.set(...view)
            // Palms lie on either side of the line; fists go round the stand, one over the other.
      u.uBox.value.set(c + side * (pose ? -74 * k : wide * 1.15 + Math.max(0, come) * 300 * k), y0 + k * (pose ? 1060 + side * -58 : s.seat.palm[1] + (side > 0 ? 60 : 0)), k, 0)
      // Eyes open for the other when she sings, and both look up when the key goes down.
      const wake = awake ? 1 : 0, listens = !calm && lips(at, me) === 0 && (side < 0 ? at > 146.4 && at < 148.6 : (at > 143.3 && at < 144.5) || (at > 151 && at < 153.4))
      const mouth = calm ? 0 : lips(at, me)
      u.uAct.value.set(pose, h < 0.95 ? 0 : wake ? 1 : listens ? 1 : mouth === 0 ? 0 : 2, 5 * lung * (1 - inhale) + 34 * inhale, hair * 0.8 * (1 - inhale) + 1.6 * smooth(span(r, 0.55, 0.9)))
      u.uGlow.value.set(come > 0 ? 0 : mix(1, 1.9, smooth(span(r, 0.2, 0.85))), come >= 1 ? 0.3 : come > 0.3 ? 0.55 : come > 0 ? 0.8 : 1)
      u.uCrop.value.set(crop, kw / 2 - 4, tall ? 0.5 : 0.74)
    }
    /* ---- The disc breathes in with them and ends as a bright coin behind the microphone ---- */
    const opened = come < 0 ? 0 : come > 0.3 ? 0.35 : come > 0 ? 0.7 : 1, mouthY = y0 + k * 640, draw = smooth(span(r, 0.4, 0.88))
    this.disc.mesh.visible = opened > 0
    this.disc.u.uView.value.set(...view)
    { const v = this.disc.u; v.uAt.value.set(c, mix(y0 + k * 860, mouthY, draw), k * 980 * mix(1, 0.3, draw) * (1 + 0.006 * lung), crop); v.uOpen.value.set((1 - opened) * 260 * k, mix(0.05, 1, draw), innerWidth * devicePixelRatioOf(), innerHeight * devicePixelRatioOf()) }
    { const v = this.dust.u; v.uView.value.set(...view); v.uAt.value.set(c, y0 + k * 800, k * 1050, crop); v.uTime.value = t; v.uShow.value = opened * (1 - draw); this.dust.mesh.visible = opened > 0 && draw < 1 && !calm }

    /* ---- The line, and what it becomes ---- */
    const lift = smooth(span(r, 0.05, 0.5)), ms = size * (tall ? 1 : 0.62), top = mix(ky + 90 * ms, mouthY, lift)
    const flash = p >= press ? 1 - span(p, press, press + 0.0009) : 0
    this.beam.u.uView.value.set(...view); this.beam.u.uWide.value = wide * (1 + 2.2 * flash); this.beam.u.uPole.value = this.road.u.uPole.value
    // Before it is a stand it goes on into the sky; the microphone takes the end of it along.
    const sky = mix(foot, -4, smooth(span(h, 0.5, 0.8)))
    this.beam.u.uAt.value.set(c, r > 0.04 ? top : sky, foot, 0)
    this.mic.mesh.visible = r > 0.04; this.mic.place(c, top, 120, 180, ms * spring(span(r, 0.04, 0.16)), 60, 77)

    /* ---- What is left of the board: one choice, the sentence, the two links ---- */
    const bw = tall ? W : Math.min(0.91 * W, Math.max(626, 800 * Math.min(W / 1110, H / 900))), pw = bw * 0.70, ph = (pw * 107) / 640, py = ky + kh * 1.38 + (tall ? 0 : ph * -0.02)
    const settle = smooth(span(h, 0.1, 0.6)), home: Quad = [[c - pw / 2, py], [c + pw / 2, py], [c + pw / 2, py + ph], [c - pw / 2, py + ph]]
    const q = wall ? wall.map((a, i) => [mix(a[0], home[i][0], settle), mix(a[1], home[i][1], settle)]) as Quad : home
    this.plate.mesh.visible = !tall
    if (!tall) { this.panel = q; const flat = settle * 0.2 * ph; this.plate.place(q[0][0], q[0][1] + flat, q[1][0] - q[0][0], q[2][1] - q[0][1] - 2 * flat) }
    // The choice in the row over the conflict comes down to them and rises out of the dark as a key. It is all that is left of the board.
    const from = bothAt(tall), fall = smooth(span(h, 0.06, 0.62)), rises = spring(span(h, 0.7, 0.96)), grow = 1 + 0.08 * smooth(span(r, 0.1, 0.8))
    const w = mix(from.w, kw * grow, fall), hh = mix(from.h, kh * grow, fall), travel = kh * 0.34
    // Its breath: up and a shade brighter, held, down again; the ring leaves at the top of it.
    const beat = calm ? 0 : ((time - (this.since ?? time)) % 2.6) / 2.6, breath = calm ? 1 : Math.round(Math.sin(Math.min(1, beat * 1.6) * Math.PI) * 4) / 4, waits = h >= 1 && sink === 0 && !calm
    const up = travel * (rises * (0.8 + 0.2 * breath) + (this.finger.hot ? 0.22 : 0)) * (1 - sink) + travel * 0.06
    const cap = this.cap.u, high = mix(from.y, ky, fall)
    cap.uView.value.set(...view); cap.uAt.value.set(c, high + hh + travel, w, hh); cap.uUp.value.set(up, travel)
    cap.uGlow.value.set(this.finger.hot || p >= press ? 1 : mix(0.2, 0.08 + 0.6 * breath, rises), sink >= 1 ? 1 : 0, waits && !this.finger.hot && beat > 0.3 ? hh * 0.5 * Math.round(span(beat, 0.3, 0.72) * 10) / 10 % (hh * 0.5) : 0, p >= press ? hh * 0.8 * span(p, press, press + 0.0006) % (hh * 0.8) : 0)
    if (h > 0.9 && p < press) this.key = { x: c - w / 2 - hh * 0.2, y: high - travel * 0.4, w: w + hh * 0.4, h: hh + travel * 1.6 }
    this.back = h > 0.55
  }
}
const devicePixelRatioOf = () => { const e = document.querySelector('canvas')!; return e.width / innerWidth }
