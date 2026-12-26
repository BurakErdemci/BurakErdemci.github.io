import * as THREE from 'three'
import { Chunk, SUN } from './kit'
import { LAW, LAW_GLSL } from './law'
import { PICTURE, picture } from './picture'

/** Uniforms shared by every material, so one write per frame moves the whole city. */
export const U = {
  uP: { value: 0 },
  uTime: { value: 0 },
  uRes: { value: new THREE.Vector2(1, 1) },
  uDpr: { value: 1 },
}

const ARRIVE = /* glsl */ `
  attribute vec3 aPivot; attribute vec3 aFrom; attribute vec3 aGrow; attribute vec2 aT;
  uniform float uP;
  float arrival() {
    float t = clamp((uP - aT.x) / max(aT.y - aT.x, 1e-5), 0.0, 1.0);
    return t;
  }
  // Fast entry, small overshoot, then dead still: mass that lands instead of floating in.
  float settle(float t) { float u = t - 1.0; return 1.0 + 2.05 * u * u * u + 1.05 * u * u; }
  vec3 arrive(vec3 p, float t) {
    float e = settle(t);
    float m = 1.0 - pow(1.0 - t, 3.0);
    if (aGrow.x > 1.5) { float a = (1.0 - e) * 1.5708 * aGrow.y, c = cos(a), s = sin(a); vec3 q = p - aPivot; return aPivot + vec3(c * q.x + s * q.y, c * q.y - s * q.x, q.z); }
    return aPivot + (p - aPivot) * mix(vec3(1.0), vec3(max(e, 0.0)), aGrow) + aFrom * (1.0 - m);
  }
`
const FILL_V = /* glsl */ `
  attribute vec4 aCol; varying vec3 vCol; varying float vSky; varying vec2 vXZ; varying vec3 vW;
  ${ARRIVE}
  void main() {
    vCol = aCol.rgb; vSky = 1.0 - aCol.a; vXZ = position.xz;
    float t = arrival();
    if (t <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(arrive(position, t), 1.0);
    vW = (modelMatrix * vec4(position, 1.0)).xyz;
  }`
const FILL_F = /* glsl */ `varying vec3 vCol; varying vec3 vW; varying float vSky; ${LAW_GLSL} void main() { lawLamp = vSky; gl_FragColor = vec4(uLawOn > 0.5 ? lawFace(vCol, vW) : vCol, 1.0); }`

const LINE_V = /* glsl */ `
  attribute vec3 iA; attribute vec3 iB; attribute float iW; attribute vec4 iCol;
  uniform vec2 uRes; uniform float uDpr; uniform float uGain, uReach;
  varying vec4 vCol; varying float vSide; varying float vPx; varying vec3 vW;
  ${ARRIVE}
  void main() {
    float t = arrival();
    if (t <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    // Pulled a hair toward the eye so an edge wins over the faces it belongs to.
    vec4 a = modelViewMatrix * vec4(arrive(iA, t), 1.0); a.xyz *= 0.9982;
    vec4 b = modelViewMatrix * vec4(arrive(iB, t), 1.0); b.xyz *= 0.9982;
    float zn = -0.05;
    if (a.z > zn && b.z > zn) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    if (a.z > zn) a = mix(b, a, (zn - b.z) / (a.z - b.z));
    if (b.z > zn) b = mix(a, b, (zn - a.z) / (b.z - a.z));
    vec4 ca = projectionMatrix * a, cb = projectionMatrix * b;
    vec2 sa = ca.xy / ca.w * uRes * 0.5, sb = cb.xy / cb.w * uRes * 0.5;
    vec2 d = sb - sa; float L = max(length(d), 1e-4); d /= L;
    vec4 c = position.x < 0.5 ? ca : cb;
    // World weight becomes screen weight: near edges are brush strokes, far ones hairlines.
    float px = iW * projectionMatrix[1][1] * uRes.y * 0.5 / c.w;
    float taper = position.x < 0.5 ? 1.0 : 0.72;
    float want = px * taper;
    float w = clamp(want, 1.15 * uDpr, 7.0 * uDpr);
    // Edges ink themselves in while a part rises, so nothing appears before it has a height.
    float fade = smoothstep(0.10 * uDpr, 0.55 * uDpr, want * uReach) * smoothstep(0.02, 0.4, t);
    if (fade <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec2 n = vec2(-d.y, d.x);
    vec2 off = n * position.y * (w * 0.5 + 0.6) + d * (position.x < 0.5 ? -1.0 : 1.0) * w * 0.3;
    vW = (modelMatrix * vec4(position.x < 0.5 ? iA : iB, 1.0)).xyz;
    vPx = w; vSide = position.y * (w * 0.5 + 0.6);
    vCol = vec4(iCol.rgb, fade * uGain);
    gl_Position = c + vec4(off / (uRes * 0.5) * c.w, 0.0, 0.0);
  }`
const LINE_F = /* glsl */ `
  varying vec4 vCol; varying float vSide; varying float vPx; varying vec3 vW; uniform vec4 uTint; ${LAW_GLSL}
  void main() {
    float a = clamp(vPx * 0.5 + 0.5 - abs(vSide), 0.0, 1.0) * vCol.a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uTint.a > 0.5 ? uTint.rgb : uLawOn > 0.5 ? lawPen(vCol.rgb, vW) : vCol.rgb, a);
  }`
const SHADOW_V = /* glsl */ `
  ${ARRIVE}
  uniform vec3 uSun; uniform float uGround;
  void main() {
    float t = arrival();
    if (t <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec4 w = modelMatrix * vec4(arrive(position, t), 1.0);
    float h = max(w.y - uGround, 0.0);
    w.xz -= uSun.xz / uSun.y * h;
    w.y = uGround + 0.05;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`

export const fillMat = new THREE.ShaderMaterial({ vertexShader: FILL_V, fragmentShader: FILL_F, uniforms: { ...U, ...LAW } })
/** Same as fill but marks the stencil, so shadows fall only where a road really is. */
export const groundMat = new THREE.ShaderMaterial({
  vertexShader: FILL_V, fragmentShader: FILL_F, uniforms: { ...U, ...LAW },
  stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
})
export const lineMat = new THREE.ShaderMaterial({
  vertexShader: LINE_V, fragmentShader: LINE_F, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { ...U, ...LAW, uTint: { value: new THREE.Vector4(0, 0, 0, 0) }, uGain: { value: 1 }, uReach: { value: 1 } },
})
/** The same edges seen through every wall: the city's bones. */
export const xrayMat = new THREE.ShaderMaterial({
  vertexShader: LINE_V, fragmentShader: LINE_F, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  // Limit overdraw at busy intersections. Alpha stays reserved for lettering.
  blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  uniforms: { ...U, ...LAW, uTint: { value: new THREE.Vector4(0.957, 0.945, 0.918, 1) }, uGain: { value: 0.72 }, uReach: { value: 1.25 } },
})
export const shadowMat = new THREE.ShaderMaterial({
  vertexShader: SHADOW_V, fragmentShader: `void main() { gl_FragColor = vec4(0.0392, 0.0392, 0.0392, 1.0); }`, side: THREE.DoubleSide,
  uniforms: { ...U, uSun: { value: SUN }, uGround: { value: 0 } }, depthWrite: false, depthTest: false,
  stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc,
})

/** Roofs that carry the illustration. The picture is laid on the city from above; at height zero they are the picture. */
export const roofMat = new THREE.ShaderMaterial({
  vertexShader: FILL_V, uniforms: { ...U, ...picture },
  fragmentShader: `varying vec3 vCol; varying float vSky; varying vec2 vXZ; uniform float uP; ${PICTURE}
    void main() {
      vec3 c = vCol;
      // White and red stay on the roofs for good. The black of the picture settles into ordinary roofs.
      if (vSky > 0.5) { vec3 q = picture(toArt(vXZ)); c = mix(q, vCol, uPaint * (1.0 - smoothstep(0.1, 0.5, q.r))); }
      gl_FragColor = vec4(c, 1.0);
    }`,
})
/** The land itself: picture first, then ink runs out of the crack and fills the streets. */
export const landMat = new THREE.ShaderMaterial({
  // The strait is level with the land until the picture is let go.
  vertexShader: FILL_V.replace('vec4(arrive(position, t), 1.0)', 'vec4(position.x, position.y < -0.2 ? mix(-0.13, position.y, smoothstep(0.17, 0.21, uP)) : position.y, position.z, 1.0)'), uniforms: { ...U, ...picture },
  fragmentShader: `varying vec3 vCol; varying float vSky; varying vec2 vXZ; uniform float uP; ${PICTURE}
    void main() {
      vec3 c = vCol;
      // While the drawn picture still covers the window, only the crack shows land, and there it is ink.
      if (vSky > 0.5 && uOpen < 400.0 && uP >= 0.128) { vec2 a = toArt(vXZ); c = torn(a, picture(a), 1.0 / max(length(vec2(dFdx(a.x), dFdy(a.x))), 1e-5)).rgb; }
      gl_FragColor = vec4(c, 1.0);
    }`,
})

export function dress(c: Chunk, o: { ground?: boolean; shadow?: boolean; mat?: THREE.Material } = {}) {
  c.fill = new THREE.Mesh(c.fillGeo, o.mat ?? (o.ground ? groundMat : fillMat))
  c.lines = new THREE.Mesh(c.lineGeo, lineMat)
  c.fill.renderOrder = o.ground ? 0 : 2; c.lines.renderOrder = 3
  c.group.add(c.fill, c.lines)
  if (o.shadow) { c.shadow = new THREE.Mesh(c.fillGeo, shadowMat); c.shadow.renderOrder = 1; c.group.add(c.shadow) }
  if (c.wordGeo) { c.words = new THREE.Mesh(c.wordGeo, fillMat); c.words.renderOrder = 2; c.group.add(c.words) }
  // Bounds are meaningless here: vertices travel in the shader.
  c.group.traverse((m) => { m.frustumCulled = false })
  return c
}
