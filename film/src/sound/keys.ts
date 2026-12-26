import { words } from '../words'
import type { V2 } from '../crack'

/**
 * The two keys of the opening keyboard that decide whether the film has a voice. They are the drawn keys of the
 * illustration, printed over: their caps take the film's colours and carry the word, so the dive, the cursor layer
 * and the crack see them like every other key. All corners in the pixels of the art canvas (3072x2048).
 */
export interface Pick { word: string; on: boolean; /** left, top, right, bottom of the cap */ cap: [V2, V2, V2, V2]; /** cap and skirt together, clockwise */ hull: V2[]; fill: string; ink: string }
const BONE = '#F4F1EA', INK = '#0A0A0A', RED = '#E8001C'
export const PICKS: Pick[] = [
  {
    word: words.sound, on: true, fill: RED, ink: BONE, cap: [[1400, 1903], [1537, 1862], [1731, 1937], [1593, 2000]],
    hull: [[1400, 1903], [1537, 1860], [1733, 1935], [1744, 1974], [1600, 2048], [1586, 2046], [1386, 1944]],
  },
  {
    word: words.silent, on: false, fill: INK, ink: BONE, cap: [[1547, 1832], [1649, 1793], [1874, 1859], [1779, 1914]],
    hull: [[1547, 1832], [1649, 1791], [1876, 1857], [1886, 1892], [1800, 1960], [1780, 1954], [1540, 1858]],
  },
]
/** How far a cap goes down, in picture pixels (half the canvas). */
export const SINK = 9
/** Middle of each cap in picture pixels, and the size of the button over it. */
export const spot = (k: Pick) => { const x = k.cap.map((c) => c[0] / 2), y = k.cap.map((c) => c[1] / 2); return { x: (Math.min(...x) + Math.max(...x)) / 2, y: (Math.min(...y) + Math.max(...y)) / 2, w: Math.max(...x) - Math.min(...x), h: Math.max(...y) - Math.min(...y) } }

/** Print the caps onto a layer of the keyboard. `g` draws in canvas pixels, whatever the layer was cut to. */
export function printKeys(g: OffscreenCanvasRenderingContext2D) {
  for (const k of PICKS) {
    const [a, b, c, d] = k.cap, path = (grow: number) => { const m: V2 = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4]; g.beginPath(); k.cap.forEach(([x, y], i) => { const X = m[0] + (x - m[0]) * grow, Y = m[1] + (y - m[1]) * grow; if (i) g.lineTo(X, Y); else g.moveTo(X, Y) }); g.closePath() }
    g.save()
    // Only where the layer has paint, and only on the light cap: the drawn outline stays the drawn outline.
    g.globalCompositeOperation = 'source-atop'; path(1.03); g.save(); g.clip()
    g.globalCompositeOperation = 'multiply'; g.fillStyle = k.fill; g.fillRect(a[0] - 40, b[1] - 40, 460, 260); g.restore()
    g.globalCompositeOperation = 'source-atop'
    if (k.fill === INK) { path(0.97); g.strokeStyle = BONE; g.lineWidth = 8; g.lineJoin = 'round'; g.stroke() }
    // Along the long edge, upright along the short one: lettering lies on the cap in its own perspective.
    const X: V2 = [(c[0] - b[0] + d[0] - a[0]) / 2, (c[1] - b[1] + d[1] - a[1]) / 2], Y: V2 = [(a[0] - b[0] + d[0] - c[0]) / 2, (a[1] - b[1] + d[1] - c[1]) / 2], L = Math.hypot(...X), H = Math.hypot(...Y)
    g.transform(X[0] / L, X[1] / L, Y[0] / H, Y[1] / H, (a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4)
    g.fillStyle = k.ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic'
    const size = 100; g.font = `800 ${size}px Archivo`
    const m = g.measureText(k.word), cap = g.measureText('S'), fit = (L * 0.84) / m.width, tall = (H * 0.6) / cap.actualBoundingBoxAscent
    g.scale(fit, tall); g.fillText(k.word, 0, cap.actualBoundingBoxAscent / 2)
    g.restore()
  }
}

/** Shader side: a pressed key is the same drawing let down behind its own outline; above it the well is ink. */
export const KEYS_GLSL = /* glsl */ `
  uniform vec2 uPick; uniform vec4 uRectK;
  const vec2 HULL[14] = vec2[14](${PICKS.flatMap((k) => k.hull.map(([x, y]) => `vec2(${(x / 2).toFixed(1)}, ${(y / 2).toFixed(1)})`)).join(', ')});
  bool inKey(int k, vec2 p) { bool ok = true; for (int i = 0; i < 7; i++) { vec2 a = HULL[k * 7 + i], b = HULL[k * 7 + (i + 1) % 7], e = b - a, r = p - a; if (e.x * r.y - e.y * r.x < 0.0) ok = false; } return ok; }
  /** Where to read the drawing for point p. z: 1 when the point is in the opened well. */
  vec3 pressed(vec2 p) {
    for (int k = 0; k < 2; k++) if (uPick[k] > 0.002 && inKey(k, p)) { vec2 q = p - vec2(0.0, uPick[k] * ${SINK.toFixed(1)}); return vec3(q, inKey(k, q) ? 0.0 : 1.0); }
    return vec3(p, 0.0);
  }`
