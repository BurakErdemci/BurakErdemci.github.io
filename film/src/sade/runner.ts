import { $, calm, clamp, mix, narrow, onMeasure, page, parts } from './page'

/** He runs along the top of the keys: driven by the distance he covers, so his feet stay where they land (ART.md, runner sprites). */
type Cut = [x: number, y: number, w: number, h: number, pivotX: number, pivotY: number]
interface Sheet { size: [number, number]; unit: number; at: Record<string, Cut> }
interface Cap { a: number; b: number; c: number }
const STRIDE = 2.68, FACES = ['face-up', 'face-up-1', 'face-up-2', 'face-up-1']

const box = $('#runner'), cel = $('i', box), keys = [...document.querySelectorAll<HTMLElement>('.list .key')]
let sheet: Sheet | null = null, caps: Cap[] = [], body = 66
let x = 0, y = 0, goal = 0, way = 0, face = 1, pose = '', under = -1
let jump: { from: number; to: number; t: number; seconds: number; high: number } | null = null
let frame = 0, last = 0, idle = 0

function show(name: string) {
  if (!sheet || name === pose) return
  pose = name
  const [a, b, w, h, px, py] = sheet.at[name], k = body / sheet.unit
  cel.style.cssText = `width:${w}px;height:${h}px;background-size:${sheet.size[0]}px ${sheet.size[1]}px;background-position:${-a}px ${-b}px;transform:scale(${(k * face).toFixed(4)},${k.toFixed(4)}) translate(${-px}px,${-py}px)`
}
function put() {
  box.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
  const key = jump ? -1 : caps.findIndex((k) => x > k.a && x < k.b)
  if (key !== under) { keys[under]?.classList.remove('down'); keys[key]?.classList.add('down'); under = key }
}
const turn = (d: number) => { if (d && d !== face) { face = d; pose = '' } }
const go = () => { clearTimeout(idle); if (!frame && sheet) frame = requestAnimationFrame(tick) }
function tick(t: number) {
  frame = 0
  const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t
  if (jump) {
    jump.t += dt / jump.seconds
    const u = clamp(jump.t)
    x = mix(jump.from, jump.to, u); y = -jump.high * 4 * u * (1 - u)
    show(u < 0.12 ? 'leap-takeoff' : u < 0.62 ? 'leap-stretch' : u < 0.9 ? 'leap-fall' : 'leap-land')
    if (u === 1) { jump = null; y = 0; goal = x; keys[page.now].animate([{ translate: '0 .9rem' }, { translate: '0 .34rem' }], { duration: 260, easing: 'cubic-bezier(.3,1.7,.5,1)' }); stand(true) } else go()
  } else {
    const d = goal - x
    if (Math.abs(d) > 0.6) {
      const step = clamp(Math.abs(d) * 9, 40, body * 16) * dt
      x += Math.sign(d) * Math.min(step, Math.abs(d)); way += Math.min(step, Math.abs(d))
      turn(Math.sign(d)); show('run-side-' + (Math.floor((way / (STRIDE * body)) * 8) % 8)); go()
    } else { x = goal; stand(false) }
  }
  put()
}
/** Lands proud, then looks up at what you are looking at. Twenty seconds later he is still. */
function stand(landed: boolean) {
  clearTimeout(idle); show(landed ? 'stomp-hit' : 'leap-rise')
  let n = 0
  const step = () => {
    if (n++ === 0) { show('stomp-proud'); idle = window.setTimeout(step, 1100) }
    else { show(FACES[n % 4]); if (n < 80 && !calm()) idle = window.setTimeout(step, 250) }
  }
  idle = window.setTimeout(step, landed ? 150 : 90)
}
/** Within a long part he crosses its key; on the way to the next one he runs. */
function where(top: number) {
  let i = 0
  while (i < parts.length - 1 && top >= parts[i + 1].top - 1) i++
  const s = parts[i], next = parts[i + 1], a = caps[i], b = caps[i + 1]
  if (!next) return a.c
  const h = page.height, on = clamp((top - (next.top - h)) / h)
  const inside = s.len > 1.2 ? clamp((top - s.top) / (next.top - h - s.top || 1)) - 0.5 : 0
  return mix(a.c + inside * (a.b - a.a) * 0.5, b.c - (next.len > 1.2 ? (b.b - b.a) * 0.25 : 0), on)
}
const still = () => { x = goal = where(scrollY); show('stomp-proud'); put() }

onMeasure(() => {
  const bar = $('#keys').getBoundingClientRect(), edge = (i: number) => { const r = keys[i].getBoundingClientRect(); return [r.left - bar.left, r.right - bar.left] }
  body = narrow.matches ? 46 : clamp(innerHeight * 0.1, 54, 150)
  caps = keys.map((_, i) => {
    let [a, b] = edge(i)
    // Upright, his row holds the six works only: home lies before the first of them, the desk behind the last.
    if (narrow.matches) { const c = i < 1 ? bar.width * 0.06 : i > 6 ? bar.width * 0.95 : (a + b) / 2; a = c - 10; b = c + 10 }
    return { a, b, c: (a + b) / 2 }
  })
  const key = keys[3], sunk = parseFloat(getComputedStyle(key).translate.split(' ')[1]) || 0
  box.style.top = key.getBoundingClientRect().top - bar.top - sunk + 'px'; pose = ''
  if (sheet && !frame) still()
})
export const runner = {
  async start() { sheet = await (await fetch('/sade/runner.json')).json(); still(); stand(true) },
  follow(top: number) { if (!sheet || jump) return; goal = where(top); if (calm()) still(); else if (Math.abs(goal - x) > 0.6) go() },
  leap(i: number) {
    if (!sheet || calm()) return
    const k = caps[i], to = k.c - (parts[i].n > 1 ? (k.b - k.a) * 0.25 : 0), d = Math.abs(to - x)
    if (d < 4) return stand(true)
    turn(Math.sign(to - x)); jump = { from: x, to, t: 0, seconds: clamp((d / innerWidth) * 0.9, 0.3, 0.62), high: clamp(d * 0.28, body * 0.7, body * 1.9) }; go()
  },
}
