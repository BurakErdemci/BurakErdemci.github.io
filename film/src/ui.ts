import { Art } from './art'
import { clamp, span } from './core/rand'
import type { V2 } from './crack'
import { BREAK, poster } from './first'
import { T } from './districts/popup/score'
import { C, PANELS } from './districts/clips/score'
import { css, square } from './core/pin'
import type { Quad } from './sheet'

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!

/** Lower edge of the reading text, and its height; measured, because words wrap differently in every window. */
let textEnd = 0, textH = 0
/** Where the opened space sits in this window. Shared by the drawn sheet, the standing man and the DOM text. */
export function layout(W: number, H: number) {
  if (W / H < 0.9) {
    // The page is as tall as its words need: no dead paper under the buttons.
    const top = Math.round(textH ? clamp(H - textH - 78, Math.min(H * 0.46, Math.max(76, H - textH - 62)), H * 0.64) : H * 0.56), s = Math.min(0.27, (H * 0.31) / 1024)
    return { tall: true, a: [0, top + 26] as const, b: [W, top - 14] as const, s, top, palmX: W - 1330 * s, palmY: top + 30 - (1024 - 235) * s, off: [0, H * 0.62] as const, x: 22, y: top + 46, w: W - 44 }
  }
  // He stands clear of the last line, however the words wrapped.
  const s = Math.min((H * 0.575) / 1024, (W * 0.53) / 1330, textEnd ? (H - textEnd - 18) / 1008 : 1), palmX = W * 0.452, slope = 0.085 * H
  return { tall: false, a: [palmX + slope * 1.12, 0] as const, b: [palmX - slope * 0.88, H] as const, s, top: 0, palmX: palmX - 6 * s, palmY: H + 8 - (1024 - 235) * s, off: [W * 0.66, 0] as const, x: palmX + slope * 1.12 + W * 0.045, y: H * 0.15, w: W * 0.41 }
}
/** The second reading page: on the left where the book's own leaf stands up, at the foot on tall screens. */
let popH = 0
export function layoutPop(W: number, H: number) {
  if (W / H < 0.9) {
    const top = Math.round(popH ? clamp(H - popH - 74, Math.min(H * 0.4, Math.max(76, H - popH - 58)), H * 0.66) : H * 0.55)
    return { tall: true, q: [[-300, top + 24], [W + 300, top - 22], [W + 300, H + 300], [-300, H + 300]] as [V2, V2, V2, V2], x: 22, y: top + 42, w: W - 44 }
  }
  return { tall: false, q: [[-300, -300], [W * 0.462, -300], [W * 0.372, H + 300], [-300, H + 300]] as [V2, V2, V2, V2], x: Math.max(30, W * 0.05), y: Math.max(26, (H - (popH || H * 0.7)) * 0.46), w: W * 0.325 }
}
/** 0 closed, 1 open. One curve drives sheet, man and lens. */
export const OPEN = [0.948, 0.978] as const
export const opening = (p: number) => 1 - (1 - span(p, ...OPEN)) ** 3

/** A page of real text. Its lines are set whole, one after another, and leave the same way. */
class Page {
  readonly root: HTMLElement; private para: HTMLElement; private words: (string | HTMLElement)[][] = []; private parts: HTMLElement[] = []
  constructor(sel: string) {
    this.root = $(sel); this.para = this.root.querySelector('p')!
    // Whitespace ends a word. A language span can end before its punctuation.
    let separated = true
    for (const node of this.para.childNodes) {
      const lang = node instanceof HTMLElement ? node.lang : ''
      for (const text of node.textContent!.match(/\s+|\S+/g) ?? []) {
        if (/^\s/.test(text)) { separated = true; continue }
        if (separated) this.words.push([])
        separated = false
        const word = this.words[this.words.length - 1]
        if (lang) {
          const span = document.createElement('span'); span.lang = lang; span.textContent = text
          word.push(span)
        } else word.push(text)
      }
    }
  }
  /** Break the paragraph where the browser broke it. */
  lines() {
    const p = this.para
    p.replaceChildren(...this.words.flatMap((word, i) => {
      const s = document.createElement('span'); s.append(...word)
      if (word.length > 1) s.style.whiteSpace = 'nowrap'
      return i ? [' ', s] : [s]
    }))
    const rows: HTMLElement[][] = []; let y = NaN
    for (const s of p.children as unknown as HTMLElement[]) {
      if (Math.abs(s.offsetTop - y) > 2 || !rows.length) { rows.push([]); y = s.offsetTop }
      rows[rows.length - 1].push(s)
    }
    this.parts = rows.map(row => {
      const line = document.createElement('span'); line.className = 'ln'
      for (const word of row) line.append(...word.childNodes, ' ')
      line.normalize()
      return line
    })
    p.replaceChildren(...this.parts)
    this.parts.push(...this.root.querySelectorAll<HTMLElement>('.vesper, .acts a, .qr'))
    return this.root.getBoundingClientRect()
  }
  /** leave: how far apart the lines go at the end; 0 lets them all go with the page. */
  show(p: number, from: number, to: number, leave = 0) {
    const live = p > from - 0.001 && p < to + leave * this.parts.length
    if (!live && this.root.contains(document.activeElement)) $('#plain').focus({ preventScroll: true })
    this.root.style.visibility = live ? 'visible' : 'hidden'
    if (this.root.classList.contains('reader')) {
      this.root.classList.toggle('reading', live)
      if (!live && this.root.scrollTop) this.root.scrollTop = 0
    }
    // Lines carry their own visibility, so they have to be told when the page is gone too.
    this.parts.forEach((e, i) => {
      const t = span(p, from + i * 0.0018, from + 0.004 + i * 0.0018)
      // A line is either not there or there in full; it only slides the last few pixels home.
      e.style.visibility = live && t > 0 && p < to + leave * (i + 1) ? 'visible' : 'hidden'; e.style.transform = `translateX(${((1 - t) ** 3 * 22).toFixed(1)}px)`
    })
  }
}
/** Words on a board in the city: laid out flat at a fixed size, then pinned to the board's four corners. */
class Board {
  readonly root: HTMLElement; private parts: HTMLElement[]; box: DOMRect | null = null; private held = ''
  private captions: { el: HTMLElement; full: string; short: string }[]
  private onWall = false
  constructor(readonly i: number) {
    this.root = $(PANELS[i].sel)
    this.parts = [...this.root.querySelectorAll<HTMLElement>('p,a')]
    this.captions = this.parts.filter(el => el.dataset.wall).map(el => ({ el, full: el.textContent!, short: el.dataset.wall! }))
    const s = this.root.style; s.width = PANELS[i].w + 'px'; s.height = PANELS[i].h + 'px'
  }
  show(p: number, at: Quad | 'slab' | null) {
    const { from, w, h, ...b } = PANELS[this.i], to = at === 'slab' ? b.slabTo ?? b.to : b.to, live = !!at && p > from && p < to
    if (!live && this.root.contains(document.activeElement)) $('#plain').focus({ preventScroll: true })
    this.root.style.visibility = live ? 'visible' : 'hidden'
    this.parts.forEach((e, i) => { const t = span(p, from + i * 0.0013, from + 0.003 + i * 0.0013); e.style.visibility = live && t > 0 ? 'visible' : 'hidden'; e.style.translate = `${((1 - t) ** 3 * 22).toFixed(1)}px` })
    this.root.classList.toggle('down', live && at !== 'slab' && !!b.down?.(p))
    if (!live) { this.box = null; return }
    // Only the desktop wall shares its bottom edge with the printed code.
    const onWall = at !== 'slab' && p < C.m.hush[0]
    if (this.captions.length && this.onWall !== onWall) {
      this.onWall = onWall
      for (const { el, full, short } of this.captions) el.textContent = onWall ? short : full
    }
    const f = at === 'slab' ? '' : css(square(at).multiply(square([[0, 0], [w, 0], [w, h], [0, h]]).invert()))
    if (f !== this.held) {
      this.root.style.transform = this.held = f
      // Projection can leave the screen before the board leaves the shot.
      const clipped = at !== 'slab' && at.some(([x, y]) => x < 0 || y < 0 || x > innerWidth || y > innerHeight)
      const outside = clipped && this.parts.some(el => {
        if (el.tagName !== 'A') return false
        const b = el.getBoundingClientRect()
        return b.left < 0 || b.top < 0 || b.right > innerWidth || b.bottom > innerHeight
      })
      if (outside && this.root.contains(document.activeElement)) $('#plain').focus({ preventScroll: true })
      if (this.root.inert !== outside) this.root.inert = outside
    }
    if (at === 'slab') this.box = this.root.getBoundingClientRect()
    else { const x = at.map((c) => c[0]), y = at.map((c) => c[1]); this.box = new DOMRect(Math.min(...x), Math.min(...y), Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)) }
  }
}
export class UI {
  /** Left end of the fixed menu, in pixels. */ menuLeft = 1
  private boards = PANELS.map((_, i) => new Board(i))
  board(i: number, p: number, at: Quad | 'slab' | null) { this.boards[i].show(p, at) }
  private rode = ''
  /** Second page: carried off by its own leaf. The map is given for the window, the element starts at its corner. */
  ride(m: string) {
    if (m === this.rode) return
    this.rode = m
    const e = this.pages[1].root, x = e.offsetLeft, y = e.offsetTop
    if (m && e.contains(document.activeElement)) $('#plain').focus({ preventScroll: true })
    e.inert = !!m
    e.style.transform = m ? `translate(${-x}px,${-y}px) ${m} translate(${x}px,${y}px)` : ''
  }
  /** Where there are words or controls right now. Measured once per window size: asking every frame forces a layout. */
  words(first?: DOMRect) { return [...(first ? [first] : []), ...this.boxes.filter((b) => b.el.style.visibility !== 'hidden').map((b) => b.box), ...this.boards.flatMap((b) => (b.box ? [b.box] : []))] }
  /** The row of buttons has other words in it. */
  row() {
    const n = $('nav')
    // The original row is also the right anchor of Vorathul's health bar.
    // Fit the extra key inside that measure, keeping the hand and the tear in place.
    n.classList.remove('packed')
    n.style.width = ''
    if (!this.tall && document.documentElement.lang === 'tr') {
      n.classList.add('measuring')
      n.style.width = n.getBoundingClientRect().width + 'px'
      n.classList.replace('measuring', 'packed')
    }
    this.menuLeft = n.getBoundingClientRect().left
    if (this.boxes[0]) {
      const q = document.createRange(); q.selectNodeContents(n)
      this.boxes[0].box = q.getBoundingClientRect()
    }
  }
  private boxes: { el: HTMLElement; box: DOMRect }[] = []
  private pages = [new Page('#gama'), new Page('#pop')]
  private lede = $('.lede')
  readonly start = $<HTMLButtonElement>('#start')
  private tall = false
  resize(W: number, H: number) {
    this.ride('')
    textEnd = textH = popH = 0
    for (const { root } of this.pages) root.classList.remove('reader', 'reading', 'no-code')
    const r = document.documentElement.style, set = (k: string, v: number) => r.setProperty(k, v + 'px')
    const put = () => {
      const l = layout(W, H), q = layoutPop(W, H)
      set('--gx', l.x); set('--gy', l.y); set('--gw', l.w); set('--px', q.x); set('--py', q.y); set('--pw', q.w)
      return l
    }
    this.tall = put().tall
    document.documentElement.classList.toggle('tall', this.tall)
    const [gama, pop] = this.pages
    const measure = () => {
      const g = gama.lines()
      textEnd = gama.root.classList.contains('reader') ? 0 : g.bottom
      textH = g.height
      popH = pop.lines().height
      put()
    }
    measure()
    const book = layoutPop(W, H)
    if (book.y + popH > H - 12) {
      pop.root.classList.add('no-code')
      measure()
    }
    const l = layout(W, H), q = layoutPop(W, H)
    // The paper narrows as it descends. Check the widest button against the edge at its own height.
    const [, top, bottom] = q.q
    const crosses = !q.tall && [...pop.root.querySelectorAll('a')].some(a => {
      const y = q.y + a.offsetTop + a.offsetHeight
      const edge = top[0] + (bottom[0] - top[0]) * (y - top[1]) / (bottom[1] - top[1])
      return q.x + a.offsetWidth + 8 > edge
    })
    if (crosses || q.y + popH > H - 12) pop.root.classList.add('reader')
    if (l.y + textH > H - 12 || (!l.tall && l.y < 70)) gama.root.classList.add('reader')
    if (gama.root.classList.contains('reader') || pop.root.classList.contains('reader')) measure()
    // Until the picture is there the sentence is plain text, in the very places where the picture will have it.
    const f = Art.fit(W, H), L = poster(W, H, f), em = 1 / 0.8594, line = (i: number, y: number, cap: number) => { set('--l' + i, cap * em); set('--y' + i, y - cap * 0.5) }
    set('--lx', L.x); set('--nx', L.name.x); set('--l0', L.name.cap * em); set('--y0', L.name.y - L.name.cap * 0.5); set('--lj', L.name.job); set('--yj', L.name.job * 1.45 + L.name.cap * 0.14); line(1, L.line.y, L.line.cap); line(2, L.base, L.cap); line(3, L.last.y, L.last.cap)
    // The key under the finger is a real button, generous enough for a thumb.
    const b = this.start.style, w = Math.max(64, 190 * f.s), h = Math.max(56, 92 * f.s)
    b.width = w + 'px'; b.height = h + 'px'; b.transform = `translate(${f.x + 729 * f.s - w / 2}px,${f.y + 890 * f.s - h / 2}px)`
    this.row()
    this.boxes = [$('nav'), ...this.pages.map((q) => q.root)].map((el) => { const q = document.createRange(); q.selectNodeContents(el); return { el, box: q.getBoundingClientRect() } })
  }
  update(p: number) {
    this.lede.style.visibility = p < BREAK[1] ? 'visible' : 'hidden'
    if (p >= 0.05 && document.activeElement === this.start) $('#plain').focus({ preventScroll: true })
    this.start.style.display = p < 0.05 ? '' : 'none'
    // Struck out line by line as the cover is printed over them.
    this.pages[0].show(p, OPEN[1] - 0.006, T.print, 0.0009)
    this.pages[1].show(p, T.text, T.fold[1])
  }
}
