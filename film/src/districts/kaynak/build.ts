import { words as labels } from '../../words'
import * as THREE from 'three'
import type { Chunk } from '../../core/kit'
import { mix, smooth, span } from '../../core/rand'
import { K, at, drive, feed, frameY, shake, slope, spot, surge, sway } from './score'
import { cut, part, place, rect } from './press'
import { hare } from './hare'
import { joint, sieve, route, enter, lock } from './dies'
import { cell, plate, punch, rollers, skyline, strip, wheel } from './sets'
import { moonRide } from './moon'
import { team } from './team'
import { canyon, evening, house, poles } from './dusk'
import { lettering } from './type'

export type Source = Awaited<ReturnType<typeof build>>
export async function build() {
  let selected = 0
  const words = lettering(i => { selected = i })
  const chunks: [Chunk, number, number][] = []
  const add = (c: Chunk, a: number = K.start, b = K.end) => { chunks.push([c,a,b]); return c }
  const tick = () => new Promise(r => requestAnimationFrame(r))
  const city = add(part('rail town',skyline))
  await tick()
  const base = add(part('roller bank',rollers))
  const film = add(part('exposures',strip))
  const run = Array.from({length:8}, (_,i) => add(part('splice', k => cell(k,i,true))))
  await tick()
  const hit = add(part('kick',punch),at(.049),at(.059))
  const dial = add(part('sprocket',wheel), K.strike, at(.135))
  const dies = [hare,joint,sieve,route,enter,lock].map(draw=>add(part(draw.name,draw)))
  const sign = add(part('source press',k=>plate(k,labels.source)))
  await tick()
  const arch = add(part('dispatch',k=>plate(k,'HARNESS')))
  const pull = team(add)
  await tick()
  const moon=moonRide(add)
  await tick()
  const near = add(part('near bank',skyline),K.release)
  const street = add(part('roof terrace',canyon),K.release)
  const back = add(part('red cyclorama',k=>cut(k,rect(-1400,-200,2800,1200),'red')),at(.049))
  const sky = add(part('sundown',evening),K.go)
  const building = add(part('roofline',house),K.go)
  const wires = add(part('poles',poles),K.release)
  const front = (c:Chunk,x:number,y:number,z=0,scale=1) => {
    c.group.position.set(...spot(x,y,z))
    c.group.rotation.y = Math.PI
    c.group.scale.setScalar(scale)
  }
  return {
    chunks, textures: [] as THREE.Texture[], extra: new THREE.Group(),
    board: null as DOMRect | null,
    update(p: number, time: number, cam: THREE.PerspectiveCamera, tall: boolean) {
      if ((p<K.start || p>K.end) && !this.board) return
      const up = smooth(span(p,at(.056),K.open))
      const y = 20-80*(1-up), archY = 30+55*(1-smooth(span(p,at(.14),K.tools))+smooth(span(p,K.go,at(.178))))
      this.board = words(p,cam,tall,p<at(.12) ? y : archY)
      if(p<K.start || p>K.end) return
      const e=drive(p), zoom=smooth(span(p,at(.054),K.open)), x=feed(p)+surge(p)
      const jolt=shake(p)+sway(p)
      place(city,-1.8*jolt,-2*jolt-50*(1-smooth(span(p,at(.009),at(.036)))),0)
      place(base,0,1-10*(1-smooth(span(p,at(.017),at(.031)))),0)
      place(film,x,3+jolt-16*(1-smooth(span(p,at(.017),at(.031)))),4,1,slope(p))
      // One exposure turns into a loop while the rest of the contact sheet stays legible.
      const frame = p < K.strike ? 0 : Math.floor(8 * (time + e)) % run.length
      run.forEach((c,i) => {
        c.group.visible = i === frame
        if (c.group.visible) place(c,x,frameY(p)+jolt-11-22*(1-smooth(span(p,at(.027),at(.041)))),4,1,slope(p))
      })
      const burst=span(p,at(.049),at(.059))
      place(hit,113,frameY(p),-2,Math.sin(Math.PI*burst)**.6)
      place(dial,mix(113,131,e),mix(14,43,e)-100*smooth(span(p,at(.099),at(.11))),-23, .001+.96*e, .9*e + time*.06)
      dies.forEach((die,i)=>{
        die.group.visible = i===selected && zoom>0 && p<at(.103)
        if(die.group.visible) place(die,mix(113,127,zoom),mix(10,44,zoom)+70*smooth(span(p,K.leave,at(.103)))+Math.sin(zoom*Math.PI)*11,-9, .08*zoom, (i === 0 ? .11 : .04)*zoom)
      })
      place(sign,61,y,0)
      sign.group.visible = !tall && p<at(.13)
      place(arch,230,archY,0,.9)
      arch.group.visible = !tall && p>at(.14) && p<at(.178)
      pull(p,x,tall)
      const spread=smooth(span(p,at(.214),K.dusk))
      const dusk=smooth(span(p,K.release,at(.224)))
      city.group.visible=p<K.pull || p>=K.vanish
      back.group.visible=city.group.visible
      if(p>=K.pull && p<K.vanish) moon(p,x,tall,cam,sky)
      near.group.position.set(...spot(665,-50*(1-spread)))
      near.group.rotation.y=Math.PI/2
      near.group.visible=p>K.release
      street.group.visible=p>K.release
      wires.group.visible=p>K.release
      front(street,624,-22*(1-spread))
      front(back,830,0)
      if(p<K.pull || p>=K.vanish) front(sky,695,p<K.pull?-620:0)
      front(building,530,-145*(1-dusk))
      front(wires,660,-40*(1-spread))
    },
  }
}
