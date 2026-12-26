import { $, $$, calm, drawn, follow, narrow, near, page, part, run, smooth, span } from './page'

/** The crew, then the sheet tears and behind it is what the crew made. */
near('gamachine', async () => {
  const { el, stage } = part('gamachine'), flight = $<HTMLVideoElement>('video.sky', el), vesper = $('.vesper', el)
  const buttons = $$('.crew button', el), crew = await Promise.all($$<HTMLImageElement>('.crew [data-svg]', el).map(drawn)), stalls = await drawn($<HTMLImageElement>('.stalls', el)), arms = $$<SVGGElement>('.arms', stalls)
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    if (calm()) return
    const s = crew[i]; s.classList.remove('hop'); void s.getBoundingClientRect(); s.classList.add('hop'); setTimeout(() => s.classList.remove('hop'), 900)
  }))
  let over = 0
  function cheer() {
    if (calm()) return
    const hands = (up: boolean) => arms.forEach((a, i) => { a.style.display = up && i % 3 ? '' : 'none' })
    stalls.classList.remove('cheer'); hands(true); void stalls.getBoundingClientRect(); stalls.classList.add('cheer')
    clearTimeout(over); over = window.setTimeout(() => { stalls.classList.remove('cheer'); hands(false) }, 2300)
  }
  vesper.addEventListener('click', (e) => { if (!(e.target as Element).closest('a')) cheer() })
  let flown = false
  const move = (p: number) => {
    const gone = narrow.matches ? 1 : calm() ? +(p >= 0.5) : smooth(span(p, 0.16, 0.86))
    stage.style.setProperty('--gone', gone.toFixed(4)); stage.classList.toggle('opened', gone > 0.55); stage.classList.toggle('glad', gone > 0.04)
    if (gone < 0.3 || flown || calm() || (narrow.matches && vesper.getBoundingClientRect().top > page.height * 0.5)) return
    flown = true; void run(flight)
    // It ends on the very picture that stands behind it, and that one is sharper.
    flight.addEventListener('ended', () => { flight.classList.remove('playing'); cheer() }, { once: true })
  }
  follow('gamachine', move); move(part('gamachine').p)
})
