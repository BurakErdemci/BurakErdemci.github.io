import { type PerspectiveCamera, Vector3 } from 'three'
import { type Chunk, type Kit } from '../../core/kit'
import { mix, rng, smooth, span } from '../../core/rand'
import { K, slope, spot, strain, stride, sway } from './score'
import { part, place, pen, cut, rect, round } from './press'
import { gallop } from './gallop'
import { horse, head, legs } from './stallion'

function tack(k: Kit) {
  const {mark:m, bolt, dot}=pen(k)
  m('red',569,170,604,132,711,259,746,301,706,340,666,297)
  m('ink',592,160,608,150,721,308,700,315)
  m('red',808,69,836,160,924,199,917,209,825,169)
  m('red',881,202,923,150,936,159,896,211)
  m('red',706,38,583,55,639,56,544,99,652,72,625,69)
  m('red',247,223,155,249,42,269,144,236)
  m('bone',852,109,875,111,857,121,841,121)
  dot('red',861,116,5)
  bolt(706,301,40)
  bolt(920,204,19)
}

function trace(k:Kit) {
  cut(k,rect(0,-.58,1,1.16),'ink')
  cut(k,rect(0,-.38,1,.76),'bone',.01)
  cut(k,rect(0,-.28,1,.56),'red',.02)
}

// Draw the pull in the plane of the driver. The far endpoint lives on the
// horse, the near one on a camera-facing hand, so a flat local offset drifts.
export function moonRide(add:(c:Chunk,a:number,b:number)=>Chunk) {
  const draw=(name:string,f:(k:Kit)=>void)=>add(part(name,f),K.pull,K.vanish-1e-8)
  const body=draw('black horse',k=>{ horse(k,true); head(k,true) })
  const harness=draw('scarlet collar',tack)
  const cycle=gallop.map(pose=>draw('shadow gait',k=>{
    legs(k,pose,false,false,true)
    legs(k,pose,true,false,true)
  }))
  const tow=draw('trace',trace), rein=draw('rein',trace)
  const pin=draw('release',k=>{
    for(const [i,tone] of (['ink','bone','red','ink'] as const).entries())
      cut(k,round(0,0,1-i*.24,16),tone,i*.02)
  })
  const sparks=draw('shackle opens',k=>{
    for(let i=0;i<10;i++) k.at(0,0,0,0,0,i*.628).local(()=>{
      cut(k,[[1,-.25],[i%2?5:7,0],[2,.4]],i%3?'bone':'red',.05)
    })
  })
  const wind=draw('passing rooftops',k=>{
    const r=rng(19)
    for(let i=0;i<75;i++) {
      const x=r.r(-360,650), y=r.r(-18,98), l=r.r(4,58)
      cut(k,[[x,y],[x+l,y+.45],[x+l+6,y+1]],i%4?'g2':'red',.02)
    }
    for(let x=-360;x<640;x+=r.r(11,32)){
      const y=r.r(34,77)
      cut(k,rect(x,-160,16,y+160),'ink',.1)
      cut(k,rect(x+2,y,9,3),'ink',.1)
      if(r.chance(.55))cut(k,rect(x+9,y,.5,13),'ink',.1)
      for(let j=0;j<6;j++)cut(k,rect(x+3+(j%2)*6,y-5-4*j,3,1),r.chance(.4)?'red':'g2',.2)
    }
  })
  const dust=draw('bite',k=>{
    for(let j=0;j<9;j++) {
      const y=j*1.2, x=-13-3*(j%4)
      cut(k,[[0,0],[x,y],[x-9,y+2],[x*.6,y*.7]],j%2?'red':'bone')
    }
  })
  const up=new Vector3(), right=new Vector3(), axis=new Vector3()
  const hand=new Vector3(), bit=new Vector3(), hook=new Vector3(), chest=new Vector3()
  return (p:number,x:number,tall:boolean,cam:PerspectiveCamera,sky:Chunk)=>{
    const jump=span(p,K.release,K.vanish), turn=smooth(jump)
    const run=stride(p), frame=Math.floor(run*cycle.length)%cycle.length
    const flight=Math.sin(Math.PI*span(run%1,.3,.6))**2
    const scale=(tall ? .086 : .092)*(1-.96*turn)
    const step=70+3.4*strain(p)
    const y=14+sway(p), hooves=y+step*slope(p)
    const height=hooves+300*scale+2.3*flight+94*turn+6*Math.sin(Math.PI*jump)
    const set=(c:Chunk,z:number)=>{
      place(c,x+step+125*turn,height,z,scale,.27*Math.sin(Math.PI*jump))
      c.group.scale.z*=.055
      c.group.rotation.y-=turn*1.44
      c.group.scale.x*=1.12
    }
    set(body,0); set(harness,.4)
    cycle.forEach((c,i)=>{
      c.group.visible=i===(jump>0 ? 5 : frame)
      if(c.group.visible)set(c,-.25)
    })
    // Swing the backdrop around the action and settle on the exact apartment set.
    const skyPos=sky.group.position
    skyPos.set(tall?32:54,-94,-260).applyMatrix4(cam.matrixWorld)
    skyPos.lerp(axis.set(...spot(695,0)),turn)
    sky.group.rotation.order='YXZ'
    sky.group.rotation.set(0,Math.PI-Math.atan2(cam.matrixWorld.elements[8],-cam.matrixWorld.elements[10])*(1-turn),0)
    sky.group.scale.setScalar(1)
    const flick=wind.group
    flick.position.set(115-2.1*(x-271),(tall ? -178 : -132)-180*turn,-167).applyMatrix4(cam.matrixWorld)
    flick.quaternion.copy(cam.quaternion)
    const limb=frame<3?1:frame<6?-1:frame<8?0:2
    dust.group.visible=limb>=0 && jump===0
    if (dust.group.visible) {
      const foot=(gallop[frame][limb][3][0]-500)*scale*1.12
      const spray=Math.sin(Math.PI*((run*2+.03)%1))
      place(dust,x+step+foot,hooves+foot*slope(p),1,.28+.34*spray)
    }
    cam.matrixWorld.extractBasis(right,up,axis)
    up.set(0,1,0).addScaledVector(axis,-axis.y).normalize()
    right.crossVectors(up,axis)
    hand.set(...spot(x,y)).addScaledVector(right,7.3).addScaledVector(up,8.45)
    hook.set(...spot(x+5,y,3))
    harness.group.updateMatrix()
    bit.set(420,96,0).applyMatrix4(harness.group.matrix)
    chest.set(206,-1,0).applyMatrix4(harness.group.matrix)
    const depth=cam.position.distanceTo(hook)*.68
    const plane=(v:Vector3)=>{
      v.applyMatrix4(cam.matrixWorldInverse)
      v.multiplyScalar(-depth/v.z)
    }
    plane(hand); plane(hook); plane(chest); plane(bit)
    const snap=smooth(span(jump,0,.28))
    function strap(c:Chunk,a:Vector3,b:Vector3,width:number) {
      c.group.visible=snap<1
      if(!c.group.visible)return
      a.lerp(b,snap)
      a.y+=Math.sin(Math.PI*snap)*3
      c.group.position.copy(a).applyMatrix4(cam.matrixWorld)
      c.group.quaternion.copy(cam.quaternion)
      c.group.rotateZ(Math.atan2(b.y-a.y,b.x-a.x))
      c.group.scale.set(a.distanceTo(b),width,1)
    }
    sparks.group.visible=jump>0 && jump<.31
    sparks.group.position.copy(hook).applyMatrix4(cam.matrixWorld)
    sparks.group.quaternion.copy(cam.quaternion)
    sparks.group.scale.setScalar(Math.sin(Math.PI*span(jump,0,.31))*1.45)
    strap(tow,hook,chest,1.12)
    strap(rein,hand,bit,.45)
    pin.group.visible=snap<1
    pin.group.position.copy(hook).applyMatrix4(cam.matrixWorld)
    pin.group.quaternion.copy(cam.quaternion)
    pin.group.scale.setScalar(mix(1.3,2,snap))
  }
}
