import * as THREE from 'three'
import { LAW } from '../../core/law'
import { U } from '../../core/materials'
import { mix, smooth, span } from '../../core/rand'
import type { Quad } from '../../sheet'
import { C, spring } from './score'
import { accent, sing, voice } from './singing'
import { acetate, microphone } from './ink'
import { BONES, cards, ghost, over, portraits } from './stuff'

/** Stage coordinates in CSS pixels, with the lens as origin. All layers, including the
 * real links, share the same lower edge. The geometry stays in the lens pass too. */
export function cel(map: THREE.Texture, order: number, side = 0, faces = map) {
  const blue = side < 0
  const u = {
    uMap: { value: map }, /** Three more drawings of her face, one under the other: eyes shut, half a word, breath. */ uFaces: { value: faces }, uXray: ghost,
    uBox: { value: new THREE.Vector4() }, uPin: { value: new THREE.Vector4() },
    uAct: { value: new THREE.Vector4(0, 0, 0, 0) }, uCrop: { value: new THREE.Vector4() },
    uPath: { value: new THREE.Vector4() }, uSide: { value: side },
    uFace: { value: blue ? new THREE.Vector4(385, 235, 4, 4) : new THREE.Vector4(100, 102, 3, 3) },
  }
  if (!side) map.anisotropy = 4
  const mat = new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: /* glsl */ `
      uniform vec4 uBox,uPin,uAct,uPath; uniform float uSide;
      varying vec2 vUV, vScreen;
      void main(){
        vec2 uv=vec2(position.x+.5,.5-position.y);
        vec2 d=uv*uBox.zw-uPin.xy;
        float hair=smoothstep(60.,200.,d.x*uSide);
        float a=uAct.x+hair*uAct.y;
        // The fretting hand follows the neck. It lags the singer's head by two exposures.
        if(uSide>0.) d.y+=smoothstep(277.,405.,d.x)*uAct.y*240.;
        vec2 at=uBox.xy+mat2(cos(a),sin(a),-sin(a),cos(a))*d*uPin.z;
        vUV=uv; vScreen=at/uPath.xy;
        gl_Position=vec4(vScreen*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap,uFaces; uniform vec4 uAct,uBox,uCrop,uFace,uPath; uniform float uSide;
      varying vec2 vUV, vScreen;
      ${BONES}
      // Another face is another drawing of the whole piece, chin and shadow included. Nothing is laid over a still one.
      vec4 drawn(vec2 uv, vec2 dx, vec2 dy){
        vec2 f=(uv*uBox.zw-uFace.xy)*uFace.zw/vec2(680.,640.);
        if(uSide==0. || uAct.z<.5 || min(f.x,f.y)<.004 || max(f.x,f.y)>.996) return textureGrad(uMap,uv,dx,dy);
        vec2 k=uBox.zw*uFace.zw/vec2(680.,1920.);
        return textureGrad(uFaces,vec2(f.x,(f.y+uAct.z-1.)/3.),dx*k,dy*k);
      }
      void main(){
        vec2 gx=dFdx(vUV)*.73, gy=dFdy(vUV)*.73;
        vec4 t=drawn(vUV,gx,gy);
        if(uSide!=0.){
          float dx=(vScreen.x-.5)*uSide;
          float y=uCrop.x-max(0.,abs(vScreen.x-.5)-uCrop.y)*uCrop.z;
          float lip=uSide<0.?-.014: -.055;
          if(vScreen.y>y || dx < lip)discard;
          if (uSide>0. && (vUV.x<.036+max(0.,.25-vUV.y)*.32))discard;
          if (t.a<.99){
            vec2 px=fwidth(vUV)*1.25;
            float rim=max(max(drawn(vUV+vec2(px.x,0.),gx,gy).a, drawn(vUV-vec2(px.x,0.),gx,gy).a), max(drawn(vUV+vec2(0.,px.y),gx,gy).a, drawn(vUV-vec2(0.,px.y),gx,gy).a));
            t+=vec4(.042,.018,.098,1.)*smoothstep(.2,.75,rim)*(1.-t.a);
          }
        }
        if (uAct.w>0. && t.r+t.g+t.b>.8 && abs(vUV.x-.5)>uPath.z) t.rgb=vec3(.96,.94,.90);
        if(uAct.w>1. && t.r+t.g+t.b>.8) t.rgb=mix(t.rgb,vec3(1.),.82*(uAct.w-1.));
        if(t.a<.025) discard;
        if(uXray>.5)t.rgb=bones(t.rgb,t.a)*t.a;
        gl_FragColor=t;
      }`
  })
  // Only words reserve alpha in the lens pass. Open the singers and the stand.
  if (order >= 5.8) cards.push(mat)
  else portraits.push(mat)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, side ? 44 : 1, side ? 26 : 1), mat)
  mesh.frustumCulled = false; mesh.renderOrder = order
  function place(x: number, y: number, w: number, h: number, scale = 1, px = 0, py = 0) {
    u.uPath.value.set(innerWidth, innerHeight, 0, 0)
    u.uBox.value.set(x, y, w, h); u.uPin.value.set(px, py, scale, 0)
  }
  return { mesh, u, place }
}

const palette = ['#62dbff', '#78ccff', '#92b2ff', '#ab98ff', '#cf95ff', '#ff9eec', '#fa96cf', '#ff8ca8', '#ff957a', '#ffa05d', '#ffb34e', '#ffc14e', '#ffcb56']
function marquee(phone: boolean) {
  return acetate(2400, phone ? 640 : 624, g => {
    g.scale(3, 3)
    g.fillStyle = '#0a090e'; g.fillRect(0, 0, 800, 214)
    g.fillStyle = '#fff1d6'; g.fillRect(0, 0, 800, 5)
    g.fillStyle = '#190e28'; g.fillRect(0, phone ? 206 : 201, 800, 8)
    const s = 'MERGE CONFLICT'
    g.font = (phone ? 106 : 87) + 'px Anton'
    let x = (800 - g.measureText(s).width) / 2, i = 0
    for (const ch of s) {
      if (ch !== ' ') { g.fillStyle = palette[i++]; g.fillText(ch, x, phone ? 149 : 98) }
      x += g.measureText(ch).width
    }
  })
}

export class Duet {
  group = new THREE.Group()
  private left
  private right
  private mic = cel(microphone(), 5.6)
  private title = cel(marquee(false), 5.8)
  private phone = cel(marquee(true), 5.8)
  private pole = cel(acetate(96, 16, g => {
    for (const [x, c] of [[0, '#0a071c'], [19, '#66ceff'], [48, '#ff9331'], [77, '#0a071c']] as const) {
      g.fillStyle = c; g.fillRect(x, 0, 96, 16)
    }
  }), 5.45)
  panel: Quad | null = null
  constructor(blue: THREE.Texture, orange: THREE.Texture, blueFaces: THREE.Texture, orangeFaces: THREE.Texture) {
    this.left = cel(blue, 5.4, -1, blueFaces); this.right = cel(orange, 5.3, 1, orangeFaces)
    this.group.add(this.trace.mesh, this.left.mesh, this.right.mesh, this.mic.mesh, this.title.mesh, this.phone.mesh, this.pole.mesh)
  }
  get textures() {
    return [this.mic.u.uMap.value, this.title.u.uMap.value, this.phone.u.uMap.value,
    this.pole.u.uMap.value]
  }
  song: number | null = null
  /** When something of it was last heard. */ heard = -1e9
  private start: number | null = null
  private trace = cel(this.pole.u.uMap.value, 4.92)
  update(p: number, tall: boolean, time: number, calm: boolean) {
    this.panel = null
    const { burst } = C.m
    // Everything before the hit belongs to hush.ts and board.ts.
    this.group.visible = p >= burst && p < 1.728
    if (!this.group.visible) { this.start = null; return }
    if (calm) p = 1.714
    const W = innerWidth, H = innerHeight, c = W / 2
    const k = tall ? Math.min(W / 390, H / 775) : Math.min(W / 1110, H / 900)
    // The hit is a cut: their own two faces from the breath before, already most of the way in, thrown the last bit by it.
    const land = span(p, burst, burst + .0011), arrive = .74 + .26 * spring(land), settle = smooth(span(p, burst + .0009, 1.7086))
    const leave = smooth(span(p, 1.719, 1.727)), close = smooth(span(p, 1.715, 1.7205))
    const spread = 1 - (1 - span(p, burst, 1.709)) ** 1.7
    LAW.uSeam.value.z = spread
    if (this.start === null) this.start = time
    const elapsed = Math.max(0, time - (this.start ?? time)), second = 170.74 + elapsed
    // Whoever hears the song sees it sung: its second counts, and while it is silent for a moment they hold the first word.
    if (this.song !== null) this.heard = time
    const sounding = time - this.heard < 4
    const t = calm ? 180.6 : Math.floor((this.song !== null && this.song >= 160.3 ? this.song : sounding ? 160.45 : second < 182.65 ? second : 160.4 + (second - 182.65) % 22.25) * 12) / 12
    const wave = t >= 163.72 && t < 166.1 ? (1.14 - span(t, 163.72, 166.1) * 1.14) : 0
    LAW.uStreet.value.set(U.uRes.value.x, U.uRes.value.y, tall ? .28 : .25, calm ? 0 : wave)
    const y = Math.max(118, (tall ? .28 : .25) * H), foot = (tall ? .582 : .7) * H
    const bw = tall ? W : Math.min(.91 * W, Math.max(626, 800 * k))
    const bh = tall ? Math.min(.135 * H, bw * .264) : bw * .26
    const by = (tall ? .411 : .412) * H - leave * .74 * H
    const mk = (tall ? .47 : .94) * k
    const edge = (tall ? .645 : .785) * H
    const tip = mix(y + 6 * mk, by + .14 * H, close)
    const size = mk * mix(.8, 1, spring(land)) * (1 - close)
    this.mic.mesh.visible = size > 0
    this.mic.place(c, tip, 120, 180, size, 60, 77)
    // The far end stays pinned to the vanishing point as the near end peels up.
    const start = tip + size * 48, line = mk * 21 * (1 - leave)
    this.pole.mesh.visible = leave < 1
    this.pole.place(c - line / 2, Math.min(start, foot), line, Math.abs(foot - start) + 1)
    this.trace.mesh.visible = leave < 1
    const length = edge - foot, width = mk * 14 * (1 - leave)
    this.trace.place(c - width / 2, foot - 1, width, length + 1)
    this.title.mesh.visible = !tall; this.phone.mesh.visible = tall
    this.left.mesh.visible = this.right.mesh.visible = close < 1
    const { thrust, high, inhale } = sing(t), lag = sing(t - .16)
    const resolved = calm ? 0 : accent(t, 178.55, .16, .57)
    for (const [layer, s] of [[this.left, -1], [this.right, 1]] as const) {
      const b = s < 0, reach = arrive
      const beat = calm ? 0 : Math.sin((t - 170.74) * Math.PI * 3)
      const strength = settle * (1 - close)
      const gap = (tall ? 40 : 80) * k * (1 + strength * (.18 * inhale + .075 * high - .068 * thrust))
      const dy = (tall ? .54 : 1) * k * strength * (7 * beat + 16 * thrust - 32 * high - 13 * inhale)
      const zoom = mix(tall ? .68 : .51, 1, reach)
      layer.place(c + s * mix(W * (tall ? .255 : .27), gap, reach), y + close * H * .41 + dy + (1 - reach) * H * (tall ? .057 : .04), b ? 578 : 871, b ? 555 : 490, k * zoom * (b ? 1.49 : 1.05) * (tall ? .55 : 1), b ? 484 : 178, b ? 345 : 236)
      const nod = (calm ? 0 : .026 * beat + .1 * thrust - .09 * high + .044 * inhale) * strength
      // One phrase, and of each a few drawings: singing with open eyes or shut ones, half a word between two, and the breath.
      const word = calm || elapsed < .12 ? 1 : voice(t), late = !b && word === 3 && voice(t - .083) === 0
      const eyes = calm || elapsed < .12 || high > .09 || (b ? Math.sin(3.1 * t) > .22 : Math.sin(2.7 * t + .3) > .43)
      const face = word === 2 ? 3 : word === 3 && !late ? 2 : eyes ? 1 : 0
      layer.u.uAct.value.set((b ? -.18 : .20) - s * nod, calm ? 0 : s * (.095 * lag.thrust - .063 * lag.high + .022 * Math.sin(t * 4.7)) * strength, face, 0)
      layer.u.uCrop.value.set((by + .6 * bh) / H, bw / (2 * W) - .02, tall ? .3 : .74, 0)
    }
    const sign = tall ? this.phone : this.title
    sign.place(c - bw / 2, by, bw, bh)
    sign.u.uAct.value.w = 1 + resolved
    sign.u.uPath.value.z = spread * .9
    if (!tall) {
      const w = bw * .70, h = w * 107 / 640, top = by + bh * .49
      this.panel = [[c - w / 2, top], [c + w / 2, top], [c + w / 2, top + h], [c - w / 2, top + h]]
    }
  }
}
