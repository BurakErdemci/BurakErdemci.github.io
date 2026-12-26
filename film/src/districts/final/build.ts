import { words } from '../../words'
import { Group, Matrix3, Vector3 } from 'three'
import { css, square } from '../../core/pin'
import type { Quad } from '../../sheet'
import { mix, smooth, span } from '../../core/rand'
import { F } from './score'
import './room.css'

export type Finale = Awaited<ReturnType<typeof build>>
const rect = (w: number, h: number): Quad => [[0, 0], [w, 0], [w, h], [0, h]]
const box = (w: number, h: number) => square(rect(w, h)).invert()
const address = 'erdemciburakemre@gmail.com'

/** `grain`: size of the layers against the drawing. Each is a surface of its own, kept at the density of the screen:
 * at full size one of them takes 220 MB on a phone, and the phone closes the page. */
export async function build(canvas: HTMLCanvasElement, rewind: () => void, grain = 1) {
  const base = '/art/finale/', small = grain < 1 ? 'small/' : ''
  const art = await (await fetch(base + 'manifest.json')).json()
  const layer = (name: string) => {
    const img = new Image()
    img.src = base + small + art.layers[name].src
    img.alt = ''
    img.className = name
    return img
  }
  const rear = layer('room'), desk = layer('desk'), items = layer('items'), chair = layer('chair')
  const away = layer('body-away'), turned = layer('body-turned')
  await Promise.all([rear, desk, items, chair, away, turned].map(img => img.decode()))

  const root = document.createElement('section')
  root.id = 'final'
  root.setAttribute('aria-label', words.reach)
  root.innerHTML = `
    <div class="table"></div>
    <div class="post" aria-hidden="true"></div>
    <div class="glass">
      <strong class="protest" aria-hidden="true">${words.dont}</strong>
      <div class="shutters" aria-hidden="true"><b></b></div>
      <p>${words.sentence}</p>
      <form autocomplete="off">
        <label for="next-project">${words.next}</label>
        <div><input id="next-project" maxlength="500" placeholder="${words.together}" enterkeyhint="go" aria-describedby="draft">
        <i></i><button type="submit">${words.email} <svg aria-hidden="true" viewBox="0 0 32 22"><path d="M29 1V13H5M13 4L4 13L13 21"/></svg></button></div>
        <span class="sr" id="draft">${words.draft}</span>
      </form>
    </div>
    <div class="wall">
      <a href="mailto:${address}">${address}</a>
      <div><a href="https://www.linkedin.com/in/burak-erdemci-a3994833b/">LinkedIn ↗</a>
      <a href="https://github.com/BurakErdemci">GitHub ↗</a></div>
      <p><bdi lang="tr">Eskişehir.</bdi> <span>${words.available}</span></p>
    </div>
    <button type="button" class="undo" aria-label="${words.rewind}"><span>${words.undo}</span></button>`
  const get = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const table = get('.table'), glass = get('.glass'), wall = get('.wall'), undo = root.querySelector<HTMLButtonElement>('.undo')!
  const form = root.querySelector('form')!, input = root.querySelector('input')!
  undo.onclick = rewind
  // On macOS Home and End can scroll the document even inside a single-line field.
  input.onkeydown = e => {
    e.stopPropagation()
    if (e.isComposing || e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key === 'PageUp' || e.key === 'PageDown') e.preventDefault()
    if (e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const end = e.key === 'End' ? input.value.length : 0
    const anchor = e.shiftKey ? (input.selectionDirection === 'backward' ? input.selectionEnd : input.selectionStart) ?? end : end
    input.setSelectionRange(Math.min(anchor, end), Math.max(anchor, end), end ? 'forward' : 'backward')
    input.scrollLeft = end ? input.scrollWidth : 0
  }
  form.onsubmit = e => {
    e.preventDefault()
    location.href = `mailto:${address}?subject=${encodeURIComponent(words.subject)}&body=${encodeURIComponent(input.value)}`
  }
  // The elbow is the hinge. Cut both exposures on the same fold.
  const arms = [away, turned].map(body => {
    const arm = body.cloneNode() as HTMLImageElement
    arm.className = 'sleeve'
    return arm
  })
  away.className = turned.className = 'coat'
  table.append(items, undo, away, turned, ...arms, chair)
  for (const e of [root, rear]) e.style.setProperty('--grain', grain + '')
  const coarse = new Matrix3().set(1/grain,0,0,0,1/grain,0,0,0,1), laid = (m: Matrix3) => m.clone().multiply(coarse)
  root.append(table)
  root.prepend(desk)
  rear.className = 'final-room'
  rear.hidden = root.hidden = true
  canvas.before(rear)
  document.querySelector('main')!.append(root)
  const screen = square(art.screen.quad)
  const post = get('.post'), shutter = get('.shutters')
  const prompt = get('.glass p')
  const point = new Vector3()
  let last = '', aspect = 1
  // The top row is measured while all its keys are out: a film that plays by itself folds some of them away and brings them back at the desk.
  let row = '', keys = { left: Infinity, bottom: 0 }
  const measure = (size: string) => {
    if (row === size || document.documentElement.classList.contains('watching')) return
    const seen = Array.from(document.querySelectorAll('nav :is(a,button)'), e => e.getBoundingClientRect()).filter(r => r.width && r.top < 40)
    if (!seen.length) return
    row = size
    keys = { left: Math.min(...seen.map(r => r.left)), bottom: Math.max(...seen.map(r => r.bottom)) }
  }
  /** The address and the lines under it, in pixels of the room. */
  const LINES = { x: 997, y: 156, address: 734, height: 250 }
  function frame(p: number, w: number, h: number) {
    if (p > F.start - .1) measure(w + '/' + h)
    if (p <= F.start) {
      if (!root.hidden) {
        root.hidden = rear.hidden = true
        canvas.style.transform = canvas.style.transformOrigin = ''
        last = ''
      }
      return
    }
    const mobile = w / h < 1.27 || w < 850
    const vv = window.visualViewport
    const top = mobile && vv && vv.scale === 1 ? vv.offsetTop : 0
    const height = mobile && vv && vv.scale === 1 ? vv.height : h
    const size = [w,h,height,top,p].join('/')
    if (last !== size) {
      last = size
      root.hidden = rear.hidden = false
      root.classList.toggle('portrait', mobile)
      const short = height < 670
      root.classList.toggle('short', mobile && short)
      const lip = short ? 88 : 126
      const line = smooth(span(p,F.look,F.line))
      const bottom = top + height - (mobile ? lip*line : 0)
      const wide = w / 3072
      const sy = Math.min(height / 1990, wide * 1.2)
      const s = mobile ? Math.min(w/2360, Math.max(80,height-lip-268)/1900) : Math.min(sy, wide * 1.06)
      const x = w - (mobile ? 2860 : 3072) * s
      const y = bottom - 2048 * s
      const room = new Matrix3().set(wide, 0, 0, 0, sy, bottom - 2048*sy, 0, 0, 1)
      const figure = new Matrix3().set(s, 0, x, 0, s, y, 0, 0, 1)
      const set = mobile ? new Matrix3().set(Math.max(wide,s),0,Math.min(x,0),0,s,y,0,0,1) : room
      const monitorH = mobile ? Math.max(180, y + 120*s - top - 78) : 400
      const monitorW = mobile ? w-28 : 720
      const monitor = mobile
        ? square([[12,top+78],[w-12,top+84],[w-12,top+74+monitorH],[12,top+78+monitorH]])
        : room.clone().multiply(screen)
      // Move the four corners first. The inverse pins the room to the moving glass,
      // including at the first frame where the bezel is exactly out of sight.
      const pull = .96 + .04*smooth(span(p,F.start,F.room))
      const corners = rect(w,h).map(([a,b],i) => {
        point.set(i===1 || i===2 ? 1 : 0, i>1 ? 1 : 0, 1).applyMatrix3(monitor)
        return [mix(a,point.x/point.z,pull), mix(b,point.y/point.z,pull)]
      }) as Quad
      const pane = square(corners)
      const lens = pane.clone().multiply(monitor.invert())
      const onSet = (m: Matrix3) => pull === 1 ? css(m) : css(lens.clone().multiply(m))
      rear.style.transform = desk.style.transform = onSet(laid(set))
      post.hidden = !mobile
      if (mobile) {
        post.style.transform = onSet(set.clone().multiply(new Matrix3().set(1,0,936,0,1,(top + 79 + monitorH - y) / s,0,0,1)))
        post.style.height = Math.max(0, 1480 + (y - top - 79 - monitorH) / s) + 'px'
      }
      table.style.transform = onSet(laid(figure))
      if (mobile) wall.style.transform = 'translateY(' + bottom + 'px)'
      else {
        // The label on the first key changes width by a few letters, hence the margin. Where the row reaches the address, the lines go under the row and shrink to what the monitor leaves them.
        const left = wide * LINES.x, high = bottom - 2048*sy + LINES.y*sy
        const under = left + wide*LINES.address + w*.015 > keys.left
        const edge = room.clone().multiply(screen) // `monitor` is inverted by now
        const [a, b] = [0, 1].map(x => point.set(x, 0, 1).applyMatrix3(edge).toArray()).map(([x, y, z]) => [x/z, y/z])
        const lid = a[1] + (b[1] - a[1]) * (left - a[0]) / (b[0] - a[0]) - 44*sy
        const y = under ? Math.max(high, keys.bottom + 12) : high
        const k = under ? Math.min(1, (lid - y) / (LINES.height*sy)) : 1
        wall.style.transform = css(new Matrix3().set(wide*k,0,left,0,sy*k,y,0,0,1))
      }
      glass.style.width = monitorW+'px'
      glass.style.height = monitorH+'px'
      glass.style.transform = css(pane.clone().multiply(box(monitorW,monitorH)))
      canvas.style.transformOrigin = '0 0'

      const answer = smooth(span(p,F.blink,F.answer))
      const reach = smooth(span(p,F.reach,F.finger))
      const shut = p < F.blink ? smooth(span(p,F.away,F.blink)) : 1-answer
      shutter.style.setProperty('--shut', (shut * 51)+'%')
      shutter.hidden = shut === 0
      shutter.style.setProperty('--light', (1-answer)+'')
      prompt.hidden = p < F.blink
      prompt.style.transform = 'translateY(' + (answer-1)*100 + '%)'
      form.hidden = line === 0
      form.inert = line < 1
      form.style.transform = 'translateY(' + (1-line)*100 + '%)'
      wall.hidden = mobile ? line === 0 : p < F.line
      wall.inert = line < 1
      undo.hidden = p < F.reach
      undo.disabled = p < F.finger
      undo.style.setProperty('--key', Math.max(1, 84/(s*262))+'')
      undo.classList.toggle('ready', p >= F.finger)
      for (const arm of arms) arm.style.transform = 'rotate(' + reach*18 + 'deg)'
      turned.hidden = arms[1].hidden = p < F.look
      away.hidden = arms[0].hidden = !turned.hidden

      // The live drawing keeps its proportions when the two lines take their space.
      const head = (mobile ? short ? 36 : 43 : 58)*answer, foot = (mobile ? short ? 78 : 96 : 126)*line
      const band = (monitorH - head - foot) / monitorH
      const bleed = pull * art.screen.bleed / 800
      const live = new Matrix3().set(1+2*bleed,0,-bleed,0,band+2*bleed,head/monitorH-bleed,0,0,1)
      canvas.style.transform = css(pane.multiply(live).multiply(box(w,h)))
      aspect = mix(w/h, mobile ? monitorW/monitorH : 1.8*wide/sy, pull) / band
    }
    return { picture: p < F.blink ? F.start : .47, aspect }
  }
  return { frame, chunks: [], textures: [], extra: new Group() }
}
