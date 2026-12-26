import * as THREE from 'three'
import { smooth, span } from '../../core/rand'
import { C, SABAH, late } from './score'
import { ghost, BONES } from './stuff'
import { open } from './night/plan'

/** The window is measured in the original 1440 x 810 drawing. Only scenery
 * and acting have a clock. The visitor alone draws the trace and opens the door. */
export function carriage(sheet: THREE.Texture, street: THREE.Texture) {
  const s = SABAH
  const u = {
    atlas: { value: sheet }, outside: { value: street }, uXray: ghost, action: { value: new THREE.Vector3() },
    acting: { value: new THREE.Vector4() }, flutter: { value: new THREE.Vector3() },
    time: { value: 0 }, compact: { value: 0 },
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(s.w,s.h).rotateY(-Math.PI/2),new THREE.ShaderMaterial({
    uniforms:u,
    vertexShader: `varying vec2 v; void main(){
      v=vec2(uv.x,1.-uv.y)*vec2(1440.,810.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: /* glsl */ `
      varying vec2 v; uniform sampler2D atlas,outside; uniform vec3 action;
      uniform float time,compact; uniform vec4 acting; uniform vec3 flutter;
      ${BONES}
      const vec3 navy=vec3(.072,.105,.236), gold=vec3(.966,.814,.29);
      vec2 gx,gy;
      vec4 tile(vec2 p,vec2 origin){
        vec2 size=vec2(2880.,2430.);
        return textureGrad(atlas,(clamp(p,vec2(3.),vec2(1437.,807.))+origin)/size,gx/size,gy/size);
      }
      vec4 spare(vec2 p){return tile(p,vec2(1440.,1620.));}
      vec3 stack(vec3 bg,vec4 plate){return plate.rgb+bg*(1.-plate.a);}
      vec2 turn(vec2 q,vec2 pin,float a){
        float c=cos(a),s=sin(a);
        return pin+mat2(c,s,-s,c)*(q-pin);
      }
      vec3 paper(vec3 c,vec2 p,vec2 pin,float tilt){
        if(abs(p.x-pin.x)>88. || abs(p.y-pin.y-37.)>68.)return c;
        vec2 coord=turn(p,pin,tilt)-pin+vec2(367.,357.);
        return stack(c,spare(coord));
      }
      void main(){
        gx=dFdx(v); gy=dFdy(v);
        float lift=action.x, trace=action.y, door=action.z;
        // Two leaves part between him and the glass he looked at. Behind them is the street, not the picture.
        float side=v.x<860.?-1.:1., gap=door*395.;
        vec2 q=v-vec2(side*gap,0.);
        bool gone=door>0. && abs(v.x-860.)<gap;
        q=turn(q,vec2(720.,400.),acting.x*.004*(1.-door));
        q.y+=acting.x*3.*(1.-door);
        vec3 c=tile(vec2(mod(q.x+time*66.,1440.),q.y),vec2(0.)).rgb;
        c=stack(c,tile(vec2(mod(q.x+time*207.,1440.),q.y),vec2(1440.,0.)));
        float post=mod(q.x+time*565.+553.,1930.);
        if(post<19.) c=navy;
        if(post>=19. && post<23.) c=gold;
        if(post<91. && q.y>309. && q.y<318.) c=gold;
        if(post<11. && q.y>300.) c=navy;
        if(q.y>510. && q.y<521.) c=navy;
        float glass=mod(q.x+q.y*.37,670.);
        if(glass<84. || abs(glass-104.)<4.)c+=vec3(.046,.051,.067);
        vec2 other=q-vec2(0.,acting.y*2.);
        vec2 arm=turn(other,vec2(991.,451.),(1.-lift)*1.65+acting.w*.047+sin(trace*6.283)*.22);
        vec4 friendBody=other.x>925.?spare(other):vec4(0.);
        vec2 a=arm-vec2(842.,73.);
        if(a.x>22. && a.x<171. && a.y>=162. && a.y<394.){
          vec4 hand=spare(a);
          friendBody=hand+friendBody*(1.-hand.a);
        }
        c=mix(c,stack(c,friendBody),.64);
        vec2 heart=(q-vec2(904.,307.))/.78+vec2(150.,475.);
        if(heart.x>65. && heart.x<235. && heart.y>390. && heart.y<554.) {
          vec4 mark=spare(heart);
          float arc=.5+atan(heart.x-150.,heart.y-476.)/6.283185;
          c=mix(c,stack(c,mark),step(arc,trace));
        }
        c=stack(c,tile(q,vec2(0.,810.)));
        vec2 rider=q+vec2(0.,acting.y*4.*(1.-smoothstep(360.,720.,q.y)));
        // Once the door moves his seat is empty: he is the one coming through it.
        if(door<.17){
        c=stack(c,tile(rider,vec2(1440.,810.)));
        vec2 head=turn(rider,vec2(740.,382.),acting.z*.037+.065*lift);
        if(head.x>550. && head.x<891. && head.y<450.) c=stack(c,tile(head,vec2(0.,1620.)));
        c=paper(c,rider,vec2(602.,405.),-.235+flutter.x);
        c=paper(c,rider,vec2(515.,498.),-.26+flutter.y);
        c=paper(c,rider,vec2(522.,607.),-.085+flutter.z);
        }
        float light=mod(q.x+q.y*.24+time*565.+666.,1930.);
        if(light<148.) c=mix(c,vec3(1.,.8,.28),.125);
        if(light<22.) c+=vec3(.10,.075,.02);
        if(gone){
          c=texture2D(outside,vec2((v.x-860.)/800.+.5,(v.y+120.)/994.)).rgb;
          float rim=gap-abs(v.x-860.);
          if(rim<30.)c=rim<8.?gold:rim<22.?navy:vec3(.953,.929,.877);
        }
        vec2 label=(v-mix(vec2(213.,15.),vec2(493.,38.),compact))/mix(1.055,.79,compact);
        if(label.x>2. && label.x<824. && label.y>5. && label.y<146.) c=stack(c,spare(label));
        if(v.x<6.||v.x>1434.||v.y<4.||v.y>803.) c=navy;
        gl_FragColor=vec4(uXray>.5?bones(c,1.):c,1.-uXray);
      }`,
  }))
  mesh.position.set(...late(s.x,s.y,s.z+.4))
  mesh.renderOrder=3
  return {mesh, update(p:number, time:number, tall:boolean) {
    mesh.visible=p>C.s.on && p<C.s.run[0]
    if(!mesh.visible)return
    u.compact.value=tall?1:0
    u.time.value=time
    const t = Math.floor(time * 10) / 10
    const sway = Math.sin(t * 2.23) + .32 * Math.sin(t * 4.71)
    const sigh = Math.sin(t * 1.31) + .21 * Math.sin(t * 2.7)
    const paper = (lag: number) => .085 * Math.sin((t-lag)*2.23) + .045 * Math.sin((t-lag)*5.8)
    u.acting.value.set(sway,sigh,Math.sin(t * 1.31-.47)+.48*sway,Math.sin(t*1.71))
    u.flutter.value.set(paper(.12),paper(.26),paper(.37))
    u.action.value.set(smooth(span(p,...C.s.lift)),span(p,...C.s.trace),open(p))
  }}
}
