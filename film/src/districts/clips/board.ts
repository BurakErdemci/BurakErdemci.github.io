import * as THREE from 'three'
import type { Chunk } from '../../core/kit'
import { clamp, smooth, span } from '../../core/rand'
import { toWorld } from '../../world/site'
import { cel } from './duet'
import type { Blow } from './fight'
import { acetate } from './ink'
import { C, LATER, MERGE, Z, spring } from './score'
import { BONES, cards, ghost, over } from './stuff'

/** Which windows go out first and light last: every lit one of the avenue gets its place in the row, 0 the far end of the street. */
export function lamps(c: Chunk) {
  const pos = c.fillGeo.getAttribute('position'), col = c.fillGeo.getAttribute('aCol'), a = col.array as Uint8Array
  // Two triangles make a window; only faces of the pale tone are lit.
  for (let i = 0; i < pos.count; i += 6) {
    if (a[i * 4] < 240 || a[i * 4 + 1] < 230) continue
    const z = (pos.getZ(i) + pos.getZ(i + 2)) / 2, x = pos.getX(i), luck = Math.abs(Math.sin(z * 3.17 + x * 7.3 + pos.getY(i) * 1.9))
    const row = Math.min(0.97, Math.max(0.03, 0.8 * (1 - (z - 945) / 118) + 0.2 * luck))
    for (let j = i; j < i + 6; j++) a[j * 4 + 3] = Math.round(255 * (1 - row))
  }
  col.needsUpdate = true
}


/**
 * The board IS the conflict: one line of a file printed twice, hers and hers, torn apart right through the title.
 * Whoever strikes on the roofs shoves the tear into the other's half. All in metres of the wall, its middle at x 0.
 */
const FIELD = { w: 136, h: 68, y: 30.5 }, PX = 19
/** Each side is drawn whole, so the tear can stand anywhere and never runs out of picture. */
function version(blue: boolean, half: boolean) {
  const res = half ? PX / 2 : PX
  return acetate(FIELD.w * res, FIELD.h * res, (g) => {
    g.scale(res, res); g.translate(FIELD.w / 2, FIELD.h + FIELD.y); g.scale(1, -1); g.lineJoin = 'miter'; g.miterLimit = 2.2
    const ink = blue ? '#030722' : '#1f0400', field = blue ? '#0d2a9e' : '#a32600', deep = blue ? '#0a1f7c' : '#861c00', pale = blue ? '#e2f5ff' : '#fff0c4', mid = blue ? '#5fd6ff' : '#ffc431', low = blue ? '#2c8dff' : '#ff7d12'
    // The sheet stands a little askew, each half its own way, and has a corner bitten off where they first pulled.
    const sheet = blue ? [[-51.6, 34], [54, 32.8], [54, 90.6], [-52.8, 88.6]] : [[-54, 32.6], [52.2, 34.4], [51, 87.4], [-54, 91]]
    const trace = (q: number[][]) => { g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath() }
    trace(sheet); g.fillStyle = field; g.fill(); g.save(); g.clip()
    // Lines of a file; the changed ones are marked as an editor marks them.
    g.fillStyle = deep; for (let i = 0; i < 16; i += 2) g.fillRect(-60, 33 + i * 3.7 + (blue ? 0 : 1.6), 120, 3.7)
    g.fillStyle = low; g.fillRect(blue ? -60 : 50, 30, 10, 64)
    // The one line they fight over.
    g.fillStyle = blue ? '#1c49e0' : '#e04a00'; g.fillRect(-60, blue ? 37 : 43, 120, 5.2)
    g.restore(); trace(sheet); g.lineWidth = 1.5; g.strokeStyle = ink; g.stroke()
    const write = (s: string, x: number, y: number, size: number, c: string, align: CanvasTextAlign, face: string) => { g.save(); g.translate(x, y); g.scale(1, -1); g.font = `${face.replace('$', size + 'px')}`; g.textAlign = align; g.fillStyle = c; g.fillText(s, 0, 0); g.restore() }
    const side = blue ? -1 : 1, mono = '600 $ "IBM Plex Mono"'
    write(blue ? '<<<<<<< HEAD' : '>>>>>>> feature', side * 49.6, blue ? 44.4 : 38.6, 3, pale, blue ? 'left' : 'right', mono)
    write(blue ? 'color: blue;' : 'color: orange;', side * 49.6, blue ? 38.6 : 44.4, 3, mid, blue ? 'left' : 'right', mono)
    // The title, wider than the wall that has to carry it: chrome in three hard bands on her side, a line of flames on hers.
    const word = (s: string, cap: number, x: number, y: number, wide: number, lean: number) => {
      const c = document.createElement('canvas'); c.width = 116 * res; c.height = 30 * res; const w = c.getContext('2d')!
      w.scale(res, res); w.translate(58, 26); w.transform(wide, 0, lean, 1, 0, 0); w.font = `${cap * 1.158}px Anton`; w.textAlign = 'center'; w.fillStyle = pale; w.fillText(s, 0, 0); w.globalCompositeOperation = 'source-atop'
      const to = (top: number, tone: string, tooth = 0) => { w.fillStyle = tone; w.beginPath(); w.moveTo(-60, 4); for (let i = 0; i <= 52; i++) w.lineTo(-60 + i * 2.31, -top + (tooth ? (i % 2 ? -tooth * (0.55 + Math.abs(Math.sin(i * 2.7))) : tooth * 0.55) : 0)); w.lineTo(60, 4); w.fill() }
      if (blue) { to(cap * 0.56, mid); to(cap * 0.47, ink); to(cap * 0.41, low); to(cap * 0.13, mid) } else { to(cap * 0.66, mid, cap * 0.14); to(cap * 0.32, low, cap * 0.17) }
      g.save(); g.translate(x, y); g.scale(1, -1); g.transform(wide, 0, lean, 1, 0, 0); g.font = `${cap * 1.158}px Anton`; g.textAlign = 'center'; g.strokeStyle = g.fillStyle = ink
      // Cast in ink, away from the tear.
      for (let i = 14; i >= 0; i--) { g.lineWidth = 1.9; g.strokeText(s, side * i * 0.12, i * 0.15) }
      g.restore(); g.save(); g.translate(x, y); g.scale(1, -1); g.drawImage(c, -58, -26, 116, 30); g.restore()
    }
    word('MERGE', 18.4, blue ? -0.6 : 1.6, blue ? 75.4 : 72.8, 1.2, blue ? 0 : -0.1)
    word('CONFLICT', 19.4, blue ? -0.7 : 1.3, blue ? 54.6 : 52, 1.5, blue ? 0 : -0.1)
  })
}

/** The editor's row over a conflict. In the fight it hangs between them: hers, both, hers. Screen pixels. */
export function bothAt(tall: boolean) {
  const W = innerWidth, H = innerHeight, w = tall ? Math.min(W * 0.93, H * 0.6) : Math.min(W * 0.235, H * 0.36), h = w * 0.1385
  return { x: W / 2 - w / 2, y: tall ? 0.262 * H - h : Math.max(67, 0.142 * H - h), w, h }
}
function choices() {
  const tag = (s: string, field: string, ink: string, edge: string) => cel(acetate(880, 132, (g) => { g.fillStyle = edge; g.fillRect(0, 0, 880, 132); g.fillStyle = field; g.fillRect(7, 7, 866, 110); g.fillStyle = ink; g.font = '700 67px Archivo'; g.textAlign = 'center'; g.fillText(s, 440, 85, 800) }), 5.9)
  const ours = tag('Accept Current Change', '#0d2a9e', '#cfeeff', '#030722'), theirs = tag('Accept Incoming Change', '#a32600', '#ffe6b8', '#1f0400')
  const both = cel(acetate(1560, 216, (g) => { g.fillStyle = '#0b0718'; g.fillRect(0, 0, 1560, 216); g.fillStyle = '#fff4dc'; g.fillRect(9, 9, 1542, 186); g.fillStyle = '#0b0718'; g.font = '142px Anton'; g.textAlign = 'center'; g.fillText('ACCEPT BOTH CHANGES', 780, 166) }), 5.91)
  const group = new THREE.Group(); group.add(ours.mesh, theirs.mesh, both.mesh)
  return {
    group, textures: [ours, theirs, both].map((c) => c.u.uMap.value),
    update(p: number, tall: boolean, out: number, kick: number) {
      const b = bothAt(tall), come = spring(span(p, C.m.text[0], 1.674)), w = tall ? b.w * 0.49 : b.w * 0.86, h = w * 0.15, gap = b.h * 0.12
      both.place(b.x, b.y + b.h * (1 - come) / 2, b.w, b.h * come); both.mesh.visible = p <= C.m.hush[0]
      // One tag each: it is knocked aside with the half it belongs to, and dropped when nobody pushes any more.
      for (const [t, s] of [[ours, -1], [theirs, 1]] as const) {
        const x = tall ? innerWidth / 2 + s * (b.w / 2 - w / 2) - w / 2 : innerWidth / 2 + s * (b.w / 2 + gap + w / 2) - w / 2
        t.place(x + (kick * s > 0 ? 0 : -kick * 5) + s * out * 60, tall ? b.y - h - gap : b.y + (b.h - h) / 2, w, h * come * (1 - smooth(out)))
      }
    },
  }
}

export class Board {
  readonly group = new THREE.Group()
  private u; private sheet: THREE.Mesh; private row: ReturnType<typeof choices>; private push = 0
  constructor(half: boolean) {
    const u = this.u = {
      uOurs: { value: version(true, half) }, uTheirs: { value: version(false, half) }, uXray: ghost, /** where the tear stands, how wide it gapes, how each half is thrown */ uTear: { value: new THREE.Vector4(0, 0.5, 0, 0) },
      uIn: { value: 1 }, uOut: { value: 0 }, uPlate: { value: 1 }, uSize: { value: new THREE.Vector3(FIELD.w, FIELD.h, FIELD.y) },
    }
    for (const t of [u.uOurs.value, u.uTheirs.value]) { t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8 }
    const mat = new THREE.ShaderMaterial({
      ...over, uniforms: u, depthTest: false,
      vertexShader: 'varying vec2 vM; uniform vec3 uSize; void main() { vM = vec2(-position.x * uSize.x, uSize.z + (position.y + .5) * uSize.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: /* glsl */ `
        varying vec2 vM; uniform sampler2D uOurs, uTheirs; uniform vec4 uTear; uniform vec3 uSize; uniform float uIn, uOut, uPlate; ${BONES}
        float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
        /** The tear: down from the upper right to the lower left, in splinters of uneven length. */
        float tear(float y) {
          float s = (y - 61.) / 5.1, i = floor(s), f = s - i, a = h(i + 2.), b = h(i + 3.);
          // Long pull one way, short snag back: paper, not a saw.
          float k = .55 + .3 * h(i + 31.), z = f < k ? mix(-1., 1., f / k) : mix(1., -1., (f - k) / (1. - k));
          return uTear.x + 1.4 + (y - 61.) * .5 + z * (1.1 + 1.7 * a) + (b - .5) * 1.4;
        }
        vec4 of(sampler2D m, vec2 at) { vec2 uv = vec2(at.x / uSize.x + .5, 1. - (at.y - uSize.z) / uSize.y); return min(uv.x, uv.y) < 0. || max(uv.x, uv.y) > 1. ? vec4(0.) : texture2D(m, uv, -.4); }
        void main() {
          float x = vM.x - tear(vM.y), gap = uTear.y, side = x < 0. ? -1. : 1., e = fwidth(x), row = floor(vM.y / 4.6);
          // Each half hangs from its own singer: thrown aside, it comes back.
          vec2 at = vM - vec2(side < 0. ? uTear.z : uTear.w, 0.);
          // Nobody holds them any more: each half leaves with its own singer, line by line, and its light goes out on the way.
          float gone = max(0., uOut * 1.35 - .35 * h(row + (side < 0. ? 0. : 40.))), away = gone * gone * 78.; at.x -= side * away; x -= side * away;
          if (away > 0. && x * side < 0.) discard;
          // On a phone the singers stand in front of the code, and half a word is worse than none.
          if (uPlate < .5 && at.y < 49.4) at.y = 34.6 + mod(at.y - 34.6, 2.8);
          vec4 ours = of(uOurs, at), theirs = of(uTheirs, at), t = side < 0. ? ours : theirs, other = side < 0. ? theirs : ours;
          float d = abs(x) - gap;
          // A torn edge shows the white of the paper, and an ink line where it lies on the other sheet.
          if (t.a > .5) { t = mix(vec4(.04, .02, .07, 1.), mix(vec4(1., .97, .89, 1.), t, clamp((d - 1.15) / e + .5, 0., 1.)), clamp((d - .34) / e + .5, 0., 1.)); }
          if (d < 0.) t = vec4(.04, .02, .07, 1.) * step(.5, max(t.a, other.a));
          t *= step(h(row + side) * .6, uIn); t.rgb *= 1. - floor(min(1., gone * 1.5) * 4.) * .23;
          // The words have ground of their own, and nobody shoves that.
          if (uPlate > .5 && uOut <= 0. && uIn >= 1.) {
            float edge = min(min(vM.y - 35.2, 51.4 - vM.y), 23.6 + (vM.y - 43.) * .17 * (vM.x < 0. ? -1. : 1.) - abs(vM.x)), f = fwidth(vM.y);
            t = mix(t, vec4(.028, .024, .05, 1.), clamp(edge / f + .5, 0., 1.));
          }
          if (t.a < .01) discard;
          if (uXray > .5) t.rgb = bones(t.rgb, t.a) * t.a;
          gl_FragColor = t;
        }`,
    })
    cards.push(mat)
    this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateY(Math.PI), mat); this.sheet.frustumCulled = false; this.sheet.renderOrder = 4.2
    this.sheet.position.set(...toWorld(MERGE.x + LATER.x - 0.8, 0, Z)); this.row = choices(); this.group.add(this.sheet, this.row.group)
  }
  get textures() { return [this.u.uOurs.value, this.u.uTheirs.value, ...this.row.textures] }
  /** `blow`: who struck last on the roofs, how hard, how long ago. */
  update(p: number, tall: boolean, time: number, calm: boolean, blow: Blow & { since: number }) {
    const m = C.m, on = p > m.fight[1] - 0.004 && p < m.hush[0] + 0.0016
    this.group.visible = on; if (!on) return
    const s = calm ? 9 : Math.floor(blow.since * 12) / 12, by = blow.who === 'blue' ? 1 : -1
    // The blow lands within two exposures, the tear stands where it was driven, shivers, and is pressed back.
    const drive = s < 0.09 ? 0.7 : s < 0.18 ? 1.12 : s < 0.5 ? 1 : 1 - smooth(span(s, 0.5, 1.3)), shake = calm ? 0 : Math.sin(Math.floor(time * 12) * 2.3) * 0.25 * Math.exp(-s * 5) * 4
    this.push = by * blow.hard * 8.4 * drive
    const u = this.u; u.uTear.value.set(this.push + shake, 0.42 + 0.5 * blow.hard * drive, by < 0 ? this.push * 0.2 : by * blow.hard * -0.7 * drive, by > 0 ? this.push * 0.2 : by * blow.hard * -0.7 * drive)
    u.uIn.value = clamp(span(p, m.fight[1] - 0.004, m.text[0] + 0.002)); u.uOut.value = span(p, m.hush[0] + 0.0001, m.hush[0] + 0.0015)
    const k = tall ? 1.3 : 1; u.uPlate.value = tall ? 0 : 1
    this.sheet.scale.set(FIELD.w * k, FIELD.h * k, 1); this.sheet.position.y = (FIELD.y + FIELD.h / 2) * 1 + (tall ? 12.5 : 0)
    this.row.update(p, tall, u.uOut.value, s < 0.2 && !calm ? by * blow.hard : 0)
  }
}
