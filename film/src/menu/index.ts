import { words } from '../words'
import { DISTRICTS } from '../districts'
import { mix, smooth, span } from '../core/rand'
import { bone, city, ink, paper, red, tower, type Pen, type Point } from './city'
import { arrive, line, rail, road } from './travel'
import './map.css'

interface Film {
  button: HTMLButtonElement
  position(): number
  set(q: number): void
  seek(q: number): void
  prepare(q: number): Promise<boolean>
  calm: boolean
}

/** Where the line begins: the opening picture. It has no address of its own, the film's address is its. */
const STOPS = [{ id: '', start: 0, hold: 0 }, ...DISTRICTS]
const place = (id: string) => (id ? '#/' + id : location.pathname + location.search)

function caption(id: string) {
  switch (id) {
    case '': return [words.beginning, words.back]
    case 'gamachine': return ['GAMACHINE', words.unity]
    case 'pop-up-racers': return ['POP-UP RACERS', words.race]
    case 'klipler': return [words.clips, words.videos]
    case 'kaynak': return [words.source, words.accepted]
    case 'harness': return ['HARNESS', words.harness]
    case 'pencereler': return [words.windows, words.films]
    case 'final': return [words.contact, words.together]
    default: return [id.toLocaleUpperCase('tr'), words.jump]
  }
}

export function network({ button, position, set, seek, prepare, calm }: Film) {
  const root = document.createElement('div'), film = document.createElement('div')
  root.id = 'network'; root.hidden = true
  root.setAttribute('role','navigation'); root.setAttribute('aria-labelledby','map-title')
  root.innerHTML = `<div class="map-sheet">
    <div class="map-bed"><canvas aria-hidden="true"></canvas></div>
    <canvas aria-hidden="true"></canvas>
    <h2 class="map-title" id="map-title"><svg viewBox="0 0 48 52" aria-hidden="true"><path fill-rule="evenodd" d="M11 1h26L26 10h11q6 0 6 6v22q0 5-6 5l6 8h-6l-2-3H13l-2 3H5l6-8q-6 0-6-5V16q0-6 6-6h11ZM18 3l6 5 6-5Zm-3 40-1 2h20l-1-2Zm-5-26v12h12V17Zm16 0v12h12V17ZM10 34v4h6v-4Zm22 0v4h6v-4Z"/></svg>${words.stops}</h2>
    <div class="map-guide" aria-hidden="true"><b>← →</b> ${words.station} <b>Enter</b> ${words.go} <b>Esc</b> ${words.leave}</div>
  </div><canvas class="map-trip" aria-hidden="true"></canvas>`
  const sheet = root.querySelector<HTMLElement>('.map-sheet')!
  const [bed, rails, trip] = root.querySelectorAll('canvas')
  film.className = 'map-film'; film.inert = true
  document.body.append(root)
  button.setAttribute('aria-controls',root.id)
  let here = 0, hot = -1, drawn = -1, start = 0, lit = 0, w = 0, h = 0, tall = false
  let dots: Point[] = [], track: Point[] = [], pen: Pen, fx: Pen
  let ride: { to: number; at: number; skip: boolean } | null = null
  let placed = -1, box: ReturnType<typeof previewBox>
  let ticket = 0, focus = 0, pointer: Point | null = null
  let saved: HTMLButtonElement | undefined
  const open = () => !root.hidden
  const label = button.textContent!
  button.dataset.menu = label
  function toggle(active: boolean) {
    root.hidden = !active
    button.setAttribute('aria-expanded',String(active))
    if (active) {
      const close = document.createElement('span')
      close.textContent = words.close
      button.replaceChildren(close)
      button.setAttribute('aria-label',close.textContent)
    } else {
      button.textContent = label
      button.removeAttribute('aria-label')
    }
  }
  const links = STOPS.map(({id}, i) => {
    const link = document.createElement('a'), [name, about] = caption(id)
    link.className = 'station'; link.href = place(id)
    link.setAttribute('aria-keyshortcuts',String(i))
    link.innerHTML = `<span class="pin" aria-hidden="true">${i}</span><span class="name"><strong></strong><span></span></span>`
    link.querySelector('strong')!.textContent = name
    link.querySelector('.name span')!.textContent = about
    link.onfocus = () => highlight(i)
    link.onpointerenter = e => { if (e.pointerType !== 'touch' && !pointer) highlight(i) }
    link.onpointerleave = () => { if (!pointer && hot === i && !link.matches(':focus-visible')) highlight(-1) }
    link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (!ride) choose(i)
    }
    sheet.append(link)
    return link
  })
  function layout() {
    placed = -1
    sheet.classList.remove('upper')
    w = innerWidth; h = innerHeight; tall = w <= 760 || w <= h
    dots = links.map((link,i) => {
      const k = i/(links.length-1)
      const x = w*(tall ? .12 + (i%3 === 1 ? .065 : 0) : .125 + .75*k)
      const y = h*(tall ? .25 + .67*k : .61 - .21*k)
      link.style.left = x+'px'; link.style.top = y+'px'
      return {x,y}
    })
    track = [dots[0], ...dots.slice(1).flatMap((p,i) => line(dots[i],p,tall))]
    const density = Math.min(devicePixelRatio,2)
    if (!pen || bed.width !== Math.round(w*density) || bed.height !== Math.round(h*density)) {
      const plan = paper(bed,w,h)
      city(plan,w,h,tall)
      if (!tall) tower(plan,w,h)
    }
    pen = paper(rails,w,h); fx = paper(trip,w,h)
    paint()
  }
  function path(i: number) {
    const a = here*3, b = i*3
    return b >= a ? track.slice(a,b+1) : track.slice(b,a+1).reverse()
  }
  function paint(i = hot, t = 1) {
    pen.clearRect(0,0,w,h)
    const l = Math.max(9,w*.01)
    rail(pen,track,l*2,ink); rail(pen,track,l,bone)
    if (i < 0) return dots[here]
    const p = rail(pen,path(i),l*.62,red,t)
    pen.fillStyle = red; pen.beginPath(); pen.arc(p.x,p.y,l*.73,0,Math.PI*2); pen.fill()
    return p
  }
  function highlight(i: number) {
    if (ride || hot === i) return
    sheet.classList.remove('projecting','upper')
    placed = -1; hot = i; drawn = -1; lit = performance.now()
    if (i >= 0) {
      focus = i
      void prepare(STOPS[i].hold).then(ok => { if (ok && open() && !ride && hot === i) drawn = i })
    }
    links.forEach((l,j) => l.classList.toggle('hot',j===i))
    paint(i,calm ? 1 : 0)
  }
  function show(keyboard: boolean, pressed: number) {
    if (open()) { close(); return }
    ticket++
    placed = -1
    const p = position()
    here = focus = STOPS.reduce((at,d,i) => d.start < p-1e-5 ? i : at, 0)
    set(p)
    const main = document.querySelector('main')!
    saved = main.querySelector<HTMLButtonElement>('#source:not([hidden]) button[aria-pressed=true]') ?? undefined
    // Keep the page ruler outside the lens while the entire live picture becomes a miniature.
    main.after(document.querySelector('#scroll')!)
    film.append(...document.querySelectorAll('.final-room,#film,#pencereler,main'))
    root.after(film)
    toggle(true)
    links.forEach((l,i) => { if (i===here) l.setAttribute('aria-current','location'); else l.removeAttribute('aria-current') })
    start = pressed; layout(); frame(performance.now())
    const key = ticket
    setTimeout(() => { if (key === ticket) void prepare(STOPS[links.length-1].hold) }, 270)
    if (keyboard) links[here].focus({preventScroll:true})
    else button.focus({preventScroll:true})
  }
  function close(landed = false) {
    ticket++
    ride = null; pointer = null; highlight(-1)
    toggle(false); root.classList.remove('riding')
    sheet.style.transform = ''; sheet.style.visibility = ''; root.style.background = ''
    film.classList.remove('above'); film.style.transform = ''
    const main = document.querySelector('main')!
    const nav = button.closest('nav')!
    const ruler = document.querySelector('#scroll')!
    nav.before(...film.querySelectorAll('.final-room,#film,#pencereler'))
    ruler.before(main); main.append(ruler); film.remove()
    if (!landed) {
      set(position())
      if (saved?.isConnected && saved.getAttribute('aria-pressed') !== 'true') saved.click()
    }
    button.focus({preventScroll:true})
  }
  function choose(i: number) {
    const d = STOPS[i]
    ticket++
    fx.clearRect(0,0,w,h)
    paint(i,0)
    ride = { to:i, at:performance.now(), skip:calm }
    sheet.classList.remove('projecting','upper')
    root.classList.add('riding'); film.classList.remove('above'); film.style.transform = ''
    drawn = -1
    if (location.hash !== (d.id && '#/'+d.id)) {
      history.replaceState({...history.state, frame:position()},'')
      history.pushState({frame:d.hold, map:true},'',place(d.id))
    }
    seek(d.hold)
  }
  addEventListener('resize',() => { if (open()) layout() })

  function interrupt(e: Event) {
    if (!ride) return
    e.preventDefault(); e.stopImmediatePropagation()
    ride.skip = true
  }
  addEventListener('click',interrupt,true)
  const move = (d: number) => links[(focus+d+links.length)%links.length].focus({preventScroll:true})
  addEventListener('keydown', e => {
    if (!open()) return
    if (ride) { interrupt(e); return }
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (['PageDown','PageUp'].includes(e.key)) move(e.key === 'PageDown' ? 1 : -1)
    else if (e.key === 'Escape') close()
    else if (['ArrowRight','ArrowDown'].includes(e.key)) move(1)
    else if (['ArrowLeft','ArrowUp'].includes(e.key)) move(-1)
    else if (e.key === 'Home') links[0].focus()
    else if (e.key === 'End') links[links.length-1].focus()
    else if (/^[0-7]$/.test(e.key) && links[+e.key]) choose(+e.key)
    else if (e.key === ' ' && links.includes(e.target as HTMLAnchorElement)) choose(focus)
    else return
    e.stopImmediatePropagation(); e.preventDefault()
  },true)
  addEventListener('scroll',e => { if (open()) e.stopImmediatePropagation() },true)
  let wheel = -Infinity
  addEventListener('wheel',e => {
    if (!open() || e.ctrlKey) return
    e.preventDefault(); e.stopImmediatePropagation()
    if (!ride && e.timeStamp-wheel > 155) move(Math.sign(e.deltaY || e.deltaX))
    wheel = e.timeStamp
  },{capture:true,passive:false})
  for (const type of ['touchstart','touchmove','touchend','touchcancel']) addEventListener(type,e => {
    if (open()) e.stopPropagation()
  },{capture:true,passive:true})
  root.onpointerdown = e => { e.stopPropagation(); pointer = {x:e.clientX,y:e.clientY} }
  root.onpointercancel = () => { pointer = null }
  root.onpointerup = e => {
    if (!pointer) return
    const dx = pointer.x-e.clientX, dy = pointer.y-e.clientY
    pointer = null
    if (ride || Math.max(Math.abs(dx),Math.abs(dy)) < 14) return
    move(Math.sign(Math.abs(dy)>Math.abs(dx) ? dy : dx))
    const swallow = (event: Event) => { event.preventDefault(); event.stopImmediatePropagation() }
    root.addEventListener('click',swallow,{once:true,capture:true})
    setTimeout(()=>root.removeEventListener('click',swallow,true),0)
  }

  function previewBox(i: number) {
    const b = dots[i]
    if (tall) return { zoom: Math.max(.09,Math.min(.15,(h*.25-103)/h)), x: w*.77, y: (h*.25+62)/2 }
    // The two open banks flank the labels. Fit the live frame to the actual type on this display.
    const upper = b.x <= w/2
    sheet.classList.toggle('upper',upper)
    const gap = Math.max(15,h*.026)
    const x = upper ? Math.max(w*.21,Math.min(w*.39,b.x)) : w*.79
    let zoom = w < 1440 ? Math.min(.22,.35*h/w) : .356
    for (const link of links) {
      const box = link.querySelector('.name')!.getBoundingClientRect()
      const space = upper ? box.top : h-box.bottom
      const side = Math.max(box.left-x,x-box.right)
      zoom = Math.min(zoom,Math.max((space-2*gap)/h,2*(side-gap)/w))
    }
    return { zoom, x, y:upper ? gap+h*zoom/2 : h-gap-h*zoom/2 }
  }

  function frame(now: number, blocked = false) {
    if (!open()) return
    const a = dots[here], origin = `${a.x}px ${a.y}px`
    if (!ride) {
      const k = calm ? 1 : smooth(span(now,start,start+235))
      sheet.style.transformOrigin = origin
      sheet.style.transform = k===1 ? '' : `scale(${1+3*(1-k)})`
      if (k<1) {
        film.classList.add('above')
        film.style.transform = `translate(${k*a.x}px,${k*a.y}px) scale(${1-k})`
        return
      }
      const tracing = hot>=0 && lit && !calm
      if (tracing) {
        paint(hot,smooth(span(now-lit,0,220)))
        if (now-lit>=220) lit = 0
      }
      film.classList.toggle('above',drawn>=0)
      if (drawn<0) {
        film.style.transform = 'scale(0)'
        return null
      }
      if (placed===drawn && !tracing) return STOPS[drawn].hold
      if (placed!==drawn) {
        sheet.classList.add('projecting')
        box = previewBox(drawn); placed = drawn
      }
      const b = dots[drawn], { x, y, zoom } = box
      if (!tall) {
        paint(drawn,calm || !lit ? 1 : smooth(span(now-lit,0,220)))
        const leader = [b,{x:b.x,y:mix(b.y,y,.64)},{x,y}]
        rail(pen,leader,6,ink); rail(pen,leader,2,bone)
      }
      film.style.transform = `translate(${x-w*zoom/2}px,${y-h*zoom/2}px) scale(${zoom})`
      return STOPS[drawn].hold
    }
    // Keep the lit map in view if the set is late. Never hold on a sheet of blank road.
    const d = STOPS[ride.to], elapsed = Math.min(blocked ? 335 : Infinity,Math.max(0,now-ride.at))
    if (!blocked && (ride.skip || elapsed>=1110)) { close(true); return }
    if (ride.skip) return null
    fx.clearRect(0,0,w,h)
    if (elapsed < 550) {
      const tip = paint(ride.to,smooth(span(elapsed,0,355))), k = smooth(span(elapsed,140,550))
      sheet.style.transformOrigin = '0 0'
      sheet.style.transform = `translate(${mix(tip.x,w/2,k)}px,${mix(tip.y,h/2,k)}px) scale(${1+k**3*13}) translate(${-tip.x}px,${-tip.y}px)`
      if (elapsed>350) road(fx,w,h,span(elapsed,350,550))
    } else {
      root.style.background = 'transparent'; sheet.style.visibility = 'hidden'
      arrive(fx,w,h,d.id,span(elapsed,550,1110),film)
    }
    return blocked ? null : d.hold
  }
  return { show, open, close, frame, riding: () => !!ride }
}
