import { words } from '../../words'
import { Kit, M, env, type Tone, type V2 } from '../../core/kit'
import { rng } from '../../core/rand'
import { text, textWidth } from '../../core/text'
import { cut, rect, round } from './press'

const tau = Math.PI * 2
export function wheel(k: Kit) {
  const disk = (r: number, t: Tone, z: number) => cut(k, round(0,0,r,144),t,z)
  disk(39,'ink',0); disk(38.4,'bone',.1); disk(37.9,'ink',.2)
  disk(34.6,'bone',.3)
  for(let i=0;i<80;i++) k.at(0,0,0,0,0,i*tau/80).local(()=>{
    cut(k,rect(-.7,35.6,1.4,1.35),'bone',.4)
    cut(k,rect(-.11, i%5 ? 33 : 31, .22, 1.8),'ink',.45)
    if(i%5===0) cut(k,rect(-1.9,38.8,3.8,1.5),'ink',0)
  })
  for(let i=0;i<16;i++) k.at(0,0,0,0,0,i*tau/16).local(()=>{
    cut(k,round(0,30.7,1.6,24),'ink',.5)
    cut(k,round(0,30.7,1.35,24),'red',.6)
  })
  for (const r of [27.6,27.3,16]) k.poly(round(0,0,r,120).map(([x,y])=>[x,y,.8]),.12,'ink',true)
  disk(14,'ink',.4); disk(13.5,'red',.5)
}

export function rollers(k: Kit) {
  k.box(22,-6,-3,430,8,10,M.steel)
  for(let i=-6;i<=22;i++){
    const x=113+i*14
    for(const [r,t,z] of [[3.1,'ink',7.1],[2.6,'g3',7.2],[2.3,'ink',7.3],[1.3,'g2',7.4],[.7,'bone',7.5]] as const)
      cut(k,round(x,.4,r,r===.7?6:24),t,z)
    for(const s of [-1,1]) k.beam([x+s*2,1,7.5],[x+s*7,-5,7.5],.48,M.slab)
  }
}

export function skyline(k: Kit) {
  const r = rng(37)
  for (let layer=0;layer<3;layer++) {
    const z = -170 + 54*layer
    const t = (['g2','g1','ink'] as Tone[])[layer]
    for(let x=-150;x<650;) {
      const w=r.r(8,26), y=r.r(6,28) + (2-layer)*4
      cut(k,rect(x,-3,w,y+3),t,z)
      cut(k,rect(x+2,y,w*.4,2),t,z)
      if(r.chance(.5)) {
        const h = y + r.r(4,12)
        k.line([x+4,y,z],[x+4,h,z],.32,t)
        for(let j=0;j<3;j++) k.line([x+2,h-1-j,z],[x+6,h-1-j,z],.23,t)
      }
      if(!env.lite || layer===2) for(let a=x+1;a<x+w-2;a+=3) for(let b=4;b<y-2;b+=4)
        if(r.chance(.28)) cut(k,rect(a,b,1.5,2),r.pick(['g3','bone','red']),z+.3)
      x+=w+.4
    }
  }
  for(let x=10;x<530;x+=62) {
    const z=-40, h=r.r(19,28)
    k.box(x,0,z,1,h,1,M.steel)
    for (const a of [h-2,h-4]) {
      k.box(x-2,a,z,5,.45,1,M.ink)
      k.cable([x,a,z],[x+62,a,z],4,14,.17,'ink')
    }
  }
}

/** Eight different exposures between one landing and the next. */
function exposure(k: Kit, phase: number, t: Tone) {
  const u = Math.cos(phase), y = 4.3 + .8*u
  const blob = (x: number,b: number,r: number) => cut(k,round(x,b,r,12),t,.16)
  const shape = (p: V2[]) => cut(k,p,t,.16)
  for(const s of [-1,1]) {
    const a = u*.94+s*.56*Math.sin(phase)
    const heel=-2-2*a, toe=2.6+2*a
    shape([[-3,y],[-1,y],[-1,y-1],[heel,y-1.7],[heel-1-a,1.7],[heel-1.5-a,1.7],[heel-.6,y-1.3]])
    shape([[1,y],[1.5,y-1.4],[toe,2.1],[toe+.6,1.7],[toe,2.7],[2.4,y-.4],[2.4,y]])
  }
  blob(-1.8,y,1.56); blob(1.6,y+.2,1.14); blob(3,y+1.5,.99)
  shape([[-2,y+1.5],[1,y+1.2],[2.7,y+2.2],[4.4,y+1.2],[3.1,y+.8],[2.1,y-.5],[1,y-1],[-.6,y-.4],[-2,y-1]])
  shape([[3,y+2],[.4,y+3.3],[-.5,y+3.35],[.3,y+2.6],[2.6,y+1.5],[-1,y+2.2],[.4,y+1.5],[3,y+1]])
  blob(-3.4,y+.4,.6)
}
export function cell(k: Kit, index: number, key = false) {
  const face=key?'red':'bone'
  cut(k,rect(-7,-1,14,12),'ink',-8,8,[],.16)
  cut(k,rect(-6.7,.7,13.4,8.6),face,.1)
  for(let j=-6;j<7;j+=2) for(const b of [-.55,9.75]) cut(k,rect(j-.6,b,1.2,.78),face,.11)
  for(const s of [-1,1]) {
    for (let j=0;j<5;j++) k.box(j*2.8-6.5,11.02,-4+3*s,1.6,.04,.7,M.paper,{edges:false})
  }
  exposure(k,index*tau/8,key?'bone':'ink')
  if(key) {
    cut(k,rect(-7,10.8,14,.2),'red',.16)
    k.box(-7,11,-8,14,.04,8,M.red)
  }
}
export function strip(k: Kit) {
  for(let i=-6;i<23;i++) if(i!==0) k.at(i*14,0,0).local(()=>cell(k,i))
}
export function plate(k: Kit, title: string) {
  if(title === words.source) for (const x of [-20,20]) {
    k.block(x,-7,-2,1.7,37,2,M.steel)
    k.line([x+.35,-7,-.96],[x+.35,30,-.96],.18,'bone')
  }
  const points: V2[]=[[-25,0],[23,0],[25,2],[25,30],[-23,30],[-25,28]]
  cut(k,points,'ink',-2,2,[],.3)
  k.poly([[-24,.7,.1],[22.6,.7,.1],[24.3,2.4,.1],[24.3,29.3,.1],[-22.6,29.3,.1],[-24.3,27.6,.1]],.12,'bone',true)
  for(const x of [-23,23]) for(const y of [2,28]) cut(k,round(x,y,.3,8),'g3',.1)
  const cap=(title==='HARNESS'?40:48)/textWidth(title,'anton',1,.025)
  k.lettering(()=>text(k,title,'anton',cap,0,32.65,M.paper,{align:.5,depth:1.2,front:'bone',edges:true,w:.23,track:.025}))
  k.box(-25,30,-2,50,.55,2.5,M.steel)
  for(let i=0;i<3;i++) {
    const x = i*16-16
    k.beam([x,30,-1],[x,44.4,-1],.4,M.ink)
    k.beam([x,44.4,-1],[x,44.4,3],.35,M.ink)
    k.block(x,43.7,3,3.8,1.1,1.5,M.steel)
    cut(k,rect(x-1.5,43.75,3,.4),'bone',3.82)
  }
}

/** The cut explodes around his boot, leaving a runner-sized clear notch. */
export function punch(k: Kit) {
  const r=rng(1338)
  for(let i=0;i<24;i++){
    const a = i*Math.PI/23
    if(Math.abs(a-Math.PI/2)<.34) continue
    const l = r.r(10,28)
    k.at(0,0,0,0,0,a).local(()=>{
      cut(k,[[4,0],[8,-1.3],[l,0],[10,.9]],'ink',0)
      cut(k,[[6,0],[10,-.65],[l*.91,0]],i%2?'bone':'red',.2)
      cut(k,[[l+1,0],[l+4,-1],[l+8,1]],'bone',0)
    })
  }
}
