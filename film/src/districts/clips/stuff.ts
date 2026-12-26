import { onlyOnCard } from '../../core/upload'
import { pause, playPreview, posterOnError } from '../../core/preview'
import * as THREE from 'three'
import { LAW, LAW_GLSL } from '../../core/law'
import { late } from './score'

/** 1 in the cursor's pass, where everything that is not lettering writes no alpha. */
export const ghost = { value: 0 }
export const clock = { value: 0 }
export const BONES = /* glsl */ `uniform float uXray;
  vec3 bones(vec3 c, float a) { float l = dot(c, vec3(0.33)), g = length(vec2(dFdx(l), dFdy(l))) + length(vec2(dFdx(a), dFdy(a))); return mix(vec3(0.05, 0.047, 0.047), vec3(0.957, 0.945, 0.918), clamp(g * 2.4, 0.0, 1.0)); }`

const RIGHT = new THREE.Vector3(-1, 0, 0)
export async function cutout(url: string, half: boolean) {
  const b = await (await fetch(url)).blob()
  let bmp = await createImageBitmap(b, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' })
  if (half) bmp = await createImageBitmap(bmp, { premultiplyAlpha: 'none', resizeWidth: bmp.width >> 1, resizeHeight: bmp.height >> 1, resizeQuality: 'high' })
  const t = onlyOnCard(new THREE.Texture(bmp as unknown as HTMLImageElement))
  t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true
  return t
}
export const over = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor } as const
/** Cut-out portraits share the lettering mask so the pointer never opens a face. */
export const cards: THREE.ShaderMaterial[] = []
export const portraits: THREE.ShaderMaterial[] = []
export function wipe(on: boolean) {
  for (const m of cards) m.blendSrcAlpha = on ? THREE.OneFactor : THREE.ZeroFactor
  for (const m of portraits) m.blendDstAlpha = on ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor
}

/** How cloth, hair and wings of a cut-out move: from its place in the picture (x right, y up) to metres round its foot. */
export const CARD_GLSL = /* glsl */ `
  vec2 spin(vec2 p, vec2 c, float a) { float s = sin(a), k = cos(a); p -= c; return c + vec2(k * p.x - s * p.y, s * p.x + k * p.y); }
  vec2 bend(vec2 q) {
    vec2 m = vec2((q.x - 0.5) * uSize.x, (q.y - uFoot) * uSize.y);
    // Cloth and hair move at their ends, the body does not.
    float far = smoothstep(0.2, 0.5, abs(q.x - 0.5));
    m += uWave * far * vec2(sin(uTime * 1.3 + q.y * 7.0 + q.x * 3.0), sin(uTime * 1.7 + q.x * 9.0)) * uSize.y;
    float wing = smoothstep(0.1, 0.2, abs(q.x - 0.5)) * smoothstep(0.5, 0.66, q.y);
    float sd = q.x < 0.5 ? -1.0 : 1.0; return mix(m, spin(m, vec2(sd * 0.13 * uSize.x, 0.68 * uSize.y), -sd * uWing), wing);
  }`
// Hip, rib cage, elbow and hair have separate stops. The face and fists
// travel rigidly. The second exposure changes the whole silhouette.
const performer = /* glsl */ `
  uniform vec4 uBody, uLimb, uJump; uniform vec2 uMouth; varying float vScreenY;
  vec2 perform(vec2 q,vec2 d) {
    float s=uBody.x, wide=abs(q.x-.5), h=q.y;
    float hip=smoothstep(.08,.49,h);
    float chest=smoothstep(.42,.72,h);
    float outside=smoothstep(.12,.34,wide);
    float sleeve=outside*smoothstep(.5,.66,h);
    float tips=outside*smoothstep(.36,.56,h)*(1.-smoothstep(.8,.89,h));
    float knee=1.-smoothstep(.05,.31,abs(h-.32));
    float chain=(1.-smoothstep(.04,.15,wide))*(1.-smoothstep(.025,.11,abs(h-.47)));
    d.x+=s*(uBody.y*hip+sign(q.x-.5)*knee*uLimb.w*.27);
    d.y+=uLimb.w*hip;
    // One boot kicks away from the roof. The other supports the hip.
    float kick=clamp(uBody.y*.48,0.,1.)*smoothstep(.015,.115,(q.x-.5)*s);
    float shin=kick*(1.-smoothstep(.14,.44,h));
    d.x+=s*(shin*5.1-kick*knee*1.7);
    d.y+=shin*5.7;
    d=spin(d,vec2(.28*s*uSize.x,.12*uSize.y),s*shin*.22);
    d=spin(d,vec2(0.,.56*uSize.y),chest*uBody.z);
    d=spin(d,vec2(0.,.81*uSize.y),uBody.w*smoothstep(.74,.83,h));
    d=spin(d,vec2(sign(q.x-.5)*.10*uSize.x,.77*uSize.y),uLimb.x*sleeve);
    d+=vec2(uLimb.y*tips+chain*uLimb.z,uLimb.y*.3*tips);
    return d;
  }`

/** A drawn figure stood up in the city as a flat cut-out. Its foot is the origin; it faces back down the road. */
export class Card {
  readonly mesh: THREE.Mesh
  readonly u
  constructor(tex: THREE.Texture, readonly h: number, order: number, o: { flip?: boolean; seg?: number; foot?: number; rim?: number; actor?: boolean } = {}) {
    const im = tex.image as ImageBitmap, w = (h * im.width) / im.height
    this.u = {
      uMap: { value: tex }, uAt: { value: new THREE.Vector3() }, uSize: { value: new THREE.Vector2(w, h) }, uRight: { value: RIGHT }, uFoot: { value: o.foot ?? 0.02 }, uFlip: { value: o.flip ? 1 : 0 }, uTurn: { value: 0 },
      uJump:{value:new THREE.Vector4()},uBody:{value:new THREE.Vector4()},uLimb:{value:new THREE.Vector4()},/** Where the mouth of the drawing is; the cut to the microphone meets it there. */uMouth:{value:new THREE.Vector2()},
      uWave: { value: 0 }, uWing: { value: 0 }, uTime: clock, uXray: ghost, uRim: { value: o.rim ?? 0 }, uRimC: { value: new THREE.Vector3(0.957, 0.945, 0.918) }, uInk: { value: 0 }, uCalm: LAW.uCalm,
      /** Local z and y of the opening he is still behind: x0, y0, x1, y1. */ uHole: { value: new THREE.Vector4(-1e5, -1e5, 1e5, 1e5) },
    }
    const n = o.seg ?? 1, g = new THREE.PlaneGeometry(1, 1, n, n).translate(0.5, 0.5, 0)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      ...over, uniforms: this.u,
      vertexShader: /* glsl */ `varying vec2 vUv; varying vec3 vP; uniform vec3 uAt, uRight; uniform vec2 uSize; uniform float uFoot, uFlip, uTurn, uWave, uWing, uTime; ${CARD_GLSL} ${o.actor?performer:''}
        void main() {
          vec2 q = position.xy; vUv = vec2(uFlip > 0.5 ? 1.0 - q.x : q.x, 1.0 - q.y);
          vec2 m = spin(${o.actor?'perform(q,bend(q))':'bend(q)'}, vec2(0.0), uTurn);
          vec3 w = uAt + uRight * m.x + vec3(0.0, m.y, 0.0); vP = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
          ${o.actor?`if(uJump.x>0.){
            vec2 at=uJump.yz+vec2(uJump.w,-1.)*(vUv-uMouth)*vec2(uSize.x/uSize.y,1.)*(uJump.w>1.11?1.05:1.77);
            gl_Position.xy=mix(gl_Position.xy,at*gl_Position.w,uJump.x);
          }
          vScreenY=gl_Position.y/gl_Position.w;`:''}
        }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vP; uniform sampler2D uMap; uniform vec2 uSize; uniform float uRim, uInk; uniform vec3 uRimC; uniform vec4 uHole, uCalm; ${BONES} ${o.actor?'varying float vScreenY; uniform vec4 uJump;':''}
        void main() {
          float z = ${(1190).toFixed(1)} - vP.x; if (z < uHole.x || z > uHole.z || vP.y < uHole.y || vP.y > uHole.w) discard;
          vec4 t = texture2D(uMap, vUv);
          ${o.actor?'if(uJump.x>0. && vScreenY<.06)discard;':''}
          if (uRim > 0.0 && t.a < 0.99) { float o = 0.0; for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; o = max(o, texture2D(uMap, vUv + vec2(cos(a), sin(a)) * uRim / uSize).a); } t += vec4(uRimC, 1.0) * smoothstep(0.3, 0.7, o) * (1.0 - t.a); }
          if (t.a < 0.01) discard;
          ${o.actor?'t.rgb *= 1. - .94 * uCalm.w;':''}
          // Beaten, he is a shape on the horizon; only what glowed in him still does, in the film's red.
          t.rgb = mix(t.rgb, (t.b > t.g + 0.3 ? vec3(0.91, 0.0, 0.11) : vec3(0.0392)) * t.a, uInk);
          if (uXray > 0.5) t.rgb = bones(t.rgb, t.a) * t.a;
          gl_FragColor = t;
        }`,
    }))
    if (o.actor) portraits.push(this.mesh.material as THREE.ShaderMaterial)
    else cards.push(this.mesh.material as THREE.ShaderMaterial)
    this.mesh.frustumCulled = false; this.mesh.renderOrder = order; this.mesh.visible = false
  }
  /** Local position of the foot, and a scale on top of its own height. */
  put(x: number, y: number, z: number, s = 1, turn = 0) { const im = this.u.uMap.value.image as ImageBitmap; this.u.uAt.value.set(...late(x, y, z)); this.u.uSize.value.set((this.h * s * im.width) / im.height, this.h * s); this.u.uTurn.value = turn }
}

interface Reel { v: HTMLVideoElement; t: THREE.VideoTexture }
export interface Loop { from: number; length: number; bar: number }
/** A wall that plays a clip. The file is only held while he is near it. */
export class Screen {
  readonly mesh: THREE.Mesh; readonly u
  /** Its own picture, and the one cut to the song, if there is one and the song has been heard here. */
  private own: Reel | null = null; private sung: Reel | null = null
  private loop: Loop | null = null; private song = false; private phase = 0
  constructor(private src: string, x: number, y: number, z: number, w: number, h: number, side: boolean, private still: number, private calm: boolean, private grid = true, private sungSrc = '') {
    const g = new THREE.PlaneGeometry(w, h)
    if (!side) g.rotateY(Math.PI); else g.rotateY(-Math.PI / 2)
    this.u = { uMap: { value: null as THREE.Texture | null }, uHas: { value: 0 }, uOn: { value: 0 }, uOff: { value: 0 }, uAsp: { value: new THREE.Vector2(w, h) }, uBlank: { value: new THREE.Vector3(0.0392, 0.0392, 0.0392) }, uXray: ghost, /** 1 empties from the edges inward instead. */ uEdge: { value: 0 } }
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.u, vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uMap; uniform float uHas, uOn, uOff, uEdge; uniform vec2 uAsp; uniform vec3 uBlank; ${BONES} ${LAW_GLSL} const bool GRID = ${this.grid};
        void main() {
          // Lit panel by panel, and emptied from the middle outward: what was in there has left.
          vec2 cell = floor(vUv * vec2(16.0, 9.0)); float n = lh(cell.x + cell.y * 17.0);
          vec3 c = mix(vec3(0.06), texture2D(uMap, vUv).rgb, uHas);
          if (GRID && n * 0.55 + abs(cell.x - 7.5) / 7.5 * 0.45 >= uOn) c = vec3(0.0392);
          float bar = floor(vUv.y * 14.0), gone = mix(abs(vUv.x - 0.5) * 2.0, 1.0 - abs(vUv.x - 0.5) * 2.0, uEdge) + (lh(bar + 5.0) - 0.5) * 0.35;
          if (uOff > 0.0 && gone < uOff * 1.4) c = uBlank;
          gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray);
        }`,
    }))
    this.mesh.position.set(...late(x, y, z)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false
  }
  private open(src: string, ready: () => void): Reel {
    const v = document.createElement('video')
    Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'auto' }); v.setAttribute('muted', ''); v.setAttribute('playsinline', '')
    const t = new THREE.VideoTexture(v); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false
    if (this.calm) {
      // The shattering glass captures this wall once. Frame zero is not the chosen still.
      v.addEventListener('loadedmetadata', () => { v.currentTime = this.still }, { once: true })
      v.addEventListener('seeked', () => { t.needsUpdate = true; ready() }, { once: true })
    } else {
      v.addEventListener('loadeddata', ready, { once: true })
      playPreview(v, this.still)
    }
    return { v, t }
  }
  private close(r: Reel) { pause(r.v); r.v.removeAttribute('src'); r.v.load(); r.t.dispose() }
  /**
   * Keep the picture in step with its song, given the second of the song that sounds now; null lets it run by itself again.
   * A wall with a cut of its own for the song fetches it on the first call, and changes over on a bar line, like any other cut in it.
   */
  step(song: number | null, loop: Loop) {
    if (!this.own || this.calm) return
    this.loop = loop; this.song = song !== null
    if (song !== null && this.sungSrc && !this.sung) { this.sung = this.open(this.sungSrc, () => {}); this.phase = 0 }
    const r = this.sungSrc ? this.sung : this.own, v = r?.v; if (!v || v.readyState < 2) return
    if (song === null) { v.playbackRate = 1; return }
    if (v.paused) playPreview(v, this.still)
    const L = loop.length, off = ((((song - loop.from - v.currentTime) % L) + 1.5 * L) % L) - 0.5 * L
    // A little late or early is made up for by running faster or slower; only a real gap is a jump.
    if (Math.abs(off) > 0.18) { if (!v.seeking) v.currentTime = (((song - loop.from) % L) + L) % L; v.playbackRate = 1 } else v.playbackRate = 1 + Math.max(-0.12, Math.min(0.12, off * 1.2))
  }
  /** The change between the wall's own picture and the one for the song: on a bar line, or at once while nobody can see it. */
  private change() {
    const s = this.sung, own = this.own; if (!s || !own || !this.loop) return
    const at = (s.v.currentTime % this.loop.bar) / this.loop.bar, bar = at < this.phase - 0.5; this.phase = at
    // If the song cut is lost, keep the ordinary wall available.
    const on = this.u.uMap.value === s.t, wanted = this.song && !s.v.error
    if (on === wanted) return
    const next = wanted ? s : own
    if (next.v.error || own.v.error) return
    const hidden = !this.mesh.visible || this.u.uOn.value <= 0
    // The one that comes in has to be running already: a first frame that is still being decoded would be a black one.
    if (next.v.paused) { playPreview(next.v, this.still); return }
    if (next.v.readyState < 3 || next.v.seeking || (next.t.version === 0 && 'requestVideoFrameCallback' in next.v) || !(bar || hidden || s.v.paused)) return
    this.u.uMap.value = next.t; this.u.uHas.value = 1; pause((wanted ? own : s).v)
  }
  /** near: the file is loaded and running; not near: everything it held is given back. Called every frame. */
  hold(near: boolean) {
    if (near === !!this.own) { if (near) this.change(); return }
    if (near) {
      const r = (this.own = this.open(this.src, () => { if (this.own === r) this.u.uHas.value = 1 }))
      this.u.uMap.value = r.t
      posterOnError(r.v, this.u.uMap, this.u.uHas)
    } else {
      if (this.u.uMap.value !== this.own?.t && this.u.uMap.value !== this.sung?.t) this.u.uMap.value?.dispose()
      this.close(this.own!); if (this.sung) this.close(this.sung)
      this.own = this.sung = null; this.song = false; this.u.uMap.value = null; this.u.uHas.value = 0
    }
  }
}

/** Everything above the roofs, one drawing per law, in flat planes. Drawn first, behind the whole city. */
export function sky() {
  const u = {
    uInv: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uXray: ghost, uTime: clock, uRes: { value: new THREE.Vector2(1, 1) },
    /** How far dusk has fallen, then how far each later sky has opened around its origin, 0 to 1. */
    uDusk: { value: 0 }, uOpen: { value: new THREE.Vector4() }, uFromW: { value: new THREE.Vector3() }, uFromM: { value: new THREE.Vector3() }, uFromS: { value: new THREE.Vector3() }, uFromV: { value: new THREE.Vector3() },
    uCrown: { value: new THREE.Vector3() }, uWallX: { value: 0 }, uDisc: { value: new THREE.Vector4() }, ...LAW, /** Its border can run ahead of the one on the ground. */ uDawn: { value: 0 },
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    // As far as depth goes, so a pane laid over the frame keeps it out.
    uniforms: u, depthWrite: false,
    vertexShader: `varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 v; uniform mat4 uInv; uniform vec3 uEye, uFromW, uFromM, uFromS, uFromV, uCrown; uniform float uTime, uDusk, uWallX, uXray; uniform vec4 uOpen, uDisc; ${LAW_GLSL}
      const vec3 RED = vec3(0.91, 0.0, 0.11), INK = vec3(0.0392);
      float az(vec3 d) { return atan(d.x, d.z); }
      float el(vec3 d) { return asin(clamp(d.y, -1.0, 1.0)); }
      /** A cut line: 1 inside. */
      float cut(float x) { float a = fwidth(x) + 1e-5; return clamp(x / a + 0.5, 0.0, 1.0); }
      float open(vec3 d, vec3 from, float t) {
        vec3 f = normalize(from - uEye); vec2 q = floor(vec2(az(d), el(d)) * 22.0);
        return t <= 0.0 ? 0.0 : t >= 1.0 ? 1.0 : step(acos(clamp(dot(d, f), -1.0, 1.0)) + (lh(q.x + q.y * 31.0) - 0.5) * 0.22, t * 1.9);
      }
      vec3 dusk(vec3 d) {
        // Night comes down in blocks, like a skyline hung upside down; a darker red runs one step ahead of it.
        float a = az(d) * 57.3, e = el(d) * 57.3, c = floor(a / 5.0), h = lh(c) * 15.0 + lh(floor(a / 15.0) + 40.0) * 12.0;
        float low = mix(52.0, -14.0, uDusk) + h * (1.0 - uDusk * 0.4), s = floor(e / 2.2) * 2.2;
        return s > low ? INK : s > low - 7.0 * (0.4 + lh(c + 9.0)) ? vec3(0.36, 0.0, 0.05) : RED;
      }
      float fan(vec2 q, vec2 o, float turn) { vec2 r = q - o; float a = atan(r.y, r.x) + turn, w = 0.1309; float k = abs(fract(a / w) - 0.5) * w * length(r); return cut(0.0011 - (0.5 * w * length(r) - k)); }
      float puff(vec2 q, vec2 o, float s) {
        // Round heads on one flat foot.
        q = (q - o) / s; float r = min(min(length(q - vec2(-1.25, 0.32)) - 0.55, length(q - vec2(-0.4, 0.62)) - 0.82), min(length(q - vec2(0.62, 0.5)) - 0.72, length(q - vec2(1.4, 0.24)) - 0.46));
        return cut(-r) * cut(q.y);
      }
      float glint(vec2 q, vec2 o, float s) { q = abs(q - o) / s; return cut(1.0 - sqrt(q.x) - sqrt(q.y)); }
      vec3 sweet(vec3 d) {
        vec2 q = vec2(-az(d), el(d)); float st = 0.02 * mod(floor(q.x * 9.0), 2.0) + 0.02 * lh(floor(q.x * 9.0)), e = q.y + st;
        vec3 c = e > 0.6 ? vec3(0.745, 0.69, 0.985) : e > 0.44 ? vec3(0.808, 0.753, 0.996) : e > 0.27 ? vec3(0.87, 0.80, 0.99) : e > 0.13 ? vec3(0.96, 0.82, 0.955) : vec3(1.0, 0.86, 0.92);
        // A wallpaper with a grid, as tidy as the desk.
        vec2 g = abs(fract(q * 11.0) - 0.5); if (max(g.x, g.y) > 0.488) c = mix(c, vec3(1.0), 0.28);
        float m = cut(0.052 - length(q - vec2(-0.4, 0.655))) * (1.0 - cut(0.05 - length(q - vec2(-0.372, 0.673)))); c = mix(c, vec3(1.0, 0.885, 0.55), m);
        const vec3 HEAP[8] = vec3[8](vec3(-0.66, 0.5, 0.07), vec3(-0.44, 0.2, 0.055), vec3(-0.13, 0.66, 0.06), vec3(0.5, 0.6, 0.062), vec3(0.86, 0.45, 0.075), vec3(0.62, 0.17, 0.05), vec3(0.28, 0.11, 0.032), vec3(-0.92, 0.27, 0.06));
        for (int i = 0; i < 8; i++) { vec2 o = HEAP[i].xy + vec2(0.012 * sin(uTime * 0.13 + float(i) * 2.0), 0.0); float s = HEAP[i].z; if (abs(q.x - o.x) > 2.1 * s || abs(q.y - o.y) > 1.8 * s) continue;
          c = mix(c, vec3(1.0, 0.79, 0.905), puff(q, o, s)); c = mix(c, vec3(1.0, 0.985, 0.975), puff(q, o + vec2(-0.05, 0.16) * s, s * 0.93)); }
        for (int i = 0; i < 12; i++) { float f = float(i); c = mix(c, i % 3 == 0 ? vec3(1.0, 0.885, 0.55) : vec3(1.0), glint(q, vec2(lh(f + 60.0) * 1.8 - 0.9, 0.2 + 0.5 * lh(f + 71.0)), 0.013 + 0.017 * lh(f) + 0.004 * sin(uTime * 2.0 + f))); }
        // Hills of the same dough.
        float hill = 0.05 + 0.028 * sin(q.x * 7.0 + 1.0) + 0.014 * sin(q.x * 17.0); if (q.y < hill) c = vec3(0.725, 0.925, 0.86); if (q.y < hill - 0.024) c = vec3(0.83, 0.77, 0.98);
        return c;
      }
      vec3 wrong(vec3 d) {
        vec3 f = normalize(uFromW - uEye); vec2 q = vec2(-az(d) + az(f), el(d) - el(f)); float r = length(q), a = atan(q.y, q.x), px = length(fwidth(d)) * 0.8;
        vec3 c = RED;
        // Splinters aimed at her from every side, like the burst round the first key.
        for (int k = 0; k < 3; k++) {
          float fk = float(k), w = k == 0 ? 0.2094 : k == 1 ? 0.1366 : 0.1047, s = a / w + fk * 0.37, i = floor(s), h = lh(i + fk * 40.0), x = abs(fract(s) - 0.5 + (lh(i + 7.0) - 0.5) * 0.3) * w * r;
          float r0 = (k == 2 ? 0.62 : 0.4) + 0.4 * h, on = step(k == 0 ? 0.12 : k == 1 ? 0.45 : 0.7, lh(i * 1.3 + fk * 9.0));
          float half_ = (r - r0) * (0.1 + 0.16 * lh(i + 19.0)) * (k == 2 ? 0.35 : 1.0); if (on > 0.5 && r > r0) c = mix(c, k == 2 ? vec3(0.957, 0.945, 0.918) : k == 1 ? vec3(0.52, 0.0, 0.06) : INK, clamp((half_ - x) / px + 0.5, 0.0, 1.0));
        }
        float h = floor(-az(d) / 0.035), roof = 0.03 + 0.09 * lh(h) * lh(floor(h / 4.0) + 5.0); if (el(d) < roof) c = INK;
        return c;
      }
      vec3 conflict(vec3 d) {
        float a = az(d), e = el(d), bar = floor(e * 26.0), off = (lh(bar + 3.0) - 0.5) * uSeam.y * 0.006 + (uSeam.x - 1156.0) * 0.004;
        float m = mergedAt()?1.:0.; bool ours = a > off; vec2 q = vec2(a, e);
        float h = floor(a / 0.05), roof = 0.06 + 0.11 * lh(h) * lh(floor(h / 3.0));
        if (m > 0.5) {
          // Resolved: one burst, both colours in it.
          vec2 r = streetPoint()-vec2(.5,1.-uStreet.z); float w = 0.2244, k = abs(fract((atan(r.y, r.x) + uTime * 0.03) / w) - 0.5) * 2.0;
          vec3 dye=streetTone(3); vec3 c=mix(vec3(.05,.018,.105)+.24*dye,dye,cut(k-.5));
          vec2 tile=streetPoint()*vec2(12.,9.);
          float seed=lh(dot(floor(tile),vec2(1.,17.)));
          vec2 star=fract(tile)-vec2(.18+.64*seed,.16+.65*lh(seed));
          if(seed>.60) c=mix(c,seed>.86?vec3(1.,.97,.84):stripe(1.-streetPoint().x),
            seed>.86?glint(star,vec2(0.),.18):cut(.061-abs(star.x+star.y*.5)-abs(star.y)));
          return c;
        }
        vec3 c = ours ? vec3(0.12, 0.28, 1.0) : vec3(1.0, 0.32, 0.05);
        float beams = max(fan(q, vec2(ours ? 0.95 : -0.95, -0.02), uTime * 0.02), fan(q, vec2(ours ? 0.12 : -0.12, 0.9), -uTime * 0.015));
        c = mix(c, ours ? vec3(0.5, 0.88, 1.0) : vec3(1.0, 0.82, 0.3), beams);
        if (e < roof) c = ours ? vec3(0.05, 0.1, 0.52) : vec3(0.5, 0.08, 0.0);
        // Lights out: the beams go first, from the outside in, then a sky that is hardly a colour any more.
        if (uCalm.x > 0.0) {
          float x = min(floor(abs(streetPoint().x - 0.5) * 24.0) / 24.0, 0.458);
          if (uCalm.x >= 1.0 || uCalm.x * 1.25 > 0.62 - x + 0.2 * lh(floor(e * 14.0) + (ours ? 3.0 : 9.0))) {
            c = ours ? vec3(0.012, 0.022, 0.085) : vec3(0.058, 0.014, 0.008);
            if (e < roof) c = ours ? vec3(0.006, 0.010, 0.040) : vec3(0.030, 0.006, 0.003);
          }
        }
        return c;
      }
      vec3 dawn(vec3 d) {
        // The same border as on the wall, carried on into the sky: ask where this ray meets the wall's own plane.
        float t = (uWallX - uEye.x) / (abs(d.x) < 1e-4 ? 1e-4 : d.x); vec3 P = uEye + d * t; if (t < 0.0) P = vec3(0.0, d.y * 500.0, d.z > 0.0 ? 1e5 : -1e5);
        bool night = P.z < uDawn; vec3 c = night ? vec3(0.066, 0.094, 0.24) : vec3(0.955, 0.925, 0.86);
        if (t > 0.0) {
          vec2 q = floor(P.zy / 7.0); if (night && lh(q.x + q.y * 57.0) > 0.965) { vec2 f = abs(fract(P.zy / 7.0) - 0.5); if (max(f.x, f.y) < 0.075) c = vec3(0.96, 0.81, 0.29); }
          float r = length(P.zy - uDisc.xy); vec3 y = vec3(0.96, 0.81, 0.29);
          if (night) { c = mix(c, y, cut(uDisc.z - r) * cut(length(P.zy - uDisc.xy - vec2(-uDisc.z * 0.5, uDisc.z * 0.16)) - uDisc.z * 0.86)); c = mix(c, y, cut(0.35 - abs(r - uDisc.z))); }
          else c = mix(c, y, cut(uDisc.z - r));
        }
        return c;
      }
      vec3 boss(vec3 d) {
        vec3 f = normalize(uCrown - uEye); vec2 q = vec2(az(d) - az(f), el(d) - el(f)); float r = length(q), a = atan(q.y, q.x) + uTime * 0.012, w = 0.19635, k = abs(fract(a / w) - 0.5) * 2.0;
        vec3 c = mix(vec3(0.984, 0.914, 0.753), vec3(0.91, 0.66, 0.18), cut(k - 0.5));
        // Torn edge between the sun and its rays, as if printed twice.
        float i = floor(a / 0.09), rim = 0.33 + 0.05 * lh(i) ; c = mix(c, vec3(0.992, 0.955, 0.85), cut(rim - r));
        return c;
      }
      void main() {
        if (uXray > 0.5) discard;
        vec4 q = uInv * vec4(v, 1.0, 1.0); vec3 d = normalize(q.xyz / q.w - uEye);
        if(uOpen.x>=1. && uOpen.y<=0.) { gl_FragColor=vec4(conflict(d),1.); return; }
        if(uOpen.x<=0. && uSkin>.5) { gl_FragColor=vec4(uSkin>1.5?wrong(d):sweet(d),1.); return; }
        vec3 c = uDusk <= 0.0 ? RED : dusk(d);
        if (uSkin > 1.5) c = wrong(d); else if (uSkin > 0.5) c = sweet(d);
        if (open(d, uFromM, uOpen.x) > 0.5) c = conflict(d);
        if (open(d, uFromS, uOpen.y) > 0.5) c = dawn(d);
        if (open(d, uFromV, uOpen.z) > 0.5) c = boss(d);
        if (open(d, uFromV, uOpen.w) > 0.5) c = RED;
        gl_FragColor = vec4(c, 1.0);
      }`,
  }))
  mesh.frustumCulled = false; mesh.renderOrder = -10; mesh.visible = false
  return { mesh, u }
}
