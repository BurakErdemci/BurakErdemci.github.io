import { $, narrow, onMeasure } from './page'

/** The words lie on the glass of his monitor, and he turns round when you write. */
const glass = $('.glass'), room = $('.room'), form = $<HTMLFormElement>('form', glass), line = $<HTMLInputElement>('#line')
/** The glass in public/art/finale/manifest.json, in shares of the picture: from top left clockwise. */
const QUAD = [[9.867, 22.432], [56.989, 26.675], [57.327, 62.456], [9.818, 65.288]]
onMeasure(() => {
  if (narrow.matches) { glass.style.transform = ''; return }
  const W = room.clientWidth, H = room.clientHeight, w = glass.offsetWidth, h = glass.offsetHeight
  const [a, b, c, d] = QUAD.map(([x, y]) => [(x * W) / 100, (y * H) / 100])
  const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], det = x1 * y2 - x2 * y1
  const g = (sx * y2 - x2 * sy) / det, k = (x1 * sy - sx * y1) / det
  glass.style.transform = `matrix3d(${[(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1].join()})`
})
let back = 0
line.addEventListener('input', () => room.classList.toggle('turned', !!line.value.trim()))
line.addEventListener('blur', () => { clearTimeout(back); back = window.setTimeout(() => { if (document.activeElement !== line) room.classList.remove('turned') }, 900) })
form.addEventListener('submit', (e) => { e.preventDefault(); location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent($('#h-last').textContent!)}&body=${encodeURIComponent(line.value.trim())}` })
