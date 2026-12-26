import { audience } from './audience'
import { Roofs, decks, loadFight } from './roofs'
import { Duet } from './duet'
import { Hush, mood } from './hush'
import { Board, lamps } from './board'
import { ROUND, lastBlow } from './fight'
import { gantry } from './sets'
import * as THREE from 'three'
import { env, type Chunk } from '../../core/kit'
import { LAW } from '../../core/law'
import { clamp, mix, smooth, span } from '../../core/rand'
import { SITE, toWorld } from '../../world/site'
import type { Quad } from '../../sheet'
import { BOSS, C, DAWN, GIRL, LATER, LAWS, LOOPS, MERGE, MONITOR, PANELS, SABAH, Z, TABLET_OFF, HINGE, late, later, reachOf, sameBeat, shove, spring, tabletTilt, tabletY, torn } from './score'
import { BAR, bar, boss, cathedral, conflict, crowd, dashes, hills, land, morning, plate, plinth, rails, sign, tablet } from './sets'
import { Shell, crack, dressing, enough, flood, loadGirl, people, speech, title, town } from './wrong'
import { quake as shudder } from './rage'
import { duel, loss } from './duel'
import { carriage } from './train'
import { Night } from './night'
import { heading } from './night/board'
import * as N from './night/plan'
import { peel } from './peel'
import { DRAWINGS, Fighter, type Drawing } from './fighter'
import { quake, wreck } from './wreck'
import { BONES, Card, Screen, clock, cutout, ghost, sky, wipe } from './stuff'

export interface Clips { duet: Duet; quiet: Hush;  chunks: [Chunk, number, number][]; extra: THREE.Object3D; textures: THREE.Texture[]; update(p: number, time: number, cam: THREE.PerspectiveCamera, tall: boolean, menu: number, wrongSecond?:number|null): void; xray(on: boolean): void
  resetPicture(): void
  /** For the sound: call each frame with the second of the song that is heard, null when it stops. Its wall then runs in step. */
  step(id: keyof typeof LOOPS, song: number | null): void
  /** Called before a frame is drawn: takes the picture of the sweet city that breaks. `stand` puts the whole film at p, without his kart. */
  look(p: number, r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera, stand: (p: number) => void): void
  /** Called on a cleared frame, before the scene is drawn: the sweet city behind the panes that stand open. */
  through(p: number, r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera): void
}

/** Struck flat in ink: covers the cut between the head in the window and the whole of him outside. */
function impact() {
  const u = { uXray: ghost, uK: { value: 0 }, uTime: clock }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateY(Math.PI), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, vertexShader: `varying vec2 vUv; void main() { vUv = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; uniform float uK, uXray; float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        float a = atan(vUv.y, vUv.x) / 6.28318 * 26.0, i = floor(a), f = abs(fract(a) - 0.5) * 2.0, r = length(vUv), R = (0.2 + 0.28 * h(i)) * (1.0 - 0.52 * f) * uK;
        if (r > R || uXray > 0.5) discard;
        // Hollows out from the middle as it dies.
        float gone = max(0.0, uK - 1.0) * 1.3; if (r < R * gone) discard;
        gl_FragColor = vec4(r > R - 0.012 ? vec3(0.039) : r > R * 0.72 ? vec3(0.545, 0.235, 0.94) : r > R * 0.5 ? vec3(0.039) : vec3(0.992, 0.955, 0.83), 1.0);
      }`,
  }))
  m.frustumCulled = false; m.renderOrder = 5.6; return { m, u }
}
function life() {
  const u = { uXray: ghost, uL: { value: 1 }, uPatch: { value: 0 } }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(BAR.w, BAR.h).rotateY(Math.PI).translate(0, 0, -0.2), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.DoubleSide, vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; uniform float uL, uPatch; ${BONES} void main() {
      float e = uL + (fract(vUv.y * 2.5) - 0.5) * 0.006; vec3 c = vUv.x < e ? (vUv.y > 0.62 ? vec3(0.97, 0.78, 0.3) : vec3(0.91, 0.62, 0.12)) : vUv.x < e + 0.022 && uL > 0.001 ? vec3(0.545, 0.235, 0.94) : vec3(0.0392);
      if (vUv.x > e && vUv.x < e + .40 && uL > .02 && uL < .989 && uPatch > .0) {
        vec2 grid = floor(vec2(vUv.x*55.,vUv.y*2.));
        if (mod(grid.x+grid.y,2.)==0.) c=vec3(.98,.19,.52);
      }
      gl_FragColor = vec4(uXray > 0.5 ? bones(c, 1.0) : c, 1.0 - uXray); }`,
  }))
  m.frustumCulled = false; m.renderOrder = 3.1; return { m, u }
}

const WORDS = PANELS.find((b) => b.sel === '#klip-m')!
/** The two pillars of his hall. */
const PILLAR = { x: 1470, z: 128, h: 190 }, edge = new THREE.Vector3()
export async function build(half: boolean): Promise<Clips> {
  const dir = '/districts/klip/', names = ['carriage', 'editor', 'boss', 'head', 'claw', 'knight', 'banner', 'pillar', 'heap', 'pose-b-base', 'pose-o-base', 'duet-blue2', 'duet-orange2',
    'hush-blue', 'hush-blue-breath', 'hush-blue-voice', 'hush-blue-round', 'hush-orange', 'hush-orange-breath', 'hush-orange-voice', 'hush-orange-round', 'duet-blue-faces', 'duet-orange-faces'] as const
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const T = Object.fromEntries(await Promise.all(names.map(async (n) => [n, await cutout(`${dir}${n}.webp`, half)] as const))) as Record<(typeof names)[number], THREE.Texture>
  const drawn = Object.fromEntries(await Promise.all(DRAWINGS.map(async (n) => [n, await cutout(`${dir}v-${n}.webp`, half)] as const))) as Record<Drawing, THREE.Texture>
  const fight = await loadFight(dir, half)
  // Built one piece a frame: the visitor is in the middle of another picture.
  const tick = () => new Promise((r) => requestAnimationFrame(r)), step = async <X>(f: () => X) => { const v = f(); await tick(); return v }
  const extra = new THREE.Group(), S = sky()
  const set = {
    land: await step(land), dash: await step(dashes), sign: await step(sign), gantry: await step(gantry), conflict: await step(conflict), decks: await step(decks), a: await step(() => crowd(0)), b: await step(() => crowd(1)),
    morning: await step(morning), arena: await step(boss), walls: await step(cathedral), bar: await step(bar), plate: await step(plate), sabah: await step(() => heading(false)), sabahTall: await step(() => heading(true)), tablet: await step(tablet), plinth: await step(plinth), rails: await step(rails), hills: await step(hills),
  }
  const M = MERGE, B = BOSS
  const screens = {
    m: new Screen(dir + 'merge.mp4', M.x - 0.3, M.y, Z, M.w, M.h, false, 0.55, calm), v: new Screen(dir + 'vorathul.mp4', B.x - 0.3, B.y, Z, B.w, B.h, false, 3.4, calm),
  }
  const card = (t: THREE.Texture, h: number, order: number, o?: ConstructorParameters<typeof Card>[3]) => { const c = new Card(t, h, order, o); extra.add(c.mesh); return c }
  const him = { boss: card(T.boss, 164, 5, { seg: 48 }), head: card(T.head, 84, 5, { seg: 20 }), l: card(T.claw, 58, 5.1, { foot: 0.5 }), r: card(T.claw, 58, 5.1, { foot: 0.5, flip: true }) }
  const duet = new Duet(T['duet-blue2'], T['duet-orange2'], T['duet-blue-faces'], T['duet-orange-faces'])
  extra.add(duet.group)
  const cast = (c: 'blue' | 'orange') => ({ calm: T[`hush-${c}`], breath: T[`hush-${c}-breath`], voice: T[`hush-${c}-voice`], round: T[`hush-${c}-round`] })
  const quiet = new Hush(cast('blue'), cast('orange')); extra.add(quiet.group); lamps(set.conflict)
  const board = await step(() => new Board(half)); extra.add(board.group)
  const roofs=new Roofs(extra,T['pose-b-base'],T['pose-o-base'],fight)
  const cut = duel(); extra.add(cut.mesh)
  const tape = peel(T.editor); extra.add(tape.group)
  const giant = new Fighter({ ...drawn, ready: T.boss }), ruin = wreck(T.boss); extra.add(giant.group, ruin.group)
  // The court he brought with him. They kneel; one man does not.
  const court: Card[] = []
  for (const s of [-1, 1]) {
    for (const [x, z, h] of env.lite ? [[1358, 40, 21], [1448, 36, 22], [1492, 36, 23]] : [[1346, 47, 21], [1448, 34, 21], [1448, 58, 21], [1474, 35, 22], [1474, 62, 22], [1502, 37, 23], [1502, 68, 23]]) { const c = card(T.knight, h, 5.4, { flip: s > 0 }); c.put(x, 0.4, Z + s * z); court.push(c) }
    for (const [x, z, h] of [[1428, 88, 46], [1486, 96, 52]]) { const c = card(T.banner, h, 5.3, { flip: s > 0 }); c.put(x, 0.4, Z + s * z); court.push(c) }
    const c = card(T.pillar, PILLAR.h, 5.2, { flip: s > 0 }); c.put(PILLAR.x, -4, Z + s * PILLAR.z); court.push(c)
  }
  for (const e of [-1, 1]) { const c = card(T.heap, 24, 5.35, { flip: e > 0 }); c.put(1514, -2, Z + e * 47); court.push(c) }
  court.sort((a, b) => b.u.uAt.value.z - a.u.uAt.value.z).forEach((c, i) => { c.mesh.renderOrder = 5.2 + i * 0.01 })
  const floorOf = court.map((c) => c.u.uAt.value.y)
  // The night after the window: the run, the wave and the empty page (night/).
  const night = await Night.load(half); extra.add(night.group)
  // You're Absolutely Wrong: the pairs, the figure and the shell between them.
  const she = await loadGirl(dir, half), shell = new Shell()
  const twin = {
    town: await step(town), sweet: await step(() => dressing(0)), wrong: await step(() => dressing(1)), neat: await step(() => people(0, 0)), neat2: await step(() => people(0, 1)), mob: await step(() => people(1, 0)), mob2: await step(() => people(1, 1)), crack: await step(crack), flood: await step(flood),
    dots: await step(() => speech(0)), shout: await step(() => speech(1)),
    t0: await step(() => title(0, false)), t1: await step(() => title(1, false)), t0t: await step(() => title(0, true)), t1t: await step(() => title(1, true)), enough: await step(() => enough(false)), enoughT: await step(() => enough(true)),
  }
  const own = [new Screen(dir + 'sweet.mp4', MONITOR.x - LATER.x, MONITOR.y, Z + MONITOR.z, MONITOR.w, MONITOR.h, false, 0.5, calm, false), new Screen(dir + 'wrong.mp4', MONITOR.x - LATER.x, MONITOR.y, Z + MONITOR.z, MONITOR.w, MONITOR.h, false, 0.9, calm, false)]
  const [frontRow,backRow,neat,neat2,mob,mob2]=[set.a,set.b,twin.neat,twin.neat2,twin.mob,twin.mob2].map(audience)
  extra.add(she.girl.group, shell.windows, shell.shards, shell.cracks, own[0].mesh, own[1].mesh)
  const train = carriage(T.carriage, night.door), hit = impact(), L = life()
  extra.add(S.mesh, screens.m.mesh, train.mesh, screens.v.mesh, hit.m); set.bar.group.add(L.m)
  const q0 = new THREE.Quaternion(), X1 = new THREE.Vector3(1, 0, 0), Y1 = new THREE.Vector3(0, 1, 0)
  const hole = (c: Card, on: boolean, floor = -1e5) => { if (on) c.u.uHole.value.set(Z - B.w / 2, B.y - B.h / 2, Z + B.w / 2, B.y + B.h / 2); else c.u.uHole.value.set(-1e5, floor, 1e5, 1e5) }

  const { m, s, v, w } = C
  let struck = lastBlow(ROUND.from)
  let isTall = false, blank = true, exposing=false
  const cold: THREE.Object3D[] = Object.values(twin).map((c) => c.group), speck = new THREE.WebGLRenderTarget(4, 4)
  // Upload the numeral atlas before the first parry. Warming the group
  // would miss the hidden damage sprite on a direct visit to the arena.
    cold.unshift(...night.warm, ...roofs.warm, she.girl.ink, ...tape.group.children, ...cut.mesh.children, ...giant.group.children, ...ruin.group.children, hit.m, train.mesh)
  /** Which of the two cities stands. Everything that differs hangs on this one switch, so a frame can be looked at twice. */
  const skin = (p: number, k: 0 | 1 | 2) => {
    LAW.uSkin.value = k; LAW.uLawO.value[1].set(0, 0, 0, k ? 9999 : -99)
    const near = p > w.on && p < later(1.49), sw = near && k === 1, wr = near && k === 2, put = (c: Chunk, on: boolean) => { c.group.visible = on }
    put(twin.sweet, sw); put(twin.neat, sw); put(twin.neat2, sw); put(twin.dots, sw && !isTall); put(twin.shout, wr && !isTall); put(twin.t0, sw && !isTall); put(twin.t0t, sw && isTall)
    put(twin.wrong, wr); put(twin.mob, wr); put(twin.mob2, wr); put(twin.crack, k === 2 && p < m.out[1]); put(twin.flood, k === 2 && p > w.run[0] && p < m.out[1]); put(twin.t1, wr && !isTall); put(twin.t1t, wr && isTall)
    put(twin.enough, wr && !isTall && p < w.break[1]); put(twin.enoughT, wr && isTall && p < w.break[1])
    own[0].mesh.visible = sw; own[1].mesh.visible = wr; she.girl.group.visible = p > w.on && p < w.pour[1]
  }
  const base = (p: number) => (p < w.law[1] ? 0 : p < w.break[0] ? 1 : 2)
  return {
    duet, quiet, chunks: [[set.gantry, later(1.4345), m.hush[0] + 0.0016],...Object.values(twin).map((c): [Chunk, number, number] => [c, c === twin.town ? 1.35 : w.on, later(1.49)]), [set.land, 1.4, 9], [set.dash, 1.4, C.s.off], [set.sign, 1.35, 1.49], [set.conflict, later(1.4345), later(1.592)], [set.decks, later(1.4345), m.hush[0] + 0.0016], [set.a, m.split, later(1.586)], [set.b, m.split, later(1.586)], [set.morning, later(1.5785), N.OVER],
      [set.sabah, s.rise[1], N.UNDER], [set.sabahTall, s.rise[1], N.UNDER], [set.arena, later(1.685), 9], [set.walls, later(1.66), C.day[1]], [set.bar, v.out[1] - 0.008, 9], [set.plate, v.out[1] - 0.004, C.fall[0] + 0.004], [set.tablet, v.text[0] - 0.008, TABLET_OFF + 0.001], [set.plinth, v.text[0] - 0.008, TABLET_OFF + 0.001], [set.rails, C.fall[0], 9], [set.hills, C.day[0], 9]],
    extra, textures: [...Object.values(T), ...Object.values(drawn), ...Object.values(fight), ...night.textures, ...she.textures, ...duet.textures, ...quiet.textures, ...board.textures, cut.texture],
    xray(on) { ghost.value = on ? 1 : 0; wipe(on); she.girl.xray(on); roofs.xray(on); S.mesh.visible = !on && LAW.uLawOn.value > 0 },
    resetPicture() { shell.free() },
    step(id, song) { if(id==='merge')duet.song=quiet.song=song; (id === 'merge' ? screens.m : screens.v).step(id === 'merge' && song !== null ? sameBeat(song) : song, LOOPS[id]) },
    look(p, r, scene, cam, stand) {
      // One set a frame, while he drives up to the sign.
      if (cold.length && p > 1.36) Shell.warm(r, cold.pop()!, cam, speck)
      if (p < w.law[1] || p > w.off + 0.01) return shell.free()
      // While he looks at the finished town, not in the frame of the first crack.
      const to = shell.target(r)
      if (p < w.law[1] + 0.0085 || p >= w.off || !(shell.missing(r) || (blank && own[0].u.uHas.value))) return
      // Who jumps straight here can be faster than her clip: then the picture is taken once more when it plays.
      blank = !own[0].u.uHas.value
      // The picture behind the shards is a still. Do not restart a live gesture
      // or bake yesterday's audience offsets into its bottom edge.
      exposing=true
      try { stand(w.break[0]) } finally { exposing=false }
      skin(w.break[0], 1); neat(0,0); neat2(0,0); shell.shatter(r, cam)
      for (const o of [shell.shards, shell.cracks]) Shell.warm(r, o, cam, speck)
      shell.cracks.visible = shell.shards.visible = shell.windows.visible = false
      r.setRenderTarget(to); r.clear(true, true, true); r.render(scene, cam); r.setRenderTarget(null)
    },
    through(p, r, scene, cam) {
      if (!shell.windows.visible) return
      skin(p, 1); shell.windows.visible = false
      shell.between(r, cam, () => r.render(scene, cam))
      skin(p, 0); shell.windows.visible = true
    },
    update(p, time, cam, tall, menu, wrongSecond=null) {
      clock.value = time
      const on = p > C.dusk[0]
      LAW.uLawOn.value = on ? 1 : 0; S.mesh.visible = on; extra.visible = p > 1.4
      screens.m.hold(p > later(1.43) && p < m.text[0] + 0.004); screens.v.hold(p > later(1.65) && p < v.out[1])
      own[0].hold(p > w.on && p < w.text[0]); own[1].hold(p > w.crack[0] - 0.003 && p < w.off); for (const o of own) o.u.uOn.value = 2
      if (!extra.visible) {
        she.girl.attack.reset()
        if (duet.group.visible) duet.update(p,tall,time,calm)
        quiet.update(p,tall,time,calm,null)
        roofs.update(p,time,null,tall,calm,cam)
        return
      }
      LAWS.forEach((l, i) => { const w = toWorld(...l.from); LAW.uLawO.value[i].set(w[0], w[1], w[2], reachOf(i, p)) })
      isTall = tall; skin(p, base(p)); shell.update(p, cam, tall)
      if(she.girl.group.visible)she.girl.update(p,time,wrongSecond,calm,exposing)
      else she.girl.attack.reset()
      // The neat ones nod together; the others jump as they like. While the glass cracks nobody moves.
      const still = 1 - span(p, w.crack[0], w.crack[0] + 0.002)
      if(!calm && p>=w.on && p<w.off){
        neat(time,.21*still); neat2(time,.21*still)
        // Where her foot comes down the road jumps, and everybody on it with it.
        const since = she.girl.since, q = shudder(since)
        mob(wrongSecond??time,.87,since,GIRL.x); mob2(wrongSecond??time,.87,since,GIRL.x)
        twin.crack.group.position.y = .5 * Math.max(0, q); twin.t1.group.position.y = twin.t1t.group.position.y = -1.7 * q
      }
      { // Slammed on the drop, held for a breath, then it goes down with the rest.
        const t = span(p, w.break[0], w.break[1]), k = 1.32 - 0.32 * spring(clamp(t / 0.16)), f = clamp((t - 0.36) / 0.5)
        for (const c of [twin.enough, twin.enoughT]) { c.group.position.set(...toWorld(GIRL.x - 83.5 - 1.5 * f, 9 - 40 * f * f, Z)); c.group.scale.setScalar(k); c.group.rotation.x = -0.9 * f }
      }
      const merged = span(p, m.burst, 1.709), jitter = p > m.split && p < m.hush[0] ? Math.sin(time * 2.1) * 0.35 : 0
      LAW.uSeam.value.set(SITE.x - Z - shove(p) + jitter, torn(p) * (1 - smooth(span(p, m.hush[0], m.hush[0] + 0.0014))), merged >= 1 ? 1.01 : merged, 0)
      const air = mood(p); LAW.uCalm.value.set(air.dark, air.lamps, 940, air.dim)
      S.u.uDawn.value = SITE.z + LATER.x + (N.dawn(p) ?? SABAH.x + SABAH.w / 2)
      const u = S.u
      u.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.uEye.value.copy(cam.position)
      u.uDusk.value = span(p, C.dusk[0], C.dusk[1]); u.uOpen.value.set(span(p, m.split + 0.002, m.out[1]), span(p, ...s.law), span(p, ...v.law), span(p, ...C.day))
      u.uFromW.value.set(...toWorld(Math.max(GIRL.x, cam.position.z - SITE.z + 96), 60, Z)); // the burst is round her, and once he is past her round the road ahead
       u.uFromM.value.set(...late(M.x, M.y, Z)); u.uFromS.value.set(...late(DAWN, 60, SABAH.z)); u.uFromV.value.set(...late(B.x, B.y, Z))
      u.uCrown.value.set(...late(1525, 108, Z)); u.uWallX.value = SITE.x - SABAH.z; u.uDisc.value.set(SITE.z + LATER.x + SABAH.x + SABAH.w / 2, 80, p < N.OVER ? 14 : 0, 0)

      set.dash.group.visible = p<m.hush[0] || p>1.725
      set.dash.group.position.z = p < C.s.trace[1] || p > C.s.run[0] ? -((time * 26) % 13) : 0
      if(p>=m.split && p<m.off){
        const beat=calm?0:duet.song??time, gain=calm?0:.94*air.stir
        frontRow(beat,gain,99,992,air.arms); backRow(beat,gain,99,992,air.arms)
      }

      // Merge Conflict
      { const e = spring(span(p, w.go - 0.004, w.go + 0.009)); set.gantry.group.scale.y = set.conflict.group.scale.y = set.decks.group.scale.y = Math.max(0.001, e); set.decks.group.visible &&= !tall; screens.m.mesh.position.y = M.y * e; screens.m.mesh.scale.y = Math.max(0.001, e)
        // Nobody fights any more: the wall and the two stages go down into the street.
        const fall = -96 * span(p, m.hush[0] + 0.0002, m.hush[0] + 0.0016) ** 2; set.gantry.group.position.y = set.decks.group.position.y = fall; screens.m.mesh.position.y += fall }
      const show = (x: Screen, a: number, b: number) => { x.mesh.visible = p > a && p < b }
      show(screens.m, later(1.4345), m.hush[0] + 0.0016); screens.m.u.uOn.value = span(p, m.on, m.on + 0.012) * 1.3; screens.m.u.uEdge.value = 1
      // The two leave from its edges; the title in the middle holds until the fight is over.
      screens.m.u.uOff.value = 0.42 * span(p, m.out[0] - 0.002, m.out[0] + 0.002) + 0.58 * span(p, m.fight[1] - 0.006, m.text[0] - 0.001); screens.m.u.uBlank.value.set(0.0392, 0.0392, 0.0392)
      duet.update(p,tall,time,calm)
      { const wall = p < m.hush[0] || p >= m.burst ? null : WORDS.q.map((v) => { edge.set(...toWorld(...v)).project(cam); return [(edge.x + 1) / 2 * innerWidth, (1 - edge.y) / 2 * innerHeight] }) as Quad
        quiet.update(p, tall, time, calm, wall); if (quiet.panel) duet.panel = quiet.panel }
      // The blow hangs in the air, and the tear with it.
      roofs.quiet = p > m.hush[0]
      roofs.update(p < m.hush[0] + 0.0016 ? Math.min(p, m.hush[0]) : 9, time, duet.song, tall, calm, cam)
      if (p <= m.hush[0]) struck = lastBlow(roofs.second)
      if (tall && p > m.text[0] + 0.002) set.gantry.group.visible = screens.m.mesh.visible = false
      board.update(p, tall, time, calm, struck)
      // Her Sabah Baştan
      train.update(p, time, tall)
      night.update(p, time, cam, tall, calm)
      LAW.uDawn.value = SITE.z + LATER.x + (p < N.OVER ? SABAH.x + SABAH.w / 2 : night.kerb)
      if (tall) set.sabah.group.visible = false; else set.sabahTall.group.visible = false

      // His town stands up out of the empty page while the lens turns to it.
      if (p < N.TURN[0]) set.arena.group.visible = false
      set.arena.group.scale.y = p < N.TURN[1] ? Math.max(0.001, spring(span(p, ...N.TURN))) : 1

      // Vorathul
      show(screens.v, later(1.66), C.day[1]); screens.v.u.uOn.value = span(p, v.on, v.on + 0.012) * 1.3; screens.v.u.uOff.value = span(p, v.head[0] - 0.001, v.head[0] + 0.006); screens.v.u.uBlank.value.set(0.27, 0.1, 0.52)
      const cl = span(p, ...v.claw), hd = span(p, ...v.head), ot = span(p, v.out[0] + 0.0012, v.out[1]), gone = p > v.out[0] + 0.0012
      for (const [c, side] of [[him.l, -1], [him.r, 1]] as const) {
        const t = clamp(cl * 1.7 - (side > 0 ? 0.7 : 0)), e = spring(t)
        c.mesh.visible = t > 0 && !gone
        // Reaches from inside, then closes over the frame; when he pulls, both hands press down.
        c.put(B.x - 5, B.y - 14 - 5 * hd + Math.sin(time * 2 + side) * 0.4, Z + side * mix(B.w * 0.2, B.w * 0.5 - 1, e), mix(0.5, 1, e), side * (0.5 * (1 - e) + 0.1 * hd))
        hole(c, t < 0.45)
      }
      him.head.mesh.visible = hd > 0 && !gone; hole(him.head, hd < 0.5, B.y - B.h / 2)
      { const e = smooth(hd); him.head.put(B.x - mix(1, 30, e), mix(B.y - 106, B.y - 40, e) + Math.sin(time * 1.6) * 0.5, Z, mix(0.86, 1.5, e)); him.head.u.uWave.value = 0.004 }
      const rest = smooth(span(p, C.day[0] + 0.0065, C.day[1])), up = spring(ot)
      const whole = p < v.out[1], day = p > C.day[0] + 0.0008
      cut.draw(p, cam, tall); ruin.update(p)
      him.boss.mesh.visible = gone && whole
      him.boss.put(1530, mix(-70, -5, 1 - (1 - ot) ** 3) + Math.sin(time * 1.1) * 0.5, Z, mix(0.72, 1, up))
      him.boss.u.uWing.value = 0.95 * (1 - spring(span(p, v.out[0] + 0.006, v.out[1]))) - 0.02 * Math.sin(time * 1.1); him.boss.u.uWave.value = 0.008
      giant.update(p, calm ? 0 : time, cam, tall, rest, day)
      { const t = span(p, v.out[0] - 0.0018, v.out[0] + 0.0075); hit.m.visible = t > 0 && t < 0.62; hit.u.uK.value = t < 0.35 ? 0.25 + 0.95 * (t / 0.35) : 1.2 + (t - 0.35) * 0.5; hit.m.position.set(...late(1500, 66, Z)); hit.m.scale.setScalar(330) }
      const there = p > later(1.7) && p < C.day[1]
      court.forEach((c, i) => { c.mesh.visible = there; c.u.uAt.value.y = floorOf[i] + quake(p, 180 + i * 6); const e = spring(span(p, v.law[1] - 0.006, v.law[1] + 0.003)) * (1 - smooth(span(p, C.day[0], C.day[0] + 0.01))); c.u.uSize.value.y = c.h * Math.max(0.001, e) })
      set.walls.group.position.y = -150 * span(p, C.day[0] + 0.002, C.day[0] + 0.0095) ** 2; screens.v.mesh.position.y = B.y + set.walls.group.position.y

      // The bar: over his head while he lives, a railway afterwards.
      const lost = loss(p), lvl = 1 - lost, drop = span(p, ...C.fall), come = spring(span(p, v.out[1] - 0.008, v.out[1])), yb = tall ? 158 : 148
      // It falls flat across the road, bounces once, then swings round and lies along it.
      const f = clamp(drop / 0.5), hit1 = f * f, tip = smooth(span(drop, 0.3, 0.5)), swing = smooth(span(drop, 0.56, 1)), hop = 7 * Math.max(0, Math.sin(span(drop, 0.5, 0.7) * Math.PI))
      // It hangs left of the menu, whatever the window: its right end is where the buttons begin.
      // In low, wide windows the left pillar comes far in; the plate with his name starts clear of it.
      const im = T.pillar.image as ImageBitmap /* paint ends well inside the picture */, clear = edge.set(...late(PILLAR.x, 120, Z - PILLAR.z + (PILLAR.h * im.width) / im.height * 0.31)).project(cam).x + 0.012
      const right = 2 * menu - 1.022, left = Math.max(-0.7 - (0.494 - right) * 0.7, clear), m0 = 197 / cam.projectionMatrix.elements[0]
      const K = tall ? 0.62 : ((right - left) * m0) / (BAR.w + 2.8), zh = tall ? Z : Z + ((right + left) / 2) * m0
      const g = set.bar.group, k = mix(K, 1, tip)
      g.position.set(...late(mix(mix(1494, 1440, hit1), 1438 + BAR.w / 2, swing), mix(yb + 50 * (1 - come), 0.9, hit1) + hop, mix(zh, Z, hit1)))
      q0.setFromAxisAngle(X1, Math.PI / 2 * tip); g.quaternion.setFromAxisAngle(Y1, -Math.PI / 2 * swing).multiply(q0); g.scale.setScalar(k); q0.identity()
      tape.update(p, cam, g, tall, lost, menu)
      { const g = set.tablet.group, a = tabletTilt(p), [, y, z] = late(HINGE.x, HINGE.y, 0), c = Math.cos(a), d = Math.sin(a), up = tall ? -60 : tabletY(p)
        g.rotation.x = a; g.position.set(0, y - (c * y - d * z) + up, z - (d * y + c * z)); set.plinth.group.position.y = up }
      set.plate.group.position.copy(g.position); set.plate.group.quaternion.copy(q0); set.plate.group.scale.setScalar(k); if (drop > 0) set.plate.group.position.y -= 400 * drop * drop
      L.u.uL.value = lvl; L.u.uPatch.value = lvl > 0 && p < v.release ? 1 : 0; L.m.visible = drop < 0.9
    },
  }
}
