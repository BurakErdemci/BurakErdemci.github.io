// Run with Node 24 beside the owner's sparse 4.3 checkout. No app or React build required.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const { chromium } = createRequire(import.meta.url)(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
const src = resolve('../malzeme-gamachine/kaynak-43/Frontend/frontend/renderer')
const art = pathToFileURL(src + '/components/robot/robotArt.ts').href
const { robotMarkup } = await import(art)
const poses = readFileSync(src + '/components/robot/poses.ts', 'utf8').replace("'./robotArt'", JSON.stringify(art))
const { POSES } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(poses)))
const names = ['Claude Code', 'Codex', 'Antigravity', 'Copilot', 'Cursor', 'OpenCode', 'Kimi Code']
const cast = ['claude', 'codex', 'antigravity', 'copilot', 'cursor', 'opencode', 'kimi']
const browser = await chromium.launch({
  executablePath:
    process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
})
try {
  const page = await browser.newPage({ viewport: { width: 2400, height: 1420 } })
  const robot = (i, pose) => {
    const p = POSES[pose]
    return `<div class="rb is-set is-full" data-eyes="${p.eyes}" data-mouth="${p.mouth}" data-held="${p.held}">${
      robotMarkup(cast[i], true)
    }</div>`
  }
  const phases = ['lead', 'play', 'read', 'write', 'ask', 'run', 'done']
  const css = readFileSync(src + '/styles/gm/robots.css', 'utf8')
  await page.setContent(
    `<style>${css}
    body{margin:0;background:#f4f1ea;display:flex;justify-content:center;flex-wrap:wrap;font:bold 32px sans-serif}
    section{text-align:center;display:grid;height:710px} .rb{--rb:600px} .rb-no{display:none}
  </style>` + names.map((name, i) => '<section>' + robot(i, phases[i]) + name + '</section>').join(''),
  )
  await page.evaluate((parts) => {
    document.querySelectorAll('.rb').forEach((el, i) => {
      for (const [k, t] of Object.entries(parts[i])) {
        const which = { armL: 'left .rb-arm', armR: 'right .rb-arm', foreL: 'left .rb-fore', foreR: 'right .rb-fore' }[k] ?? k
        if (k === 'left' || k === 'right') continue
        const part = el.querySelector('.rb-' + which)
        if (part) part.style.transform = 'translate(' + (t.x ?? 0) + 'px,' + (t.y ?? 0) + 'px) rotate(' + (t.r ?? 0) + 'deg)'
      }
    })
  }, phases.map((p) => POSES[p].parts))
  mkdirSync('shots/r18', { recursive: true })
  await page.screenshot({ path: 'shots/r18/crew.png' })
  // Print the original layered drawings as a single sheet of exposures. Coordinates stay
  // in the app's 600 x 640 space, including the mirrored arm and the two hinge points.
  const jobs = [
    { head: 7, prop: 'map' },
    {},
    { head: -12, armL: [98, -8], armR: [149, -20], prop: 'lamp' },
    { head: 5, lean: 11, armR: [82, 16], prop: 'paint' },
    { head: -4, lean: -4, armL: [80, -20], prop: 'hammer' },
    { head: -4, lean: -8, prop: 'crate', armL: [63, -80], armR: [63, -80] },
    { head: -9, lean: -8, prop: 'spanner', armL: [62, -24] },
  ]
  const cells = phases.map((_, i) => [i, ['lead', 'play', 'idle', 'idle', 'idle', 'wait', 'idle'][i], jobs[i]])
  const leap = { l: 43, r: 37, lean: 10, armL: [81, 12], armR: [58, 60] }
  for (let i = 0; i < 7; i++) cells.push([i, 'ask', { ...leap, head: i % 2 ? 7 : -8, lean: 0 }])
  cells.push(
    [1, 'play', { l: 52, r: 46, lean: 14 }],
    [1, 'play', { l: -20, r: 19, lean: 10 }],
    [1, 'play', { l: 8, r: -19, lean: 16 }],
    [1, 'play', { l: 30, r: 22, lean: 8 }],
    [1, 'ask', leap],
    [1, 'ask', { l: 25, r: 29, head: -9, armL: [141, -12], armR: [137, -8] }],
    [1, 'fail', { head: 15 }],
    [1, 'ask', { head: -12, hand: true }],
    [1, 'done', { armL: [119, 21], armR: [119, 21] }],
    [5, 'write', { lean: -21, l: -21, r: 45, armL: [95, -8], armR: [-67, -8], prop: 'push' }],
    [5, 'idle', { lean: -16, armL: [74, -8], armR: [-40, -26] }],
    [4, 'idle', { ...jobs[4], head: 8, armL: [124, -10], prop: 'raise' }],
    [3, 'idle', { ...jobs[3], lean: 1, head: 0, armR: [94, 8] }],
    [5, 'done', {}],
    [1, 'fail', { hand: true, head: 7, armR: [128, 14] }],
    [5, 'ask', { ...leap, lean: -10 }],
  )
  // The five who watch the test: they look across at it, flinch at the fall, throw their arms up at the landing.
  // The arm is drawn longer when it goes over the head; the original stops at the ear.
  const crowd = [[0, 1], [2, 1], [3, 1], [4, -1], [6, -1]]
  for (const [i, d] of crowd) cells.push([i, 'wait', { eyes: { x: 17 * d, y: 6 }, head: 6 * d, armL: [12, -8], armR: [12, -8] }])
  for (const [i, d] of crowd) cells.push([i, 'ask', { eyes: { x: 10 * d, y: 6 }, head: -11 * d, lean: -9 * d, l: 9, r: 9, armL: [96, 58], armR: [96, 58] }])
  for (const [i, d] of crowd) cells.push([i, 'done', { head: 5 * d, armL: [138, 8], armR: [138, 8], stretch: 1.55, hand: 'both' }])
  cells.push(
    [1, 'fail', { hand: true, stretch: 1.75, head: -9, armL: [30, -34], armR: [138, 8] }],
    [5, 'done', { head: 5, armL: [138, 8], armR: [138, 8], stretch: 1.55, hand: 'both' }],
    [1, 'done', { armL: [138, 8], armR: [138, 8], stretch: 1.55, hand: 'both' }],
  )
  const data = cells.map(([i, phase, pose]) => ({ html: robot(i, phase), parts: POSES[phase].parts, pose }))
  const png = await page.evaluate(async ({ data, gloves }) => {
    const canvas = document.createElement('canvas')
    const n = 448, cols = 6
    canvas.width = cols * n
    canvas.height = n * Math.ceil(data.length / cols)
    const g = canvas.getContext('2d')
    const black = '#0a0a0a', white = '#f4f1ea', red = '#e8001c'
    const props = {
      push: '',
      raise:
        `<g transform="rotate(50 114 338)"><path d="M175 338H-50" stroke-width="36"/><path d="M175 338H-50" stroke="#9d9b96" stroke-width="15"/><rect x="-85" y="237" width="98" height="197" fill="${black}"/><path d="M-80 255H9M-80 414H9" stroke="${white}" stroke-width="14"/></g>`,
      map: `<path d="M104 397L247 375L368 398L504 371V538L367 567L248 542L104 564Z"/>
        <path d="M247 378V542M368 398V563" stroke="#9d9b96" stroke-width="5"/>
        <path d="M137 508h75v-23h76v-28h90v-25h81" fill="none"/>
        <path d="M420 429v-38l48 12-48 11" fill="${red}" stroke-width="6"/> `,
      paint: `<path d="M460 426L528 323L480 292L536 200" stroke-width="16" fill="none"/>
        <g transform="rotate(18 524 217)"><rect x="436" y="179" width="187" height="80" rx="15" fill="${red}"/>
        <path d="M455 199h143" stroke="${white}" stroke-width="8"/><path d="M473 252v48M488 249v22M580 250v32" stroke="${red}"/></g>
        <path d="M442 451l45-72" stroke-width="32"/>`,
      lamp: `<path d="M110 418V292M65 313v-48h90v48" fill="none" stroke-width="16"/>
        <path d="M42 247V197H178V247L218 302H2Z" fill="${red}"/><path d="M65 304a45 45 0 0 0 90 0Z"/>
        <path d="M71 213h78" stroke="${white}" stroke-width="9"/>`,
      hammer: `<g transform="rotate(-9 104 422)">
        <path d="M174 424H5" stroke-width="37"/><path d="M174 424H5" stroke="#9d9b96" stroke-width="16"/>
        <rect x="-57" y="312" width="99" height="193" fill="${black}"/><path d="M-55 331H40M-55 482H40" stroke="${white}" stroke-width="14"/></g>`,
      crate: `<path d="M132 404l85-44h230l39 44v173H132Z" fill="#9d9b96"/><path d="M132 404H486V577H132Z"/>
        <path d="M251 405v170M368 405v170M135 492h347" stroke-width="6" stroke="#9d9b96"/>
        <path d="M154 548l39-39m-1 39 39-39" stroke-width="17" stroke="${red}"/>`,
      spanner:
        `<path d="M175 501L94 336Q-15 352-7 232L50 281L94 255L81 184Q176 223 137 309L222 472Z" fill="#9d9b96"/><path d="M125 357l36 70" stroke="${white}"/>`,
    }
    for (const [index, { html, parts, pose: o }] of data.entries()) {
      const el = document.createElement('div')
      el.innerHTML = html
      const layer = (selector, child = '') => {
        const svg = el.querySelector('.rb-' + selector + ' > svg')
        if (!svg) return ''
        svg.querySelector('.rb-no')?.remove()
        const content = child ? svg.querySelector(child)?.outerHTML : svg.innerHTML
        return content ? '<g stroke="#141826" stroke-width="7">' + content + '</g>' : ''
      }
      const flip = (s) => '<g transform="translate(600 0) scale(-1 1)">' + s + '</g>'
      const rot = (s, r, x, y) => '<g transform="rotate(' + (r ?? 0) + ' ' + x + ' ' + y + ')">' + s + '</g>'
      const leg = layer('leg'), arm = layer('arm'), fore = layer('fore')
      const limb = (side) => {
        const [a, b] = o['arm' + side] ?? [parts['arm' + side].r, parts['fore' + side].r]
        const long = o.stretch && a > 100 ? `translate(0 402) scale(1 ${o.stretch}) translate(0 -402)` : ''
        return rot(`<g transform="${long}">${arm + rot(fore, b, 206, 448)}</g>`, a, 206, 402)
      }
      const attr = (k) => el.firstChild.dataset[k]
      const eyes = layer('eyes', '.e-' + attr('eyes')), mouth = layer('mouth', '.m-' + attr('mouth'))
      const face = layer('gear') + layer('head') + `<g transform="translate(${o.eyes?.x ?? parts.eyes?.x ?? 0} ${o.eyes?.y ?? parts.eyes?.y ?? 0})">${eyes}</g>` +
        mouth
      const prop = o.prop
        ? `<g stroke="${black}" stroke-width="12" fill="${white}">${props[o.prop]}</g>`
        : layer('held', '.h-' + attr('held'))
      let hand = ''
      if (o.hand) {
        const face = document.createElement('div')
        face.innerHTML = gloves[index]
        const open = face.querySelector('.rb-right .g-open').outerHTML
        hand = `<g stroke="#141826" stroke-width="8" transform="translate(${o.stretch ? 75 + 46 * (o.stretch - 1) : 75} ${o.stretch ? -40 - 106 * (o.stretch - 1) : -40})">${open}</g>`
        if (o.hand === 'both') hand += flip(hand)
      }
      const upper = layer('torso') + rot(face, o.head ?? parts.head?.r, 300, 371) + prop + limb('L') + flip(limb('R')) + hand
      const body = rot(leg, o.l, 254, 506) + flip(rot(leg, o.r, 254, 506)) + rot(upper, o.lean, 300, 506)
      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="-100 -110 800 800" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</svg>`
      const im = new Image()
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
      await im.decode()
      const x = index % cols * n, y = Math.floor(index / cols) * n
      for (const [d, color] of [[10, black], [7, white]]) {
        g.globalCompositeOperation = 'source-over'
        for (let k = 0; k < 20; k++) g.drawImage(im, x + d * Math.cos(k * Math.PI / 10), y + d * Math.sin(k * Math.PI / 10))
        g.globalCompositeOperation = 'source-in'
        g.fillStyle = color
        g.save()
        g.beginPath()
        g.rect(x, y, n, n)
        g.clip()
        g.fillRect(x, y, n, n)
        g.restore()
      }
      g.globalCompositeOperation = 'source-over'
      g.drawImage(im, x, y)
    }
    return canvas.toDataURL().split(',')[1]
  }, { data, gloves: cells.map(([i]) => robotMarkup(cast[i], false)) })
  writeFileSync('shots/r18/poses.png', Buffer.from(png, 'base64'))
} finally {
  await browser.close()
}
