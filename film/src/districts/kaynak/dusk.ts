import { type Kit, M, type Tone, env } from '../../core/kit'
import { rng } from '../../core/rand'
import { cut, rect, round } from './press'

export function evening(k: Kit) {
  const r=rng(833)
  cut(k,rect(-600,-100,1200,700),'g1',-5)
  cut(k,[[-600,-100],[600,-100],[600,130],[171,175],[320,177],[108,197],[190,198],[61,222],[-91,211],[-281,186],[-151,187],[-600,153]],'red',-4)
  for(let i=0;i<98;i++) {
    const x=r.r(-440,440),y=r.r(150,426),w=r.r(.27,1.2)
    if(y>216-Math.abs(x)*.15) cut(k,rect(x,y,w,w),'bone',-3)
  }
  cut(k,round(-12,111,120,160),'bone',0)
  for(let i=0;i<31;i++) {
    const x=r.r(-300,300),y=r.r(60,236)
    cut(k,[[x-90,y],[x,y-1],[x+46,y+1],[x+23,y+2],[x+8,y+6],[x-22,y+5],[x-29,y+2]],'red',.3)
  }
  for(let j=0;j<3;j++) {
    const z=j*36+3,t=(['g2','g1','ink'] as Tone[])[j]
    for(let x=-440;x<440;){
      const w=r.r(12,34), h=r.r(25,68)-j*10+Math.min(64,Math.abs(x)*.22)
      cut(k,rect(x,-3,w,h),t,z)
      cut(k,rect(x+5,h-5,w*.34,8),t,z)
      if(!env.lite || j===2) for(let a=x+2;a<x+w-4;a+=5) for(let y=6;y<h-8;y+=6)
        if(r.chance(.24)) cut(k,rect(a,y,2.4,3),r.chance(.8)?'red':'bone',z+.5)
      x+=w
    }
  }
}

/** Only the outer cut of the apartment. Its interior belongs to the next district. */
export function house(k: Kit) {
  cut(k,rect(-34,-10,68,111),'ink')
  cut(k,rect(-39,100,78,4),'ink')
  cut(k,rect(-24,103,25,7),'ink')
  cut(k,rect(15,103,6,5),'ink')
  for(const s of [-1,1]) {
    for(let i=0;i<7;i++){
      const y=i*12+16
      cut(k,rect(s*34-5,y,10,2),'ink')
      k.rail([s*34,y+2,0],[s*39,y+2,0],3.5,1,.3,'ink')
    }
    k.rail([s*38,104,0],[0,104,0],3,2,.36,'ink')
  }
  for(const [x,h] of [[-15,126],[26,115],[-29,112]]) {
    k.line([x,103,0],[x,h,0],.6,'ink')
    for(let i=0;i<3;i++) k.line([x-4,h-i*2,0],[x+4,h-i*2,0],.43,'ink')
  }
  k.box(-128,0,4,3,134,2,M.ink)
  for(let i=0;i<3;i++){
    const y=120+i*5
    k.box(-132,y,4,10,1.4,2,M.ink)
    k.cable([-126,y,5],[-15,112+i,0],22+i*4,24,.48,'ink')
    k.cable([-126,y,5],[-270,y+16,40],24,24,.48,'ink')
  }
  for(const [x,y,w] of [[-80,99,5],[-68,111,3],[47,128,6],[57,123,4],[64,136,3],[73,129,2.4]]){
    cut(k,[[x-w,y+w*.48],[x-.27*w,y+w*.32],[x,y],[x+.35*w,y+w*.38],[x+w,y+w*.64],[x,y-w*.26]],'ink',2)
  }
}
export function poles(k: Kit) {
  for(const s of [-1,1]){
    for(let i=0;i<9;i++){
      const x=s*29,z=350-i*45
      k.block(x,0,z,1,33,1,M.steel)
      k.box(x-4,29,z,8,.7,.7,M.ink)
      for(const j of [-3,0,3]){
        k.block(x+j,29,z,.58,1.7,.58,M.steel)
        if(i!==8) k.cable([x+j,30.7,z],[x+j,30.7,z-45],3+j*.5,14,.15,'ink')
      }
    }
  }
}

/** The street closes around the projector. Wires on one side, balconies on the other. */
export function canyon(k: Kit) {
  const r=rng(137)
  for (const s of [-1,1]) {
    for(let i=0;i<18;i++){
      const x=40+i*20,y= r.r(10,24),w=r.r(15,20),h=r.r(6,18)
      k.block(s*(y+10),0,x,20,h,w,M.slab)
      k.block(s*(y+10),h,x,21,.65,w+1,M.tower)
      k.block(s*(y+8),h+.65,x,3,r.r(1,4),4,M.ink)
      for(let j=0;j<3;j++)for(let b=2;b<h-3;b+=4.5) {
        cut(k,rect(s>0?y+2+5*j:-y-5-5*j,b,3,2.3),r.pick(['ink','ink','bone','red']),x+w/2+.1)
      }
      if(!env.lite)k.rail([s*y,h+.65,x-w/2],[s*y,h+.65,x+w/2],1.6,2,.12,'ink')
    }
  }
}
