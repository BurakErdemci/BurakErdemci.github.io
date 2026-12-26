import { $, $$, calm, clamp, loops, mix, narrow, near, page, part, seen, smooth, span } from './page'

/** One drawing of a kart on its lap: where it lies on the sheet, where the kart then stands, and where the drawing hangs from there. */
type Cel = [x: number, y: number, w: number, h: number, px: number, py: number, dx: number, dy: number]

/** The book gets up as you come, exactly as its text says, and five of its racers drive round it. */
loops('pop-up-racers')
near('pop-up-racers', async () => {
  const me = part('pop-up-racers'), book = $('.book', me.el), key = $('.fold-key', me.el)
  const pieces = $$('.layer,.letter,.cloud,.flower,.kart,.phone', book).map((e) => ({ e, kind: e.classList[0], late: clamp((parseFloat(e.style.top) + parseFloat(e.style.height) - 44) / 17), i: +e.style.getPropertyValue('--d') }))
  const { scale, at } = (await (await fetch('/sade/book/karts.json')).json()) as { scale: number; at: Record<string, Cel[]> }
  const laps = Object.values(at), N = laps[0].length, pens = $$<HTMLCanvasElement>('.race', book).map((c) => c.getContext('2d')!)
  // Whoever is beyond the ends of the oval is behind the hill.
  const ends = laps[0].reduce(([l, r], c) => [c[4] < l[4] ? c : l, c[4] > r[4] ? c : r], [laps[0][0], laps[0][0]]), beyond = (ends[0][5] + ends[1][5]) / 2
  let sheet: ImageBitmap | null = null, shut = false, open = -1, frame = 0, last = 0, lap = calm() ? 1 : 0, push = 0, y0 = scrollY, odd = false
  /** Over the mark and back. */
  const spring = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2)
  function fold(v: number) {
    for (const { e, kind, late, i } of pieces) {
      const s = e.style
      if (kind === 'letter') { const u = span(v, 0.5 + i * 0.022, 0.74 + i * 0.022), t = spring(u); s.visibility = u ? '' : 'hidden'; s.transform = `translateY(${(1 - t) * -34}rem) rotate(${(1 - t) * (i % 2 ? 40 : -30)}deg)` }
      else if (kind === 'cloud') { const u = span(v, 0.4, 0.8); s.visibility = u ? '' : 'hidden'; s.transform = `translateY(${(1 - spring(u)) * -52}rem)` }
      else { const from = kind === 'phone' ? 0.56 : 0.06 + late * 0.5, t = spring(span(v, from, from + (kind === 'phone' ? 0.3 : 0.26))); s.visibility = t < 0.02 ? 'hidden' : ''; s.transform = t === 1 ? '' : `rotateX(${((1 - t) * -91).toFixed(1)}deg)` }
    }
  }
  function race() {
    for (const g of pens) g.clearRect(0, 0, 1240, 380)
    const up = smooth(span(open, 0.8, 1))
    if (!sheet || !up) return
    const f = ((lap / (2 * Math.PI)) % 1) * N, a = Math.floor(f), u = f - a
    const cars = laps.map((l) => { const p = l[a], q = l[(a + 1) % N]; return { cel: u < 0.5 ? p : q, x: mix(p[4], q[4], u), y: mix(p[5], q[5], u) } }).sort((a, b) => a.y - b.y)
    for (const { cel: [sx, sy, sw, sh, , , dx, dy], x, y } of cars) pens[y < beyond ? 0 : 1].drawImage(sheet, sx, sy, sw, sh, (x + dx - 600) * 2, (y + dy - 410 + (sh / scale) * (1 - up)) * 2, (sw / scale) * 2, (sh / scale) * 2 * up)
  }
  const still = () => { open = +!shut; fold(open); race() }
  function tick(t: number) {
    frame = 0
    if (!me.on) return
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t
    const want = shut ? 0 : narrow.matches ? smooth(span(page.height * 0.92 - book.getBoundingClientRect().top, 0, page.height * 0.5)) : smooth(span(me.p, -0.78, -0.06))
    const v = open < 0 ? want : open + clamp(want - open, -dt * 2.6, dt * 1.9)
    if (v !== open) { open = v; fold(v) }
    push = Math.max(push * 0.955, Math.min(5, Math.abs(scrollY - y0) / 26)); y0 = scrollY; lap += dt * (0.62 + push * 0.5)
    // At their own pace every second picture is enough.
    if (push > 0.3 || open < 1 || (odd = !odd)) race()
    frame = requestAnimationFrame(tick)
  }
  const wake = (on: boolean) => { if (calm()) still(); else if (on && !frame) { last = performance.now(); frame = requestAnimationFrame(tick) } }
  seen('pop-up-racers', wake); wake(me.on)
  key.addEventListener('click', () => { shut = !shut; key.textContent = shut ? key.dataset.open! : key.dataset.close!; if (calm()) still() })
  book.addEventListener('click', () => { push = 5 })
  // Decoded away from the page: the sheet is large enough to be felt while scrolling.
  sheet = await createImageBitmap(await (await fetch('/sade/book/karts.webp')).blob())
  if (calm()) race()
})
