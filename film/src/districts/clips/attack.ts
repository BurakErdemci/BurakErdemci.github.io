import * as THREE from 'three'
import { smooth, span } from '../../core/rand'
import { C } from './score'
import { accent } from './singing'

function blow(t: number) {
  let amount = 0
  for (const s of [60.656, 61.357, 62.058, 63.459, 63.809, 66.611, 67.31, 68.71, 70.46, 71.16, 73.61, 74.31, 75.36, 78.16, 78.51, 79.21, 81.31, 82.71, 84.11, 85.51])
    amount += accent(t, s, .105, .29) - .23 * accent(t, s - .16, .12, .08)
  return amount
}

export class Attack {
  private hello: number | null = null
  private drop: number | null = null
  readonly motion = new THREE.Vector4()
  readonly hair = new THREE.Vector4()
  readonly face = new THREE.Vector4()
  angle = 0
  /** The second of the song she is in, heard or counted. */
  second = 59.25
  /** She performs in whole drawings (rage.ts). When her first picture comes round in between, it stands stock still. */
  acting = false
  /** Seconds since she and the visitor first stood face to face. */
  met = 0
  reset() { this.hello = this.drop = null }
  pose(p: number, time: number, sound: number | null, still: boolean, exposure: boolean) {
    const w = C.w, crack = w.crack[0], hit = w.break[0], dark = p >= hit
    const reach = smooth(span(p, crack, 1.531)), release = smooth(span(p, 1.546, 1.557))
    const power = smooth(span(p, w.law[1], 1.512)) * (1 - smooth(span(p, 1.583, w.pour[0])))
    if (!exposure) {
      if (p < 1.51 || p > crack) this.hello = null
      else if (this.hello === null) this.hello = time
      if (!dark) this.drop = null
      else if (this.drop === null) this.drop = time
    }
    const hello = time - (this.hello ?? time), elapsed = time - (this.drop ?? time)
    this.met = exposure ? 0 : hello
    const t = Math.floor(time * 12) / 12
    const second = dark && sound !== null && sound >= 59.24 ? sound : 59.25 + elapsed % 27.453
    this.second = second
    const beat = Math.floor(second * 12) / 12
    const live = still ? 0 : power, waiting = live * (1 - reach), idle = live * release * (this.acting ? .12 : 1)
    const frame = p <= crack || p > 1.557 ? -1 :
      p < 1.5245 || p > 1.553 ? 0 : p < 1.5275 || p > 1.5505 ? 1 : 2
    const wind = accent(p, 1.54, .0045, .008), back = accent(p, 1.549, .006, .006)
    const heave = idle * blow(beat), trail = idle * blow(beat - .12)
    const throwBody = idle * (accent(beat, 61.36, .32, .65) - accent(beat, 63.82, .23, .67) + accent(beat, 68.71, .32, .4) - accent(beat, 74.31, .2, .5) + accent(beat, 81.31, .28, .46))
    const breathe = waiting * Math.sin(t * 2.3) + idle * (1 + Math.sin(t * 3.5))
    const lean = waiting * Math.sin(1.3 * t) * 1.05 + idle * (.61 + .33 * Math.sin(t * 1.4)) + throwBody * 1.27
    this.angle = waiting * .045 * Math.sin(t * 1.4) + .17 * wind - .105 * back + idle * (-.08 + .36 * blow(beat))
    this.motion.set(lean, breathe, heave, (reach * (1 - release)) + .24 * idle)
    this.hair.set(.15 * accent(p, 1.542, .006, .009) - .12 * accent(p, 1.551, .005, .006) + .235 * trail, wind - back * .42, frame, 0)
    this.face.set(0, frame, 1 - smooth(span(p, 1.54, 1.546)), trail)
  }
}

/** All layers (including both glued shards) use this rig. In particular the head
 * is rigid above the scarf, and the movement has died away by the boot tops. */
export const stand = /* glsl */ `
  uniform vec3 uAt; uniform vec2 uSize; uniform float uNod; uniform vec4 uMotion,uHair; uniform vec3 uLand;
  vec3 stand(vec2 uv){
    vec2 m=vec2((uv.x-.4953)*uSize.x,(1.-uv.y-.0192)*uSize.y);
    float torso=1.-smoothstep(.46,.84,uv.y);
    float head=1.-smoothstep(.208,.248,uv.y);
    float tips=smoothstep(.12,.23,abs(uv.x-.49))*head;
    float left=1.-smoothstep(.07,.22,uv.x),right=smoothstep(.75,.92,uv.x);
    float arm=(left+right)*smoothstep(.27,.45,uv.y)*torso;
    float grip=smoothstep(.485,.555,uv.y)*arm;
    float a=uNod*head+tips*(uHair.x-uNod*.35);
    float s=sin(a),c=cos(a);
    vec2 pivot=vec2(0.,.759*uSize.y);
    m=pivot+mat2(c,s,-s,c)*(m-pivot);
    m.x+=torso*(uMotion.x*2.05+1.2*uMotion.z)+tips*uHair.x*11.;
    m.y+=torso*(.72*uMotion.y-5.4*uMotion.z-4.25*uHair.y);
    float knees=1.-smoothstep(.01,.16,abs(uv.y-.684));
    m.x+=knees*sign(uv.x-.49)*(uMotion.z*1.6+.48*uMotion.y);
    // Take weight off one heel. The shoe and its shell use exactly the same pin.
    float heel=smoothstep(.67,.86,uv.y)*smoothstep(.025,.062,(uv.x-.495)*sign(uMotion.x));
    float lift=heel*min(1.,abs(uMotion.x)*.58);
    m.y+=lift*(.94+1.34*uMotion.z);
    m.x+=lift*sign(uMotion.x)*.95;
    float turn=.095*uMotion.x*torso*smoothstep(.21,.34,uv.y);
    m.y+=turn*m.x;
    m.y+=head*(-1.65*uMotion.z-2.2*uHair.y-1.65*abs(uMotion.x));
    float sleeve=smoothstep(.27,.39,uv.y)*torso;
    m.y+=sleeve*(right*(uMotion.w*3.+3.2*uMotion.z)-left*(1.8*uMotion.x-2.5*uMotion.z));
    m.x+=(left-right)*sleeve*(uMotion.x+uMotion.z*2.);
    // The elbow leads the claw out and opens a negative space against the hip.
    m.y+=arm*(left-right)*uHair.x*26.;
    m.x+=(right-left)*arm*uMotion.z*6.;
    m.x+=grip*(uv.x<.5?1.:-1.)*(uMotion.y*.5+uMotion.z*1.8);
    float centre=uv.x<.5?.105:.89;
    m.x-=(uv.x-centre)*uSize.x*grip*(.18*uMotion.y+.23*uMotion.z);
    // Coming back from another drawing she lands in this one.
    m.x+=uLand.x*max(m.y,0.); m.y=m.y>0.?m.y*uLand.y+uLand.z:m.y;
    return uAt+vec3(-m.x,m.y,0.);
  }`
