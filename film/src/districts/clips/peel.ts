import * as THREE from 'three'
import { mix, smooth, span } from '../../core/rand'
import { BAR } from './sets'
import { C } from './score'
import { BONES, cards, ghost, over } from './stuff'

/** The hand is this side of the lens. The point of separation belongs to the
 * actual bar in the street. Measure both in screen heights, positive down. */
export function peel(editor: THREE.Texture) {
  const group = new THREE.Group(), a = new THREE.Vector3()
  const u = {
    uXray: ghost, uEditor: { value: editor }, uAspect: { value: 1 },
    uPin: { value: new THREE.Vector2() }, uTear: { value: new THREE.Vector2() },
    uSafe: { value: new THREE.Vector2() }, uHeight: { value: 0 }, uCells: { value: 1 }, uRail: { value: 0 },
  }
  function layer(geo: THREE.BufferGeometry, order: number, vertex: string, fragment: string) {
    const mat = new THREE.ShaderMaterial({
      ...over, uniforms: u, depthTest: false,
      vertexShader: `varying vec2 v; uniform vec2 uPin, uTear, uSafe; uniform float uHeight, uRail, uAspect;
        void main() {
          v = vec2(uv.x,1.-uv.y);
          ${vertex}
          gl_Position = vec4(2.*p.x/uAspect-1.,1.-2.*p.y,0.,1.);
        }`,
      fragmentShader: `varying vec2 v; uniform sampler2D uEditor; uniform float uCells; ${BONES}
        void main(){
          ${fragment}
          if (uXray > .5) t.rgb = bones(t.rgb,t.a)*t.a;
          gl_FragColor=t;
        }`,
    })
    const m = new THREE.Mesh(geo,mat)
    m.frustumCulled = false; m.renderOrder = order; group.add(m); cards.push(mat)
    return m
  }
  const tape = layer(new THREE.PlaneGeometry(1,1,40,1), 6, /* glsl */ `
    float t=v.x;
    vec2 p=mix(uTear,uPin,t);
    float up=step(uPin.y,uTear.y);
    float h=mix(t*(.18+.82*t*t*t),smoothstep(.0,.84,t),up);
    p.y=mix(uTear.y,uPin.y,h)+(1.-up)*.034*sin(3.14159*t);
    p.x-=up*.24*uHeight*sin(3.14159*t);
    float width=mix(uRail,.362*uHeight,t*t*(2.-t));
    p.y+=(v.y-.5)*width;
    p.x+=(v.y-.5)*width*sin(t*3.14159)*mix(-.49,.72,up);
    // Bend down before crossing the fixed controls, also at the first pinch.
    float corner=smoothstep(uSafe.x-.045,uSafe.x,p.x);
    p.y+=max(0.,uSafe.y-p.y+v.y*width)*corner;
  `, /* glsl */ `
    float rail=min(v.y,1.-v.y), seam=abs(fract(v.x*uCells)-.5);
    vec3 c=v.y<.33?vec3(1.,.82,.37):v.y<.72?vec3(.92,.64,.15):vec3(.63,.33,.056);
    if(rail<.18) c=vec3(1.,.933,.728);
    if(rail<.067 || abs(rail-.18)<.023 || (rail>.18 && seam>.464) || v.x>.987) c=vec3(.046,.033,.026);
    vec4 t=vec4(c,1.);
  `)
  layer(new THREE.PlaneGeometry(), 6.1, /* glsl */ `
    // The pads meet the two rails at (8%,37%) and (8%,56%).
    vec2 p=uPin+(v-vec2(.122,.465))*vec2(3.06,1.)*uHeight;
  `, /* glsl */ `
    vec4 t=texture2D(uEditor,v);
    if(t.a<.01) discard;
  `)
  function update(p: number, cam: THREE.PerspectiveCamera, bar: THREE.Group, tall: boolean, d: number, menu: number) {
    group.visible = p > C.v.grip[0] && p < C.v.release
    if (!group.visible) return
    const reach = smooth(span(p,...C.v.grip)), out = smooth(span(p,C.v.tear[1],C.v.release))
    const aspect = cam.aspect
    a.set((d-.5)*BAR.w,0,0).multiplyScalar(bar.scale.x).add(bar.position).project(cam)
    const x = (1+a.x)*aspect/2, y = (1-a.y)/2
    const height = tall ? Math.min(.185,aspect*.38) : Math.min(.327,aspect*.24)
    const top = 68/innerHeight
    u.uSafe.value.set(menu*aspect,top)
    u.uHeight.value=height; u.uAspect.value=aspect
    u.uRail.value=BAR.h*bar.scale.x*cam.projectionMatrix.elements[5]/(2*cam.position.distanceTo(bar.position))
    u.uTear.value.set(mix(x,aspect*1.08,out*out),y+.105*out)
    u.uPin.value.set(aspect*((tall?.9:.84)-.032*Math.sin(d*Math.PI)+.38*(1-reach+out)),
      Math.max(top+height*.415, tall ? y-.069 : Math.max(.228,y+.15)+.08*d))
    u.uCells.value = mix(2,tall?10:17,d)
    tape.visible = reach>.98 && d>0
  }
  return { group, update }
}
