import { words } from './words'
import type { V2 } from './crack'
import { SINK } from './sound/keys'

/**
 * The third key of the opening keyboard, beside SESLİ and SESSİZ: OYNAT, the film plays by itself. Printed and pressed
 * like those two (sound/keys.ts); corners in the pixels of the art canvas (3072x2048), clockwise from the left.
 */
const CAP: [V2, V2, V2, V2] = [[1839, 1936], [1937, 1878], [2182, 1956], [2080, 2039]]
const HULL: V2[] = [[1839, 1933], [1937, 1875], [2184, 1953], [2200, 1998], [2096, 2048], [2072, 2048], [1826, 1973]]
const INK = '#0A0A0A', RED = '#E8001C'

export function printPlay(g: OffscreenCanvasRenderingContext2D) {
  const [a, b, c, d] = CAP, X: V2 = [(c[0] - b[0] + d[0] - a[0]) / 2, (c[1] - b[1] + d[1] - a[1]) / 2], Y: V2 = [(a[0] - b[0] + d[0] - c[0]) / 2, (a[1] - b[1] + d[1] - c[1]) / 2], L = Math.hypot(...X), H = Math.hypot(...Y)
  g.save(); g.globalCompositeOperation = 'source-atop'
  g.transform(X[0] / L, X[1] / L, Y[0] / H, Y[1] / H, (a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4)
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-L * 0.47, -H * 0.44, L * 0.94, H * 0.88)
  // The sign first and large: it says the same in every language, and at the size of a thumb.
  const x = -L * 0.425, w = L * 0.2, h = H * 0.3
  // The lowest corner of this cap lies under the edge of the window: what it says stands a little higher than its middle.
  g.translate(0, -H * 0.05)
  g.fillStyle = RED; g.beginPath(); g.moveTo(x, -h); g.lineTo(x + w, 0); g.lineTo(x, h); g.closePath(); g.fill()
  g.fillStyle = INK; g.font = '900 100px Archivo'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'
  const word = g.measureText(words.play), tall = g.measureText('O').actualBoundingBoxAscent
  g.translate(x + w + L * 0.035, 0); g.scale((L * 0.54) / word.width, (H * 0.56) / tall); g.fillText(words.play, 0, tall / 2)
  g.restore()
}

/** Put the button over its cap, cut to the cap's shape, with a focus ring that follows it. */
export function area(b: HTMLElement, f: { x: number; y: number; s: number }) {
  const xs = HULL.map((q) => q[0] / 2), ys = HULL.map((q) => q[1] / 2), x0 = Math.min(...xs), y0 = Math.min(...ys), w = (Math.max(...xs) - x0) * f.s, h = (Math.max(...ys) - y0) * f.s
  const pts = HULL.map(([x, y]) => [(x / 2 - x0) * f.s, (y / 2 - y0) * f.s].map((v) => v.toFixed(1)))
  b.style.transform = `translate(${f.x + x0 * f.s}px,${f.y + y0 * f.s}px)`; b.style.width = w + 'px'; b.style.height = h + 'px'
  b.style.clipPath = `polygon(${pts.map((q) => q.map((v) => v + 'px').join(' ')).join(',')})`
  const line = (c: string, n: number) => `<polygon points='${pts.map((q) => q.join(',')).join(' ')}' fill='none' stroke='${c}' stroke-width='${n}'/>`
  b.style.setProperty('--ring', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${line('#F4F1EA', 11)}${line(INK, 5)}</svg>`)}")`)
}

/** Shader side, as for the other two: `play(p)` is where to read the drawing; z is 1 in the opened well. */
export const PLAY_GLSL = /* glsl */ `
  uniform float uPlay;
  const vec2 PLAYHULL[7] = vec2[7](${HULL.map(([x, y]) => `vec2(${(x / 2).toFixed(1)}, ${(y / 2).toFixed(1)})`).join(', ')});
  bool inPlay(vec2 p) { bool ok = true; for (int i = 0; i < 7; i++) { vec2 a = PLAYHULL[i], b = PLAYHULL[(i + 1) % 7], e = b - a, r = p - a; if (e.x * r.y - e.y * r.x < 0.0) ok = false; } return ok; }
  vec3 play(vec2 p) { if (!inPlay(p)) return vec3(p, 0.0); vec2 q = p - vec2(0.0, uPlay * ${SINK.toFixed(1)}); return vec3(q, inPlay(q) ? 0.0 : 1.0); }`
