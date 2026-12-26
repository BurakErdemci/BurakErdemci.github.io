import { $, $$, beat, calm, drawn, follow, narrow, near, part, wait } from './page'

type Strap = 'memory' | 'tools' | 'rules' | 'audit'
/** Where the spark of a strap flies, in shares of the team's picture. */
const SPARK: Record<Strap, [number, number]> = { memory: [50, 47], tools: [63, 81], rules: [39, 70], audit: [67, 56] }

/** Take a strap off and see what the horse is like without it: the film's own misprints (districts/kaynak/misprint.ts). */
near('harness', async () => {
  const { el, stage } = part('harness'), team = $('.team', el), say = $('#straps-say'), first = say.innerHTML
  const { boots } = (await (await fetch('/sade/horse.json')).json()) as { boots: [number, number, number][] }
  const [whole, raven] = await Promise.all($$<HTMLImageElement>('[data-svg]', el).map(drawn))
  // Four sheets on one another: twelve times a second only the legs are drawn anew, never the horse.
  const horse = document.createElement('div'); horse.className = 'horse'; whole.replaceWith(horse); whole.classList.remove('horse')
  for (const names of [['second', 'far'], ['body'], ['near', 'fifth', 'hoof', 'tools'], ['head', 'memory', 'rules', 'audit']]) {
    const sheet = whole.cloneNode(false) as SVGSVGElement
    sheet.append(...names.map((n) => $<SVGGElement>(`:scope > .${n}`, whole))); horse.append(sheet)
  }
  const g = (n: string) => $<SVGGElement>('.' + n, horse), show = (e: SVGElement, on: boolean) => { e.style.display = on ? '' : 'none' }
  const strides = Array.from({ length: 10 }, (_, i) => $$<SVGGElement>('.p' + i, horse)), wings = [0, 1, 2, 3].map((i) => $<SVGGElement>('.p' + i, raven))
  const buttons = $$<HTMLButtonElement>('.straps button'), all = buttons.map((b) => b.dataset.strap as Strap), off = new Set<Strap>()
  let frame = 0, shown = 0
  function pose() {
    strides[shown].forEach((e) => show(e, false)); strides[frame].forEach((e) => show(e, true)); shown = frame
    // The boot is pinned to the cannon bone.
    const [x, y, r] = boots[frame], j = frame % 3
    g('boot').setAttribute('transform', `translate(${x} ${y}) rotate(${r} 663.5 495.5)`)
    const up = frame > 2 && frame < 7 ? -1.57 * Math.sin(((frame - 2) / 5) * Math.PI) : 0, slip = off.has('tools') ? [-2.6, 1.4, -0.9][j] : 0
    horse.style.translate = `${slip}rem ${up.toFixed(2)}rem`
    if (off.has('rules')) g('head').setAttribute('transform', `rotate(${[-34, -21, -43][j]} 800 117)`)
    if (off.has('memory')) { g('second').setAttribute('transform', `translate(${1000 + j * 6} ${-j * 5}) scale(-1 1) rotate(${-6 * j} 600 200)`); g('hoof').setAttribute('transform', `translate(${j * 7 - 10} 4) rotate(${(frame % 2) * 6} 440 0)`) }
    if (off.has('audit')) g('fifth').setAttribute('transform', `rotate(${[-7, 4, 9][j]} 470 310)`)
  }
  function dress() {
    const on = (s: Strap) => !off.has(s)
    for (const s of ['memory', 'tools', 'rules', 'audit'] as const) show(g(s), on(s))
    show(g('second'), !on('memory')); show(g('hoof'), !on('memory')); show(g('bit'), on('rules')); show(g('fifth'), !on('audit'))
    if (on('rules')) g('head').removeAttribute('transform')
    pose()
  }
  function strap(s: Strap, on: boolean, tell = false) {
    if (on) off.delete(s); else off.add(s)
    const button = buttons[all.indexOf(s)]
    button.setAttribute('aria-pressed', String(on)); dress()
    if (tell) { const about = on ? buttons.find((b) => off.has(b.dataset.strap as Strap)) : button; if (about) say.textContent = about.dataset.off!; else say.innerHTML = first }
    if (calm()) return
    const spark = document.createElement('i')
    spark.className = 'spark'; spark.style.cssText = `left:${SPARK[s][0]}%;top:${SPARK[s][1]}%`; team.append(spark); setTimeout(() => spark.remove(), 260)
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => strap(all[i], b.getAttribute('aria-pressed') !== 'true', true)))

  // Horse, driver, town and film move on one beat, so the screen is painted twelve times a second and not each time one of them stirs.
  const town = $('.town', stage), driver = $('.driver img', stage), strip = $('.strip', stage)
  let way = 0
  beat('harness', 12, (n) => {
    const slip = off.has('tools')
    frame = (frame + (slip ? 2 : 1)) % 10; pose()
    if (!slip) { way = (way + 0.42) % 189.1; town.style.transform = `translateX(${(-way * (narrow.matches ? 0.5 : 1)).toFixed(2)}rem)` }
    strip.style.setProperty('--slide', (slip ? (n % 2) * 0.8 : -(n % 4) * 0.7) + 'rem')
    driver.style.transform = `translateX(${-((n >> 1) % 4) * 25}%)`
    if (n % 2) wings.forEach((w, i) => show(w, i === (n >> 1) % 4))
  })

  // Once, on the first arrival: he comes in wild and the four straps go on.
  let met = calm() || part('harness').p > 0.5
  if (!met) all.forEach((s) => off.add(s))
  const arrive = async (p: number) => {
    if (met || p < -0.3) return
    met = true; await wait(260)
    for (const [i, s] of all.entries()) { if (buttons[i].getAttribute('aria-pressed') === 'true') strap(s, true); await wait(170) }
  }
  follow('harness', arrive); dress(); void arrive(part('harness').p)
})
