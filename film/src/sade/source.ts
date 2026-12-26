import { $, $$, calm, follow, seen } from './page'

/** The wheel the hare runs out of turns with the page, and faster when a line is picked. */
const wheel = $('.wheel'), works = $('.works')
let turning: Animation | null = null, y0 = scrollY, slow = 0
const speed = (r: number) => turning?.updatePlaybackRate(r)
seen('acik-kaynak', (on) => {
  if (calm()) { turning?.pause(); return }
  turning ??= wheel.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 42000, iterations: Infinity, easing: 'steps(504)' })
  if (on) turning.play(); else turning.pause()
})
for (const line of $$('#acik-kaynak li a')) {
  line.addEventListener('pointerenter', () => { speed(7); works.classList.add('fast') })
  line.addEventListener('pointerleave', () => { speed(1); works.classList.remove('fast') })
}
follow('acik-kaynak', () => {
  speed((1 + Math.min(14, Math.abs(scrollY - y0) / 5)) * (scrollY < y0 ? -1 : 1)); y0 = scrollY
  clearTimeout(slow); slow = window.setTimeout(() => speed(1), 160)
})
