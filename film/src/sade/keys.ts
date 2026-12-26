import { $, $$, calm, moved, narrow, onMove, page, parts, root } from './page'
import { runner } from './runner'

/** The keyboard of the opening picture never leaves: every work is a key, and the red one is the film from its beginning.
 * FİLMDE GÖR on a page goes to the place in the film that shows the same. */
const keys = $$<HTMLAnchorElement>('.list .key')
for (const k of $$('.key[data-tip]')) k.insertAdjacentHTML('beforeend', `<span class="tip" aria-hidden="true">${k.dataset.tip}</span>`)

onMove((y, now, changed) => {
  if (changed) {
    keys.forEach((k, i) => (i === now ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current')))
  }
  runner.follow(y)
})

const RED = ['ben', 'harness', 'pop-up-racers', 'klipler', 'iletisim']
let opening: ViewTransition | null = null
/** From the pressed key a crack shoots up the page, and what was asked for stands in it. The page has already moved by then. */
function crack(x0: number, change: () => void) {
  if (calm() || !document.startViewTransition || document.hidden) return change()
  const W = innerWidth, H = innerHeight, N = 11, lean = (W / 2 - x0) * 0.55
  const mid = Array.from({ length: N }, (_, i) => { const u = i / (N - 1); return [x0 + lean * u + (i && i < N - 1 ? (i % 2 ? 1 : -1) * W * (0.018 + 0.03 * Math.random()) : 0), H * (1 - u)] })
  const jag = mid.map(() => [Math.random(), Math.random()])
  /** Both edges as one ring: `half` wide, `up` of its way to the top. */
  const ring = (half: number, up: number, extra = 0) => {
    const point = (side: 1 | -1, i: number) => { const [x, y] = mid[Math.min(i, Math.round(up * (N - 1)))]; return `${(x + side * (half * (0.75 + 0.5 * jag[i][side > 0 ? 1 : 0]) + extra)).toFixed(1)}px ${y.toFixed(1)}px` }
    return [...mid.map((_, i) => point(-1, i)), ...mid.map((_, i) => point(1, N - 1 - i))]
  }
  const inner = (half: number, up: number) => `polygon(${ring(half, up).join(',')})`
  const outer = (half: number, up: number, extra: number) => { const r = ring(half, up, extra); return `polygon(evenodd,-99px -99px,${W + 99}px -99px,${W + 99}px ${H + 99}px,-99px ${H + 99}px,-99px -99px,${r.join(',')},${r[0]})` }
  opening?.skipTransition()
  const t = (opening = document.startViewTransition(change))
  t.ready.then(() => {
    const far = W * 1.35, time = { duration: 460, fill: 'both' } as const, easing = 'cubic-bezier(.62,0,.3,1)'
    root.animate([{ clipPath: inner(0, 0) }, { clipPath: inner(W * 0.004, 1), offset: 0.24, easing }, { clipPath: inner(far, 1) }], { ...time, pseudoElement: '::view-transition-new(root)' })
    root.animate([{ clipPath: outer(0, 0, 2) }, { clipPath: outer(W * 0.004, 1, 9), offset: 0.22, easing }, { clipPath: outer(far, 1, W * 0.16), offset: 0.94 }, { clipPath: outer(far, 1, W * 0.16) }], { ...time, pseudoElement: '::view-transition-old(root)' })
  }).catch(() => {})
}
/** The address itself does the scrolling, so Back, the order of the tab key and a shared link all keep working. */
function visit(id: string, x: number) {
  const el = document.getElementById(id)
  if (!el) return
  // A red crack does not show between two red pictures.
  root.style.setProperty('--crack', RED.includes(parts[page.now].id) && RED.includes(id) ? 'var(--ink)' : 'var(--red)')
  crack(x, () => { if (location.hash === '#' + id) el.scrollIntoView({ behavior: 'instant' }); else location.hash = id; moved() })
}
document.addEventListener('click', (e) => {
  // While the crack is open the browser hands every click to the root. It was meant for what already stands there.
  if (e.target === root && opening) { opening.skipTransition(); requestAnimationFrame(() => document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('a,button')?.click()); return }
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  const r = a.getBoundingClientRect(), i = keys.indexOf(a)
  if (i >= 0) runner.leap(i)
  visit(a.hash.slice(1), r.left + r.width / 2)
})
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || $<HTMLDialogElement>('#screening').open || (e.target as Element).closest?.('input,textarea')) return
  const i = e.key === 'Escape' ? 0 : /^[1-7]$/.test(e.key) ? +e.key : -1
  if (i < 0) return
  e.preventDefault(); keys[i].classList.add('down'); setTimeout(() => keys[i].classList.remove('down'), 160); keys[i].click()
})
// A covered sheet is still "on screen" for the browser: whoever tabs into it must see it.
document.addEventListener('focusin', (e) => {
  const target = e.target as Element, s = parts.find((s) => s.el.contains(target))
  if (!s || narrow.matches || !target.matches(':focus-visible')) return
  const clip = target.closest('.bill li')
  const inside = clip ? ([...clip.parentElement!.children].indexOf(clip) * 2) / 3 : target.closest('.vesper') ? 1 : 0, want = s.top + inside * page.height
  if (Math.abs(scrollY - want) > 2) scrollTo({ top: want, behavior: 'instant' })
})
