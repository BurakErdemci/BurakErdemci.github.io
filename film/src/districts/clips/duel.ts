import * as THREE from 'three'
import { smooth, span } from '../../core/rand'
import { himAt, tallAt } from '../../score'
import { BONES, cards, ghost, over } from './stuff'
import { C, STEP, STRUCK, Z, blow, late } from './score'

const parry = blow('parry'), cuts = [blow('wings'), blow('horn'), blow('knee'), blow('last')]
/** Where each cut meets him, metres on his own plane: right of the middle of the road, height. */
const WOUND: [number, number][] = [[46, 98], [30, 116], [46, 34], [0, 70]]
/** The last one goes across him and across the picture. */
const ACROSS: [number, number] = [-34, 104]
const ease = (p: number, a: number, b: number) => smooth(span(p, a, b))
/** How much of the bar is gone, 0 to 1. */
export function loss(p: number) {
  if (p <= C.v.drain[0]) return 0
  if (p >= C.v.drain[1]) return 1
  let lost = parry.damage * ease(p, parry.p, parry.p + .0004) + C.v.patch * ease(p, ...C.v.tear)
  for (const cut of cuts) lost += cut.damage * ease(p, cut.p, cut.p + .0009)
  return lost / 100
}

/** The only change in the runner's attack is the result. A single point
 * bounces off the armour, then the same blade takes double figures. */
function damageType() {
  const art = document.createElement('canvas')
  art.width = 320; art.height = 192 * 6
  const ctx = art.getContext('2d')!
  ctx.font = '136px Anton, sans-serif'
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  const values = [parry.damage, C.v.patch, ...cuts.map(c => c.damage)]
  values.forEach((n,i) => {
    const text = '-' + n, y = i * 192 + 151
    ctx.lineWidth = 20; ctx.strokeStyle = '#0b0807'
    ctx.strokeText(text, 160, y)
    ctx.fillStyle = i===0 ? '#fff1cf' : i===1 ? '#ffc240' : '#ff3649'
    ctx.fillText(text, 160, y)
  })
  const texture = new THREE.CanvasTexture(art)
  texture.premultiplyAlpha = true
  const u = { digits: {value:texture}, place: {value:new THREE.Vector4()}, aspect:{value:1}, uXray:ghost }
  const mat = new THREE.ShaderMaterial({
    ...over, uniforms: u, depthTest:false,
    vertexShader: `varying vec2 v; uniform vec4 place; uniform float aspect;
      void main(){
        v=vec2(uv.x,1.-(place.w+1.-uv.y)/6.);
        vec2 q=position.xy*vec2(1.666,1.)*place.z;
        q.y+=q.x*.13;
        gl_Position=vec4(2.*(place.x+q.x)/aspect,1.-2.*(place.y-q.y),0.,1.);
      }`,
    fragmentShader: `varying vec2 v; uniform sampler2D digits; ${BONES}
      void main(){vec4 c=texture2D(digits,v); if(c.a<.01)discard;
        if(uXray>.5)c.rgb=bones(c.rgb,c.a)*c.a;
        gl_FragColor=c;}`,
  })
  cards.push(mat)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(),mat)
  mesh.frustumCulled = false; mesh.renderOrder = 6.2
  const hits = [parry.p,C.v.tear[1]-.001,...cuts.map(c=>c.p)]
  function update(p:number,aspect:number,s:number){
    const i=hits.findIndex((v,j)=>p>=v && p<Math.min(v+(j===0?.0034:j===5?.0042:.0068),hits[j+1]??1.9732))
    mesh.visible=i>=0
    if(i<0)return
    const t=span(p,hits[i],hits[i]+(i===0?.0034:i===5?.0042:.0068))
    u.aspect.value=aspect
    // Beside the wound, on the side the blow did not come from, never over the helmet.
    const [x,y]=[[-.13,.61],[-.27,.42],[.36,.35],[.31,.24],[.34,.5],[-.34,.3]][i]
    // Slapped on: too big for one drawing, then its size.
    const size=(i===0?.115:i===1?.133:.118)*s*(1+.45*(1-span(t,0,.1)))
    const wall=aspect/2-size*.8
    u.place.value.set(Math.max(-wall,Math.min(wall,x*s)),.5+(y-.5-.09*t)*s-(s<1?.03:0),size*(1-ease(t,.82,1)),i)
  }
  return {mesh,texture,update}
}

/** One batch of tapered ink strokes. The red cut starts in the runner's hand,
 * so even a narrow crop shows who is responsible. Coordinates in screen heights. */
export function duel() {
  const label = damageType(), group = new THREE.Group()
  const g = new THREE.BufferGeometry(), point = new THREE.Vector3()
  const pos = new THREE.BufferAttribute(new Float32Array(3*1200), 3)
  g.setAttribute('position', pos)
  const u = { uXray: ghost, aspect: { value: 1 } }
  const paint = new THREE.ShaderMaterial({
    ...over, depthTest: false, uniforms: u,
    vertexShader: `varying float ink; uniform float aspect;
      void main(){ink=position.z;gl_Position=vec4(position.x*2./aspect,1.-position.y*2.,0.,1.);}`,
    fragmentShader: `varying float ink; ${BONES}
      void main(){
        vec3 c=ink<.5?vec3(.04,.03,.03):ink<1.5?vec3(.92,.01,.1):ink<2.5?vec3(.98,.77,.17):ink<3.5?vec3(.98,.945,.84):vec3(.57,.18,.98);
        gl_FragColor=vec4(uXray>.5?bones(c,1.):c,1.);
      }`,
  })
  cards.push(paint)
  const mesh = new THREE.Mesh(g,paint)
  mesh.frustumCulled = false; mesh.renderOrder = 5.9
  group.add(mesh,label.mesh)
  let n = 0
  function line(x:number,y:number, X:number,Y:number, w:number, ink:number) {
    const a=Math.atan2(Y-y,X-x), dx=-w*Math.sin(a), dy=w*Math.cos(a)
    pos.setXYZ(n++, x+dx,y+dy,ink); pos.setXYZ(n++, x-dx,y-dy,ink); pos.setXYZ(n++, X,Y,ink)
  }
  function burst(x:number,y:number,r:number,t:number,ink:number) {
    for (let i=0; i<17; i++) {
      const a=i*2.4, dx=r*Math.cos(a), dy=r*Math.sin(a), end=.35+.65*(i*13%17)/16
      const start=t*t*end
      line(x+dx*start,y+dy*start,x+dx*end,y+dy*end,r*.064*(1-t),0)
      line(x+dx*start,y+dy*start,x+dx*end*.88,y+dy*end*.88,r*.038*(1-t),i%3?ink:3)
    }
  }
  function draw(p:number, cam:THREE.PerspectiveCamera,tall:boolean) {
    group.visible = p>=1.920 && p<1.979
    if (!group.visible) return
    label.update(p,cam.aspect,tall?.55:1)
    u.aspect.value=cam.aspect; n=0
    const on=(X:number,Y:number,side:number)=>{point.set(...late(X,Y,Z+side)).project(cam);return [point.x*.5*cam.aspect,(1-point.y)*.5] as const}
    const h=tallAt(p), feet=himAt(p)
    point.set(...feet); point.y+=h*.43; point.project(cam)
    const s=tall?.49:1, x=point.x*.5*cam.aspect, y=(1-point.y)*.5
    if(p>C.v.release){
      const i = p < 1.9507 ? 0 : p < 1.9575 ? 1 : p < STEP.p0 ? 2 : 3
      const t = p-cuts[i].p, side=i%2 ? -1 : 1, last=i===3
      const draw=ease(t,-.0016,0), fade=last?ease(t,.0004,.0019):ease(t,.001,.0025)
      const k=draw*(1-fade), reach=.093*s
      const a=(i===0?.40:-2.74)+ (i===0?-1.3:1.84)*draw+1.3*fade
      const X=x+side*Math.cos(a)*reach,Y=y+Math.sin(a)*reach
      if(k>0){
        // Through the wound and out on the other side.
        const [wx,wy]=on(1526,WOUND[i][1],WOUND[i][0]), past=last?1.6:1.32, [tx,ty]=last?on(1526,ACROSS[1],ACROSS[0]):[wx,wy]
        const endX=x+(tx-x)*past*draw, endY=y+(ty-y)*past*draw
        const r=(last?.05:.033)*s*k
        // A brush leaves a narrow, delayed second edge along the strike.
        line(x-side*.02*s,y,endX-side*.11*s,endY+.1*s,r*.42,0)
        line(x,y,endX,endY,r*1.25,0);line(x,y,endX,endY,r,1)
        line(x,y,endX,endY,r*.28,3)
        line(x-side*.07*s,y+.01*s,endX-side*.07*s,endY+.09*s,r*.23,1)
        if(t>=0) burst(wx,wy,s*(last?.25:.16),fade,2)
      }
      if (!last || fade<1) {
        const w=s*.014*(last?1-fade:1)
        line(x,y,X,Y,w,0);line(x,y,X,Y,w*.68,1)
      }
      g.setDrawRange(0,n);pos.needsUpdate=true
      return
    }
    const swing=ease(p,parry.p-.0008,parry.p), fall=ease(p,parry.p+.0007,parry.p+.0016)
    const dir= -2.78+1.95*swing+1.23*fall
    const reach=s*(.093+.083*(swing-fall)), X=x+Math.cos(dir)*reach,Y=y+Math.sin(dir)*reach
    if(swing>0 && fall<1) {
      for(let i=0;i<8;i++) {
        const a=dir-.12*i, k=reach*(1-i*.045)*(1-fall)
        line(x,y,x+Math.cos(a)*k,y+Math.sin(a)*k,s*.011, i%3===0?1:0)
      }
    }
    line(x,y,X,Y,s*.014,0); line(x,y,X,Y,s*.009,1)
    line(x,y,x+(X-x)*.78,y+(Y-y)*.78,s*.002,3)
    // The first, equally long cut only rings on the blade that is still standing in the road.
    const block=ease(p,parry.p-.0004,parry.p)-ease(p,parry.p+.0008,parry.p+.0015)
    const [cx,cy]=on(STRUCK[0]+4,12,-3)
    if(block>0){
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8, b=a+.21, r=.07*s*block
        line(cx+r*Math.cos(a),cy+r*Math.sin(a),cx+r*Math.cos(b),cy+r*Math.sin(b),.01*s*block,4)
      }
      if(p>=parry.p) { line(x,y,cx,cy,.012*s*block,0); line(x,y,cx,cy,.007*s*block,1) }
    }
    const contact=span(p,parry.p+.0003,parry.p+.0017)
    if (p>=parry.p && contact<1) burst(cx,cy,.1*s,contact,2)

    g.setDrawRange(0,n);pos.needsUpdate=true
  }
  return {mesh:group, draw, texture:label.texture}
}
