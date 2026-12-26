import { words } from '../../../words'
import * as THREE from 'three'
import { clamp, mix, smooth, span } from '../../../core/rand'
import { SITE } from '../../../world/site'
import { KART } from '../../popup/score'
import { C, LATER, NOTE, Z, cruise } from '../score'
import { cutout } from '../stuff'
import { Figure, type Pose } from './cast'
import { Curl, FLOOR } from './curl'
import * as P from './plan'
import { cracks, moon, rain, splashes, street, WINDOWS } from './street'
import { board, TITLE } from './board'
import { water } from './water'
import { FACE, notes, torn, wave } from './wave'

/** The owner's three drawings of one stride, by the way he has made: heel, whole foot, push. Metres. */
const STRIDE = 16.5, MAN = 10.8
const STEPS: [number, Pose][] = [[0.2, 'run3'], [0.47, 'run1'], [1, 'run2']]

/** Her Sabah Baştan after the window: he runs, the night rolls up behind him, breaks, and it is the first day again. */
export class Night {
  readonly group = new THREE.Group()
  private curl = new Curl(); private wave; private notes; private street; private moon = moon(); private rain = rain(); private cracks = cracks(); private gold; private torn = torn(1136, 1222, Z - 4); private water
  private translation?: THREE.Mesh
  private man; private it; private wet; private other; private board = board()
  static async load(half: boolean) {
    const dir = '/districts/klip/night/', [a, b, cast, door] = await Promise.all(['shops-a', 'shops-b', 'cast', 'door'].map((n) => cutout(`${dir}${n}.webp`, half)))
    return new Night(a, b, cast, door)
  }
  constructor(a: THREE.Texture, b: THREE.Texture, cast: THREE.Texture, readonly door: THREE.Texture) {
    this.textures = [a, b, cast, door]
    if (words.subtitle) {
      const canvas = document.createElement('canvas')
      canvas.width = 1024; canvas.height = 96
      const pen = canvas.getContext('2d')!
      pen.fillStyle = '#101932'; pen.fillRect(0, 0, 1024, 96)
      pen.font = '720 62px Archivo'; pen.textAlign = 'center'; pen.fillStyle = '#f5ce4b'
      pen.fillText(words.subtitle, 512, 68)
      const map = new THREE.CanvasTexture(canvas)
      map.colorSpace = THREE.SRGBColorSpace
      this.textures.push(map)
      this.translation = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map }))
      this.group.add(this.translation)
    }
    this.wave = wave(this.curl); this.notes = notes(this.curl, WINDOWS); this.street = street(this.curl, [a, b], cast); this.water = water(cast)
    // Where his heel meets a puddle.
    this.gold = splashes([1128.6, 1157, 1181, 1206], Z - 4)
    this.man = new Figure(cast, 5.1); this.it = new Figure(cast, 2.66); this.wet = new Figure(cast, 2.67, true); this.other = new Figure(cast, 5.08)
    // The road's own frame: x along it, y up, z toward the visitor.
    this.group.position.set(SITE.x, 0, SITE.z + LATER.x); this.group.rotation.y = -Math.PI / 2
    this.group.add(this.street.group, this.wave.group, this.notes.mesh, this.moon, this.rain.mesh, this.cracks.group, this.gold.mesh, this.torn.mesh, this.water.mesh, this.man.mesh, this.it.mesh, this.wet.mesh, this.other.mesh, this.board)
  }
  readonly textures: THREE.Texture[]
  /** Where the dark road ends: with the street, which is drawn in as it rolls up. */
  kerb = -4e3
  get warm() { return [...this.street.group.children, ...this.wave.group.children, this.notes.mesh, this.rain.mesh, this.gold.mesh, this.torn.mesh, this.water.mesh, this.wet.mesh] }
  update(p: number, time: number, cam: THREE.PerspectiveCamera, tall: boolean, calm: boolean) {
    const s = C.s, on = p > s.door - 0.001 && p < C.v.law[0], t = calm ? 3.1 : time
    this.group.visible = p > s.door - 0.001
    this.board.visible = false
    if (this.translation) {
      const title = tall ? TITLE.tall : TITLE.wide
      this.translation.visible = p >= s.text[0] && p < s.text[1]
      this.translation.position.set(title.x, title.y - 1.66 * title.cap, NOTE.z - 1)
      this.translation.rotation.z = title.tilt
      this.translation.scale.set(4.85 * title.cap, 0.455 * title.cap, 1)
    }
    if (!this.group.visible) return
    const kart = cruise(p), kx = kart.x - LATER.x
    this.note(p, time, cam, tall, kx, kart.z)
    for (const m of [this.street.group, this.wave.group, this.notes.mesh, this.moon, this.rain.mesh, this.cracks.group, this.gold.mesh, this.torn.mesh, this.water.mesh, this.man.mesh, this.it.mesh, this.wet.mesh, this.other.mesh]) m.visible = false
    if (!on) return
    const night = p >= P.OVER && p < P.UNDER, g = P.roll(p), W = P.wave(p, tall), eye = new THREE.Vector3(cam.position.z - this.group.position.z, cam.position.y, SITE.x - cam.position.x), wide = 1 / cam.projectionMatrix.elements[0], high = 1 / cam.projectionMatrix.elements[5]
    this.street.group.visible = night; this.wave.group.visible = night && g > 0.02; this.notes.mesh.visible = night; this.torn.mesh.visible = night && g < 2; this.gold.mesh.visible = night && p < s.rise[0] + 0.004

    // The door: he comes out of the picture and over the lens.
    const jump = P.leap(p)
    if (p < P.OVER && jump > 0) { const e = jump ** 1.7, near = 1 - (1 - e) ** 1.6; this.man.put('leap', mix(1157, eye.x + 1.5, near), mix(13, eye.y - 43, near) + 7 * Math.sin(jump * Math.PI), mix(-6.5, eye.z - 3.2, near), mix(34, 74, near), -0.05 + 0.12 * jump) }
    this.kerb = -4e3
    if (night) {
      this.curl.set(g, W.foot, W.R, t, W.up)
      this.kerb = g < 2 ? this.curl.now(P.EDGE) : -4e3
      const k = clamp(span(g, 0.35, 2.9))
      this.wave.time.value = this.street.time.value = this.notes.u.uT.value = t
      this.wave.k.value = smooth(clamp(g - 0.5, 0, 1)); this.notes.u.uK.value = this.street.k.value = k
      { const a = this.curl.arcs; this.notes.u.uArc.value.set(a.x, a.y) }
      if (p > s.rise[1] - 0.006) this.notes.u.uWords.value.set(NOTE.x, tall ? 121 : 60, tall ? 40 : 25, tall ? 13 : 36); else this.notes.u.uWords.value.set(0, -1e4, 1, 1)
      this.street.z.value = this.notes.u.uZ.value = mix(13, 33, smooth(clamp(g / 2.4))); this.street.sink.value = smooth(clamp((g - 0.55) / 1.15)); this.street.tow.value.set(...(tall ? [1110, 1152] : [1082, 1150]) as [number, number])
      // He runs on while the film stands: the wave hangs over him for as long as one likes.
      const standing = span(p, s.rise[1] - 0.004, s.rise[1]) * (calm ? 0 : 1), mx = kx + P.lead(p), way = mx + standing * time * 34, f = (((way - 1128.6) / STRIDE) % 1 + 1) % 1, [, pose] = STEPS.find(([a]) => f < a)!
      this.man.put(pose, mx, FLOOR + (f > 0.72 ? 0.55 : f > 0.52 ? 0.12 : 0), Z - 5, MAN)
      // It keeps pace with him, in the glass of the shops. Its one drawing is held, and drops back a little every time.
      const h = 11.4, hold = Math.floor(way / 5.5), r = this.street.him.value
      if (g < 0.4) r.set(mx - 15.5 + ((hold % 3) - 1) * 0.5, 5.6 + (hold % 2) * 0.5, (h * 456) / 412, h); else r.x = -1e4
      this.street.far.uEye.value.copy(eye); this.street.far.uDawn.value = P.dawn(p)!
      this.gold.u.uX.value = this.torn.u.uX.value = mx; this.torn.u.uT.value = t
      // Out of the water and up to the crest it is carried, half under, arms up.
      this.notes.u.uFree.value.set(0, -1e4, 1)
      if (g > 1.15) {
        const e = smooth(clamp((g - 1.15) / 1.75)), away = clamp(g - 3), x = W.foot + W.R * (mix(-1.5, tall ? -0.3 : -0.42, e) + 0.03 * Math.sin(t * 0.9) + 0.9 * away), c = this.curl.at(this.curl.over(x)), nx = -Math.sin(c.dir), ny = Math.cos(c.dir)
        const deep = mix(-0.34, 0.075, e) * W.R + 0.35 * Math.sin(t * 1.9) + 0.5 * Math.sin(t * 1.13) - 0.7 * away * W.R, size = tall ? 28 : 33, tilt = 0.06 * Math.sin(t * 1.21 + 0.6) + 0.03 * Math.sin(t * 2.07) - 0.5 * away
        for (const f of [this.it, this.wet]) f.put('swept', c.x + nx * deep, c.y + ny * deep, FACE + 0.3, size, tilt + (1 - e) * 0.5)
        this.notes.u.uFree.value.set(c.x + nx * (deep + size * 0.2) + size * 0.12, c.y + ny * (deep + size * 0.2), size * 0.42 * e)
        this.wet.u.uLine.value.set(c.x + nx * 0.4, c.y + ny * 0.4, nx, ny)
      }
    }
    // The full moon goes along; on the page it is the sun.
    { const n = smooth(span(p, s.rise[0], s.rise[1])), far = 700, x = mix(tall ? 0.45 : 0.42, tall ? 0.1 : -0.245, n), y = mix(tall ? 0.45 : 0.62, tall ? 0.4 : 0.62, n), size = mix(0.2, 0.37, n) * (tall ? 0.62 : 1)
      this.moon.visible = night; this.moon.position.set(x * wide * far, y * high * far, -far).applyMatrix4(cam.matrixWorld); this.group.worldToLocal(this.moon.position)
      this.moon.quaternion.copy(this.group.quaternion).invert().multiply(cam.quaternion); this.moon.scale.setScalar(size * high * far) }
    const wet = night && g < 2.2
    this.rain.mesh.visible = wet; if (wet) { const d = eye.z - Z; this.rain.u.uT.value = calm ? 0.4 : time; this.rain.u.uAt.value.set(eye.x, 0, Z); this.rain.u.uEye.value.copy(eye); this.rain.u.uEnd.value = P.dawn(p)!; this.rain.u.uSpan.value.set(2.6 * d * wide, 2.4 * d * high); this.rain.u.uOn.value = 1 - clamp((g - 0.6) / 1.6) }
    const crack = night && p > s.run[0] + 0.004 && g < 1.4; this.cracks.group.visible = crack
    if (crack) { const back = 1 - clamp((g - 0.3) / 1); this.cracks.u.uOn.value.set(...[0.3, 0.5, 0.7].map((a) => clamp((p - mix(s.run[0], s.run[1], a)) / 0.0006) * back) as [number, number, number]); const e = new THREE.Vector3(Math.min(this.kerb, P.dawn(p)!), 10, 0).applyMatrix4(this.group.matrixWorld).project(cam); this.cracks.u.uEnd.value = e.x }
    this.water.set(P.over(p), t, wide / high)

    if (p >= P.UNDER) { this.moon.visible = true; this.moon.position.set(1199, 76, -233); this.moon.quaternion.identity(); this.moon.scale.setScalar(13.5) }
    // The first day. It stands there new; he has everything still on him.
    if (p >= P.UNDER) {
      const wave = span(p, s.morning + 0.0012, s.morning + 0.0042), beat = calm ? 0 : Math.floor(time * 2.6)
      this.other.put(wave < 0.35 ? 'stand' : beat % 7 < 4 && beat % 2 ? 'hail1' : 'hail2', 1259, FLOOR, Z - 15, MAN)
      this.man.put('give', 1245.5, FLOOR, Z - 14, MAN * 0.97)
    }
  }
  /** The note with the words on it is one of the wave's own. When the wave is gone it is the only one left, and sticks to his kart. */
  private note(p: number, time: number, cam: THREE.PerspectiveCamera, tall: boolean, kx: number, kz: number) {
    const s = C.s, b = this.board, a = span(p, s.text[0] - 0.007, s.text[0] - 0.0005), e = 1 - (1 - a) ** 2.6, c = span(p, s.break + 0.0004, s.break + 0.0062), f = c * c * (3 - 2 * c), bob = 0.09 * Math.sin(time * 5) - 0.12
    b.visible = a > 0 && (!tall || c > 0)
    if (!b.visible) return
    const from = [1150, 84, FACE + 6], to = [NOTE.x, NOTE.y, NOTE.z], k = [kx - 0.5 * KART, 0.46 + 1.4 * KART, kz - 0.5 * KART]
    const at = [0, 1, 2].map((i) => mix(mix(from[i], to[i], e), k[i], f)); at[1] += 7 * Math.sin(e * Math.PI) + 14 * Math.sin(f * Math.PI)
    b.position.set(at[0], at[1], at[2])
    // On the kart it faces the lens, wherever that is.
    const face = Math.atan2(cam.position.x - (SITE.x - at[2]), cam.position.z - (this.group.position.z + at[0])) + Math.PI / 2
    b.rotation.set(0, mix((1 - e) * 2.4, face, f), (1 - e) * -1.4 + f * ((1 - f) * 5 + bob), 'YXZ')
    b.scale.setScalar(mix(mix(0.12, 1, e), 2.3 / NOTE.s, f))
  }
}
