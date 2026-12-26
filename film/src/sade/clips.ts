import { $, $$, beat, calm, clamp, follow, narrow, near, part, wait } from './page'

/** Four clips on one stage: the whole of it is painted over by the one you choose. */
const { el, stage } = part('klipler'), board = $('.board', stage), IDS = ['yaw', 'merge', 'sabah', 'vorathul'] as const
const worlds = IDS.map((id) => $('.w-' + id, stage)), bill = IDS.map((id) => $('.clip-' + id, stage))

/* ---- drawings of one figure, one at a time, each held */
class Cast {
  private drawings: Map<string, HTMLImageElement>
  private shown: HTMLImageElement
  constructor(readonly el: HTMLElement) { this.drawings = new Map($$<HTMLImageElement>('.pose', el).map((i) => [i.dataset.pose!, i])); this.shown = [...this.drawings.values()][0] }
  /** Fetches what the page has only named. */
  load(...names: string[]) {
    return Promise.all((names.length ? names.map((n) => this.drawings.get(n)!) : [...this.drawings.values()]).map((i) => { if (!i.src) i.src = i.dataset.src!; return i.decode().catch(() => {}) }))
  }
  async show(name: string) {
    const next = this.drawings.get(name)!
    await this.load(name)
    this.shown.hidden = true; next.hidden = false; this.shown = next
  }
  blow(frames: Keyframe[], ms: number) { if (!calm()) this.el.animate(frames, { duration: ms, easing: 'steps(4)' }) }
}
const quake = (world: HTMLElement, rem: number) => { if (!calm()) world.animate([{ translate: `0 ${rem}rem` }, { translate: `${-rem * 0.6}rem ${-rem * 0.5}rem` }, { translate: `${rem * 0.3}rem ${rem * 0.2}rem` }, { translate: '0 0' }], { duration: 260, easing: 'steps(5)' }) }

/* ---- which world */
let now = 0, front = 1, inking = 0, arriving = 0
const arrivals: ((() => void) | undefined)[] = []
bill[0].classList.add('chosen')
function choose(i: number) {
  if (i === now) return
  const old = now, on = i > old
  now = i; stage.dataset.world = IDS[i]
  // The words change their ink when the new world has reached them, not before.
  const ink = () => { stage.dataset.ink = IDS[i]; bill.forEach((l, j) => l.classList.toggle('chosen', j === i)) }
  clearTimeout(inking); clearTimeout(arriving)
  for (const w of worlds) w.style.visibility = ''
  if (calm()) { ink(); return }
  inking = window.setTimeout(ink, 230)
  worlds[old].style.visibility = 'visible'; worlds[i].style.zIndex = String(++front); board.style.zIndex = String(front + 1)
  const H = [0, 14, 31, 45, 60, 78, 100], edge = (x: number) => `polygon(${H.map((h, k) => `${x + (k % 2 ? 3.4 : -2.6) - h * 0.14}% ${h}%`).join(',')},${on ? '130% 100%,130% 0' : '-30% 100%,-30% 0'})`
  worlds[i].animate([{ clipPath: edge(on ? 122 : -8) }, { clipPath: edge(on ? -8 : 122) }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { if (now === i) worlds[old].style.visibility = '' }
  stage.classList.remove('arriving', 'settled'); void stage.offsetWidth; stage.classList.add('arriving')
  arriving = window.setTimeout(() => { stage.classList.remove('arriving'); stage.classList.add('settled') }, 1250)
  arrivals[i]?.()
}
// Scrolling changes the world only when it reaches the next one, so what the pointer or a click has chosen stays.
let step = 0
follow('klipler', (p) => { const i = clamp(Math.round(p * 1.5), 0, 3); if (!narrow.matches && i !== step) { step = i; choose(i) } })
let resting = 0
bill.forEach((l, i) => {
  l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch' || narrow.matches) return; clearTimeout(resting); resting = window.setTimeout(() => choose(i), 160) })
  l.addEventListener('pointerleave', () => clearTimeout(resting))
  $<HTMLAnchorElement>('h3 a', l).addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    if (narrow.matches) { l.scrollIntoView({ block: 'center' }); return }
    const was = scrollY
    location.hash = IDS[i]
    if (scrollY === was) choose(i)
  })
})
near('klipler', () => { for (const i of $$<HTMLImageElement>('.world img[src]', el)) { i.loading = 'eager'; i.decode().catch(() => {}) } })

/* ---- You're Absolutely Wrong: the pointer pulls the two halves of her apart; touch her and she has had enough */
const her = new Cast($('.rage', stage))
stage.addEventListener('pointermove', (e) => {
  if (calm() || e.pointerType === 'touch' || now !== 0) return
  worlds[0].style.setProperty('--slide', (clamp((e.clientX / innerWidth - 0.5) * 2) * 30 - 13).toFixed(1) + 'rem')
})
let raging = false
worlds[0].addEventListener('pointerenter', () => void her.load(), { once: true })
worlds[0].addEventListener('click', async () => {
  if (raging) return
  raging = true; await her.load()
  await her.show('raise'); worlds[0].classList.add('raging')
  await wait(300); await her.show('stomp'); quake(worlds[0], 1.6)
  await wait(420); await her.show('scream'); quake(worlds[0], 0.7)
  await wait(1300); worlds[0].classList.remove('raging'); raging = false
})

/* ---- Merge Conflict: two girls fight over a line of code, one drawing a second */
const blue = new Cast($('.cast.blue', stage)), orange = new Cast($('.cast.orange', stage))
const ROUNDS = [['b-lunge', 'o-recoil'], ['b-high', 'o-raise'], ['b-recoil', 'o-lunge'], ['b-high', 'o-roar'], ['b-kick', 'o-recoil'], ['b-whip', 'o-whip'], ['b-recoil', 'o-lunge'], ['b-lunge', 'o-raise']]
near('klipler', () => void Promise.all([blue.load(), orange.load()]).then(() => beat('klipler', 1, (n) => {
  if (now !== 1 && !narrow.matches) return
  const [b, o] = ROUNDS[n % ROUNDS.length], hit = (name: string) => /recoil/.test(name)
  void blue.show(b); void orange.show(o)
  blue.blow([{ translate: hit(b) ? '3rem 0' : '-3.5rem .6rem' }, { translate: '0 0' }], 170); orange.blow([{ translate: hit(o) ? '-3rem 0' : '3.5rem .6rem' }, { translate: '0 0' }], 170)
})))

/* ---- Vorathul: every patch is a blow. He answers, he weakens, he falls. */
const giant = new Cast($('.giant', stage)), key = $('.patch-key', stage), bar = $('.life', stage)
/** The drawing he stands in with so many patches still to come. */
const STANDS = ['down', 'topple', 'knee', 'last-try', 'struck', 'horn', 'guard', 'sweep', 'cock', 'slam', 'wind'], FULL = STANDS.length - 1
let life = FULL
arrivals[3] = async () => {
  await giant.load()
  if (life < FULL || now !== 3) return
  await wait(560); if (life < FULL || now !== 3) return
  await giant.show('slam'); quake(worlds[3], 1.8)
  await wait(900); if (life === FULL) await giant.show('wind')
}
if (narrow.matches || calm()) near('klipler', () => void giant.load())
key.addEventListener('click', async () => {
  const back = !life
  life = back ? FULL : life - 1
  bar.style.setProperty('--life', String(life / FULL)); key.textContent = life ? key.dataset.patch! : key.dataset.undo!
  const at = life
  if (back) { await giant.show('rise'); await wait(620); if (life === at) await giant.show('wind'); return }
  giant.blow([{ filter: 'brightness(2.6)', translate: '1.4rem .4rem' }, { filter: 'none', translate: '-.8rem 0' }, { translate: '0 0' }], 220)
  await giant.show(STANDS[at])
  quake(worlds[3], /slam|sweep|topple|down/.test(STANDS[at]) ? 1.6 : 0.5)
})
