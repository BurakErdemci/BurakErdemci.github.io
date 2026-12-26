import { backward, stray, fifth, correction, bite, shower } from './misprint'
import type { Chunk } from '../../core/kit'
import { part, place, cut, round, pen } from './press'
import { head, horse, legs, pad, collar, drivingLines, bridle, shoes } from './stallion'
import { raven } from './ravens'
import { at, feed, K } from './score'
import { gallop } from './gallop'
import { mix, smooth, span, rng } from '../../core/rand'

const blows = [K.memory,K.shoes,K.reins,K.audit]
const ease=(p:number,a:number,b:number)=>smooth(span(p,a,b))
const arrive=(p:number,t:number)=>ease(p,t-.006,t)

export function team(add:(c:Chunk,a:number,b:number)=>Chunk) {
  const draw=(name:string,paint:Parameters<typeof part>[1])=>add(part(name,paint),at(.098),K.pull-.0000001)
  const body=draw('stallion',horse)
  const strides=gallop.map(pose=>[false,true].map(n=>draw('gallop',k=>legs(k,pose,n,true))))
  const face=draw('poll',head)
  const second=draw('backwards neck',backward)
  const misplaced=draw('upside down hoof',stray)
  const torn=draw('torn proofs',k=>{
    const { mark:m }=pen(k), r=rng(39)
    for(let i=0;i<39;i++) {
      const x=r.r(70,990),y=r.r(0,445), d=r.r(10,50)
      m(i%3===0?'red':i%3===1?'ink':'bone',x,y,x-d*4,y+d,x-d,y+3,x+60,y-17)
    }
  })
  const error=draw('fifth leg',fifth)
  const cross=[false,true].map(up=>draw('red pencil',k=>correction(k,up)))
  const grip=draw('grip',bite)
  const sparks=draw('steel chips',shower)
  const skids=draw('slipping',k=>{
    const {mark:m}=pen(k)
    for(let j=0;j<7;j++){
      const x=j*130+26,y=554+j%3*14
      m(j%2?'red':'bone',x-147,y,x+62,y-10,x+92,y-8,x+9,y+2)
    }
  })
  const burst=draw('rivet',k=>{
    const {mark:m}=pen(k)
    for(let i=0;i<11;i++)k.at(0,0,0,0,0,2*Math.PI*i/11).local(()=>{
      m('ink',532,290,610+i%3*24,298,540,306)
      m('bone',530,295,590+i%3*24,299,539,304)
    })
  })
  const bit=draw('bit',bridle)
  const plates=[20,37].map(cap=>[pad,shoes,drivingLines,collar].map(f=>draw('tack',k=>f(k,cap))))
  const pair=[false,true].map(white=>[0,1,2,3].map(stroke=>draw('raven',k=>raven(k,white,stroke))))
  const halo=draw('eclipse',k=>{
    cut(k,round(0,0,46,144),'ink')
    cut(k,round(0,0,45,144),'bone',.1)
    cut(k,round(0,0,43,144),'ink',.2)
    cut(k,round(0,0,42.7,144),'bone',.3)
    for(const s of [-1,1]) for(let j=0;j<3;j++) {
      const b=10+j*4
      cut(k,[[s*29,b],[s*65,b-1],[s*42,b+j*.67]],'red',.5)
      cut(k,[[s*37,b-.6],[s*68,b-1],[s*49,b-1.7]],'bone',.55)
    }
  })
  return (p:number,x:number,tall:boolean)=>{
    if(p<at(.098) || p>=K.pull)return
    const wild=1-ease(p,K.memory-.0025,K.memory), slip=1-ease(p,K.shoes-.003,K.shoes), bolt=1-arrive(p,K.reins)
    const entry=ease(p,at(.098),K.wild-.0015)
    const exposure=Math.floor(span(p,K.wild-.003,K.memory)*9)
    const s=.083
    const h=x+500*s+(1-entry)*112+slip*7*Math.sin(610*p)
    const beats=p<K.shoes ? (p<K.memory ? [0,7,0,9,0,3,8,1,0,0][exposure]/10 : span(p,K.memory,K.shoes)) :
      p<=K.go ? 0 : (x-feed(K.go))/97
    const phase=beats%1
    const flight=2.1*Math.sin(Math.PI*span(phase,.3,.6))**2
    const y=14+300*s+slip*(5.5+2*Math.sin(850*p))+flight
    const cel=(c:Chunk,z:number,dx=0,dy=0,angle=0,mag=1)=>{
      place(c,h+dx,y+dy,z,s*mag,angle)
      c.group.scale.z*=.065
    }
    place(halo,x+46.5,35,-22,Math.max(.001,entry))
    cel(body,0)
    // Pivot around the cheek. The head resists the bit until the hand takes it.
    const toss=bolt*(.58+.13*Math.sin(770*p))+.13*wild*(exposure%3)
    const u=300*s,v=183*s
    cel(face,.44,u*(1-Math.cos(toss))+v*Math.sin(toss),v*(1-Math.cos(toss))-u*Math.sin(toss),toss)
    second.group.visible=misplaced.group.visible=torn.group.visible=wild>0
    cel(second,-1,-3*wild,2*wild,-.12*(exposure%3),wild)
    second.group.scale.x*=-1
    cel(misplaced,.75,7*(exposure%3)-10,-4,.1*(exposure%2),wild)
    cel(torn,.78,-25*wild,2*wild,Math.sin(p*870)*wild*.27,wild)
    skids.group.visible=slip>0
    cel(skids,1.15,-12*slip*Math.cos(p*917),-4*slip)
    const frame=Math.floor(beats*gallop.length)%gallop.length
    strides.forEach((limbs,i)=>{
      for(const c of limbs)c.group.visible=i===frame
      if(i===frame){ cel(limbs[0],-.6); cel(limbs[1],.5) }
    })
    const catchFoot=ease(p,K.shoes-.002,K.shoes)
    const planted=1-ease(p,K.reins-.002,K.reins+.001)
    grip.group.visible=catchFoot>0 && planted>0
    cel(grip,4.5,0,1.2-5*(1-catchFoot)-5*(1-planted))
    const impact=span(p,K.shoes,K.shoes+.006)
    sparks.group.visible=impact>0 && impact<1
    cel(sparks,4.6,0,3*impact)
    // The pencil mark belongs to the loose limb. Keep it below the
    // crossing of the traces and let both tumble in front of the strip.
    const fall=span(p,K.audit+.0007,K.tools)
    const spin=-.83*fall+.085*Math.sin(750*p)*slip
    const dxLeg=-6*fall, dyLeg=-71*fall*fall
    error.group.visible=fall<1
    cel(error,.85+6*smooth(fall),dxLeg,dyLeg,spin)
    cross.forEach((stroke,i)=>{
      const t=ease(p,K.audit-.003+i*.001,K.audit-.0017+i*.001)
      const size=.53*t
      stroke.group.visible=t>0 && fall<1
      const lift=(-183+145*size)*s
      cel(stroke,2.7+6*smooth(fall),dxLeg-lift*Math.sin(spin),dyLeg+lift*Math.cos(spin),spin,size)
    })
    const tension=arrive(p,K.reins)
    bit.group.visible=p>K.reins-.006
    cel(bit,.8,u*(1-Math.cos(toss))+v*Math.sin(toss),v*(1-Math.cos(toss))-u*Math.sin(toss)+32*(1-tension),toss)
    // Pin the gaiter to the cannon bone, including during suspension.
    const [,knee,ankle]=gallop[frame][1]
    const dx=(knee[0]+ankle[0])/2-663.5, dy=(knee[1]+ankle[1])/2-495.5
    const angle=Math.atan2(ankle[0]-knee[0],ankle[1]-knee[1])-Math.atan2(-11,115)
    const c=Math.cos(angle), d=Math.sin(angle)
    const bootX=(dx+162*(1-c)-190*d)*s, bootY=(-dy-190*(1-c)-162*d)*s
    const drop=1-arrive(p,K.memory), shoe=1-arrive(p,K.shoes), check=1-ease(p,K.audit-.007,K.audit-.001)
    plates.forEach((set,i)=>{
      set.forEach((piece,j)=>piece.group.visible=i===Number(tall) && p>blows[j]-(j===3 ? .007 : .006))
      const [memory,tools,lines,checkPin]=set
      cel(memory,1,-(tall?17:31)*drop,(tall?30:13)*drop)
      cel(tools,1.19,p<K.shoes?16*shoe:bootX,p<K.shoes?18*shoe:bootY,p<K.shoes?0:angle)
      lines.group.visible &&= tension>0
      cel(lines,1.38,420*s*(1-tension),96*s*(1-tension)-flight*.5,flight/70,tension)
      cel(checkPin,1.57,-12*check,40*check)
    })
    const impacts=[[5,-1],[15,-25],[-34,-17],[17,0]]
    const j=blows.findIndex(t=>p>=t && p<t+.0035)
    burst.group.visible=j!==-1
    if(j!==-1){
      const u=span(p,blows[j],blows[j]+.0035)
      cel(burst,4.7,impacts[j][0],impacts[j][1],.2*u,Math.sin(Math.PI*u)**.5)
    }
    pair.forEach((wings,i)=>{
      const white=i===1, sign=white?-1:1
      const flap=p<K.tools ? span(p,at(.098),K.tools)*28 : 28+span(p,K.go,K.pull)*7
      const loaded=white ? K.shoes : K.memory
      const stroke=(p>loaded-.006 && p<=loaded) || (p>K.audit-.006 && p<=K.audit) ? 0 :
        [0,1,2,3,2,1][Math.floor(flap+(white ? 4 : 2))%6]
      wings.forEach((c,j)=>c.group.visible=j===stroke)
      const bird=wings[stroke]
      const m=tall ? .0114 : white ? .0077 : .009
      const t=white?K.shoes:K.memory
      const carry=ease(p,t-.008,t-.005)*(1-ease(p,t,t+.006))
      const finish=ease(p,K.audit-.009,K.audit-.005)*(1-ease(p,K.audit,K.tools))
      const move=ease(p,K.go,K.pull)
      const a=sign*mix(white ? .14 : -.16,-.05,carry+finish)
      // Invert the transform at the claw so the fitting and the bird fly
      // together all the way to the bolt. Both release on the strike.
      const gripX=m*(sign*260*Math.cos(a)-511*Math.sin(a))
      const gripY=m*(511*Math.cos(a)+sign*260*Math.sin(a))
      const restX=white ? (tall?19:31) : (tall?-23:-18)-wild*(tall ? 0 : 39)
      const restY=white ? (tall?35:-2) : (tall?18:23)
      const targetX=white ? 13+16*shoe : -2-(tall?17:31)*drop
      const targetY=white ? -12+18*shoe : 10+(tall?30:13)*drop
      const bx=mix(mix(restX,targetX+gripX,carry),white ? (tall?26:33) : 10-12*check+gripX,finish)
      const by=mix(mix(restY+wild*(tall ? (white?12:20) : (white?-10:-5)),targetY+gripY,carry),white ? (tall?31:-3) : 13+40*check+gripY,finish)
      place(bird,h+bx+sign*move*9,y+by+51*move,2.3,m,a)
      bird.group.scale.x*=sign
      bird.group.scale.z*=.2
    })
  }
}
