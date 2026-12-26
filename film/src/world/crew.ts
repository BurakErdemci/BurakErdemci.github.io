import * as THREE from 'three'
import { type Chunk, Kit, M } from '../core/kit'
import { dress } from '../core/materials'
import { mix, smooth, span } from '../core/rand'
import { screen, skyline } from './screen'
import { G, UPRIGHT } from './timing'
import { gblock, SITE, toWorld } from './site'

function set(name: string, draw: (k: Kit) => void) {
  const k = new Kit()
  k.at(SITE.x, 0, SITE.z, -Math.PI / 2).local(() => draw(k))
  return dress(k.build(name), {})
}

function floor(k: Kit) {
  k.block(-17, -1, 22, 300, 1.31, 230, M.night)
  for (let i = -16; i <= 16; i++) {
    k.line([i * 5, .35, -38], [i * 5, .35, 75], .085, 'g2')
    k.line([-80, .35, i * 5], [80, .35, i * 5], .085, 'g2')
  }
}

function spikes(k: Kit) {
  for (let i = 0; i < 6; i++) {
    const x = -20.5 + i * 1.66
    k.face([[x, .35, 27], [x + 1.6, .35, 27], [x + .8, 3.6, 27]], M.bone, 'bone')
    k.face([[x + .8, 3.6, 27], [x + 1.6, .35, 27], [x + 2.1, .35, 25]], M.concrete, 'g3')
  }
}

function gantry(k: Kit) {
  // The sign and the hanging platforms share a gantry.
  for (const x of [-46, 10]) k.line([x, 42, 0], [x, 92, 0], .3, 'ink')
  k.block(-17, 30.1, 0, 66, 1.2, 3, M.ink)
  for (const [x, y, z, w] of [[-39, 17, 21, 10], [-15, 17.3, 19, 9]]) {
    k.block(x, y - 1, z, w, 1, 3, M.steel)
    if (x === -15) {
      k.line([x - 3, 24.5, z], [x - 3, 30.5, 1], .17, 'ink')
      for (const d of [-1, 0, 1]) k.line([x - 3 + d * .6, y + 3.5, z + .2], [x - 3 + d * 1.4, y + 1.9, z + .2], .22, 'bone')
    }
    for (const a of [-1, 1]) k.line([x + a * (w / 2 - .3), y, z], [x + a * (w / 2 - .3), 30.5, 1], .16, 'ink')
    for (let i = 0; i < w - 1; i += 1.2) k.line([x - w / 2 + i, y - .9, z + 1.6], [x - w / 2 + i + .6, y - .1, z + 1.6], .44, 'bone')
  }
  // Open lattice under the letters and cable clamps.
  for (let i = -49; i < 15; i += 4) {
    k.line([i, 28.6, 1], [i + 2, 30.2, 1], .2, 'ink')
    k.line([i + 2, 30.2, 1], [i + 4, 28.6, 1], .2, 'ink')
  }
  k.block(-17, 28.35, 0, 66, .35, 3, M.ink)
}

function platform(k: Kit, x: number, y: number, w: number) {
  gblock(k, x, y - 6, 26, w, 6, 12, M.paper, 'g3')
  k.block(x, y - 6.7, 26, w + .4, .7, 12, M.ink)
  k.block(x, .4, 26, 5, 1, 7, M.ink)
  k.block(x, .65, 26, 2.6, y - 7, 4, M.red)
  for (const a of [-1, 1]) k.block(x + 1.7 * a, .8, 26, .55, y - 7, 3, M.paper)
  for (let i = 0; i < 4; i++) k.line([x - 2 + i, y - 6.62, 32.1], [x - 1.6 + i, y - 6.13, 32.1], .34, 'bone')
}

function goal(k: Kit) {
  k.block(10.4, 15.6, 24, .35, 9, .35, M.ink)
  for (let x = 0; x < 5; x++) {
    for (let y = 0; y < 3; y++) {
      const l = 10.4 + x, b = 21.6 + y
      k.face([[l, b, 24], [l + 1, b, 24], [l + 1, b + 1, 24], [l, b + 1, 24]], M.ink, (x + y) % 2 ? 'ink' : 'bone')
    }
  }
}

/** Where the five others stand during the test: two decks behind the course. The legs run on below the ground, a tall
 * screen lifts the decks and stacks them. */
const DECKS = [{ x: -44, y: 14.5, z: -4, w: 27 }, { x: 1.4, y: 14.5, z: -4, w: 17 }] as const
function deck(k: Kit, { x, y, z, w }: (typeof DECKS)[number]) {
  k.block(x, y - 1.3, z, w, 1.3, 6, M.steel)
  for (let i = .8; i < w - 1; i += 1.6) k.line([x - w / 2 + i, y - 1.15, z + 3.1], [x - w / 2 + i + .7, y - .15, z + 3.1], .5, 'bone')
  for (const a of [-1, 1]) {
    k.block(x + a * (w / 2 - 2), -40, z, 1.1, y + 38.7, 1.1, M.ink)
    k.line([x + a * (w / 2 - 2), 1, z + .7], [x - a * (w / 2 - 2), y - 2, z + .7], .22, 'ink')
  }
}

export async function build(still: boolean) {
  const [tex, wall] = await Promise.all([new THREE.TextureLoader().loadAsync('/media/gamachine/crew.webp'), screen(still)])
  const extra = new THREE.Group(), ghost = wall.ghost
  const city = skyline(wall)
  extra.add(wall.mesh, city.root)
  const chunks: [Chunk, number, number][] = []
  const put = (name: string, fn: (k: Kit) => void, start = .79, end = .92) => {
    const c = set(name, fn)
    chunks.push([c, start, end])
    return c.group
  }
  put('pit', floor, .799)
  const teeth = put('spikes', spikes, .799)
  const beam = put('gantry', gantry, .795, .912)
  const steps = [[-25.5, 8.6, 9], [-6, 12, 9], [6, 15.6, 10]].map(([x, y, w], i) =>
    put('step' + i, (k) => platform(k, x, y, w), .798 + i * .002)
  )
  const decks = DECKS.map((d, i) => put('deck' + i, (k) => deck(k, d), .824, .912))
  const flag = put('finish', goal, .816)
  const plan = put(
    'plan',
    (k) => {
      // Chalk jump, from the drawing on Claude's plan.
      for (let i = 1; i < 18; i++) {
        const u = i / 18
        k.block(-23 + 15 * u, 10 + 3 * u + 14 * u * (1 - u), 21, .33, .33, .33, M.paper)
      }
    },
    .815,
    .829,
  )
  const paint = put('paint', (k) => {
    // The roller leaves a stripe of wet paint on the first block.
    k.block(-25.1, 2.65, 32.1, 2.8, 3.1, .1, M.red)
    for (const [x, h] of [[-26.1, .8], [-25.6, .45], [-24, .65]]) k.block(x, 2.65 - h, 32.1, .22, h, .1, M.red)
  }, .809)
  const rail = put('rail', (k) => {
    k.block(-7, 1.9, 33, 10, .7, 1, M.steel)
    k.block(-7, 2.45, 33, 10, .16, 1, M.bone)
  }, .804)
  const handle = put('handle', (k) => {
    k.block(-6, 2, 33.7, 3, 2, 1, M.red)
    k.block(-6, 2.5, 34.3, 1.1, 1, .35, M.bone)
  }, .804)
  const cap = put(
    'cap',
    (k) => {
      // The brick being seated by the hammer.
      k.block(2.8, 15.6, 27, 3.55, 2.44, 4, M.bone)
      for (const a of [-1, 1]) k.line([2.8 + a, 17.15, 29.1], [2.8 + a * .6, 16.44, 29.1], .15, 'ink')
    },
    .81,
    G.blows[2],
  )
  // The last crate changes from a hand-held drawing to a solid at the instant of release.
  const crate = put(
    'crate',
    (k) => {
      gblock(k, -8, 12, 28, 5, 3, 7, M.paper, 'g3', 2.5)
      for (let i = 0; i < 2; i++) k.line([-10 + i, 12.5, 31.6], [-9.4 + i, 13.3, 31.6], .27, 'red')
    },
    .825,
    .833,
  )
  const bruise = put(
    'miss',
    (k) => {
      for (const d of [-1, 1]) {
        k.line([-15.6 - 5 * d, 2.8, 22], [-15.6 + 5 * d, 13, 22], 1.7, 'ink')
        k.line([-15.6 - 5 * d, 2.8, 22.2], [-15.6 + 5 * d, 13, 22.2], 1.1, 'red')
      }
      for (const d of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const x = -15.6 + d * 3, y = 4 + i * 3
          k.face([[x, y, 23], [x + 4 * d, y + i - 1, 23], [x, y + .64, 23]], M.bone, 'bone')
        }
      }
    },
    G.fall,
    G.hand,
  )
  const signal = put(
    'signal',
    (k) => {
      for (let i = 0; i < 3; i++) {
        const a = i * .5 + .45
        const q = (r: number, angle: number): [number, number, number] => [-12.9 + r * Math.cos(angle), 9.9 + r * Math.sin(angle), 33]
        k.face([q(1.6, a), q(3.3, a - .09), q(3.3, a + .09)], M.red, 'red')
      }
    },
    G.hand,
    G.return,
  )
  const sparks = put(
    'goal',
    (k) => {
      for (let i = 0; i < 16; i++) {
        const a = Math.PI * 2 * i / 16, r = i % 2 ? 9 : 12
        const ray = (d: number, t: number): [number, number, number] => [5 + Math.cos(a + t) * d, 20 + Math.sin(a + t) * d, 22]
        k.face([ray(5, -.057), ray(r, 0), ray(5, .057)], M.paper, i % 2 ? 'ink' : 'bone')
      }
    },
    G.flag,
    G.play + .004,
  )
  const key = put(
    'play',
    (k) => {
      k.block(6, 9.6, 32.2, 10, 6, .28, M.red)
      k.face([[4.8, 10.65, 32.4], [8.2, 12.6, 32.4], [4.8, 14.55, 32.4]], M.paper, 'bone')
    },
    G.last,
    .908,
  )
  // Frame indices 0..6: working; 7..13: airborne; 14..29: the tester and the builder; 30, 35 and 40 on: the five
  // spectators watching, flinching, cheering; 45..47: hand up, and the two at the end.
  // All use the same sole pivot (614 - -110) / 800 in the printed atlas.
  const bodies = new THREE.Group()
  extra.add(bodies)
  const plane = new THREE.PlaneGeometry(1, 1).translate(0, .405, 0)
  const disc = new THREE.CircleGeometry(1, 24)
  const ink = new THREE.MeshBasicMaterial({ color: 0x0a0a0a })
  let lean = 0
  const bots = Array.from({ length: G.land.length }, () => {
    const cell = { value: new THREE.Vector2() }
    const mesh = new THREE.Mesh(
      plane,
      new THREE.ShaderMaterial({
        uniforms: { atlas: { value: tex }, cell, ghost },
        vertexShader: `varying vec2 v; uniform vec2 cell; void main(){
        v=(cell+vec2(uv.x,1.-uv.y))/vec2(6.,8.);
        v.y=1.-v.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
        fragmentShader: `varying vec2 v; uniform sampler2D atlas; uniform float ghost;
        void main(){
          vec4 c=texture2D(atlas,v);
          float l=dot(c.rgb,vec3(.333));
          float line=fwidth(l)+fwidth(c.a);
          if(c.a<.45)discard;
          gl_FragColor=ghost>.5?vec4(vec3(.05+.9*min(1.,line*2.)),0.):vec4(c.rgb,1.);
        }`,
      }),
    )
    mesh.rotation.y = -Math.PI / 2
    const shadow = new THREE.Mesh(disc, ink)
    shadow.rotation.y = -Math.PI / 2
    bodies.add(mesh, shadow)
    return (frame: number, x: number, y: number, z: number, h: number, tilt: number, weight: number, ground: boolean) => {
      mesh.visible = h > .02
      shadow.visible = mesh.visible && ground
      if (!mesh.visible) return
      cell.value.set(frame % 6, Math.floor(frame / 6))
      mesh.position.set(...toWorld(x, y, z))
      mesh.position.y += .12
      mesh.rotation.set(lean, -Math.PI / 2, tilt, 'YXZ')
      const size = h * 800 / 520
      mesh.scale.set(size * (1 + .08 * weight), size * (1 - .14 * weight), 1)
      shadow.position.set(...toWorld(x, y + .07, z - .1))
      shadow.scale.set(.37 * h, .033 * h, 1)
    }
  })
  // Positions are sole contacts in the local frame of the building site.
  const marks = [
    [-39, 17, 21, 8], // Claude Code, plan
    [-25.5, 8.6, 27, 8], // Codex, controller
    [-15, 17.3, 19, 8], // Antigravity, lamp
    [-28.2, .35, 34, 7.4], // Copilot, roller
    [6, 15.6, 30, 8], // Cursor, hammer
    [-6, 12, 27, 8], // OpenCode, travelling block
    [-2.6, .35, 34, 7.6], // Kimi Code, spanner
  ]
  /** The same on an upright screen: larger, and the two on the ground right in front. */
  const near = marks.map(([x, y, z, h], i) => {
    const [dx, dz] = i === 0 || i === 2 ? [0, 0] : UPRIGHT[[0, 0, 0, 0, 2, 1, 1][i]]
    return [x + dx + (i === 3 ? 4 : i === 6 ? -6 : 0), y, z + dz + (i === 3 ? 7 : i === 6 ? 15 : 0), h * 1.25]
  })
  /** Seats: site x, then which deck. Same order as the drawings: Claude, Antigravity, Copilot, Cursor, Kimi. */
  const crowd = [0, 2, 3, 4, 6]
  const seats = [[-52.5, 0], [-44, 0], [-35.5, 0], [-3, 1], [5.6, 1]]
  /** When each lets go of his work. The hammer strikes once more first. */
  const off = marks.map((_, i) => i === 4 ? G.blows[2] + .0004 : G.test + .0003 + crowd.indexOf(i) * .0003)
  function update(p: number, sink: number, time: number, tall: boolean) {
    extra.visible = p > .77 && p < 1.055
    wall.update(p, sink)
    city.update(p, tall)
    const ease = (a: number, b: number) => smooth(span(p, a, b))
    const impact = (at: number) => Math.sin(span(p, at, at + .004) * Math.PI * 1.5) * (1 - span(p, at, at + .004))
    bodies.visible = p >= .78 && p <= .92
    if (!bodies.visible) return
    bruise.position.y = impact(G.fall)
    sparks.position.y = impact(G.flag)
    crate.position.y = .85 * (1 - ease(.824, .8255)) - 3.01 * ease(.826, .833)
    const push = 1.3 * (1 - ease(G.last, G.flag))
    const shove = ease(G.push, G.fixed)
    const lift = G.lift(p)
    beam.position.y = 26 * (1 - sink) + lift
    // Which block a set belongs to; the spikes lie half way between the first two.
    const at = (g: THREE.Group, i: number) => {
      const [dx, dz] = !tall ? [0, 0] : i === .5 ? HALF : UPRIGHT[i]
      g.position.z = dx
      g.position.x = -dz
    }
    for (const g of [teeth, bruise, signal]) at(g, .5)
    for (const g of [paint]) at(g, 0)
    for (const g of [rail, handle, crate]) at(g, 1)
    for (const g of [cap, flag, sparks, key]) at(g, 2)
    // The chalk line belongs to the wide course.
    if (tall) plan.visible = false
    steps.forEach((step, i) => {
      step.position.y = -20 * (1 - ease(.798 + i * .002, .806 + i * .002))
      at(step, i)
      if (i === 1) step.position.z -= 7.5 * shove
    })
    decks.forEach((d, i) => {
      d.position.y = -(tall ? 22 + HIGH.y : 22) * (1 - ease(.824 + i * .0006, .828 + i * .0006) * (1 - ease(G.play, .911))) + (tall ? HIGH.y : 0)
      d.position.z = tall ? HIGH.x[i] : 0
     })
    key.position.x += push
    flag.position.y = -11 * (1 - ease(.816, .821))
    paint.position.y = -3 * (1 - ease(.809, .819))
    cap.position.y = 1.9 * (1 - ease(.81, .813)) - .8 * ease(.818, .819) - 1.8 * ease(G.blows[2] - .001, G.blows[2])
    handle.position.z -= 7.5 * shove
    for (let i = 0; i < bots.length; i++) {
      let [x, y, z, h] = tall ? near[i] : marks[i], frame = i, turn = 0, ground = true
      const land = G.land[i], start = land - .012, jump = span(p, start, land)
      let squash = impact(land) * 1.6
      if (p < land) {
        const slot = [0, 2, 3, 1, 6, 4, 5][i]
        const show = ease(.781 + slot * .0007, .784 + slot * .0007)
        x = mix(-41 + slot * 8, x, jump)
        y = mix(22.6, y + (i === 0 || i === 2 ? 26 * (1 - sink) : 0), jump) + 33 * jump * (1 - jump)
        z = mix(1, z, jump)
        h = mix(7 * show, h, jump)
        turn = (i % 2 ? 1 : -1) * .34 * Math.sin(jump * Math.PI)
        if (jump > 0) frame = i + 7
        ground = false
      } else if (i === 1) {
        const q = tester(p, time, tall)
        x = q.x
        y = q.y
        z = q.z
        frame = q.frame
        turn = q.turn
        ground = q.ground
        squash += q.weight
      } else if (crowd.includes(i) && p > off[i]) {
        const n = crowd.indexOf(i), [seat, d] = seats[n], sx = seat + (tall ? HIGH.x[d] : 0), t = span(p, off[i], G.seated - (4 - n) * .0003)
        const y0 = y + (i === 0 || i === 2 ? lift + 26 * (1 - sink) : 0)
        x = mix(x, sx, t)
        y = mix(y0, DECKS[d].y + (tall ? HIGH.y : 0), t) + 26 * t * (1 - t)
        z = mix(z, DECKS[d].z + 1.5, t)
        h = mix(h, tall ? 10 : 7.4, t)
        ground = t === 1
        // They breathe on the clock, everything they do comes from p.
        const beat = n * .0004
        const down = p > G.miss - .001 + beat && p < G.hand + beat, up = p > G.safe + beat
        frame = (t < 1 ? 7 + i : down ? 35 + n : up ? 40 + n : 30 + n)
        turn = t < 1 ? .2 * Math.sin(t * Math.PI) * (n % 2 ? 1 : -1) : .025 * Math.sin(time * 1.7 + n * 2)
        squash += impact(G.seated - (4 - n) * .0003) + .8 * impact(G.fall + beat)
        if (up) y += 2.6 * Math.abs(Math.sin(Math.PI * 2 * span(p, G.safe + beat, G.last - .001 + beat))) + 2.6 * Math.abs(Math.sin(Math.PI * 2 * span(p, G.flag + beat, G.play - .001)))
      } else if (i === 5) {
        // The builder climbs down in front of the course, and when the hand goes up he takes hold of the column.
        const down = span(p, .825, .8305), come = ease(G.wait, G.push - .001), back = ease(G.fixed + .0005, G.retry)
        x += (tall ? 3.4 : 8.6) * smooth(down) - (tall ? .5 : 4.7) * come - 7.5 * shove + 7 * back
        y += -11.65 * down * down + 12 * down * (1 - down)
        z += 8.1 * ease(.825, .828)
        // His is the block in the middle: once it holds he stands on it himself.
        const hop = span(p, G.last + .001, G.flag + .0015)
        if (hop > 0) {
          x = mix(x, -14.6 + (tall ? UPRIGHT[1][0] : 0), hop)
          y = mix(y, 12, hop) + 26 * hop * (1 - hop)
          z = mix(z, 28 + (tall ? UPRIGHT[1][1] : 0), hop)
        }
        const walk = come > 0 && come < 1 || back > 0 && back < 1
        if (walk) y += .7 * Math.abs(Math.sin(Math.PI * 3 * (come < 1 ? come : back)))
        frame = p < .825 ? 5 : down < 1 || hop > 0 && hop < 1 ? 29 : p < G.wait || walk ? 24 : p < G.push ? 24 : p < G.fixed ? 23 : p < G.safe ? 24 : 46
        ground = (down === 0 || down === 1) && (hop === 0 || hop === 1)
        if (p >= G.push && p < G.fixed) {
          y += .24 * Math.abs(Math.sin(Math.PI * shove * 3))
          turn = -.09
        }
        squash += impact(.8305) + impact(G.fixed) + impact(G.flag + .0015)
      } else if (i === 0 || i === 2) {
        y += lift + 26 * (1 - sink)
      } else if (i === 4) {
        const hit = G.blows.some((t) => p > t - .0027 && p < t - .0006)
        frame = hit ? 25 : 4
        turn = G.blows.reduce((r, t) => r + .16 * impact(t), 0)
      } else if (i === 3) {
        frame = p < .817 ? 26 : 3
        turn = -.12 * Math.sin(span(p, .807, .824) * Math.PI * 3)
      } else {
        frame = 6
        turn = .1 * Math.sin(span(p, .805, .824) * Math.PI * 4)
      }
      // Work goes on while the picture is held: a sway on the clock, still under reduced motion.
      if (p >= G.land[i] + .004 && p <= G.test && i !== 5) turn += .03 * Math.sin(time * (1.6 + i * .17) + i * 2)
      const leave = span(p, G.play + i * .00038, .914 + i * .00038)
      if (leave > 0) {
        ground = false
        frame = i + 7
        x = mix(x, -42 + 8 * i, leave)
        y = mix(y, 34, leave) + 40 * leave * (1 - leave)
        z = mix(z, 1, leave)
        h *= 1 - smooth(leave)
      }
      // An upright screen looks down on them: there the cut-outs lie back a little, once they are clear of the board.
      lean = tall ? -.3 * jump * (1 - leave) : 0
      bots[i](frame, x, y, z, h, turn, squash, ground)
    }
  }
  return {
    chunks,
    extra,
    textures: [tex, ...wall.textures],
    update,
    xray(on: boolean) {
      ghost.value = +on
    },
  }
}

const HALF = [0, 11]
/** The decks on an upright screen: moved to the middle of the frame and up over the course. */
const HIGH = { x: [14, 1.6], y: 22 }

function tester(p: number, time: number, tall: boolean) {
  const retry = p >= G.return
  const take = retry ? G.retry : G.jump
  const run = span(p, take - (retry ? .0018 : .004), take), arc = span(p, take, retry ? G.safe : G.miss)
  let x = -25.5 + 3.6 * run + 8.4 * arc, y = 8.6 + 3.4 * arc + 18 * arc * (1 - arc), z = 27
  let frame = run === 0 ? 1 : run < 1 ? 14 + Math.floor(7 * run) % 4 : 18
  let turn = 0, ground = arc === 0, weight = 0
  if (!retry && p >= G.miss) {
    const drop = span(p, G.miss, G.fall)
    y -= 9.4 * drop * (.6 + .4 * drop)
    // He touches the side of the block and comes down clear of it, so the hand is seen.
    x -= 2.3 * drop
    z += 3.5 * drop
    turn = -drop * .35
    frame = p < G.fall ? 19 : p < G.hand ? 20 : 45
    // Dazed on the spikes, then the hand; while the picture is held the hand waves a little on the clock.
    if (p >= G.fall) {
      const t = span(p, G.fall, G.hand)
      turn = .2 * Math.sin(t * Math.PI * 4) * (1 - t)
      weight = 1.7 * Math.sin(Math.PI * Math.min(1, t * 4)) * (1 - t)
    }
    if (p >= G.hand) {
      turn = .05 * Math.sin(time * 5)
      y += 1.4 * Math.sin(Math.PI * span(p, G.hand, G.hand + .0018))
    }
  }
  if (retry && p < G.ready) {
    const u = span(p, G.return, G.ready)
    x = mix(-15.8, -25.5, u)
    z = mix(30.5, 27, u)
    y = mix(2.6, 8.6, u) + 23 * u * (1 - u)
    frame = 19
    ground = false
  }
  if (retry && p >= G.ready && p < G.retry) weight = Math.sin(Math.PI * span(p, G.ready, G.ready + .002))
  if (p >= G.safe) {
    // He stands on it. Only then he goes on.
    const run = span(p, G.last - .0016, G.last), u = span(p, G.last, G.flag)
    x = -13.5 + 3 * run + 15.5 * u
    y = 12 + 3.6 * u + 19 * u * (1 - u)
    z = 28
    ground = u === 0 || u === 1
    frame = u === 1 || run === 0 ? 47 : u > 0 ? 18 : 14 + Math.floor(6 * run) % 4
    weight = 1.3 * Math.sin(Math.PI * span(p, G.safe, G.safe + .0016)) + Math.sin(Math.PI * span(p, G.flag, G.flag + .003))
  }
  if (tall) {
    const [A, B, C] = UPRIGHT, last = span(p, G.last, G.flag), drop = retry ? 1 - span(p, G.return, G.ready) : p >= G.miss ? 1 : arc
    const on = p >= G.safe ? [mix(B[0], C[0], last), mix(B[1], C[1], last)]
      : retry && p >= G.ready ? [mix(A[0], B[0], arc), mix(A[1], B[1], arc)]
      : [mix(A[0], HALF[0], drop), mix(A[1], HALF[1], drop)]
    x += on[0]
    z += on[1]
  }
  return { x, y, z, frame, turn, ground, weight }
}
