import { END } from './districts'
import { LENGTH, toFilm, toScroll } from './pace'
import { Reel, toClock } from './reel'

/** Finger travel on glass counts for more: a thumb has a third of the reach of a trackpad swipe. */
const TOUCH = 1.6

interface Options {
  paused: () => boolean
  /** Reduced motion: plain native scrolling through these frames. */ stills: (() => number[]) | null
  /** Space belongs to the picture right now. */ space: () => boolean
  /** A key asks for the next picture. True: somebody else has taken care of it. */ forward: () => boolean
  /** His hand wants to move the film: by a key, or by so many pixels at time `t`. False: this was not meant for it. */ hand: (px?: number, t?: number) => boolean
}
/**
 * Hands to film. Wheel, touch and keys drive the reel; the page's own scroll position only shows where the film is,
 * except when something else moves it (the scrollbar, a screen reader): then the film follows.
 */
export function scroller({ stills, space, paused, hand, forward }: Options) {
  const zoomed = () => (visualViewport?.scale ?? 1) > 1
  const readMore = (dy: number) => {
    const page = document.querySelector<HTMLElement>('.reader.reading')
    if (!page || page.scrollHeight <= page.clientHeight) return false
    const before = page.scrollTop
    page.scrollTop += dy
    return before !== page.scrollTop
  }
  const reel = new Reel(stills ? (d) => { turn(d); return stills()[still] } : null), born = performance.now()
  const limit = () => Math.max(1, document.documentElement.scrollHeight - innerHeight)
  let wrote = 0, resized = -1e9, still = 0, pinned: number | null = null, next: { at: number; to: number; seconds: number } | null = null
  const near = (v: number) => stills!().reduce((b, q, i, a) => (Math.abs(q - v) < Math.abs(a[b] - v) ? i : b), 0)
  const write = () => { wrote = Math.round((stills ? still / (stills().length - 1) : toScroll(reel.p)) * limit()); scrollTo(0, wrote) }
  const read = () => { if (stills) still = Math.round((scrollY / limit()) * (stills().length - 1)); else reel.set(toFilm(scrollY / limit())); wrote = scrollY }
  /** Stills have no way between them: what may not be passed is asked for before the step. */
  let wall: number | null = null, kept = false
  const turn = (d: number) => { if (d === 1 && forward()) return; if (d === 1 && wall !== null && (pinned ?? stills!()[still]) <= wall && (stills!()[still + 1] ?? 0) > wall) { kept = true; return } if (d < 0) kept = false; pinned = null; still = Math.max(0, Math.min(stills!().length - 1, still + d)); write() }

  addEventListener('scroll', () => {
    if (paused() || zoomed() || Math.abs(scrollY - wrote) < 3 || performance.now() - resized < 300) return
    hand(); pinned = null; wrote = scrollY
    // The browser puts a reloaded page back where it was: that is a place to be in, not a way to travel.
    if (stills || performance.now() - born < 1500) read()
    else reel.follow(toFilm(scrollY / limit()))
  }, { passive: true })
  addEventListener('resize', () => { resized = performance.now(); write() })

  addEventListener('keydown', (e) => {
    const on = e.target as Element
    if (paused() && /^(ArrowUp|ArrowDown|PageDown|PageUp|Home|End)$/.test(e.code)) e.preventDefault()
    if (paused() || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || on.closest?.('input,textarea,select,[contenteditable]')) return
    const press = e.code === 'Space'
    if (press && on.closest?.('a,button')) return
    const d = e.code === 'ArrowDown' || e.code === 'PageDown' || (press && !e.shiftKey) ? 1 : e.code === 'ArrowUp' || e.code === 'PageUp' || press ? -1 : 0
    const far = e.code === 'Home' ? 0 : e.code === 'End' ? END : null
    if (!d && far === null) return
    if (!hand()) { e.preventDefault(); return }
    if (d && readMore(d * (press || e.code.startsWith('Page') ? innerHeight * 0.6 : 48))) { e.preventDefault(); return }
    if (press && space()) return
    e.preventDefault()
    if (d > 0 && forward()) return
    if (stills) { turn(d || (far ? 1e3 : -1e3)); return }
    // A key held down walks from rest to rest instead of piling them up.
    if (e.repeat && reel.moving) return
    if (d) reel.step(d); else reel.go(toClock(far!))
  })

  addEventListener('wheel', (e) => {
    if (e.ctrlKey || zoomed()) return
    e.preventDefault()
    if (paused() || Math.abs(e.deltaX) >= Math.abs(e.deltaY) * 2) return
    const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1)
    if (hand(d, e.timeStamp) && !readMore(d)) reel.push(d, e.timeStamp)
  }, { passive: false })
  let y = 0, at = 0, speed = 0, on = false
  addEventListener('touchstart', (e) => { on = !paused() && !zoomed() && e.touches.length === 1 && !(e.target instanceof HTMLInputElement); y = e.touches[0].clientY; at = e.timeStamp; speed = 0; reel.hold(on) }, { passive: true })
  addEventListener('touchmove', (e) => {
    if (!on || paused() || zoomed()) return
    if (e.cancelable) e.preventDefault()
    const d = y - e.touches[0].clientY, h = Math.max(1, e.timeStamp - at)
    y = e.touches[0].clientY; at = e.timeStamp; speed += (d / h - speed) * 0.5
    if (!hand(d * TOUCH)) return
    if (readMore(d)) { speed = 0; return }
    reel.push(d * TOUCH, e.timeStamp, true)
  }, { passive: false })
  const off = (e: TouchEvent) => { if (on) reel.hold(false, e.timeStamp - at < 90 ? speed : 0); on = false }
  addEventListener('touchend', off); addEventListener('touchcancel', off)

  return {
    get p() { return pinned ?? (stills ? stills()[still] : reel.p) },
    /** Page height in vh: the scrollbar keeps its old proportions; stills get one short step each. */
    height: () => Math.round(stills ? 100 + (stills().length - 1) * 55 : 1720 * LENGTH),
    set(v: number) { if (stills) { still = near(v); pinned = v } else reel.set(v); write() },
    /** Let the film play to `v` by itself; any input takes over. */
    play(v: number, seconds: number) { next = null; if (stills) { still = near(v); pinned = null; write() } else reel.go(toClock(v), seconds) },
    /** The same, but fast up to `at` and from there in `seconds`. */
    strike(v: number, at: number, rush: number, seconds: number) { this.play(v, rush); if (!stills) next = { at, to: toClock(v), seconds } },
    /** Stop where it is, softly. */
    brake() { next = null; if (!stills) reel.brake() },
    /** Leave the reel to his hand, as it runs. */
    release() { next = null; reel.release() },
    get walking() { return !stills && reel.walking },
    /** The film may not pass `p` for now, or may again (null). */
    hold(p: number | null) { wall = p },
    get through() { return !stills && reel.through },
    heading: (p: number) => (stills ? kept : reel.heading(p)),
    trim(p: number) { kept = false; if (!stills) reel.trim(p) },
    resume() { wall = null; kept = false; if (stills) turn(1); else reel.resume() },
    advance(dt: number, gate: number) {
      if (stills) return
      if (next && !reel.walking) next = null
      if (next && reel.p >= next.at) { reel.go(next.to, next.seconds); next = null }
      const was = reel.p, led = reel.led
      reel.advance(dt, performance.now(), wall === null ? gate : Math.min(gate, wall))
      if (reel.p !== was && !led) write()
    },
  }
}
