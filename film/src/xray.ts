import * as THREE from 'three'
import source from './score.ts?raw'
import towerSource from './world/tower.ts?raw'

/**
 * Under the city. The pointer leaves a liquid trail in a small buffer; where the trail is thick
 * enough the frame is swapped for the bones: every edge of the set and the code that made it.
 */
const tri = new THREE.BufferGeometry()
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
const VS = `varying vec2 v; void main() { v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`

export class Xray {
  private a: THREE.WebGLRenderTarget; private b: THREE.WebGLRenderTarget
  readonly view: THREE.WebGLRenderTarget
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private sim: THREE.Mesh; private comp: THREE.Mesh
  private su; private cu
  private last = new THREE.Vector2(-1, -1); private at = new THREE.Vector2(-1, -1); private moved = false
  private heat = 0
  constructor() {
    const o = { type: THREE.HalfFloatType, depthBuffer: false } as const
    this.a = new THREE.WebGLRenderTarget(2, 2, o); this.b = new THREE.WebGLRenderTarget(2, 2, o)
    this.view = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })
    this.su = { uPrev: { value: this.a.texture }, uA: { value: new THREE.Vector2() }, uB: { value: new THREE.Vector2() }, uAsp: { value: 1.6 }, uDt: { value: 0.016 }, uOn: { value: 0 }, uR: { value: 0.09 }, uT: { value: 0 } }
    this.cu = { uTrail: { value: this.a.texture }, uView: { value: this.view.texture }, uCode: { value: codeTexture() }, uRes: { value: new THREE.Vector2() }, uT: { value: 0 }, uDpr: { value: 1 }, uKeep: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -1, -1)) } }
    this.sim = new THREE.Mesh(tri, new THREE.ShaderMaterial({
      uniforms: this.su, vertexShader: VS, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */ `
        varying vec2 v; uniform sampler2D uPrev; uniform vec2 uA, uB; uniform float uAsp, uDt, uOn, uR, uT;
        void main() {
          // A slight drift without ripples at the rim.
          vec2 w = vec2(sin(v.y * 19.0 + uT * 1.9) + sin(v.y * 41.0 - uT), cos(v.x * 23.0 * uAsp - uT * 1.6) + sin(v.x * 37.0 + uT)) * 0.009 * uDt;
          vec2 px = 1.0 / vec2(textureSize(uPrev, 0));
          float c = texture2D(uPrev, v + w).r * 0.6 + 0.1 * (texture2D(uPrev, v + w + vec2(px.x, 0.0)).r + texture2D(uPrev, v + w - vec2(px.x, 0.0)).r + texture2D(uPrev, v + w + vec2(0.0, px.y)).r + texture2D(uPrev, v + w - vec2(0.0, px.y)).r);
          c = max(0.0, c * exp(-uDt * 1.7) - uDt * 0.28);
          vec2 p = (v - uA) * vec2(uAsp, 1.0), d = (uB - uA) * vec2(uAsp, 1.0);
          float h = clamp(dot(p, d) / max(dot(d, d), 1e-7), 0.0, 1.0), l = length(p - d * h);
          c = max(c, uOn * (1.0 - smoothstep(uR * 0.15, uR, l)) * 1.05);
          gl_FragColor = vec4(c, 0.0, 0.0, 1.0);
        }`,
    }))
    this.comp = new THREE.Mesh(tri, new THREE.ShaderMaterial({
      uniforms: this.cu, vertexShader: VS, depthTest: false, depthWrite: false, transparent: true,
      fragmentShader: /* glsl */ `
        varying vec2 v; uniform sampler2D uTrail, uView, uCode; uniform vec2 uRes; uniform float uT, uDpr; uniform vec4 uKeep[6];
        void main() {
          vec2 px = v * uRes / uDpr;
          float f = texture2D(uTrail, v).r;
          // Words and controls are never opened: the trail flows round lettering in the world and text on the page.
          // Small copies of the frame give a soft halo round every letter for the price of two reads.
          float l = log2(uDpr), w = textureLod(uView, v, 4.0 + l).a + textureLod(uView, v, 5.0 + l).a;
          f *= 1.0 - smoothstep(0.02, 0.5, w);
          vec2 q = vec2(px.x, uRes.y / uDpr - px.y);
          for (int i = 0; i < 6; i++) { vec4 k = uKeep[i]; if (k.z > 0.0) { vec2 e = abs(q - k.xy - k.zw * 0.5) - k.zw * 0.5; f *= smoothstep(6.0, 34.0, length(max(e, 0.0)) + min(max(e.x, e.y), 0.0)); } }
          float aa = fwidth(f) * 1.2 + 1e-4, m = smoothstep(0.3 - aa, 0.3 + aa, f);
          if (m < 0.004) discard;
          float rim = 1.0 - smoothstep(0.0, aa * 3.4, f - 0.3);
          vec4 x = textureLod(uView, v, 0.0);
          float code = texture2D(uCode, vec2(px.x / 760.0, (px.y + uT * 9.0) / 760.0)).r;
          // Lettering keeps its own face; only the city around it turns to bones.
          vec3 c = mix(vec3(0.05, 0.047, 0.047) + x.rgb + vec3(0.957, 0.945, 0.918) * code * 0.22 * (1.0 - min(1.0, x.g * 1.6)), x.rgb, x.a);
          c = mix(c, vec3(0.91, 0.0, 0.11), rim);
          gl_FragColor = vec4(c, m);
        }`,
    }))
    for (const m of [this.sim, this.comp]) m.frustumCulled = false
  }
  resize(w: number, h: number, dpr: number) {
    const k = 200 / h
    this.a.setSize(Math.round(w * k), 200); this.b.setSize(Math.round(w * k), 200)
    this.view.setSize(w, h)
    this.cu.uRes.value.set(w, h); this.cu.uDpr.value = dpr; this.su.uAsp.value = w / h
    this.r0 = w / h < 0.8 ? 0.062 : 0.1
  }
  point(x: number, y: number) { if (this.last.x < 0) this.last.set(x, y); this.at.set(x, y); this.moved = true; this.heat = 0.95 }
  /** Pointer left or finger lifted: the next touch starts a new stroke. */
  lift() { this.last.set(-1, -1); this.moved = false }
  /** 0 quiet to 1 free: how much room the stroke may take. */
  room = 1
  private r0 = 0.1
  get active() { return this.heat > 0 }
  step(r: THREE.WebGLRenderer, dt: number, time: number) {
    if (!this.active) return
    this.heat -= dt
    const u = this.su
    u.uPrev.value = this.a.texture; u.uDt.value = Math.min(dt, 0.05); u.uT.value = time; u.uOn.value = this.moved ? 0.55 + 0.45 * this.room : 0; u.uR.value = this.r0 * (0.45 + 0.55 * this.room)
    u.uA.value.copy(this.last); u.uB.value.copy(this.at)
    if (this.moved) this.last.copy(this.at)
    this.moved = false
    r.setRenderTarget(this.b); r.render(this.sim, this.cam); r.setRenderTarget(null)
    ;[this.a, this.b] = [this.b, this.a]
    if (this.heat <= 0) this.lift()
    if (this.heat <= 0) for (const t of [this.a, this.b]) { r.setRenderTarget(t); r.setClearColor(0, 0); r.clear(); r.setRenderTarget(null) }
  }
  /** Boxes in CSS pixels the trail has to stay out of. */
  keep(boxes: DOMRect[]) { this.cu.uKeep.value.forEach((k, i) => { const b = boxes[i]; if (b) k.set(b.x, b.y, b.width, b.height); else k.set(0, 0, -1, -1) }) }
  composite(r: THREE.WebGLRenderer, time: number) { this.cu.uTrail.value = this.a.texture; this.cu.uT.value = time; r.render(this.comp, this.cam) }
}

/** The film's own score and tower, set in Plex Mono: what is under the city is what built it. */
function codeTexture() {
  const c = document.createElement('canvas'), n = 1024
  c.width = c.height = n
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace
  const draw = () => {
    const g = c.getContext('2d')!
    g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.fillStyle = '#fff'; g.font = '500 17px "IBM Plex Mono", monospace'; g.textBaseline = 'top'
    const lines = (source + '\n' + towerSource).split('\n').filter((l) => l.trim().length > 24 && !l.includes('import'))
    for (let i = 0; i < 41; i++) g.fillText(lines[(i * 3 + 7) % lines.length].slice(0, 98), 6, i * 25 + 3)
    t.needsUpdate = true
  }
  void document.fonts.load('500 17px "IBM Plex Mono"').then(draw, draw)
  return t
}
