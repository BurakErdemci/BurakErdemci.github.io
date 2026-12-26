/** The document as it stands on the screen: its parts, which of them can be seen, and what runs while they can. */
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]
export const root = document.documentElement
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const smooth = (t: number) => t * t * (3 - 2 * t)
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
/** Held upright: the parts are not laid over one another, they follow each other. */
export const narrow = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)')
export const calm = () => quiet.matches

export interface Part {
  el: HTMLElement; id: string; stage: HTMLElement
  /** Screens it is made of, and how long it is when held upright. */ n: number; len: number
  top: number
  /** Where one is in it, in screens: 0 when it has arrived. */ p: number
  on: boolean
  move: ((p: number) => void)[]; see: ((on: boolean) => void)[]
}
export const parts: Part[] = $$('.part').map((el) => ({ el, id: el.id, stage: $('.stage', el), n: +getComputedStyle(el).getPropertyValue('--n') || 1, len: 1, top: 0, p: -9, on: false, move: [], see: [] }))
export const part = (id: string) => parts.find((s) => s.id === id)!
/** `fn(p)` whenever the part is on the screen and the page has moved. */
export const follow = (id: string, fn: (p: number) => void) => part(id).move.push(fn)
/** `fn(true)` when any of it can be seen, `fn(false)` when it is gone. */
export const seen = (id: string, fn: (on: boolean) => void) => part(id).see.push(fn)

export const page = { height: innerHeight, now: -1 }
const measured: (() => void)[] = [], moves: ((y: number, now: number, changed: boolean) => void)[] = []
/** After every change of the window's size. */
export const onMeasure = (fn: () => void) => measured.push(fn)
/** After every movement: where the page is and which part one is in. */
export const onMove = (fn: (y: number, now: number, changed: boolean) => void) => moves.push(fn)

export function measure() {
  page.height = innerHeight
  for (const s of parts) { const r = s.el.getBoundingClientRect(); s.top = r.top + scrollY; s.len = narrow.matches ? r.height / page.height : s.n; s.p = -9 }
  for (const fn of measured) fn()
  moved()
}
export function moved() {
  const y = scrollY, h = page.height; let at = 0
  parts.forEach((s, i) => {
    const p = (y - s.top) / h, on = p > -1 && p < s.len
    if (y > s.top - h * 0.5) at = i
    if (on !== s.on) { s.on = on; s.el.classList.toggle('live', on); for (const fn of s.see) fn(on) }
    if (p !== s.p && (on || Math.abs(p - s.p) > 0.5)) { s.p = p; if (on) for (const fn of s.move) fn(p) }
    if (on && p > -0.5) s.el.classList.add('met')
    s.stage.classList.toggle('landed', p >= 0)
  })
  const changed = at !== page.now; page.now = at
  for (const fn of moves) fn(y, at, changed)
  hush()
}

/* ---- what is fetched and what runs */
/** Once, a good screen before the part is reached. */
export function near(id: string, fn: () => void) {
  const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); fn() } }, { rootMargin: '120% 0px' })
  o.observe(part(id).el)
}
/** Swaps a drawing for the same drawing with parts that can move. */
export async function drawn(img: HTMLImageElement) {
  const box = document.createElement('div'); box.innerHTML = await (await fetch(img.src)).text()
  const svg = box.firstElementChild as SVGSVGElement
  for (const c of img.classList) svg.classList.add(c)
  if (img.alt) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', img.alt) } else svg.setAttribute('aria-hidden', 'true')
  img.replaceWith(svg); return svg
}
/** `fn(0, 1, 2 …)` some times a second while the part can be seen: held poses, as in the film. */
export function beat(id: string, fps: number, fn: (n: number) => void) {
  let timer = 0, n = 0
  const set = (on: boolean) => { clearInterval(timer); if (on && !calm()) timer = window.setInterval(() => fn(n++), 1000 / fps) }
  seen(id, set); set(part(id).on)
}
export const run = (v: HTMLVideoElement) => { if (!v.src) v.src = v.dataset.src!; return v.play().then(() => v.classList.add('playing'), () => {}) }
/** Loops run while their part stands there. Four of them at once halve the frame rate, so they hold their breath while the page moves. */
const reels: { s: Part; videos: HTMLVideoElement[] }[] = []
export const loops = (id: string) => reels.push({ s: part(id), videos: $$<HTMLVideoElement>('video[loop]', part(id).el) })
let rest = 0
export function hush() {
  for (const { videos } of reels) for (const v of videos) if (!v.paused) v.pause()
  clearTimeout(rest); rest = window.setTimeout(play, 160)
}
export function play() {
  if (calm() || document.hidden || $<HTMLDialogElement>('#screening').open) return
  for (const { s, videos } of reels) if (s.on && (narrow.matches || Math.abs(s.p) < 0.5)) videos.forEach(run)
}
document.addEventListener('visibilitychange', hush)

let asked = false
export function start() {
  const set = () => root.classList.toggle('calm', calm())
  set(); quiet.addEventListener('change', () => { set(); measure() })
  addEventListener('scroll', () => { if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; moved() }) } }, { passive: true })
  addEventListener('resize', measure); narrow.addEventListener('change', measure); addEventListener('load', measure)
  void document.fonts.ready.then(measure)
  measure()
}
