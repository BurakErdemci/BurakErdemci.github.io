import * as THREE from 'three'
import cast from './cast.json'
import { cel, geo } from './cel'

const NOTES = 14, h1 = (n: number) => { const x = Math.sin(n * 91.17) * 4371.3; return x - Math.floor(x) }
const [rx, ry, rw, rh] = cast.rect.swept
/** The wave over the lens. `uOver`: 0..1 it comes down, 1..2 one is under it, 2..3 it runs out and leaves the page white. */
export function water(sheet: THREE.Texture) {
  const u = { uOver: { value: 0 }, uT: { value: 0 }, uAsp: { value: 1.6 }, uSheet: { value: sheet }, /** Notes under water: middle, then the unit vector of their turn over their size; worked out once a frame, not in every pixel. */ uNote: { value: Array.from({ length: NOTES }, () => new THREE.Vector4()) } }
  const mesh = cel(geo({ position: [3, [-1, -1, 0, 3, -1, 0, -1, 3, 0]] }, [0, 1, 2]), u, 'varying vec2 vQ; uniform float uAsp; /*main*/ P = position; vQ = position.xy * vec2(uAsp, 1.0) * 0.5; gl_Position = vec4(P.xy, 0.0, 1.0);', /* glsl */ `
    varying vec2 vQ; uniform float uOver, uT, uAsp; uniform sampler2D uSheet; uniform vec4 uNote[${NOTES}];
    float h1(float n) { return fract(sin(n * 91.17) * 4371.3); } float h2(vec2 p) { return h1(p.x * 1.37 + p.y * 57.1); }
    float n1(float x, float s) { float i = floor(x), f = x - i; f = f * f * (3.0 - 2.0 * f); return mix(h1(i + s * 31.0), h1(i + 1.0 + s * 31.0), f); }
    /** How far inside the water a point is, in heights of the picture. */
    float inside(vec2 q) {
      if (uOver < 1.0) { float e = uOver * uOver * (3.0 - 2.0 * uOver); return q.y - mix(0.95 + 0.3 * uAsp, -0.85 - 0.3 * uAsp, e) - 0.55 * q.x - 0.07 * sin(q.x * 6.0 + uOver * 5.0) - 0.10 * (n1(q.x * 9.0 + uOver * 3.0, 4.0) - 0.5); }
      if (uOver < 2.0) return 9.0;
      // Running out it hangs on in long fingers.
      float k = uOver - 2.0, e = k * k * (3.0 - 2.0 * k), a = n1(q.x * 5.0, 7.0), b = n1(q.x * 17.0, 8.0);
      return mix(0.72, -0.98, e) - q.y - 0.05 * sin(q.x * 4.0 + 1.0) + sin(3.1416 * min(1.0, k * 1.15)) * (0.42 * a * a * a + 0.10 * b * b);
    }
    /*main*/ float d = inside(vQ), snug = clamp(uAsp / 1.15, 0.62, 1.0), px = 0.75 * fwidth(vQ.y), rim = 1.0;
      // Foam sits on the rim in round heads of three sizes.
      if (abs(d) < 0.13) for (int k = 0; k < 3; k++) { float g = k == 0 ? 0.038 : k == 1 ? 0.022 : 0.012; vec2 i0 = floor(vQ / g); for (int j = 0; j < 9; j++) { vec2 i = i0 + vec2(float(j % 3) - 1.0, float(j / 3) - 1.0), o = (i + 0.2 + 0.6 * vec2(h2(i), h2(i + 9.1))) * g; float at = inside(o); if (abs(at) < g * 0.8 && h2(i + 3.3) > 0.25) rim = min(rim, length(vQ - o) - g * (0.24 + 0.36 * h2(i + 5.7))); } }
      float inkIn = clamp(d / px + 0.5, 0.0, 1.0); c = NAVY;
      if (d > 0.0) {
        { vec2 e = vQ * vec2(0.66, 1.06) + 0.008 * sin(vQ.yx * 7.0 + uT); float w = (length(e) - 0.16) / 0.085, f = floor(w + 0.5); if (f >= 0.0 && f < 7.0 && abs(w - f) < 0.019) { float q = fract((atan(vQ.y * 1.6, vQ.x) / 6.2832 + (uT * 0.03 + uOver * 0.12) * (mod(f, 2.0) * 2.0 - 1.0)) * (5.0 + f)); if (q > 0.3 && !(q > 0.52 && q < 0.6)) c = STEEL; } }
        // The companion, already only a line.
        vec2 b = vQ + vec2(0.02 - 0.09 * (uOver - 1.5), 0.02 + 0.012 * sin(uT)); float t = 0.13 * sin(uT * 0.7) + 0.1 * (uOver - 1.5); b = mat2(cos(t), sin(t), -sin(t), cos(t)) * b; b = b / snug / vec2(0.52 * ${(rw / rh).toFixed(4)}, 0.52) + 0.5;
        if (b.x > 0.005 && b.y > 0.005 && b.x < 0.995 && b.y < 0.995) { vec4 k = texture2D(uSheet, vec2(${rx.toFixed(1)} + b.x * ${rw.toFixed(1)}, ${ry.toFixed(1)} + (1.0 - b.y) * ${rh.toFixed(1)}) / vec2(${cast.size[0].toFixed(1)}, ${cast.size[1].toFixed(1)})); if (k.a > 0.5) c = dot(k.rgb, vec3(0.333)) < 0.62 * k.a ? BONE : BLUE; }
        for (int k = 0; k < ${NOTES}; k++) { vec4 N = uNote[k]; vec2 q = vQ - N.xy, e = vec2(dot(q, N.zw), dot(q, vec2(-N.w, N.z)));
          if (max(abs(e.x), abs(e.y)) < 1.0) { c = GOLD; if (e.y > 0.6) c = RUST; float row = (e.y + 0.5) / 0.36, l = floor(row); if (l >= 0.0 && l < 3.0 && abs(fract(row) - 0.5 + 0.14 * sin(e.x * 9.0 + float(k))) < 0.12 && abs(e.x) < 0.6) c = NAVY; } }
      }
      a = inkIn; if (rim < 0.0) { c = WHITE; a = 1.0; }
      if (a < 0.004) discard;`, 8, { clear: true, screen: true, test: false })
  return { u, mesh, set(over: number, t: number, asp: number) {
    mesh.visible = over > 0 && over < 3
    if (!mesh.visible) return
    u.uOver.value = over; u.uT.value = t; u.uAsp.value = asp
    const snug = Math.min(1, Math.max(0.62, asp / 1.15))
    u.uNote.value.forEach((v, k) => {
      const side = (k % 2) * 2 - 1, th = k * 2.39996 + (t * 0.16 + over * 0.5) * side * (0.4 + h1(k)), R = 0.31 + 0.34 * h1(k + 11), s = (0.026 + 0.068 * h1(k + 5) * h1(k + 6)) * snug, w = k * 1.9 + (t * 0.25 + over) * (h1(k + 2) - 0.5) * 2.4
      v.set(Math.cos(th) * 1.35 * (asp / 1.6) * R, Math.sin(th) * 0.72 * R, Math.cos(w) / s, Math.sin(w) / s)
    })
  } }
}
