import * as THREE from 'three'
import { env } from '../../../core/kit'
import { rng } from '../../../core/rand'
import { cel, geo, squares } from './cel'
import { CURL_GLSL, FLOOR, S, type Curl } from './curl'

/** Where the cut face of the wave stands across the street, and how far behind it the next sheets of it hang. */
export const FACE = 47
const V = 'uniform float uZ, uT;' + CURL_GLSL

/** The cut through the wave: under the crest down to the ground, the lip from its root to its tip, and the foot. */
function body() {
  const s: number[] = [], low: number[] = [], ix: number[] = [], floor = -9
  // Two rows of points and the strip between them. A point is a place on the line, or straight under one.
  const strip = (a: number[], b: number[], under: boolean) => a.forEach((q, i) => {
    const n = s.length; s.push(q, b[i]); low.push(0, under ? 1 : 0)
    if (i) ix.push(n - 2, n - 1, n, n - 1, n + 1, n)
  })
  const run = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
  const back = run(0, S.top, 60), lip = run(S.top, S.tip, 56), under = run(S.deep, S.tip, 56), foot = run(S.deep, S.end, 60)
  strip(back, back, true); strip(lip, under, false); strip(foot, foot, true); strip([S.top, S.deep], [S.top, S.deep], true)
  const p = s.flatMap((q, i) => [q, low[i] * floor, 0])
  return geo({ position: [3, p] }, ix)
}
/** Lines that run along inside it: broad dark ones, and thin broken ones that show which way the water goes. */
function flow() {
  const p: number[] = [], w: number[] = [], ix: number[] = []
  const band = (s0: number, s1: number, depth: number, wide: number, kind: number, seed: number) => {
    const n = Math.round(Math.abs(s1 - s0) / 1.6)
    for (let i = 0; i <= n; i++) { const q = p.length / 3, s = s0 + ((s1 - s0) * i) / n, e = Math.min(1, i / 9, (n - i) / 9); for (const k of [-1, 1]) { p.push(s, depth, k * wide * (kind ? 1 : e)); w.push(kind, seed) } if (i) ix.push(q - 2, q - 1, q, q - 1, q + 1, q) }
  }
  for (let k = 1; k <= 7; k++) { band(0, S.apex - 6 + (k > 4 ? -10 : 4), 0.15 * k + 0.03 * Math.sin(k * 1.7), 0.02 + 0.011 * ((k * 7) % 3), 0, k); band(0, S.apex - 8, 0.15 * k + 0.075, 0.0042, 1, k + 10) }
  for (let k = 1; k <= 4; k++) { band(S.crest, S.tip - 6, 0.052 * k, k % 2 ? 0.0036 : 0.009, k % 2, k + 20); band(S.tip + 10, S.end - 14, 0.058 * k, k % 2 ? 0.0036 : 0.01, k % 2, k + 30) }
  return geo({ position: [3, p], aKind: [2, w] }, ix)
}
/** Round heads of foam and drops of ink: `edge` is a corner on the rim of one, 0 its middle. */
function drops(list: number[][]) {
  const p: number[] = [], c: number[] = [], ix: number[] = [], m = env.lite ? 7 : 9
  for (const [s, d, r, seed, kind] of list) { const n = p.length / 3; for (let i = 0; i <= m; i++) { p.push(s, d, r); const a = (i / m) * 6.2832 + seed * 6; c.push(i ? Math.cos(a) : 0, i ? Math.sin(a) : 0, seed, kind); if (i) ix.push(n, n + i, n + (i % m) + 1) } }
  return geo({ position: [3, p], aRim: [4, c] }, ix)
}
const DROP = /* glsl */ `attribute vec4 aRim; ${V} uniform float uK;
  /*main*/ float tick = floor(uT * 8.0 + aRim.z * 7.0) / 8.0, s = position.x, d = position.y, grow = 1.0 + 0.16 * sin(tick * 1.6 + aRim.z * 40.0);
    // Kind 1 goes with the water, over the crest and down the lip.
    if (aRim.w > 0.5 && aRim.w < 1.5) { float f = fract(aRim.z * 7.3 + uT * (0.045 + 0.05 * rnd(aRim.z))); s = mix(${S.crest - 60}.0, ${S.tip}.0, f); d *= 1.0 - 0.8 * smoothstep(0.55, 1.0, f); grow *= sin(3.1416 * f); }
    grow *= smoothstep(aRim.z * 0.7, aRim.z * 0.7 + 0.3, uK);
    vec4 L = line(s); vec2 at = L.xy + up(L) * d * uR;
    // Every other drop of ink is on its way down.
    if (aRim.w > 1.5 && aRim.z < 0.6) { float f = fract(aRim.z * 13.7 + tick * (0.10 + 0.12 * rnd(aRim.z + 2.0))); at += vec2(0.12 * f, 0.05 * f - 0.42 * f * f) * uR; grow *= min(1.0, 4.0 * f) * min(1.0, 5.0 * (1.0 - f)); }
    at += aRim.xy * position.z * uR * grow;`

export function wave(curl: Curl) {
  const time = { value: 0 }, k = { value: 0 }, group = new THREE.Group()
  const sheet = (z: number) => ({ ...curl.u, uT: time, uK: k, uZ: { value: z } })
  const add = (m: THREE.Mesh) => { group.add(m); return m }
  const cut = body()
  // Two more sheets of the same water behind the first: through the hollow one looks into a barrel, not at a hole.
  for (const [i, z] of [FACE - 34, FACE - 17].entries()) {
    const u = { ...sheet(z), uTone: { value: i } }
    add(cel(cut, u, `${V} varying vec3 vP; /*main*/ vec4 L = line(position.x); P = vec3(L.xy, uZ); if (position.y < 0.0) P.y = position.y; vP = P;`,
      `uniform float uTone, uR; varying vec3 vP; /*main*/ vec2 q = fract(mat2(0.707, 0.707, -0.707, 0.707) * vP.xy / (uR * 0.034)) - 0.5; c = uTone < 0.5 ? STEEL : BLUE; if (length(q) < (uTone < 0.5 ? 0.30 : 0.17)) c = uTone < 0.5 ? BLUE : STEEL;`, 2.2 + i * 0.1))
  }
  add(cel(cut, sheet(FACE), `${V} /*main*/ vec4 L = line(position.x); P = vec3(L.xy, uZ); if (position.y < 0.0) P.y = position.y;`, '/*main*/ c = NAVY;', 2.5))
  add(cel(flow(), sheet(FACE + 0.15), /* glsl */ `attribute vec2 aKind; varying vec3 vD; ${V}
    /*main*/ vec4 L = line(position.x); vec2 n = up(L); float lip = smoothstep(${S.apex}.0, ${S.tip}.0, position.x) * (1.0 - smoothstep(${S.tip}.0, ${S.deep}.0, position.x)), d = position.y * (1.0 - 0.72 * lip);
      d += 0.018 * sin(L.w / uR * 2.1 + aKind.y * 1.9 - uT * 0.7) * (1.0 - lip);
      P = vec3(L.xy - n * (d * uR) + n * position.z * uR, uZ + aKind.x * 0.1); vD = vec3(L.w / uR, aKind);`,
    /* glsl */ `varying vec3 vD; uniform float uT; /*main*/ c = DEEP;
      if (vD.y > 0.5) { float q = vD.x / (0.34 + 0.07 * mod(vD.z, 3.0)) - uT * (0.22 + 0.03 * mod(vD.z, 4.0)) + vD.z * 0.37, i = floor(q); q = fract(q); if (q > 0.34 + 0.4 * fract(i * 0.618 + vD.z * 0.31) && !(q > 0.84 && q < 0.92)) discard; c = mix(NAVY, BONE, 0.72); }`, 2.6))
  // Dots thin out from the crest into the body: the clip's halftone.
  { const p: number[] = [], ix: number[] = []; for (let i = 0, s: number = S.crest - 40; s <= S.tip; s += 1.5, i++) { p.push(s, 0, 0, s, 1, 0); if (i) ix.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2) }
    add(cel(geo({ position: [3, p] }, ix), sheet(FACE + 0.2), `varying vec2 vD; ${V} /*main*/ vec4 L = line(position.x); float lip = smoothstep(${S.apex}.0, ${S.tip}.0, position.x); P = vec3(L.xy - up(L) * position.y * uR * 0.27 * (1.0 - 0.6 * lip), uZ); vD = vec2(L.w / uR, position.y);`,
      'varying vec2 vD; /*main*/ vec2 q = vec2(vD.x / 0.024, vD.y * 11.0); q.x += 0.5 * mod(floor(q.y), 2.0); float r = 0.40 * (1.0 - (floor(q.y) + 0.5) / 11.0); if (length(fract(q) - 0.5) > r) discard; c = STEEL;', 2.65)) }
  // The water that already lies on the road in front of it.
  { const p: number[] = [], ix: number[] = []; for (let i = 0; i <= 40; i++) { p.push(0, i / 40, 0, 1, i / 40, 0); if (i) ix.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2) }
    add(cel(geo({ position: [3, p] }, ix), sheet(FACE), `varying vec3 vP; ${V} float shore(float z) { return line(${S.foot + 24}.0).x + 2.2 * sin(z * 0.31 + uT * 0.4) + 1.3 * sin(z * 0.83 - uT * 0.3) - 0.10 * z; } /*main*/ float z = position.y * 90.0, e = shore(z); P = vec3(mix(line(0.0).x, e, position.x), ${(FLOOR + 0.12).toFixed(2)}, uZ + z); vP = vec3(P.x, z, e);`,
      'varying vec3 vP; /*main*/ c = NAVY; float d = vP.z - vP.x, h = 1.3 + 0.5 * sin(vP.y * 1.9) + 0.4 * sin(vP.y * 4.3 + 1.0); if (d < h) c = WHITE; else if (abs(d - h - 1.6) < 0.18 || (abs(fract(vP.y / 7.0 + 0.2 * sin(vP.x * 0.09)) - 0.5) < 0.025 && fract(vP.x / 23.0 + floor(vP.y / 7.0) * 0.37) < 0.6)) c = BLUE;', 2.48)) }
  const r = rng(4900), foam: number[][] = [], ink: number[][] = [], n = env.lite ? 0.55 : 1
  const clump = (s: number, d: number, size: number, kind = 0) => { foam.push([s, d, size, r(), kind]); for (let q = 0; q < 3; q++) foam.push([s + r.r(-1, 1) * 1.6, d + r.r(-1, 1) * size * 1.5, size * r.r(0.25, 0.65), r(), kind]) }
  for (let i = 0; i < 430 * n; i++) clump(S.crest - 30 + (S.tip - S.crest + 34) * r() ** 0.8, 0.012 - 0.115 * r() ** 2.4, 0.004 + 0.027 * r() ** 2.3)
  for (let i = 0; i < 150 * n; i++) clump(S.foot - 6 + (S.end - S.foot + 4) * r(), 0.014 - 0.12 * r() ** 2, 0.005 + 0.024 * r() ** 2.2)
  for (let i = 0; i < 90 * n; i++) clump(0, -0.06 - 0.5 * r(), 0.003 + 0.009 * r() ** 2, 1)
  add(cel(drops(foam), sheet(FACE + 0.4), `${DROP} P = vec3(at, uZ + aRim.z * 0.2);`, '/*main*/ c = WHITE;', 2.7))
  for (let i = 0; i < 330 * n; i++) { const d = r() ** 0.8; ink.push([S.tip - 16 + (S.foot - S.tip + 18) * r(), 0.03 + 0.62 * d, 0.003 + 0.019 * (1 - d) * r(), r(), 2]) }
  // Off the back of the crest the wind takes some of it.
  for (let i = 0; i < 150 * n; i++) ink.push([S.crest + (S.tip - S.crest) * r(), 0.02 + 0.2 * r() ** 2.5, 0.003 + 0.013 * r() ** 2, r(), 2])
  add(cel(drops(ink), sheet(FACE - 0.4), `${DROP} P = vec3(at, uZ - aRim.z * 0.3);`, '/*main*/ c = NAVY;', 2.45))
  return { group, time, k }
}

/** The notes. First they are lit windows and what tears off his shirt; then everything he ever wrote rides the crest. */
export function notes(curl: Curl, windows: [number, number][]) {
  const r = rng(1642), n = env.lite ? 230 : 480, a: number[] = [], b: number[] = [], h: number[] = []
  for (let i = 0; i < n; i++) {
    const near = i % 40 === 7, air = !near && i % 5 === 1
    // seed, way along the line, height over it, size
    a.push(r(), r(), air ? r.r(0.04, 0.62) : -0.42 + 0.62 * r() ** 0.75, near ? r.r(0.05, 0.10) : 0.021 + 0.040 * r() ** 1.8)
    b.push(near ? r.r(48, 66) : air ? r.r(6, 70) : FACE + r.r(1, 9), r.r(0.7, 1.8), r.r(-1, 1), air ? 1 : near ? 2 : 0)
    const w = windows[i % windows.length]; h.push(w[0] + (i < windows.length ? 0 : r.r(-3, 3)), i < windows.length ? w[1] : r.r(-4, 14))
  }
  const u = { ...curl.u, uT: { value: 0 }, uK: { value: 0 }, uZ: { value: 14 }, uArc: { value: new THREE.Vector2() }, uFree: { value: new THREE.Vector3(0, -1e4, 1) }, uWords: { value: new THREE.Vector4(0, -1e4, 1, 1) } }
  return { u, mesh: cel(squares({ aA: [4, a], aB: [4, b], aHome: [2, h] }, n), u, /* glsl */ `attribute vec4 aA, aB; attribute vec2 aHome; varying vec4 vN; uniform float uK, uT, uZ; uniform vec2 uArc; uniform vec3 uFree; uniform vec4 uWords; ${CURL_GLSL}
    vec2 apart(vec2 q, vec3 o) { vec2 d = q - o.xy; float l = max(length(d), 0.01); return l < o.z * 1.6 ? o.xy + d / l * (o.z + 0.375 * l) : q; }
    /*main*/ float on = clamp((uK - aA.x * 0.62) / 0.38, 0.0, 1.0), e = on * on * (3.0 - 2.0 * on);
      float f = fract(aA.y + uT * 0.0125 * aB.y), way = mix(uArc.x, uArc.y, f);
      vec4 L = street(way); float bob = 0.022 * sin(uT * 1.3 + aA.x * 40.0) + 0.016 * sin(uT * 0.77 * aB.y + aA.y * 30.0), lip = smoothstep(0.55, 1.0, f);
      vec2 q = L.xy + up(L) * (aA.z * (aA.z < 0.0 ? 1.0 - 0.6 * lip : 1.0) + bob) * uR;
      // Some have sunk and go slowly along in the dark of it.
      if (aB.w > 1.5) q = vec2(line(100.0).x, 0.0) + vec2(mix(-2.3, 0.0, f), 0.12 + 0.95 * aA.x + 0.05 * sin(uT * 0.4 + aA.y * 30.0)) * uR;
      else if (aB.w > 0.5) q += vec2(0.55 * lip, 0.1 * sin(uT * 0.5 + aA.x * 50.0)) * uR;
      vec4 H = street(aHome.x); vec2 home = H.xy + up(H) * aHome.y;
      vec3 at = vec3(mix(home, q, e) + vec2(0.0, 0.35 * uR * sin(on * 3.1416) * aA.x), mix(uZ + 0.4, aB.x, e));
      float ends = smoothstep(0.0, 0.05, f) * (1.0 - smoothstep(0.95, 1.0, f)), size = aA.w * uR * mix(1.0, ends, e) * step(0.001, on);
      // They leave room for the one they carry, and keep off the words.
      if (aB.x > ${FACE - 12}.0) at.xy = mix(at.xy, apart(at.xy, uFree), e); vec2 w = abs(at.xy - uWords.xy) / uWords.zw; size *= smoothstep(0.92, 1.12, max(w.x, w.y));
      float tick = floor(uT * 8.0 + aA.x * 8.0) / 8.0, turn = aB.z * 3.0 + tick * aB.z * 0.55 + on * 5.0 * aB.z, flip = cos(tick * 0.6 * aB.y + aA.y * 20.0) + 0.45;
      vec2 c = position.xy * vec2(sign(flip) * clamp(abs(flip), 0.34, 1.0), 1.0) * size; float C = cos(turn), Sn = sin(turn);
      P = at + vec3(C * c.x - Sn * c.y, Sn * c.x + C * c.y, 0.0); vN = vec4(position.xy, aA.x, flip);`, PAPER, 5.05, { clear: true }) }
}
/** What the wind takes off him while he runs: placed by the way he has made since it tore. */
export function torn(from: number, to: number, z: number) {
  const r = rng(77), n = env.lite ? 26 : 44, a: number[] = [], b: number[] = []
  for (let i = 0; i < n; i++) { a.push(from + ((to - from) * (i + r())) / n, r(), r(), r()); b.push(r.r(0.5, 1), r.r(-1, 1)) }
  const u = { uX: { value: 0 }, uT: { value: 0 } }
  return { u, mesh: cel(squares({ aA: [4, a], aB: [2, b] }, n), u, /* glsl */ `attribute vec4 aA; attribute vec2 aB; varying vec4 vN; uniform float uX, uT;
    /*main*/ float s = uX - aA.x, t = s / 13.0, grow = step(0.0, s) * smoothstep(0.0, 0.12, t);
      // It hangs in the air where it left him, sails up and tumbles; the street leaves it behind.
      vec3 at = vec3(aA.x - 2.2 - 3.5 * aA.y * min(t, 1.5) + 0.7 * sin(t * 4.0 + aA.z * 9.0), 6.6 + 1.8 * aA.z + (3.0 + 7.0 * aA.w) * (1.0 - exp(-t * 0.8)) + 0.5 * sin(t * 6.0 + aA.y * 7.0), ${z.toFixed(1)} + mix(-6.0, 9.0, aA.y) * min(1.0, t));
      float tick = floor(s / 2.2) + floor(uT * 5.0 + aA.y * 5.0) * 0.4, turn = aB.y * (2.0 + tick * 0.9), flip = cos(tick * 1.1 * aB.x + aA.z * 9.0) + 0.3; vec2 c = position.xy * vec2(sign(flip) * clamp(abs(flip), 0.3, 1.0), 1.0) * 0.62 * aB.x * grow;
      P = at + vec3(cos(turn) * c.x - sin(turn) * c.y, sin(turn) * c.x + cos(turn) * c.y, 0.0); vN = vec4(position.xy, aA.y, flip);`, PAPER, 5.06, { clear: true }) }
}
/** One sticky note in its own square, -1..1: a stuck edge, a strip of tape, three lines nobody can read. */
export const PAPER = /* glsl */ `varying vec4 vN;
  /*main*/ vec2 q = vN.xy, e = fwidth(q) * 0.75; vec2 box = abs(q) - vec2(0.90, 0.86) - 0.02 * sin(q.yx * 5.0 + vN.z * 40.0);
    a = 1.0 - smoothstep(-1.0, 1.0, max(box.x / e.x, box.y / e.y)); c = vN.w > 0.0 ? GOLD : vec3(0.895, 0.715, 0.215);
    if (max(box.x / e.x, box.y / e.y) > -1.5) c = NAVY; else if (vN.w > 0.0 && q.y > 0.56) c = vec3(0.905, 0.715, 0.190);
    float row = (q.y + 0.52) / 0.36, k = floor(row); row = abs(fract(row) - 0.5 + 0.16 * sin(q.x * (8.0 + 4.0 * k) + vN.z * 30.0));
    if (vN.w > 0.0 && k >= 0.0 && k < 3.0 && row < 0.13 && abs(q.x + 0.1 * k) < 0.62 - 0.16 * mod(k + floor(vN.z * 9.0), 3.0)) c = NAVY;
    vec2 t = abs(q - vec2(0.0, 0.88)) - vec2(0.13, 0.12); if (max(t.x / e.x, t.y / e.y) < 0.0) { c = WHITE; a = 1.0; }`
