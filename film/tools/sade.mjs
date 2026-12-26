// The plain view as a visitor meets it, checked in a real browser on the built site:
//   npm run build && node tools/sade.mjs [--shots <dir>] [--url <site>]
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { preview } from 'vite'
import { args, chromium, EXE, ROOT } from './lib.mjs'

const o = args(), port = 5950 + Math.floor(Math.random() * 40)
const srv = o.url ? null : await preview({ root: ROOT, logLevel: 'error', preview: { port, host: '127.0.0.1' } })
const SITE = o.url ?? `http://127.0.0.1:${port}/`, PAGE = SITE + 'sade/'
const launch = () => chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--hide-scrollbars', '--mute-audio'] })
let browser = await launch()
let bad = 0, count = 0
const errors = []
const ok = (name, value, more = '') => { count++; if (!value) bad++; console.log(value ? 'ok  ' : 'FAIL', name, more) }

async function open(options = {}, url = PAGE, settle = 900) {
  const context = await browser.newContext({ locale: 'tr-TR', viewport: { width: 1288, height: 760 }, ...options }), p = await context.newPage()
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  p.on('response', (r) => r.status() >= 400 && errors.push(r.status() + ' ' + r.url()))
  await p.goto(url); await p.waitForTimeout(settle)
  return p
}
const shut = (p) => p.context().close()
const rest = (p, ms = 700) => p.waitForTimeout(ms)
/** In screens. */
const y = (p) => p.evaluate(() => Math.round((scrollY / innerHeight) * 100) / 100)
const hash = (p) => new URL(p.url()).hash
const world = (p) => p.evaluate(() => document.querySelector('.st-clips').dataset.world)
/** 'ok' when a click on its middle would reach it. */
const hit = (p, selector) => p.evaluate((selector) => {
  const e = document.querySelector(selector)
  if (!e) return 'missing'
  const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
  if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return 'off screen'
  const top = document.elementFromPoint(x, y)
  return e.contains(top) || (top?.contains(e) && top.tagName === 'A') ? 'ok' : 'under ' + (top?.className || top?.tagName)
}, selector)

/* ---- every link of every work, two clicks from anywhere */
const WORKS = {
  harness: [1, 2, 3].map((i) => `.strip li:nth-child(${i}) a`),
  gamachine: ['.half a[href*="gamachine.burak"]', '.half a[href$="/gamachine"]', '.half a[href*="QNs4V43SePw"]'],
  'pop-up-racers': ['.words a[href*="apps.apple"]', '.words a[href*="kagit-kart/"]', '.words a[href*="github"]'],
  'acik-kaynak': [1, 2, 3, 4, 5, 6].map((i) => `#acik-kaynak li:nth-child(${i}) a`),
  klipler: ['yaw', 'merge', 'sabah', 'vorathul'].flatMap((k) => [`.clip-${k} .first`, ...(k === 'yaw' ? [] : [`.clip-${k} .acts a:nth-child(2)`])]),
  pencereler: ['.pane-slack', '.pane-yakamoz', '.pane-huzur', '.pane-gemi', '.st-windows .on-x'],
  iletisim: ['.mail', '.glass address a:nth-child(2)', '.glass address a:nth-child(5)'],
}
const ALWAYS = [1, 2, 3, 4, 5].map((i) => `.always li:nth-child(${i}) a`).concat('#enter')
for (const [width, height, touch] of [[1288, 760], [1000, 650], [390, 844, true]]) {
  const p = await open({ viewport: { width, height }, hasTouch: !!touch, isMobile: !!touch })
  for (const [from, at] of [['the first screen', 0], ['the middle', 0.47], ['the end', 1]]) {
    const back = async () => { await p.evaluate((at) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * at), at); await rest(p, 250) }
    const lost = []
    for (const id in WORKS) {
      await back()
      const key = `#keys [data-id="${id}"]`, reach = await hit(p, key)
      if (reach !== 'ok') { lost.push(`${id} key ${reach}`); continue }
      await (touch ? p.tap(key) : p.click(key)); await rest(p)
      if (!(await p.evaluate((id) => Math.abs(document.getElementById(id).getBoundingClientRect().top) < 3 || scrollY + innerHeight > document.documentElement.scrollHeight - 3, id))) lost.push(id + ' not shown')
      // On a phone the rest of a work lies further down its own part.
      for (const link of WORKS[id]) {
        if (touch) { await p.evaluate((link) => document.querySelector(link).scrollIntoView({ block: 'center' }), link); await rest(p, 120) }
        const v = await hit(p, link); if (v !== 'ok') lost.push(`${link} ${v}`)
      }
    }
    await back()
    for (const link of ALWAYS) { const v = await hit(p, link); if (v !== 'ok') lost.push(`${link} ${v}`) }
    ok(`${width}x${height} every work in two from ${from}`, !lost.length, lost.join(' | '))
  }
  await shut(p)
}

/* ---- keys, Back, the clips, the windows, the desk */
{
  const p = await open(), press = async (id) => { await p.click(`[data-id=${id}]`); await rest(p) }
  await press('harness'); await press('klipler'); ok('a key goes there', (await y(p)) === 6 && hash(p) === '#klipler', await y(p))
  await p.goBack(); await rest(p, 400); ok('back', (await y(p)) === 1 && hash(p) === '#harness', await y(p))
  await p.goForward(); await rest(p, 400); ok('forward', (await y(p)) === 6, await y(p))
  await p.click('.clip-vorathul h3 a'); await rest(p); ok('a title opens its clip', (await world(p)) === 'vorathul' && hash(p) === '#vorathul')
  await press('klipler'); await p.mouse.move(900, 300)
  await p.hover('.clip-merge h3 a'); await rest(p, 60); const quick = await world(p); await rest(p); ok('the pointer resting on a clip opens it', quick === 'yaw' && (await world(p)) === 'merge', `${quick} > ${await world(p)}`)
  const pose = (who) => p.evaluate((who) => document.querySelector(`${who} .pose:not([hidden])`).dataset.pose, who)
  const a = [await pose('.blue'), await pose('.orange')]; await rest(p, 1100); ok('the two girls fight', a.join() !== [await pose('.blue'), await pose('.orange')].join(), a.join(' and '))
  await p.hover('.clip-vorathul h3 a'); await rest(p, 2200)
  const poses = []; for (let i = 0; i < 10; i++) { await p.click('.patch-key'); await rest(p, 200); poses.push(await pose('.giant')) }
  ok('ten patches bring him down', new Set(poses).size === 10 && poses[9] === 'down' && /GERİ AL/.test(await p.textContent('.patch-key')), poses.join(' '))
  await p.click('.patch-key'); await rest(p, 1000); ok('and he gets up again', (await pose('.giant')) === 'wind' && (await y(p)) === 6)
  await p.mouse.wheel(0, 560); await rest(p); ok('scrolling still changes the clip', (await world(p)) !== 'vorathul', await world(p))
  await p.evaluate(() => { location.hash = '#vesper' }); await rest(p, 900); ok('#vesper with its trailer', (await y(p)) === 3 && (await hit(p, '.vesper a[href*="QNs4V43SePw"]')) === 'ok')
  await p.keyboard.press('3'); await rest(p); ok('number key', (await y(p)) === 4, await y(p))
  await p.keyboard.press('Escape'); await rest(p); ok('escape goes to the top', (await y(p)) === 0, await y(p))
  for (const id of ['gamachine', 'acik-kaynak']) {
    await p.click(`[data-id=${id}]`); await rest(p, 60)
    const at = await p.evaluate(() => { const r = document.querySelector('[data-id=iletisim]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.click(...at); await rest(p, 800); ok('a click while the crack is still open', (await y(p)) === 10, await y(p))
  }
  const showing = () => p.evaluate(() => { const d = document.querySelector('#screening'); return d.open && !d.querySelector('video').paused })
  await press('pencereler'); await p.click('.pane-huzur'); await rest(p, 900); ok('a window plays its film', (await showing()) && hash(p) === '#huzur')
  await p.keyboard.press('Escape'); await rest(p, 600); ok('escape closes it', !(await showing()) && (await y(p)) === 9)
  await p.click('.pane-slack'); await rest(p); await p.goBack(); await rest(p, 600); ok('back closes it', !(await showing()) && (await y(p)) === 9)
  await press('harness'); await rest(p, 1100); for (const s of ['memory', 'tools', 'rules', 'audit']) await p.click(`[data-strap=${s}]`); await rest(p, 300)
  ok('straps off, a fifth leg', await p.evaluate(() => getComputedStyle(document.querySelector('.horse .fifth')).display !== 'none'), await p.textContent('#straps-say'))
  await press('iletisim'); await p.fill('#line', 'Birlikte bir oyun yapalım'); await rest(p, 200); ok('he turns round when you write', await p.evaluate(() => document.querySelector('.room').classList.contains('turned')))
  await p.keyboard.press('1'); ok('typing presses no key', (await y(p)) === 10, await y(p))
  await shut(p)
}
{
  const p = await open(), lost = []; let n = 0
  for (; n < 80; n++) {
    await p.keyboard.press('Tab'); await rest(p, 60)
    const at = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const b = e.getBoundingClientRect(), t = document.elementFromPoint(b.x + Math.min(b.width / 2, 40), b.y + b.height / 2); return { name: (e.getAttribute('aria-label') || e.textContent || e.id).trim().slice(0, 40), seen: !!t && (e.contains(t) || t.contains(e)) } })
    if (!at) break
    if (!at.seen) lost.push(at.name)
  }
  ok('whoever tabs sees where he is', !lost.length && n > 50, `${n} stops ${lost.join('; ')}`); await shut(p)
}
for (const [address, at] of [['#gamachine', 2], ['#sabah', 7.33], ['#acik-kaynak', 5], ['#yakamoz', 9], ['#/kaynak', 5], ['#/final', 10]]) { const p = await open({}, PAGE + address, 1400); ok('opened at ' + address, Math.abs((await y(p)) - at) < 0.02, await y(p)); await shut(p) }
{
  const p = await open({ reducedMotion: 'reduce' })
  const run = await p.evaluate(async () => { const out = []; for (let y = 0; y < 11; y++) { scrollTo(0, y * innerHeight); await new Promise((r) => setTimeout(r, 350)); out.push(document.getAnimations().filter((a) => a.playState === 'running').length + [...document.querySelectorAll('video')].filter((v) => !v.paused).length) } return out })
  ok('reduced motion: nothing moves', run.every((n) => !n), run.join()); await shut(p)
}

/* ---- without scripts, and the words */
{
  const film = readFileSync(join(ROOT, 'index.html'), 'utf8'), text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  const p = await open({ javaScriptEnabled: false }, SITE)
  ok('no JavaScript: / leads to the plain view', p.url() === PAGE, p.url())
  await p.click('[data-id=acik-kaynak]'); await rest(p, 400); ok('no JavaScript: the keys work', hash(p) === '#acik-kaynak')
  const here = await (await fetch(PAGE)).text(), all = text(here)
  const body = film.slice(film.indexOf('<section id="gama"')), links = [...body.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1]), gone = [...new Set(links)].filter((l) => !here.includes(`href="${l}"`))
  ok('every link of the film is here', !gone.length && links.length > 15, `${new Set(links).size} addresses ${gone.join(' ')}`)
  // The two sentences that are divided among pictures are guarded by tools/sade/page.mjs.
  const lines = [...body.matchAll(/<(?:p|strong|span)(?: [^>]*)?>([^<]+)<\//g)].map((m) => text(m[1])).filter((l) => l.length > 24), other = lines.filter((l) => !all.includes(l))
  console.log('     told otherwise here:', other.join(' | '))
  const never = ['nly with Gamachine', 'alnız Gamachine', 'alnızca Gamachine', 'ynı anda 80', 'am otomatik', '4.3', 'skerlik', 'itrA', 'ABSOLUTELY FUCK']
  ok('nothing said that must not be', !never.some((w) => all.includes(w)))
  ok('plain view title identifies the view', here.includes('<title>Burak Erdemci · SADE GÖRÜNÜM</title>'))
  const description = /<meta name="description"[^>]*>/
  ok("the film's description", description.exec(film)[0] === description.exec(here)[0])
  await shut(p)
}

/* ---- between the two views */
const ready = (p) => p.waitForFunction(() => window.__film?.ready, null, { timeout: 60000 }), frame = (p) => p.evaluate(() => window.__film.getState().p)
{
  const p = await open({}, SITE + '?sade=1'); ok('?sade=1', p.url() === PAGE, p.url()); await shut(p)
  const q = await open({}, SITE + '?sade=1#/harness', 1500); ok('?sade=1 with an address of the film', (await y(q)) === 1 && hash(q) === '#harness', q.url()); await shut(q)
}
{
  const p = await open({}, PAGE), holds = {}
  for (const [id, scene] of [['harness', 'harness'], ['gamachine', 'gamachine'], ['pop-up-racers', 'pop-up-racers'], ['acik-kaynak', 'kaynak'], ['klipler', 'klipler'], ['pencereler', 'pencereler'], ['iletisim', 'final'], ['ben', '']]) {
    await p.click(`[data-id=${id}]`); await rest(p, 500)
    holds[id] = await p.evaluate(() => { const a = document.querySelector('#enter'); return a.pathname + a.search + a.hash })
    const see = await p.evaluate((id) => { const a = document.getElementById(id).querySelector('.in-film'); return a && a.hash }, id)
    if (holds[id] !== '/?film=1' || (see && see !== '#/' + scene)) ok('the way to the film from ' + id, false, `${holds[id]} ${see}`)
  }
  ok('the red key is the film from its beginning, FİLMDE GÖR its scene', true)
  await p.click('[data-id=harness]'); await rest(p)
  await p.click('.st-harness .in-film'); await ready(p)
  const d = await p.evaluate(() => window.__film.districts.find((d) => d.id === 'harness').hold)
  ok('FİLMDE GÖR lands on the scene', Math.abs((await frame(p)) - d) < 0.003, `${await frame(p)} and ${d}`)
  await p.goBack(); await rest(p, 900); ok('back to the same screen', p.url() === PAGE + '#harness' && (await y(p)) === 1, p.url())
  await p.goForward(); await ready(p); ok('forward begins the film at the beginning', (await frame(p)) === 0 && !hash(p), `${await frame(p)} ${p.url()}`)
  const spots = await p.evaluate(() => { const at = (id) => window.__film.districts.find((d) => d.id === id); return [[0.2, ''], [0.93, '#vesper'], [at('gamachine').hold, '#gamachine'], [at('pop-up-racers').hold, '#pop-up-racers'], [1.58, '#yaw'], [at('klipler').hold, '#vorathul'], [at('kaynak').hold, '#acik-kaynak'], [at('kaynak').end, '#acik-kaynak'], [at('harness').hold, '#harness'], [at('pencereler').hold, '#pencereler'], [at('final').hold, '#iletisim']] })
  await shut(p)
  for (const [at, screen] of spots) {
    const f = await open({}, `${SITE}?p=${at}`, 0); await ready(f)
    await f.click('#plain'); await f.waitForURL((u) => u.pathname === '/sade/'); await rest(f, 900)
    ok(`SADE GÖRÜNÜM at ${at}`, hash(f) === screen, hash(f) || 'top')
    if (screen === '#vesper') { await f.goBack(); await ready(f); ok('back begins the film at the beginning', (await frame(f)) === 0, await frame(f)) }
    await shut(f)
  }
}
/* ---- the film begins at the beginning, unless an address or a dead page says otherwise */
{
  const first = (p) => p.evaluate(() => ({ p: window.__film.getState().p, keys: ['#sesli', '#sessiz', '#oynat', '#start'].filter((k) => { const e = document.querySelector(k), r = e.getBoundingClientRect(); return !e.checkVisibility({ visibilityProperty: true }) || !r.width }), word: document.querySelector('#akis').dataset.face, url: location.pathname + location.search + location.hash }))
  const begins = (name, f, url) => ok(name, f.p === 0 && !f.keys.length && f.word === 'idle' && (url === undefined || f.url === url), JSON.stringify(f))
  const go = async (p, at) => { await p.evaluate(() => window.__film.load()); await p.evaluate((q) => window.__film.setProgress(q), at); await rest(p, 1900) }
  const p = await open({}, SITE, 0); await ready(p); await go(p, 2.114); await p.reload(); await ready(p); begins('a reload', await first(p), '/')
  await go(p, 2.114); await p.click('#plain'); await p.waitForURL((u) => u.pathname === '/sade/'); await rest(p, 700); await p.goBack(); await ready(p); begins('Back from the plain view', await first(p), '/')
  await go(p, 2.122); await p.reload(); await ready(p); begins('and a reload after that', await first(p), '/')
  await go(p, 1.3); await p.click('#plain'); await p.waitForURL((u) => u.pathname === '/sade/'); await rest(p, 700); await p.click('#enter'); await ready(p); begins('the key FİLM', await first(p), '/?film=1')
  // An address that the map has left in the bar is not an address he has opened.
  await go(p, 0.3); await p.click('nav .menu'); await rest(p, 700); await p.click('.station[href="#/kaynak"]'); await rest(p, 2600); const k = await frame(p); await p.reload(); await ready(p); begins('a reload after a trip on the map', await first(p), '/?film=1'); ok('the trip was one', k > 2, k)
  await p.goto(SITE + '#/kaynak'); await ready(p); await rest(p, 300); ok('an address goes to its place', Math.abs((await frame(p)) - k) < 0.003, await frame(p)); await p.reload(); await ready(p); ok('and again when it is loaded again', Math.abs((await frame(p)) - k) < 0.003, await frame(p))
  await p.goto(SITE + '?p=1.3'); await ready(p); ok('so does ?p=', Math.abs((await frame(p)) - 1.3) < 1e-6)
  // A lost graphics card: the page loads itself again and stays where it was.
  await go(p, 1.575); await Promise.all([p.waitForEvent('framenavigated', { timeout: 20000 }), p.evaluate(() => { const x = document.querySelector('#film').getContext('webgl2').getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 300) })]); await ready(p); ok('a lost card costs him no place', Math.abs((await frame(p)) - 1.575) < 0.002, await frame(p)); await shut(p)
  errors.splice(0, errors.length, ...errors.filter((e) => !/context|CONTEXT/i.test(e)))
}
{ // Closed by the system without a word, as a phone does it.
  const p = await open({}, SITE, 0), cdp = await p.context().newCDPSession(p); await ready(p); await p.evaluate(() => window.__film.load()); await p.evaluate(() => window.__film.setProgress(2.114)); await rest(p, 1900)
  // Playwright gives a crashed page up; the browser itself does not.
  const bs = await browser.newBrowserCDPSession(), { targetInfos } = await bs.send('Target.getTargets'), { targetId } = targetInfos.find((t) => t.type === 'page' && t.url.startsWith(SITE)), died = p.waitForEvent('crash'); cdp.send('Page.crash').catch(() => {}); await died
  const { sessionId } = await bs.send('Target.attachToTarget', { targetId, flatten: false }), waits = new Map(); let n = 0
  bs.on('Target.receivedMessageFromTarget', (e) => { const m = JSON.parse(e.message); waits.get(m.id)?.(m.result) })
  const tell = (method, params = {}) => new Promise((r) => { waits.set(++n, r); bs.send('Target.sendMessageToTarget', { sessionId, message: JSON.stringify({ id: n, method, params }) }) }), told = async (e) => (await tell('Runtime.evaluate', { expression: e }))?.result?.value
  const alive = async () => { for (let i = 0; i < 60; i++) { await new Promise((r) => setTimeout(r, 500)); if (await Promise.race([told('!!window.__film?.ready'), new Promise((r) => setTimeout(() => r(false), 2000))])) return told('window.__film.getState().p') } }
  await tell('Page.reload'); const q = await alive(); ok('a page that was killed goes on where he was', Math.abs(q - 2.114) < 0.003, q)
  await tell('Page.reload'); const w = await alive(); ok('and begins again after a proper goodbye', w === 0, w); await browser.contexts().at(-1).close().catch(() => {})
}
{ // Out of the back/forward cache, which Playwright turns off.
  await browser.close()
  const b = await chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--mute-audio', '--enable-features=BackForwardCache'], ignoreDefaultArgs: ['--disable-back-forward-cache'] }), p = await (await b.newContext({ locale: 'tr-TR' })).newPage()
  await p.addInitScript(() => addEventListener('pageshow', (e) => { if (e.persisted) sessionStorage.setItem('cached', '1') })); await p.goto(SITE); await ready(p); await p.evaluate(() => window.__film.setProgress(0.6)); await rest(p, 1800)
  await p.click('#plain'); await p.waitForURL((u) => u.pathname === '/sade/'); await rest(p, 700); await p.goBack().catch(() => {}); await rest(p, 1500); await ready(p); console.log('     out of the cache:', await p.evaluate(() => sessionStorage.getItem('cached') === '1')); ok('Back out of the browser\'s memory', (await frame(p)) === 0, await frame(p)); await b.close()
  browser = await launch()
}
{
  const c = await browser.newContext({ locale: 'tr-TR' }), p = await c.newPage(), asked = []
  p.on('request', (r) => asked.push(new URL(r.url()).pathname))
  await p.addInitScript(() => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (type, ...rest) { return type === 'webgl2' ? null : get.call(this, type, ...rest) } })
  await p.goto(SITE + '#/kaynak'); await p.waitForURL((u) => u.pathname === '/sade/'); await rest(p, 900)
  ok('no WebGL: the same screen, nothing of the film', hash(p) === '#acik-kaynak' && !asked.some((a) => /\/assets\/(main|build|districts|menu)-/.test(a)), p.url()); await c.close()
}

/* ---- what each visitor loads */
async function weigh(url, walk) {
  const c = await browser.newContext({ locale: 'tr-TR', viewport: { width: 1288, height: 760 }, deviceScaleFactor: +(o.dpr ?? 2) }), p = await c.newPage(), cdp = await c.newCDPSession(p), files = new Map(), names = new Map()
  await cdp.send('Network.enable')
  cdp.on('Network.requestWillBeSent', (e) => { if (e.request.url.startsWith('http')) names.set(e.requestId, new URL(e.request.url).pathname) })
  cdp.on('Network.dataReceived', (e) => { const n = names.get(e.requestId); if (n) files.set(n, (files.get(n) ?? 0) + e.encodedDataLength) })
  await p.goto(url, { waitUntil: 'load' }); await rest(p, 3000)
  const sum = () => [...files.values()].reduce((a, b) => a + b, 0), first = sum(), opening = new Set(files.keys())
  await walk(p); await rest(p, 1500); await c.close()
  return { first, opening, whole: sum(), files }
}
const group = (files) => { const out = {}; for (const [f, n] of files) { const g = /^\/assets\//.test(f) ? 'code' : /^\/sade\/$|^\/$/.test(f) ? 'document' : f.replace(/[^/]*$/, ''); out[g] ??= [0, 0]; out[g][0]++; out[g][1] += n } return Object.entries(out).sort((a, b) => b[1][1] - a[1][1]).map(([g, [n, b]]) => `       ${(b / 1024).toFixed(0).padStart(6)} KB  ${String(n).padStart(3)}  ${g}`).join('\n') }
const plain = await weigh(PAGE, async (p) => { for (let y = 0; y <= 10.5; y += 0.5) { await p.evaluate((y) => scrollTo(0, y * innerHeight), y); await rest(p, 500) } })
const film = await weigh(SITE, async (p) => { await ready(p); await p.evaluate(() => window.__film.load()); for (const at of await p.evaluate(() => window.__film.districts.map((d) => d.hold))) { await p.evaluate((q) => window.__film.setProgress(q), at); await rest(p, 1200) } })
for (const [name, v] of [['plain view', plain], ['film', film]]) console.log(`     ${name}: ${(v.first / 1048576).toFixed(2)} MB at first, ${(v.whole / 1048576).toFixed(1)} MB to the end, ${v.files.size} files\n${group(v.files)}`)
const code = [...plain.files.keys()].filter((f) => /\.js$/.test(f)), shared = [...film.files.keys()].filter((f) => plain.files.has(f))
console.log('     code of the plain view:', code.join(' '), '\n     loaded by both:', shared.join(' '))
ok('plain view: no code, music or sound of the film', !code.some((f) => /\/(main|build|districts|menu|crew|station|film)-/.test(f)) && ![...plain.files.keys()].some((f) => /^\/(sound|media|stills)\//.test(f)))
ok('film: nothing of the plain view', ![...film.files.keys()].some((f) => /^\/sade\/|\/assets\/sade-/.test(f)))
ok('plain view: under 2 MB at first', plain.first < 2 * 1048576, (plain.first / 1048576).toFixed(2))

/* ---- pictures to look at */
if (o.shots) {
  mkdirSync(o.shots, { recursive: true })
  for (const [w, h] of [[1288, 760], [390, 844]]) {
    const touch = w < 700, p = await open({ viewport: { width: w, height: h }, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, isMobile: touch })
    for (const id of ['ben', 'harness', 'gamachine', 'vesper', 'pop-up-racers', 'acik-kaynak', 'yaw', 'merge', 'sabah', 'vorathul', 'pencereler', 'iletisim']) {
      await p.evaluate(([id, touch]) => { const e = document.querySelector(touch && document.querySelector('.w-' + id) ? '.w-' + id : '#' + id); scrollTo(0, e.getBoundingClientRect().top + scrollY) }, [id, touch])
      await rest(p, 2600); await p.screenshot({ path: join(o.shots, `${w}x${h}-${id}.png`) })
    }
    await shut(p)
  }
}
ok('console', !errors.length, [...new Set(errors)].join(' | '))
console.log(`${count - bad} of ${count} passed`)
await browser.close(); await srv?.close()
process.exit(bad ? 1 : 0)
