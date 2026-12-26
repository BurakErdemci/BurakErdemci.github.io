// The film for whoever it fails or who does not use a mouse. The plain view itself: tools/sade.mjs.
// Run against a Vite production preview, e.g. node tools/access.mjs http://127.0.0.1:4230/
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { homedir } from 'node:os'

const url = process.argv[2]
assert(url, 'Pass the production preview URL')
const { chromium } = createRequire(import.meta.url)(join(homedir(), '.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core'))
const executablePath = join(homedir(), 'Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath, args: ['--use-angle=metal', '--enable-gpu', '--mute-audio'] })
const errors = []
const page = async options => {
  const p = await browser.newPage(options)
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', e => { if (e.type() === 'error' && !e.text().startsWith('Failed to load resource: net::ERR_FAILED')) errors.push(e.text()) })
  return p
}
const ready = p => p.waitForFunction(() => window.__film?.ready)
const at = (p, position) => p.waitForFunction(q => window.__film?.getState().p === q, position)
/** The plain view, whole: every address the film's own document has. */
const film = await (await fetch(url)).text()
const addresses = [...new Set([...film.matchAll(/href="(https:[^"]+)"/g)].map(m => m[1]))]
const plainly = async p => {
  await p.waitForURL(u => u.pathname === '/sade/')
  const urls = await p.locator('a[href^="https:"]').evaluateAll(links => links.map(a => a.getAttribute('href')))
  assert.deepEqual(addresses.filter(a => !urls.includes(a)), [])
}
try {
  const small = { width: 320, height: 568 }
  const plain = await page({ viewport: small, javaScriptEnabled: false })
  await plain.goto(url)
  await plainly(plain)
  assert.equal(await plain.evaluate(() => document.documentElement.scrollWidth), small.width)
  for (const key of await plain.locator('#keys a').all()) {
    const box = await key.boundingBox()
    // The key of the first screen is not on a phone: the page opens there.
    if (box) assert(box.x >= 0 && box.x + box.width <= small.width && box.y + box.height <= small.height, await key.textContent())
  }
  await plain.close()
  for (const test of ['direct', 'webgl', 'body', 'district']) {
    const p = await page()
    const requests = []
    p.on('request', req => requests.push(req.url()))
    if (test === 'webgl') await p.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...args) { return type === 'webgl2' ? null : get.call(this, type, ...args) }
    })
    if (test === 'body') await p.route('**/body.webp', route => route.abort())
    if (test === 'district') await p.route('**/assets/build-*.js', route => route.abort(), { times: 1 })
    await p.goto(test === 'direct' ? url + '?sade' : url, { waitUntil: 'commit' })
    if (test === 'district') { await ready(p); await p.keyboard.press('End') }
    await plainly(p)
    if (test === 'direct') assert.deepEqual(requests.filter(u => /\/media\/|\/sound\/|\/assets\/(main|build|districts)-/.test(u)), [])
    console.log(test, addresses.length, 'destinations')
    await p.close()
  }

  const p = await page({ viewport: small, reducedMotion: 'reduce' })
  const media = []
  p.on('request', req => { if (req.url().endsWith('.mp4')) media.push(req.url()) })
  await p.goto(url)
  await ready(p)
  assert.deepEqual(media, [])
  const book = await p.evaluate(() => __film.districts.find(d => d.id === 'pop-up-racers').hold)
  let release
  const gate = new Promise(resolve => { release = resolve })
  await p.route('**/assets/build-*.js', async route => { await gate; await route.continue() })
  await p.locator('#wait').waitFor({ state: 'hidden' })
  const before = await p.evaluate(() => __film.getState().p)
  await p.keyboard.press('End')
  await p.locator('#wait').waitFor()
  assert.equal(await p.evaluate(() => __film.getState().p), before)
  release()
  const end = await p.evaluate(() => __film.END)
  await at(p, end)
  const wrong = p.locator('#klip-w a')
  await p.evaluate(() => __film.setProgress(1.575))
  await wrong.waitFor()
  await p.locator('nav .menu').focus()
  await p.keyboard.press('Tab')
  assert(await wrong.evaluate(a => document.activeElement === a))
  await p.evaluate(() => __film.setProgress(1.595))
  await wrong.waitFor({ state: 'hidden' })
  assert(await p.locator('#plain').evaluate(button => button === document.activeElement))
  await p.evaluate(q => __film.setProgress(q), book)
  await at(p, book)
  for (const link of await p.locator('#pop a').all()) {
    assert(await link.evaluate(a => {
      const b = a.getBoundingClientRect()
      return b.top >= 0 && b.bottom <= innerHeight && document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2) === a
    }), await link.textContent())
  }
  // With a button focused Space activates it. Test film input with body focus.
  await p.locator('#plain').blur()
  await p.keyboard.press('Space')
  await p.waitForFunction(q => __film.getState().p > q, book)
  await p.evaluate(q => __film.setProgress(q), book)
  await at(p, book)
  await p.getByRole('button', { name: 'SADE GÖRÜNÜM' }).focus()
  await p.keyboard.press('Enter')
  await plainly(p)
  assert.equal(new URL(p.url()).hash, '#pop-up-racers')
  await p.locator('#enter').focus()
  await p.keyboard.press('Enter')
  await p.waitForURL(u => u.pathname === '/')
  await at(p, book)
  await p.close()

  // Hold just the room on a direct visit. The opening is still being shown while it loads.
  const room = await page({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  let reveal
  const roomGate = new Promise(resolve => { reveal = resolve })
  await room.route('**/art/finale/manifest.json', async route => { await roomGate; await route.continue() })
  const requested = room.waitForRequest('**/art/finale/manifest.json')
  await room.goto(url + '?p=' + end, { waitUntil: 'domcontentloaded' })
  await requested
  await room.locator('#wait').waitFor()
  assert.equal(await room.evaluate(() => __film.ready), false)
  assert.equal(await room.locator('#next-project:visible').count(), 0)
  reveal()
  await ready(room)
  const line = room.getByRole('textbox', { name: 'SIRADAKİ PROJE' })
  assert(await line.isVisible())
  assert.equal(await room.evaluate(() => __film.getState().p), end)
  await line.tap()
  await line.fill('Bir oyun')
  await room.setViewportSize({ width: 390, height: 510 })
  await room.evaluate(() => {
    window.keys = []
    window.drafts = 0
    addEventListener('keydown', event => window.keys.push(event.code))
    // Observe native Enter submission without opening an external mail application.
    document.addEventListener('submit', event => {
      event.preventDefault()
      event.stopImmediatePropagation()
      window.drafts++
    }, { capture: true })
  })
  const commands = ['Home', 'ArrowRight', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'End', 'Space', 'm', 'M', '1', '2', 'Enter']
  for (const key of commands) {
    await room.keyboard.press(key)
    assert.equal(await room.evaluate(() => __film.getState().p), end, key)
  }
  await room.waitForTimeout(350)
  assert.equal(await line.inputValue(), 'Bir oyun mM12')
  assert.deepEqual(await room.evaluate(() => [__film.getState().p, __film.sound.state().want, window.keys, window.drafts]), [end, false, [], 1])
  await line.blur()
  await room.getByRole('button', { name: /Geri al/ }).click()
  await room.waitForFunction(() => __film.getState().p < 0.045)
  assert(await room.locator('#final').isHidden())
  assert.equal(await room.locator('#film').evaluate(e => e.style.transform), '')
  await room.close()
  console.log('Delayed room, isolated keyboard input, draft and rewind passed')
  assert.deepEqual(errors, [])
  console.log('First load, delayed cut, small book, Space and keyboard return passed')
} finally {
  await browser.close()
}
