import { $, $$, calm, hush, loops, part, play } from './page'

/** The windows live while they are seen; one press and the film runs here. */
loops('pencereler')
const box = $<HTMLDialogElement>('#screening'), screen = $<HTMLVideoElement>('video', box), name = $('h2', box), panes = $$<HTMLAnchorElement>('.pane[data-film]')
let from: HTMLAnchorElement | null = null, pushed = false
const asked = () => panes.find((a) => a.dataset.film === location.hash.slice(1))

/** It grows out of its window and goes back into it. */
async function grow(back: boolean) {
  if (calm() || !from) return
  const a = from.getBoundingClientRect(), b = screen.getBoundingClientRect()
  await screen.animate([{ transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }], { duration: back ? 240 : 360, direction: back ? 'reverse' : 'normal', easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.catch(() => {})
}
function open(a: HTMLAnchorElement, start: boolean) {
  if (box.open) return
  from = a; name.textContent = a.dataset.name!; name.lang = a.lang || 'tr'
  screen.poster = `/districts/klip/${a.dataset.film}.webp`; screen.src = a.href
  box.showModal(); hush(); void grow(false)
  if (start) screen.play().catch(() => {})
}
async function close() {
  if (!box.open) return
  screen.pause(); await grow(true); box.close(); screen.removeAttribute('src'); screen.load()
  from?.focus({ preventScroll: true }); play()
}
/** Back consumes precisely the entry that this screening put on the stack. */
function leave() {
  if (pushed) { pushed = false; history.back() } else { history.replaceState(history.state, '', '#pencereler'); void close() }
}
for (const a of panes) a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey) return
  e.preventDefault(); history.pushState(null, '', '#' + a.dataset.film); pushed = true; open(a, true)
})
$('button', box).addEventListener('click', leave)
box.addEventListener('cancel', (e) => { e.preventDefault(); leave() })
box.addEventListener('click', (e) => { if (e.target === box) leave() })
function address() {
  const a = asked()
  if (a) { part('pencereler').el.scrollIntoView({ behavior: 'instant' }); open(a, false) } else { pushed = false; void close() }
}
addEventListener('popstate', address)
if (asked()) requestAnimationFrame(address)
