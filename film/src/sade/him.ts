import { $, $$, calm, seen } from './page'

/** The picture answers the pointer a little, and the key you press is his. */
const him = $('.him'), hand = $<HTMLImageElement>('.him-hand'), cap = $('.him-key'), burst = $<HTMLImageElement>('.him-impact'), letters = $$('#name b')
function knock() {
  if (calm()) return
  const o = { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' }
  hand.animate([{ translate: '0 0', rotate: '0deg' }, { translate: '0 -4.4%', rotate: '-2.6deg', offset: 0.3, easing: 'cubic-bezier(.7,0,1,.6)' }, { translate: '0 1.1%', rotate: '.3deg', offset: 0.46 }, { translate: '0 0', rotate: '0deg' }], o)
  cap.animate([{ translate: '0 0' }, { translate: '0 0', offset: 0.42 }, { translate: '0 .9%', offset: 0.48 }, { translate: '0 0' }], o)
  burst.animate([{ scale: 0 }, { scale: 0, offset: 0.43 }, { scale: 1.22, offset: 0.56 }, { scale: 1 }], o)
  letters.forEach((b, i) => b.animate([{ translate: '0 0' }, { translate: `0 ${-0.1 - 0.16 * Math.random()}em`, rotate: `${(Math.random() - 0.5) * 16}deg`, offset: 0.4 }, { translate: '0 0' }], { duration: 420, delay: 235 + Math.abs(i - 8) * 14, easing: 'cubic-bezier(.3,.7,.4,1)' }))
}
let met = false
seen('ben', (on) => { if (on && !met) { met = true; void Promise.all([hand, burst].map((i) => i.decode().catch(() => {}))).then(() => setTimeout(knock, 500)) } })
const stage = $('.st-him')
stage.addEventListener('click', knock)
stage.addEventListener('pointermove', (e) => {
  if (calm() || e.pointerType === 'touch') return
  him.style.setProperty('--u', (e.clientX / innerWidth - 0.5).toFixed(3)); him.style.setProperty('--v', (e.clientY / innerHeight - 0.5).toFixed(3))
})
