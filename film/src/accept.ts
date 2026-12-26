import { words } from './words'
import './accept.css'
import { C } from './districts/clips/score'

/**
 * ACCEPT BOTH CHANGES is pressed by the visitor: he accepts, and that makes peace between the two (districts/clips/hush.ts
 * draws the key). This is the button over the drawing and the way of the key under a finger. The film runs from the frame
 * in which the key is at the bottom, whoever has pushed it there; until then only the key moves, and it moves at once.
 */
interface Host {
  p(): number
  /** The key is down: let the film run from there. */ run(): void
}
/** Seconds from the first touch to the bottom; pixels a finger may tremble before it is a swipe and no press. */
const TRAVEL = 0.085, TREMBLE = 9
export interface Finger { /** he is over the key, or has it in focus */ hot: boolean; /** how far it is pressed, 0 to 1, squared: a heavy key gives way late */ sink: number }

export class Accept implements Finger {
  hot = false; sink = 0
  private at = 0; private going = false; private from: [number, number] | null = null
  private over = false; private focus = false; private held = ''; private wanted = false
  readonly button = document.createElement('button')
  constructor(private host: Host) {
    const b = this.button; b.id = 'both'; b.type = 'button'; b.setAttribute('aria-label', words.both); b.hidden = true
    // Before the words of its board, so that the first Tab in the dark finds it.
    document.querySelector('#klip-m')!.before(b)
    b.addEventListener('pointerdown', (e) => { if (e.button) return; this.from = e.pointerType === 'touch' ? [e.clientX, e.clientY] : null; this.press() })
    // A thumb that has landed here to swipe is not a press: the key comes up again and the reel has the finger.
    addEventListener('pointermove', (e) => { if (this.going && this.from && Math.hypot(e.clientX - this.from[0], e.clientY - this.from[1]) > TREMBLE) this.going = false }, { passive: true })
    addEventListener('touchmove', (e) => { const t = e.touches[0]; if (this.going && this.from && Math.hypot(t.clientX - this.from[0], t.clientY - this.from[1]) > TREMBLE) this.going = false }, { passive: true })
    b.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); this.press() } })
    b.addEventListener('keyup', (e) => { if (e.key === ' ') e.preventDefault() })
    // A screen reader sends only this. After a finger it finds the key on its way already.
    b.addEventListener('click', () => this.press())
    b.addEventListener('pointerenter', (e) => { this.over = e.pointerType !== 'touch' }); b.addEventListener('pointerleave', () => { this.over = false })
    b.addEventListener('focus', () => { this.focus = b.matches(':focus-visible') }); b.addEventListener('blur', () => { this.focus = false })
  }
  /** He stands in the quiet picture, or is just arriving in it: here a push forward is a press. */
  get ready() { const p = this.host.p(); return p >= C.m.hush[1] - 0.0002 && p < C.m.press }
  press() { if (!this.ready || this.going) return false; this.going = true; return true }
  /** A key asks for the next picture, or a hand that moves by cuts: here it presses this one. */
  forward() { if (!this.ready) return false; this.press(); return true }
  /** Once per frame, before the reel moves. `box`: where the key is drawn, null while there is none. */
  step(dt: number, box: { x: number; y: number; w: number; h: number } | null) {
    if (!this.ready) { this.going = false; this.at = 0 }
    // Down in one weight, up again a little slower.
    this.at = this.going ? Math.min(1, this.at + dt / TRAVEL) : Math.max(0, this.at - dt / 0.13)
    this.sink = this.at * this.at * (this.going ? 1 : this.at)
    if (this.going && this.at >= 1) { this.going = false; this.at = this.sink = 0; this.host.run() }
    const live = !!box && this.ready, b = this.button
    if (live !== !b.hidden) {
      // The keyboard goes on to the next thing that can be pressed in the picture.
      if (!live && document.activeElement === b) this.wanted = true
      b.hidden = !live
      if (this.wanted && !live) { this.wanted = false; document.querySelector<HTMLElement>('#klip-m a')!.focus({ preventScroll: true }) }
      if (!live) this.over = this.focus = false
    }
    this.hot = live && (this.over || this.focus)
    if (box) { const s = `${box.x.toFixed(0)}px,${box.y.toFixed(0)}px,${box.w.toFixed(0)}px,${box.h.toFixed(0)}px`; if (s !== this.held) { this.held = s; Object.assign(b.style, { left: s.split(',')[0], top: s.split(',')[1], width: s.split(',')[2], height: s.split(',')[3] }) } }
  }
}
