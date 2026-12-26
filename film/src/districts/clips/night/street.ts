import * as THREE from 'three'
import { env } from '../../../core/kit'
import { rng } from '../../../core/rand'
import cast from './cast.json'
import { cel, geo, squares } from './cel'
import { CURL_GLSL, FLOOR, type Curl } from './curl'
import { FACE } from './wave'

/** The last house of the night; past it the page is white. Metres along the road, like everything here. */
export const EDGE = 1232
/** One drawn plate: two shops, metres. */
export const PLATE = { w: 52.4, h: 29.5, n: env.lite ? 6 : 8, z: 13 }
const PX = PLATE.w / 1672
/** What is behind glass in the two drawings, in their own pixels. */
const GLASS = [[[65, 390, 408, 350], [610, 390, 185, 350], [878, 390, 405, 350], [1427, 390, 183, 350]], [[68, 415, 278, 318], [520, 415, 277, 318], [878, 415, 272, 318], [1322, 415, 285, 318]]]
const UPSTAIRS = [[[140, 150, 110, 125], [372, 150, 116, 125], [606, 150, 116, 125], [955, 150, 113, 125], [1187, 150, 113, 125], [1420, 150, 112, 125]], [[160, 172, 85, 122], [388, 172, 85, 122], [613, 172, 92, 122], [972, 172, 88, 122], [1200, 172, 88, 122], [1428, 172, 88, 122]]]
const plateX = (i: number) => EDGE - (i + 1) * PLATE.w
/** Middle of every lit window upstairs, nearest the morning first: these come loose and are the first notes of the wave. */
export const WINDOWS: [number, number][] = Array.from({ length: PLATE.n }, (_, i) => UPSTAIRS[i % 2].map(([x, y, w, h]): [number, number] => [plateX(i) + (x + w / 2) * PX, (941 - y - h / 2) * PX])).flat()
/** A grid from x0 to x1 and h0 to h1, fine enough to be rolled up. */
function cloth(rows: { x0: number; x1: number; h0: number; h1: number; id: number }[], nx: number, ny: number) {
  const p: number[] = [], v: number[] = [], ix: number[] = []
  for (const { x0, x1, h0, h1, id } of rows) { const o = p.length / 3; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, w = j / ny; p.push(x0 + (x1 - x0) * u, h0 + (h1 - h0) * w, 0); v.push(u, w, id); if (i && j) { const k = o + j * (nx + 1) + i; ix.push(k - nx - 2, k - nx - 1, k, k - nx - 2, k, k - 1) } } }
  return geo({ position: [3, p], aUv: [3, v] }, ix)
}
const vec4s = (n: number[][]) => n.map((v) => `vec4(${v.map((x) => x.toFixed(1)).join(',')})`).join(',')

export function street(curl: Curl, shops: [THREE.Texture, THREE.Texture], sheet: THREE.Texture) {
  const group = new THREE.Group(), T = { value: 0 }, K = { value: 0 }, Z = { value: PLATE.z }, sink = { value: 0 }, him = { value: new THREE.Vector4(-1e4, 0, 0, 0) }
  /** Between these the houses go down into the wave: metres of the flat street. */ const tow = { value: new THREE.Vector2(1082, 1150) }
  const base = { ...curl.u, uT: T, uK: K, uZ: Z, uSink: sink, uTow: tow }
  const add = (m: THREE.Mesh) => { group.add(m); return m }
  // Whatever is carried up to the crest goes under in it, house by house.
  const V = `attribute vec3 aUv; varying vec3 vUv; varying float vH; uniform float uZ, uSink, uT; uniform vec2 uTow; ${CURL_GLSL}
    vec3 stand(float x, float h, float z, float tall) { float s = uSink * smoothstep(uTow.x, uTow.y, x); vec4 L = street(x); vH = h - s * (tall + 3.0); return vec3(L.xy + up(L) * vH, z); }`
  add(cel(cloth(Array.from({ length: PLATE.n }, (_, i) => ({ x0: plateX(i), x1: plateX(i) + PLATE.w, h0: 0, h1: PLATE.h, id: i })), 30, 6),
    { ...base, uA: { value: shops[0] }, uB: { value: shops[1] }, uSheet: { value: sheet }, uHim: him },
    `${V} /*main*/ P = stand(position.x, position.y, uZ, ${PLATE.h}); vUv = aUv;`,
    /* glsl */ `varying vec3 vUv; varying float vH; uniform sampler2D uA, uB, uSheet; uniform float uK; uniform vec4 uHim;
      const vec4 PANE[8] = vec4[8](${vec4s(GLASS.flat())}); const vec4 ROOM[12] = vec4[12](${vec4s(UPSTAIRS.flat())});
      float rnd(float n) { return fract(sin(n * 91.17) * 4371.3); }
      /*main*/ if (vH < 0.0) discard; vec2 uv = vec2(vUv.x, 1.0 - vUv.y), q = uv * vec2(1672.0, 941.0), gx = dFdx(uv), gy = dFdy(uv); bool one = mod(vUv.z, 2.0) < 0.5;
        vec4 t = one ? textureGrad(uA, uv, gx, gy) : textureGrad(uB, uv, gx, gy); a = t.a; c = t.rgb / max(t.a, 0.001);
        int o = one ? 0 : 4;
        for (int i = 0; i < 4; i++) { vec4 r = PANE[o + i]; vec2 w = q - r.xy; if (w.x < 0.0 || w.y < 0.0 || w.x > r.z || w.y > r.w) continue;
          // The companion runs along in the glass, as it sat in the carriage window.
          vec2 m = vec2((q.x * ${PX.toFixed(6)} + ${EDGE.toFixed(1)} - (vUv.z + 1.0) * ${PLATE.w.toFixed(1)} - uHim.x) / uHim.z, (vUv.y * ${PLATE.h.toFixed(1)} - uHim.y) / uHim.w);
          if (m.x > 0.0 && m.x < 1.0 && m.y > 0.0 && m.y < 1.0) { const vec4 R = vec4(${cast.rect.arun.slice(0, 4).map((x) => x.toFixed(1)).join(',')}); const vec2 SZ = vec2(${cast.size.map((x) => x.toFixed(1)).join(',')}); vec4 k = textureGrad(uSheet, (R.xy + vec2(m.x, 1.0 - m.y) * R.zw) / SZ, vec2(0.0005, 0.0), vec2(0.0, 0.0005)); c = mix(c, c * (1.0 - k.a) + k.rgb * 0.94, 0.86 * step(0.5, k.a)); }
          float g = w.x + w.y * 0.6; if (mod(g, 260.0) < 26.0 || abs(mod(g, 260.0) - 40.0) < 4.0) c += vec3(0.05, 0.055, 0.075); }
        // Upstairs the light goes out where the window has already left as a note.
        for (int i = 0; i < 6; i++) { vec4 r = ROOM[(one ? 0 : 6) + i]; vec2 w = q - r.xy; if (w.x > 0.0 && w.y > 0.0 && w.x < r.z && w.y < r.w && uK > 0.08 + 0.35 * rnd(vUv.z * 6.0 + float(i))) c = c.b < 0.55 && c.r > 0.5 ? DEEP : c; }`, 2.12, { clear: true }))
  // The same houses under water: only their lines are left, and the light that still burns in them.
  add(cel(cloth(Array.from({ length: PLATE.n }, (_, i) => ({ x0: plateX(i), x1: plateX(i) + PLATE.w, h0: 0, h1: PLATE.h, id: i })), 40, 6),
    { ...base, uA: { value: shops[0] }, uB: { value: shops[1] } }, `${V} varying float vX; /*main*/ P = stand(position.x, position.y, ${(FACE + 0.22).toFixed(2)}, ${PLATE.h}); vUv = aUv; vX = position.x;`,
    /* glsl */ `varying vec3 vUv; varying float vH, vX; uniform sampler2D uA, uB; uniform float uK; uniform vec2 uTow;
      /*main*/ if (vH > -1.2) discard; vec2 uv = vec2(vUv.x, 1.0 - vUv.y), gx = dFdx(uv), gy = dFdy(uv); vec4 t = mod(vUv.z, 2.0) < 0.5 ? textureGrad(uA, uv, gx, gy) : textureGrad(uB, uv, gx, gy);
        if (uv.y > 0.862) discard; float l = dot(t.rgb, vec3(0.34)), gone = smoothstep(uTow.y + 4.0, uTow.y + 62.0, vX);
        // It dissolves into the clip's dots toward the lip.
        vec2 q = fract(mat2(0.707, 0.707, -0.707, 0.707) * vec2(vX, vH) / 0.95) - 0.5; if (length(q) < gone * 0.75) discard;
        if (l < 0.30 || t.a < 0.5) discard; c = t.b < 0.5 * t.r && l > 0.42 ? mix(NAVY, GOLD, 0.62) : STEEL;`, 2.62))
  // Wet road: the lamps and windows stand in it upside down, broken by the rain.
  add(cel(cloth([{ x0: EDGE - PLATE.n * PLATE.w, x1: EDGE, h0: 0, h1: 1, id: 0 }], 200, 12), { ...base, uMoon: { value: 0 } }, `${V} varying vec2 vR; /*main*/ vec4 L = street(position.x); float z = position.y < 0.2 ? mix(uZ, 23.3, position.y / 0.1667) : position.y < 0.3 ? 23.5 : position.y < 0.7 ? mix(23.5, 44.7, (position.y - 0.25) / 0.4167) : position.y < 0.8 ? 44.9 : mix(44.9, 80.0, (position.y - 0.75) / 0.25);
      // It lies over the kerbs of the other city.
      float on = position.y < 0.2 || position.y > 0.7 ? 0.75 : 0.08; z = max(uZ, min(z, mix(80.0, 46.5, clamp(uSink * 3.0, 0.0, 1.0)))); P = vec3(L.xy + up(L) * on, z); vR = vec2(position.x, P.z); vUv = aUv; vH = 0.0;`,
    /* glsl */ `varying vec2 vR; uniform float uT; float rnd(float n) { return fract(sin(n * 91.17) * 4371.3); }
      /*main*/ c = NAVY; float tick = floor(uT * 6.0) * 0.9, z = vR.y + 0.4 * sin(vR.x * 1.7), cell = floor(vR.x / 6.2), sd = rnd(cell * 1.7), wob = 0.55 * sin(z * 1.15 + sd * 20.0 + tick) + 0.3 * sin(z * 2.9 + sd * 50.0 - tick), at = (fract(vR.x / 6.2) - 0.5) * 6.2 + wob;
        float wide = (0.45 + 1.1 * rnd(cell + 9.0)) * (0.62 + 0.5 * sin(z * 0.9 + sd * 33.0)), far = 24.0 + 34.0 * rnd(cell + 4.0);
        if (sd > 0.34 && abs(at) < wide * smoothstep(far, far - 14.0, z) && fract(z * 0.21 + sd * 7.0) > 0.17) c = sd > 0.8 ? STEEL : GOLD * 0.96;
        // Puddles: flat rings with a gold floor.
        vec2 k = vec2(floor(vR.x / 15.0), floor(vR.y / 9.0)); float s = rnd(k.x * 3.1 + k.y * 7.7); if (s > 0.42 && vR.y > 24.0) { vec2 o = (fract(vec2(vR.x / 15.0, vR.y / 9.0)) - 0.5) * vec2(15.0, 9.0); float r = length(o * vec2(1.0, 2.2)) / (3.4 + 3.0 * fract(s * 9.0)), beat = fract(uT * 0.7 + s * 5.0); if (r < 1.0) c = s > 0.8 ? GOLD : BLUE; if (abs(r - 1.0) < 0.045 || (r < 0.96 && abs(r - beat) < 0.035)) c = BONE; }`, 2.05))
  // The far ground takes its border from the sky above it, or it would run to the horizon as a spike.
  const far = { uEye: { value: new THREE.Vector3() }, uDawn: { value: 0 } }
  add(cel(geo({ position: [3, [-2500, 0.3, 9, 4500, 0.3, 9, 4500, 0.3, -900, -2500, 0.3, -900]] }, [0, 1, 2, 0, 2, 3]), far, 'varying vec3 vP; /*main*/ P = position; vP = P;',
    'varying vec3 vP; uniform vec3 uEye; uniform float uDawn; /*main*/ float x = uEye.x + (vP.x - uEye.x) * (uEye.z + 8.0) / (uEye.z - vP.z); c = x < uDawn ? vec3(0.066, 0.094, 0.24) : vec3(0.9255, 0.898, 0.8235);', 2.01))
  // Lamps and trees, cut out of the same sheet.
  { const p: number[] = [], v: number[] = [], ix: number[] = []
    const put = (id: 'lamp' | 'tree', x: number, h: number, z: number) => { const [a, b, w, t, fx, fy] = cast.rect[id], k = h / fy, n = 7; for (let j = 0; j <= n; j++) for (const i of [0, 1]) { const q = p.length / 3; p.push(x + (i * w - fx) * k, (fy - t * (1 - j / n)) * k, z); v.push((a + i * w) / cast.size[0], (b + t * (1 - j / n)) / cast.size[1], 0); if (i && j) ix.push(q - 3, q - 2, q, q - 3, q, q - 1) } }
    for (let i = 0; i < PLATE.n; i++) { put('lamp', plateX(i) + 3, 21, 8); if (i % 2) put('tree', plateX(i) + PLATE.w * 0.5, 22, 6) }
    // The near kerb: these fly past the lens.
    for (let i = 0; i < PLATE.n - 2; i++) put('lamp', plateX(i) + 21, 22, 40)
    add(cel(geo({ position: [3, p], aUv: [3, v] }, ix), { ...base, uSheet: { value: sheet } }, `${V} /*main*/ P = stand(position.x, position.y, uZ + position.z, 22.0); if (position.z > 30.0) vH -= 60.0 * uSink; vUv = aUv;`, 'varying vec3 vUv; varying float vH; uniform sampler2D uSheet; /*main*/ if (vH < -0.6) discard; vec4 t = texture2D(uSheet, vUv.xy); a = t.a; c = t.rgb / max(t.a, 0.001);', 2.14, { clear: true })) }
  // Behind the shops the rest of the town, on the swell that comes after the first.
  { const r = rng(4704), p: number[] = [], v: number[] = [], w: number[] = [], ix: number[] = []
    for (const [z, h0, h1, n] of [[-60, 44, 74, 26], [-30, 32, 52, 30]]) for (let i = 0, x = EDGE - 8; i < n; i++) { const b = r.r(11, 21), h = r.r(h0, h1); x -= b; for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) { const q = p.length / 3; p.push(x + k * b, j * h, z); v.push(k * b, j * h - h, r.chance(0.5) ? 1 : 0); w.push(z < -40 ? 1 : 0, i); if (j && k) ix.push(q - 3, q - 2, q, q - 3, q, q - 1) } }
    add(cel(geo({ position: [3, p], aUv: [3, v], aRow: [2, w] }, ix), base, `${V} attribute vec2 aRow; varying vec2 vRow; /*main*/ vec4 L = street(position.x); vH = position.y - 80.0 * smoothstep(uTow.x - 4.0, uTow.x + 30.0, position.x) * min(1.0, uSink * 3.0); P = vec3(L.xy + up(L) * vH, position.z); vUv = aUv; vRow = aRow;`,
      `varying vec3 vUv; varying vec2 vRow; varying float vH; float rnd(float n) { return fract(sin(n * 91.17) * 4371.3); }
      /*main*/ if (vH < 0.0) discard; c = vRow.x > 0.5 ? BLUE : NAVY; vec2 q = vec2(vUv.x / 2.6, -vUv.y / 3.6), i = floor(q), f = fract(q); if (i.y > 0.0 && f.x > 0.3 && f.x < 0.72 && f.y > 0.3 && f.y < 0.7 && rnd(i.x * 7.0 + i.y * 31.0 + vRow.y * 13.0) > 0.62) c = vRow.x > 0.5 && rnd(i.x * 3.0 + i.y * 17.0 + vRow.y) < 0.62 ? STEEL : GOLD; if (-vUv.y < 0.35) c = STEEL;`, 2.02)) }
  return { group, time: T, k: K, z: Z, sink, tow, him, far }
}

/** The disc over the roofs: full moon of the night, and the sun of the page after it. */
export const moon = () => cel(new THREE.PlaneGeometry(2, 2), {}, 'varying vec2 vD; /*main*/ P = position; vD = position.xy;', /* glsl */ `varying vec2 vD;
  /*main*/ float e = fwidth(vD.x); a = 1.0 - smoothstep(1.0 - 2.0 * e, 1.0 - e, length(vD)); c = GOLD; const vec3 M[6] = vec3[6](vec3(0.62, 0.30, 0.15), vec3(-0.30, 0.66, 0.13), vec3(0.18, 0.74, 0.08), vec3(-0.68, -0.12, 0.10), vec3(0.74, -0.16, 0.08), vec3(0.42, 0.62, 0.06));
    for (int i = 0; i < 6; i++) if (length(vD - M[i].xy) < M[i].z) c = RUST * 1.04; if (length(vD - vec2(-0.26, 0.2)) > 1.1 && mod(floor(vD.x * 34.0) + floor(vD.y * 34.0), 2.0) < 0.5) c = RUST * 1.04;`, 1.9, { clear: true })

/** Rain in front of everything, only where it is night. */
export function rain() {
  const r = rng(158), n = env.lite ? 90 : 190, a: number[] = []
  for (let i = 0; i < n; i++) a.push(r(), r(), r(), r())
  const u = { uT: { value: 0 }, uAt: { value: new THREE.Vector3() }, uSpan: { value: new THREE.Vector2(90, 60) }, uEye: { value: new THREE.Vector3() }, uEnd: { value: EDGE }, uOn: { value: 0 } }
  return { u, mesh: cel(squares({ aA: [4, a] }, n), u, /* glsl */ `attribute vec4 aA; uniform float uT, uEnd, uOn; uniform vec3 uAt, uEye; uniform vec2 uSpan;
    /*main*/ float fall = fract(aA.y - uT * (1.5 + 0.7 * aA.w)), z = mix(-46.0, 14.0, aA.z), L = (2.0 + 2.6 * aA.w) * uSpan.y / 60.0;
      // World-fixed across, so the street runs through the rain and does not carry it along.
      float x = uAt.x + (fract(aA.x - uAt.x / uSpan.x) - 0.5) * uSpan.x - fall * 5.0, y = fall * uSpan.y - 2.0;
      vec2 d = normalize(vec2(-0.16, 1.0)); vec3 M = vec3(x, y, uAt.z + z); P = vec3(vec2(x, y) + d * position.y * L + vec2(d.y, -d.x) * position.x * 0.055 * uSpan.y / 60.0, uAt.z + z); if (aA.w > uOn || uEye.x + (M.x - uEye.x) * (uEye.z + 8.0) / (uEye.z - M.z) > uEnd) P = vec3(0.0, -1e4, 0.0);`, '/*main*/ c = BONE; a = 0.72;', 5.2, { clear: true }) }
}
/** Three cracks right across the picture, one on each hard beat of the run. */
export function cracks() {
  const r = rng(4732), p: number[] = [], v: number[] = [], ix: number[] = []
  const strip = (pts: [number, number][], born: number, from: number, w: number) => { let at = from; pts.forEach(([x, y], i) => { const q = pts[Math.max(0, i - 1)], z = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(z[0] - q[0], z[1] - q[1]) || 1; if (i) at += Math.hypot(x - q[0], y - q[1]); for (const k of [-1, 1]) { p.push(x, y, 0); v.push((-(z[1] - q[1]) / l) * k * w, ((z[0] - q[0]) / l) * k * w, at, born) } const n = p.length / 3; if (i) ix.push(n - 4, n - 3, n - 2, n - 3, n - 1, n - 2) }) }
  const jag = (a: [number, number], b: [number, number], n: number, amp: number) => Array.from({ length: n + 1 }, (_, i): [number, number] => [a[0] + ((b[0] - a[0]) * i) / n + (i % n ? r.r(-amp, amp) : 0), a[1] + ((b[1] - a[1]) * i) / n + (i % n ? r.r(-amp, amp) : 0)])
  for (const [k, [a, b]] of ([[[-0.42, 1.05], [-0.88, -1.05]], [[0.78, 1.05], [0.42, -1.05]], [[-1.05, -0.86], [1.05, -0.6]]] as [[number, number], [number, number]][]).entries()) {
    const main = jag(a, b, 17, 0.03); strip(main, k, 0, 1)
    for (const i of [4, 8, 12]) { const s = i % 8 ? 1 : -1; strip(jag(main[i], [main[i][0] + s * r.r(0.12, 0.2), main[i][1] - r.r(0.05, 0.22)], 5, 0.02), k, i * 0.12, 0.5) }
  }
  const u = { uOn: { value: new THREE.Vector3() }, uEnd: { value: 2 }, uPx: { value: new THREE.Vector2(0.003, 0.004) } }
  const make = (shift: number, ink: string, order: number) => cel(geo({ position: [3, p], aV: [4, v] }, ix), u, `attribute vec4 aV; varying vec2 vC; uniform vec3 uOn; uniform vec2 uPx; /*main*/ float on = aV.w < 0.5 ? uOn.x : aV.w < 1.5 ? uOn.y : uOn.z; P = vec3(position.xy + aV.xy * uPx + ${shift.toFixed(1)} * vec2(1.0, -1.0) * uPx, 0.0); vC = vec2(on * 2.7 - aV.z, P.x); gl_Position = vec4(P.xy, 0.0, 1.0);`,
    `varying vec2 vC; uniform float uEnd; /*main*/ if (vC.x < 0.0 || vC.y > uEnd) discard; c = ${ink};`, order, { screen: true, test: false })
  const g = new THREE.Group(); g.add(make(1.4, 'GOLD', 5.3), make(0.7, 'DEEP', 5.31), make(0, 'BONE', 5.32))
  return { u, group: g }
}
/** What a bare foot throws up out of a puddle of light. Placed by the way he has run, never by a clock. */
export function splashes(at: number[], z: number) {
  const r = rng(160), a: number[] = [], b: number[] = [], per = env.lite ? 20 : 34
  for (const x of at) for (let i = 0; i < per; i++) { const ring = i > per - 5; a.push(x + r.r(-0.5, 0.5), ring ? 0 : r.r(-1, 1.5), ring ? i - per + 5 : r.r(0.55, 1), r()); b.push(ring ? 1 : 0, r.r(0.07, 0.26)) }
  const u = { uX: { value: 0 }, uZ: { value: z } }
  return { u, mesh: cel(squares({ aA: [4, a], aB: [2, b] }, at.length * per), u, /* glsl */ `attribute vec4 aA; attribute vec2 aB; varying vec4 vD; uniform float uX, uZ;
    /*main*/ float t = (uX - aA.x) / 17.0; vD = vec4(position.xy, aB.x, aA.w);
      if (t <= 0.0 || t >= 1.0) P = vec3(0.0, -1e4, 0.0);
      else if (aB.x > 0.5) { float R = (1.5 + aA.z * 1.6) * (0.35 + 1.5 * t); P = vec3(aA.x + position.x * R, ${(FLOOR + 0.2).toFixed(2)}, uZ + 1.0 + position.y * R * 0.7); }
      else { vec2 v = vec2(aA.y * 7.5, 9.5 * aA.z), q = v * t * 1.5 - vec2(0.0, 13.0 * t * t * 1.5), d = normalize(v - vec2(0.0, 26.0 * t) + vec2(0.001)); float s = aB.y * (1.0 - 0.6 * t); vec2 k = d * position.y * s * 2.1 + vec2(-d.y, d.x) * position.x * s; P = vec3(aA.x + q.x + k.x, max(${(FLOOR + 0.1).toFixed(2)}, ${(FLOOR + 0.3).toFixed(2)} + q.y + k.y), uZ + 1.2); }`,
    `varying vec4 vD; /*main*/ float r = length(vD.xy); if (vD.z > 0.5 ? abs(r - 0.93) > 0.07 : r > 1.0) discard; c = vD.w > 0.36 ? GOLD : BONE;`, 5.02) }
}
