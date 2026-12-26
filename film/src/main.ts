import { language, switched } from './language'
import './style.css'
import { openPage, waitForFilm } from './view'
import { Countdown, EDGE, WarningLayer, type Face } from './warning'
import { LEAVE } from './sound/score'
import { W as P } from './districts/pencereler/score'
import { F } from './districts/final/score'
import { K } from './districts/kaynak/score'
import type { Finale } from './districts/final/build'
import type { Source } from './districts/kaynak/build'
import * as THREE from 'three'
import gsap from 'gsap'
import { HEX, env, type Chunk } from './core/kit'
import { U, lineMat, xrayMat } from './core/materials'
import { clamp, mix, smooth, span } from './core/rand'
import { Track, lens, pose, type Key } from './camera'
import { G, STILLS, STRIKE, legFor, stage, play as game, cameraKeys, himAt, keySink, tallAt, tramX } from './score'
import { M_PER_PX } from './crack'
import { Accept } from './accept'
import { again, here, lost as killed } from './place'
import { Player } from './play'
import { toClock } from './reel'
import { RESTS } from './rests'
import { scroller } from './scroll'
import { Art } from './art'
import { Xray } from './xray'
import { BREAK } from './first'
import { UI, layout, layoutPop, opening } from './ui'
import { figure, figureMat, loadRunner, sheets, runner, runnerTextures } from './figure'
import { BUSY, END, DISTRICTS } from './districts'
import type { Popup } from './districts/popup/build'
import type { Clips } from './districts/clips/build'
import { C, PANELS } from './districts/clips/score'
import { BOOK, T } from './districts/popup/score'
import { css, square } from './core/pin'
import { gulls } from './world/gulls'
import { sheet, type Quad } from './sheet'
import { Sound } from './sound'
import { tower } from './world/tower'
import { road } from './world/road'
import { ARM, LINE, pantograph, plain, tram, viaduct } from './world/plain'
import { horizonCity, horizonPlain } from './world/horizon'
import { farShore, ferry, ground, istanbul, overpass, suspension, WATER } from './world/istanbul'
import { completed, CRANES, STEPS, at, carry, catchY, catcher, craneMasts, craneTop, hook, keyBase, keycap, loads, pulse, rope, SITE, site, toWorld } from './world/site'

THREE.ColorManagement.enabled = false
const query = new URLSearchParams(location.search)
const num = (k: string) => (query.has(k) ? Number(query.get(k)) : null)
const errors: string[] = []
addEventListener('error', (e) => errors.push(e.message))
addEventListener('unhandledrejection', (e) => errors.push(String(e.reason)))

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const coarse = matchMedia('(pointer: coarse)').matches
const low = query.get('quality') ? query.get('quality') === 'low' : coarse
const frozen = num('t')
if (frozen !== null) document.documentElement.classList.add('frozen')
env.lite = query.get('quality') ? low : innerWidth / innerHeight < 0.9 && innerWidth < 700

const canvas = document.querySelector<HTMLCanvasElement>('#film')!
const r = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' })
r.outputColorSpace = THREE.LinearSRGBColorSpace
r.autoClear = false
r.info.autoReset = false
const scene = new THREE.Scene(), over = new THREE.Scene(), cam = new THREE.PerspectiveCamera()

// The sets, each with the part of the film in which it can be seen.
const chunks: Chunk[] = []
const add = (c: Chunk, a: number, b: number) => { c.range = [a, b]; chunks.push(c); scene.add(c.group); return c }
/** Behind the lens by now; later shots look back this way and a mast would stand in the open book. */
const OUT = 1.055
const rd = road()
/** By now everything ahead is night, and the clips bring their own land. */
const NIGHT = C.dusk[1] + 0.001
add(ground(), 0, NIGHT); add(rd.roads, 0, 0.53); add(rd.marks, 0.2, 0.53); add(istanbul(), 0.15, 0.515); add(overpass(), 0.28, 0.5); add(suspension(), 0.19, 0.515); add(farShore(), 0.19, 0.53)
const boat = add(ferry(), 0.29, 0.5)
add(horizonCity(), 0.19, 0.53); add(horizonPlain(), 0.49, NIGHT)
add(tower(), 0.35, 0.52); add(viaduct(), 0.49, 0.8); add(plain(), 0.49, 0.8)
const car = add(tram(), 0.525, 0.8), arm = add(pantograph(), 0.525, 0.8)
const backdrop = add(site(), 0.56, T.fold[0]); add(completed(), .921, T.fold[0]); add(craneMasts(), 0.56, OUT)
const jibs = CRANES.map((c, i) => { const j = add(craneTop(i), 0.59, OUT); j.group.position.set(SITE.x - c.z, c.h, SITE.z + c.x); return j })
const cap = add(keycap(), 0.63, OUT)
add(keyBase(), 0.63, OUT)
const cargo = loads().map((l) => { add(l.chunk, l.p0, OUT); return l })
const loose = add(catcher(), 0.655, 0.8)
const ring = add(pulse(), at(1.38), at(2.5))
// Two ropes on the big lift, one each afterwards.
const ropes = [0, 1].map(() => ({ rope: add(rope(), 0.62, OUT), hook: add(hook(), 0.62, OUT) }))
const birds = gulls()
scene.add(figure, birds)
const art = new Art(), page = sheet(), ui = new UI(), xray = new Xray()
over.add(art.group, page.mesh)
const sound = new Sound({ begin: () => { if (!player.flow.on) enterFilm() }, picks: art.picks, row: () => ui.row(), opening: () => !lost && p < 0.045 && scroll.p < STILLS[2] })

let W = 1, H = 1, track!: Track, h0 = 3000, free: Partial<Key> | null = null
function resize() {
  document.querySelector<HTMLElement>('#scroll')!.style.height = `${scroll.height()}vh`
  W = innerWidth; H = innerHeight
  r.setPixelRatio(Math.min(low ? 1.75 : 2, devicePixelRatio)); r.setSize(W, H, false)
  U.uRes.value.set(canvas.width, canvas.height); U.uDpr.value = r.getPixelRatio()
  // Height from which one picture pixel covers exactly its share of road.
  h0 = (M_PER_PX * H) / (2 * Art.fit(W, H).s * lens(45, W / H))
  stage.tall = W / H < 0.9
  track = new Track(cameraKeys(h0, W / H), W / H < 0.9)
  // Cuts on a tall screen: one still per car, taken where the camera really faces its words.
  stills = !stage.tall ? STILLS : STILLS.map((q) => {
    const car = [0.588, 0.5995, 0.614].indexOf(q)
    if (car < 0) return q
    let best = q, off = 1e9
    for (let t = 0.578; t < 0.624; t += 0.0004) { const c = track.at(t), h = himAt(t), x = (1 - c[10]) * (c[0] + c[9] * tramX(t)) + c[10] * (h[0] + c[11]) - tramX(t), d = Math.abs(x - [8, 22.3, 36.6][car]); if (d < off) { off = d; best = t } }
    return best
  })
  art.first.resize(W, H, Art.fit(W, H), r.getPixelRatio())
  xray.resize(canvas.width, canvas.height, r.getPixelRatio())
  ui.resize(W, H); sound.resize(W, H); player?.resize(W, H)
}

let p = 0, time = 0
const ptr = new THREE.Vector2(), ptrTo = new THREE.Vector2()
/** The film as it stands at `q`, seen from there, but without him: for pictures of the city that a later frame is made of. */
function stand(q: number) {
  U.uP.value = q
  for (const c of chunks) c.group.visible = q >= c.range[0] && q <= c.range[1]
  pose(cam, track.at(q), W / H, tramX(q), himAt(q))
  pop?.update(q, time, 0); clips?.update(q, time, cam, stage.tall, ui.menuLeft / W)
  if (crew) crew.extra.visible = false
  figure.visible = false; if (pop) pop.kart.visible = false
}
/** Whole picture for progress `q`. Time only feeds breathing, water and sway. */
function render(q: number, dt: number) {
  p = clamp(q, 0, END)
  // The last shot keeps the very same WebGL canvas running inside the bezel.
  const view = finale?.frame(p, W, H)
  const picture = view?.picture ?? Math.min(p, F.start)
  windows?.frame(p, W, H, canvas.style.transform, view?.aspect, frozen !== null || calm)
  draw(Math.min(picture, K.end), dt, view?.aspect, picture)
}
/** In the calm before the merge the lens stands still; the hit throws it to where the film has got to. */
const lensAt = (p: number) => (p > C.m.hush[0] && p < C.m.burst ? C.m.hush[0] : p)
function draw(p: number, dt: number, monitorAspect?: number, picture = p) {
  clips?.look(p, r, scene, cam, stand)
  if (game.hop !== null) { game.hop += dt; if (game.hop > 1) game.hop = null }
  U.uP.value = p; U.uTime.value = time
  // Until the crack opens the picture is all there is.
  const world = p >= STRIKE
  for (const c of chunks) c.group.visible = world && p >= c.range[0] && p <= c.range[1]
  const tx = tramX(p), s = free?.pos ? new Track([{ p: 0, pos: [0, 1, 0], ...free } as Key], false).at(0) : track.at(lensAt(p))
  car.group.position.set(tx, LINE.deck + 0.16 + Math.sin(tx * 0.9) * 0.012, LINE.z)
  arm.group.position.set(tx + ARM.x, LINE.deck + 0.16 + ARM.y, LINE.z); arm.group.scale.y = 1 - 0.9 * smooth(span(p, 0.627, 0.642))
  boat.group.position.set(-165 + p * 170 + time * 1.1, WATER + Math.sin(time * 0.7) * 0.25, -505)
  birds.visible = p > 0.262 && p < 0.522
  jibs.forEach((_, i) => slew(i))
  cargo.forEach((l) => { const o = carry(l, p); if (o) l.chunk.group.position.set(-o[2], o[1], o[0]) })
  loose.group.position.y = catchY(p)
  { const t = span(p, at(1.4), at(2.45)), R = 8 + 190 * t; ring.group.position.set(...toWorld(STEPS[0].x, 0.5, STEPS[0].z)); ring.group.scale.set(R, 1, R) }
  cap.group.position.y = -keySink(p)

  const camH = Math.exp(s[1])
  art.update(p, time, W, H, camH, h0, s[3], ptr)
  if (!free && p < 0.226) { s[7] = (art.focus.x / W) * 2 - 1; s[8] = 1 - (art.focus.y / H) * 2 }
  pose(cam, s, monitorAspect ?? W / H, tx, himAt(p))
  if (picture > P.start && picture <= P.end && (monitorAspect ?? W/H) < 1.12) cam.projectionMatrix.elements[9] += .32*smooth(span(picture,P.strike,P.lit))
  pop?.update(p, time, calm || frozen !== null ? 0 : dt)
  // The engine clocks every song by id. Only two ids were originally needed by the walls.
  const wrongSecond=p>=C.w.break[0] && p<C.w.pour[1] ? (sound.second as (id:string)=>number|null).call(sound,'wrong') : null
  clips?.update(p, time, cam, stage.tall, ui.menuLeft / W,wrongSecond)
  source?.update(p, time, cam, stage.tall)
  runner(picture, time, cam, frozen === null ? dt : 0, canvas.height, r.getPixelRatio(),p<1.6?wrongSecond:clips?.duet.song)

  // The whole screen sinks into its plinth. Its crown stays above ground as the gantry.
  const sink = smooth(span(p, .797, .811)) - smooth(span(p, G.play, G.glass))
  backdrop.group.position.y = -58 * sink
  cargo[0].chunk.group.position.y -= 58 * sink
  const crown = G.lift(p) - 26 * sink
  cargo[1].chunk.group.position.y += crown
  cargo[2].chunk.group.position.y += crown
  crew?.update(p, sink, time, stage.tall)
  const o = opening(p), l = layout(W, H), dx = l.off[0] * (1 - o), dy = l.off[1] * (1 - o)
  // He lets go: the man leaves, and the page he held open lies down and is the cover of a book.
  const bye = smooth(span(p, 1, 1.015)), out = l.tall ? 0 : bye * W * 0.62, down = l.tall ? bye * H * 0.55 : 0
  const leafQuad = leafOnScreen(l, dx, dy, o)
  page.set(W, H, leafQuad, p > 1 && p < 1.1 ? mix(1, 0, smooth(span(p, 1, T.lay[1]))) : 1, l.tall && p < 1.1)
  art.placePresent(W, H, l.s * (1 + 0.0025 * Math.sin(time * 1.4)), l.palmX + dx + out, l.palmY + dy * 0.4 + down + (l.tall ? (1 - o) * H * 0.4 : 0), o > 0 && bye < 1)
  ui.update(p)
  words(leafQuad)
  if (pop && p > T.print - 0.001 && p <= T.lay[1]) { pop.printCover(r); page.print(pop.cover, leafQuad, true) } else page.print(null, null, false)

  r.info.reset(); art.first.shoot(r, cam, p)
  r.setClearColor(HEX.red, 1); r.clear(true, true, true); clips?.through(p, r, scene, cam)
  r.render(scene, cam); r.render(over, cam)
  { const to = BUSY.some(([a, b]) => p > a && p < b) ? 0 : 1; xray.room += (to - xray.room) * Math.min(1, dt * 6) }
  xray.step(r, dt, time)
  if (xray.active && !monitorAspect) bones()
}
/** Words that lie on something move with it: on the leaf while it folds away, and on the boards of the clips. */
function words(leaf: Quad | null) {
  ui.ride(p > T.fold[0] && p < T.fold[1] && leaf ? css(square(leaf).multiply(square(layoutPop(W, H).q).invert())) : '')
  for (const [i, b] of PANELS.entries()) {
    if (p < b.from - 0.002 || p > b.to + 0.002) { ui.board(i, p, null); continue }
    if (b.sel==='#klip-m' && p>=C.m.hush[0]) {
      ui.board(i,p,stage.tall?'slab':clips?.duet.panel??null); continue
    }
    // A board he is passing under has corners behind the lens; it has been read by then.
    const q = b.q.map((c) => { const s = onScreen(...(b.move?.(p, c) ?? c)); return v3.z > 1 ? null : s })
    ui.board(i, p, stage.tall ? 'slab' : q.includes(null) ? null : q as Quad)
  }
}
const v3 = new THREE.Vector3()
const onScreen = (x: number, y: number, z: number): [number, number] => { v3.set(...toWorld(x, y, z)).project(cam); return [((v3.x + 1) / 2) * W, ((1 - v3.y) / 2) * H] }
const blend = (a: Quad, b: Quad, t: number) => a.map((q, i) => [mix(q[0], b[i][0], t), mix(q[1], b[i][1], t)]) as Quad
/**
 * Two reading pages, one trick. Gamachine's page ends as the cover of the closed book; the leaf that was
 * turned gets up from the open book to be read and lies down again.
 */
function leafOnScreen(l: ReturnType<typeof layout>, dx: number, dy: number, open: number): Quad | null {
  const B = BOOK, x1 = B.hinge + B.w + 1.4
  if (p <= T.lay[1]) {
    if (open <= 0) return null
    const a: [number, number] = [l.a[0] + dx, l.a[1] + dy], b: [number, number] = [l.b[0] + dx, l.b[1] + dy], k = 0.35, R = W + 400, D = H + 400
    const held: Quad = l.tall ? [[a[0] - 300, a[1]], [b[0] + 300, b[1]], [R, D], [-300, D]] : [[a[0] + (a[0] - b[0]) * k, a[1] + (a[1] - b[1]) * k], [R, -400], [R, D], [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k]]
    if (p <= T.lay[0]) return held
    const y = B.cover, z0 = B.z0 - 1.2, z1 = B.z1 + 1.2
    return blend(held, [onScreen(B.hinge, y, z0), onScreen(x1, y, z0), onScreen(x1, y, z1), onScreen(B.hinge, y, z1)], smooth(span(p, ...T.lay)))
  }
  const up = smooth(span(p, ...T.rise)) * (1 - smooth(span(p, ...T.fold)))
  if (up <= 0) return null
  const y = 2.05, flat: Quad = [onScreen(B.hinge - B.w, y, B.z0), onScreen(B.hinge, y, B.z0), onScreen(B.hinge, y, B.z1), onScreen(B.hinge - B.w, y, B.z1)]
  return blend(flat, layoutPop(W, H).q, up)
}
/** Second look at the same instant: edges only, through every wall. */
function bones() {
  const swap = (ghost: boolean) => {
    for (const c of chunks) { c.fill.visible = !ghost; if (c.shadow) c.shadow.visible = !ghost; c.lines.material = ghost ? xrayMat : lineMat }
    const v = ghost ? 1 : 0
    crew?.xray(ghost); pop?.xray(ghost); clips?.xray(ghost); figureMat.uniforms.uXray.value = v; page.xray(ghost); art.xray(ghost)
  }
  swap(true)
  r.setRenderTarget(xray.view); r.setClearColor(0, 0); r.clear(); r.render(scene, cam); r.render(over, cam); r.setRenderTarget(null)
  swap(false)
  const keep = ui.words(p < BREAK[1] ? art.first.box() : undefined)
  if (source?.board) keep.push(source.board)
  if (p < STRIKE) {
    const f = Art.fit(W, H)
    keep.push(new DOMRect(f.x + 957 * f.s, f.y + 20 * f.s, 300 * f.s, 370 * f.s))
  }
  if (art.present.mesh.visible) {
    const { uFs, uS } = art.present.u
    keep.push(new DOMRect(uFs.value.x + 780 * uS.value, uFs.value.y - 255 * uS.value, 345 * uS.value, 400 * uS.value))
  }
  if (figure.visible) {
    const { feet, head } = api.him(), size = Math.max(10, Math.abs(feet[1] - head[1]) * H * 0.17)
    keep.push(new DOMRect((head[0] + 1) * W / 2 - size / 2, (1 - head[1]) * H / 2 - size / 3, size, size))
  }
  xray.keep(keep)
  xray.composite(r, time)
}
/** Turn a crane to its work and run its rope down to what it holds. */
function slew(i: number) {
  const c = CRANES[i], mine = cargo.filter((l) => l.crane === i || l.hang !== undefined)
  const spot = (l: (typeof cargo)[number], q: number) => { const o = carry(l, q) ?? [l.from, Math.max(0, l.lift), -10]; return [l.rest[0] + o[0] + (l.hang ? (i ? -l.hang : l.hang) : 0), l.top + o[1], l.rest[2] + o[2]] }
  let to = spot(mine[0], Math.max(p, mine[0].p0)), len = 0
  mine.forEach((l, n) => {
    if (p < l.p0) return
    to = spot(l, p)
    if (p > l.p1) {
      // Hook up, swing over to the next one.
      const up = smooth(span(p, l.p1 + 0.002, l.p1 + 0.016)), next = mine[n + 1], b = next ? spot(next, next.p0) : [c.x + (i ? -30 : 26), 96, 4], q = smooth(span(p, l.p1 + 0.004, next ? next.p0 : l.p1 + 0.05))
      to = [to[0] + (b[0] - to[0]) * q, to[1] + (Math.max(to[1], b[1]) - to[1]) * up + 0.6 * up, to[2] + (b[2] - to[2]) * q]
    }
  })
  const dx = to[0] - c.x, dz = to[2] - c.z, y = c.h + 2.4
  len = y - to[1]
  // Site right is world +z, site front is world -x.
  jibs[i].group.rotation.y = Math.atan2(-dx, -dz) + (frozen === null ? Math.sin(time * 0.5 + i) * 0.004 : 0)
  const g = ropes[i]
  g.rope.group.position.set(...toWorld(to[0], y, to[2])); g.rope.group.scale.set(1, Math.max(1, len - 1.6), 1)
  g.hook.group.position.set(...toWorld(to[0], to[1] + 1.2, to[2]))
}

// Scroll is the only clock of the film.
let player: Player
let stills = STILLS, lost = false, recovery = 0
const canHop = () => !lost && !calm && legFor(p)?.how === 'proud'
const spaceJumps = () => canHop() && p > 0.94
const scroll = scroller({ stills: calm ? () => stills : null, space: spaceJumps, paused: () => lost || !!map?.open() || !!windows?.watching, hand: (px, t) => player.hand(px, t), forward: () => accept.forward() })
/** ACCEPT BOTH CHANGES. From its press on the film runs as after an ordinary swipe (3.8 s to the burst, the song is made for that); playing by itself it just goes on. */
const MERGED = RESTS.find((r) => r.a > C.m.burst)!, along = (to: number) => (toClock(to) - toClock(C.m.press)) / 1.54
const accept = new Accept({ p: () => scroll.p, run() {
  scroll.set(C.m.press)
  if (player.flow.on) player.flow.onward(MERGED.a, along(MERGED.a)); else scroll.play(MERGED.b, along(MERGED.b))
} })
let stepped: boolean | null = null
/** A key of the opening has been pressed: down to the key, and then the long fall. */
const enterFilm = () => scroll.strike(calm ? STILLS[2] : 0.299, STRIKE + 0.004, 2.3, 6.4)
const goHome = () => { sound.rewind(); scroll.play(0, 5.4) }
// Before the first blast the picture itself warns whoever hears the film, and gives him time.
const warning = new Countdown({ heading: () => scroll.heading(EDGE), trim: () => scroll.trim(EDGE), go: () => scroll.resume(), blow: (n) => sound.blow(n) })
const blast = new WarningLayer(() => sound.mute(), calm); let staged: Face | null = null
player = new Player({
  p: () => scroll.p, stills: () => (calm ? stills : null), go: (q, s) => scroll.play(q, s), brake: () => scroll.brake(), release: () => scroll.release(), walking: () => scroll.walking,
  begin: enterFilm, home: goHome, counting: () => warning.face.phase === 'count', phrase: () => sound.phrase(),
  aside: () => (lost ? 'lost' : map?.open() ? 'menu' : windows?.watching ? 'window' : null),
  opening: () => !lost && p < 0.045 && scroll.p < STILLS[2], cap: art.cap, row: () => ui.row(),
})
document.querySelector<HTMLButtonElement>('#plain')!.onclick = e => { e.preventDefault(); openPage(scroll.p) }
// A phone that runs out of memory closes the page without a word and opens it again: he goes on where he was.
{ let told = 0; setInterval(() => { if (Math.abs(scroll.p - told) > 0.002) here((told = scroll.p)) }, 1500) }
canvas.addEventListener('webglcontextlost', e => {
  e.preventDefault()
  lost = true
  waitForFilm(true)
  recovery = window.setTimeout(() => openPage(scroll.p, true), 3500)
})
// The pictures lived on the card only (core/upload.ts): fetch them again, at the same place of the film.
canvas.addEventListener('webglcontextrestored', () => { clearTimeout(recovery); again(scroll.p) })

const menuButton = document.querySelector<HTMLButtonElement>('nav .menu')!
let map: ReturnType<typeof import('./menu').network> | undefined
const address = () => DISTRICTS.find(d => location.hash === '#/' + d.id)?.hold
function seek(q: number) {
  free = null
  scroll.set(q)
  api.ready = false
}
addEventListener('popstate', () => {
  // Only the film in the window has been closed; he is still standing in front of the house.
  if (windows?.watching) return
  if (map?.open()) map.close()
  seek(history.state?.frame ?? address() ?? num('p') ?? 0)
})
async function prepare(q: number) {
  const needed = LATER.filter(d => q >= d.start)
  await Promise.all(needed.map(d => fetchDistrict(d, true)))
  return needed.every(d => d.here)
}
menuButton.setAttribute('aria-expanded', 'false')
const loadMap = () => import('./menu')
menuButton.addEventListener('pointerdown', loadMap, { once: true })
menuButton.addEventListener('focus', loadMap, { once: true })
menuButton.addEventListener('click', async e => {
  const pressed = performance.now()
  const { network } = await loadMap()
  if (!api.ready) await ready
  if (lost) return
  map ??= network({ button: menuButton, calm, position: () => scroll.p, set: q => scroll.set(q), seek, prepare })
  map.show(e.detail === 0, pressed)
})

const touch = (e: PointerEvent | Touch) => { if (map?.open() || lost || (visualViewport?.scale ?? 1) > 1) return; ptrTo.set((e.clientX / W) * 2 - 1, (e.clientY / H) * 2 - 1); Object.assign(art.hand, { x: ptrTo.x, y: ptrTo.y, at: time }); xray.point(e.clientX / W, 1 - e.clientY / H) }
addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') touch(e) }, { passive: true })
addEventListener('touchstart', () => xray.lift(), { passive: true })
addEventListener('touchmove', (e) => touch(e.touches[0]), { passive: true })
document.addEventListener('pointerleave', () => xray.lift())
// The key is the way in: click it, tap it or press Down, and the film plays through the dive by itself.
const begin = () => {
  if (lost) return
  scroll.play(calm ? STILLS[2] : 0.299, 7.5)
}
ui.start.addEventListener('click', begin)
ui.start.addEventListener('pointerenter', () => { art.hot = true }); ui.start.addEventListener('pointerleave', () => { art.hot = false })
ui.start.addEventListener('focus', () => { art.hot = true }); ui.start.addEventListener('blur', () => { art.hot = false })
addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement || e.isComposing || lost || scroll.p >= STILLS[2]) return
  const send = e.key === 'Enter' && e.target === document.body
  if ((send || e.code === 'ArrowDown') && p < 0.045) { e.preventDefault(); begin() }
})
// The level is playable: a click, tap or space makes him jump on the key.
const hop = () => { if (canHop() && (game.hop === null || game.hop > 0.62)) game.hop = 0 }
addEventListener('pointerdown', (e) => { if (!(e.target as Element).closest?.('a,button,input')) hop() })
addEventListener('keydown', (e) => { if (!e.defaultPrevented && e.code === 'Space' && spaceJumps() && !(e.target as Element).closest?.('a,button,input')) { e.preventDefault(); hop() } })
addEventListener('resize', resize)

const frames: number[] = []
/** Where in the film a frame was missed, for the benchmark. */
const slow: number[] = []
let last = 0
function tick(now: number) {
  requestAnimationFrame(tick)
  if (lost) return
  const dt = last ? (now - last) / 1000 : 0.016
  if (last) { frames.push(now - last); if (now - last > 20 && slow.length < 400) slow.push(+p.toFixed(3)); if (frames.length > 6000) frames.shift() }
  last = now
  time = frozen ?? now / 1000
  if (calm) time = 0
  ptr.lerp(ptrTo, frozen !== null ? 1 : 1 - Math.exp(-dt * 5))
  for (const d of LATER) if (scroll.p > d.near) void fetchDistrict(d)
  // The film waits at the edge of a district that has not arrived yet, never shows half of one.
  const missing = LATER.find(d => !d.here)
  const blocked = !!missing && scroll.p >= missing.start
  if (blocked && missing.failed) { openPage(scroll.p, true); return }
  const aside = !!map?.open() || !!windows?.watching
  scroll.hold(warning.gate(scroll.p, sound.loud, scroll.through))
  accept.step(Math.min(dt, 0.1), aside || lost ? null : clips?.quiet.key ?? null)
  player.step(Math.min(dt, 0.1))
  if (!aside) scroll.advance(Math.min(dt, 0.1), missing?.start ?? END)
  const waiting = !!missing && scroll.p >= missing.start - 1e-7
  waitForFilm(waiting)
  // The miniature borrows the lens, never the visitor's place or sound clock.
  const preview = map?.frame(now, blocked)
  if (preview != null) {
    const held = p
    render(preview, Math.min(dt, 0.1))
    p = held
  } else if (preview !== null) render(blocked ? p : scroll.p, Math.min(dt, 0.1))
  if (!staged) { warning.step(Math.min(dt, 0.1), scroll.p, sound.wanted, sound.loud, aside, scroll.through); sound.hush(warning.hush && scroll.p < LEAVE) }
  blast.draw(staged ?? warning.face, !aside, player.flow.on)
  { const back = !!clips?.quiet.back; if (back !== stepped) document.querySelector('#klip-m')!.classList.toggle('back', (stepped = back)) }
  sound.update(p, dt); player.update(p, dt)
  // A shared address and a trip both wait for the complete, visible frame.
  api.ready = !blocked && !map?.riding()
  // The walls play to the song that is heard. Her Sabah Bastan's own cut already shows the bars of the last chorus.
  if (clips) for (const id of ['merge', 'vorathul'] as const) clips.step(id, sound.second(id))
}

/** The picture stands. Then his finger touches the key once, and the word he has typed begins to fill, letter by letter. */
function enter() {
  const I = art.intro, lit = art.first.lit
  I.knock = 0; lit.fill(0)
  const t = gsap.timeline().to(I, { knock: 1, duration: 0.13, ease: 'power3.in', yoyo: true, repeat: 1 }, 0.35)
  lit.forEach((_, i) => t.to(lit, { [i]: 1, duration: 0.42, ease: 'power2.out' }, 0.5 + i * 0.14))
}

/** A later district is fetched while the visitor is still in the one before it. */
interface Later { start: number; near: number; here: boolean; failed?: boolean; coming: Promise<void> | null; load(): Promise<{ chunks: [Chunk, number, number][]; extra: THREE.Object3D; textures: THREE.Texture[] }> }
let crew: Awaited<ReturnType<typeof import('./world/crew').build>> | null = null
let pop: Popup | null = null, clips: Clips | null = null
let windows: import('./districts/pencereler/build').Windows | null = null
let source: Source | null = null, finale: Finale | null = null
const later = (id: string, near: number, load: Later['load']): Later => ({ start: DISTRICTS.find((d) => d.id === id)!.start, near, here: false, coming: null, load })
const LATER = [
  { ...later('gamachine', .48, async () => (crew = await (await import('./world/crew')).build(calm || frozen !== null))), start: .765 },
  later('pop-up-racers', 0.55, async () => { const [d] = await Promise.all([import('./districts/popup/build').then((m) => m.build()), sheets(true)]); pop = d; return { ...d, textures: [...d.textures, ...runnerTextures()] } }),
  later('klipler', 1.2, async () => { const d = await (await import('./districts/clips/build')).build(low); clips = d; d.quiet.finger = accept; return d }),
  later('kaynak', K.start - 0.24, async () => (source = await (await import('./districts/kaynak/build')).build())),
  later('pencereler', P.start - .18, async () => (windows = await (await import('./districts/pencereler/build')).build(() => sound.state().want, () => scroll.set(p)))),
  later('final', F.start - .16, async () => (finale = await (await import('./districts/final/build')).build(canvas, goHome, env.lite ? .25 : low ? .5 : 1))),
]
function fetchDistrict(q: Later, preview = false) {
  return (q.coming ??= q.load().then(async (d) => {
    for (const [c, a, b] of d.chunks) add(c, a, b)
    scene.add(d.extra)
    // Spread the upload over the approach, but do not add a frame per texture to a waiting cut.
    for (const t of d.textures) {
      r.initTexture(t)
      if (scroll.p < q.start) await new Promise(f => requestAnimationFrame(f))
    }
    await r.compileAsync(scene, cam)
    q.here = true
  }).catch((e) => {
    errors.push(String(e?.stack ?? e))
    // A speculative preview must not navigate away from the visitor's current address.
    q.failed = true
    if (!preview) openPage(scroll.p, true)
  }))
}

async function boot() {
  document.documentElement.classList.add('mounted')
  resize()
  const resume = killed() ?? (switched === null ? address() ?? num('p') ?? 0 : Number(switched))
  language(() => scroll.p)
  scroll.set(Number.isFinite(resume) ? clamp(resume, 0, END) : 0)
  await Promise.all([art.load(low), loadRunner(low), ...[["620 28px Archivo", "ğa"], ['680 28px Archivo', 'ş']].map(([f, s]) => document.fonts.load(f, s).catch(() => {}))])
  resize(); document.documentElement.classList.add('drawn')
  over.add(art.present.mesh)
  // Draw every set once before the visitor can reach it, so no shader or upload lands mid-scroll.
  for (const q of [0.1, 0.18, 0.3, 0.4, 0.46, 0.54, 0.7, 0.8, 0.9, 1]) render(q, 0)
  for (const t of [...runnerTextures(), art.present.tex]) r.initTexture(t)
  bones()
  for (const c of chunks) c.group.visible = true
  r.render(scene, cam)
  render(0, 0)
  if (frozen === null && !calm && scroll.p < 0.05) enter()
  frames.length = 0
  requestAnimationFrame(tick)
}
const api = {
  sound,
  /** The film that plays by itself. */
  flow: { play: () => player.flow.play(), pause: () => player.flow.pause(), get state() { return player.flow.state() } },
  /** The warning, for the checks: its state, and any moment of it as a picture. */
  warning: { face: () => ({ ...warning.face, done: warning.done }), show: (f: Face | null) => { staged = f } },
  sets: () => chunks.map((c) => [c.name, c.fillGeo.attributes.position.count / 3, c.lineGeo.instanceCount]),
  ready: false, errors, END, districts: DISTRICTS, load: async () => { for (const d of LATER) await fetchDistrict(d) }, setProgress: (v: number) => { free = null; scroll.set(v) },
  cam: (k: Partial<Key>) => { free = k },
  him: () => { const f = himAt(p), t = tallAt(p), v = new THREE.Vector3(), q = (y: number) => { v.set(f[0], f[1] + y, f[2]).project(cam); return [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)] }; return { on: figure.visible, feet: q(0), head: q(t * 1.05) } },
  /** Page edge against what it must not cut: gaps in pixels, positive is clear. */
  seam: () => {
    const l = layout(W, H), o = opening(p), dx = l.off[0] * (1 - o), dy = l.off[1] * (1 - o), v = new THREE.Vector3()
    const edge = (y: number) => { const t = (y - l.a[1]) / (l.b[1] - l.a[1]); return l.a[0] + (l.b[0] - l.a[0]) * t + dx }
    const at = (q: [number, number, number]) => { v.set(...q).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H] }
    const E = [57.3, 68].map((y) => at(toWorld(15.4, y, 0.6))), f = himAt(p), m = [0, tallAt(p)].map((y) => at([f[0], f[1] + y, f[2] + tallAt(p) * 0.25]))
    return { open: o, dy, tall: l.tall, title: Math.min(...E.map(([x, y]) => edge(y) - x)), him: Math.min(...m.map(([x, y]) => edge(y) - x)), titleRight: E[0][0] }
  },
  getState: () => ({ p, near: !!pop, clips: !!clips, tram: tramX(p), cam: cam.position.toArray(), fov: cam.fov, calls: r.info.render.calls, triangles: r.info.render.triangles }),
  resetPerf: () => { frames.length = 0; slow.length = 0 },
  perf: () => {
    const f = [...frames].sort((a, b) => a - b), at = (k: number) => +(f[Math.min(f.length - 1, Math.floor(f.length * k))] ?? 0).toFixed(2)
    const g = r.getContext(), x = g.getExtension('WEBGL_debug_renderer_info')
    return { n: f.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: at(1), over20: f.filter((v) => v > 20).length, slowAt: slow.slice(), drawCalls: r.info.render.calls, triangles: r.info.render.triangles, renderer: x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'unknown' }
  },
}
;(window as unknown as { __film: typeof api }).__film = api
const ready = boot().catch((e) => { errors.push(String(e?.stack ?? e)); openPage(scroll.p, true) })
