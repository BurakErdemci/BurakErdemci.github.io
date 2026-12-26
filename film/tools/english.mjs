// Run after npm run build. Use a fresh visitor for each first-language check.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { preview } from 'vite'
import { chromium, EXE } from './lib.mjs'
import { film, page, plain, wall, translate } from './words.ts'

assert.throws(() => translate({ missing: ['var', ''] }, 'en'), /Missing en word/)
for (const table of [film, page, plain, wall]) translate(table, 'en')
// Canvas labels live in the source. Ignore names, the template for the eyes and font probes.
for (const file of readdirSync('src', { recursive: true }).filter(f => /\.(ts|css)$/.test(f))) {
  const src = readFileSync('src/' + file, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '')
  assert.doesNotMatch(src.replace(/KÂĞIT GEMİ|KÂĞIT|BAŞTAN|Eskişehir|'Ü'|"ğa"|'ş'/g, ''), /[ÇĞİÖŞÜçğıöşüâ]/, file)
}
for (const view of ['', 'sade/']) {
  const html = readFileSync('dist/en/' + view + 'index.html', 'utf8')
  assert.match(html, /<html lang="en">/)
  assert.ok(html.includes('rel="canonical" href="https://burakerdemci.com/en/' + view + '"'))
  assert.ok(html.includes('/art/share-en.jpg'))
  for (const lang of ['en', 'tr', 'x-default']) assert.ok(html.includes('hreflang="' + lang + '"'))
  assert.doesNotMatch(html.replace(/ESKİŞEHİR, TÜRKİYE|Eskişehir|Kâğıt Kart|HER SABAH BAŞTAN|KÂĞIT GEMİ/g, ''), /[ÇĞİÖŞÜçğıöşüâ]|\$\{|{{\w+}}|undefined/)
}

const server = await preview({ logLevel: 'error', preview: { host: '127.0.0.1', port: 5797 } })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--hide-scrollbars', '--mute-audio'] })
const errors = []
const ready = p => p.waitForFunction(() => window.__film?.ready)
async function rows(p, quick) {
  for (const width of [1288, 1000, 430, 390, 360, 320]) {
    await p.setViewportSize({ width, height: width === 1288 ? 760 : 664 })
    await p.evaluate(async () => { await document.fonts.ready; await new Promise(requestAnimationFrame) })
    const faults = await p.evaluate(quick => {
      const nav = document.querySelector('nav'), top = nav.getBoundingClientRect().top
      const keys = [...nav.querySelectorAll(quick ? 'a' : 'button')]
      // A hidden endpoint would otherwise disappear from the intersection test.
      if (quick && document.documentElement.lang === 'en') {
        for (const selector of ['[data-id=ben]', '#language', '#enter']) {
          const key = nav.querySelector(selector)
          if (!key?.getBoundingClientRect().width || !key.checkVisibility({ visibilityProperty: true })) return [selector]
        }
      }
      const boxes = keys.map(e => e.getBoundingClientRect()).filter(r => r.width)
      return boxes.filter((r,i) => r.left < -0.5 || r.right > innerWidth + .5 || r.top < top - 1 || r.bottom > innerHeight ||
        boxes.slice(i+1).some(b => b.left < r.right - .5 && b.right > r.left + .5 && b.top < r.bottom - .5 && b.bottom > r.top + .5))
        .map(r => [r.left,r.top,r.right,r.bottom])
    }, quick)
    if (faults.length) errors.push([p.url(), width, faults])
    if (!quick && (width === 1288 || width === 390) && await p.locator('html').getAttribute('lang') === 'en') {
      // Use the local board coordinates before perspective. A centred paragraph can spill out at both ends.
      const spills = await p.locator('.board').evaluateAll(boards => boards.filter(board =>
        [...board.querySelectorAll('p, .acts')].some(el => el.offsetTop < 0 || el.offsetTop + el.offsetHeight > board.clientHeight + 1)
      ).map(board => board.id))
      if (spills.length) errors.push(['text outside board', width, spills])
    }
  }
  await p.setViewportSize({ width: 1288, height: 760 })
}
try {
  const p = await browser.newPage({ locale: 'fr-FR', viewport: { width: 1288, height: 760 } })
  p.on('pageerror', e => errors.push(e.message))
  await p.goto(url + 'en/?t=2')
  await ready(p)
  assert.deepEqual(await p.locator('#akis span, #ses span, #plain, nav [popovertarget], #language, nav .menu').allTextContents(), ['PLAY', 'SOUND ON', 'QUICK\u00a0VIEW', 'CV', 'TR / EN', 'MENU'])
  await p.goto(url + '?t=2#/gamachine')
  await ready(p)
  assert.equal(p.url(), url + 'en/?t=2#/gamachine')
  await p.evaluate(() => window.__film.load())
  assert.match(await p.locator('#cv a').first().getAttribute('href'), /_EN.pdf/)
  assert.equal(await p.locator('#final input').getAttribute('placeholder'), film.together[1])
  assert.equal(await p.locator('#klip-s [lang=tr]').textContent(), 'HER SABAH BAŞTAN')
  assert.deepEqual(await p.evaluate(() => window.__film.errors), [])
  await rows(p, false)
  for (const at of [1.685, 1.6995, 1.7115, 1.685, 2.183]) {
    await p.evaluate(v => window.__film.setProgress(v), at)
    await p.waitForFunction(v => Math.abs(window.__film.getState().p - v) < .0001, at)
    if (at === 2.183) {
      assert.equal(await p.locator('#source > p').textContent(), page.jobLine[1])
      continue
    }
    const copy = at === 1.685 ? wall : page
    assert.equal(await p.locator('#klip-m p').textContent(), copy.merge[1])
    assert.equal(await p.locator('#klip-m a').last().textContent(), copy.code[1])
    if (at === 1.685) {
      // Of the 90 world units under the title only the centre 47 carry the black plate.
      const clear = await p.locator('#klip-m').evaluate(board => [...board.children].filter(e => !e.matches('.sr'))
        .every(el => el.offsetLeft >= board.clientWidth / 4 && el.offsetLeft + el.offsetWidth <= board.clientWidth * .75))
      assert.ok(clear, 'Merge caption or links extend into the code')
    }
  }
  await p.keyboard.press('m')
  await p.evaluate(() => window.__film.setProgress(1.3))
  await p.waitForFunction(() => Math.abs(window.__film.getState().p - 1.3) < .001)
  await p.click('#language')
  await p.waitForURL(u => u.pathname === '/')
  await ready(p)
  assert.ok(Math.abs(await p.evaluate(() => window.__film.getState().p) - 1.3) < .001)
  assert.equal(await p.evaluate(() => localStorage.getItem('film-sound')), 'on')
  await rows(p, false)
  await p.goto(url + 'sade/')
  assert.equal(await p.locator('html').getAttribute('lang'), 'tr')
  await rows(p, true)
  await p.evaluate(() => scrollTo(0, 6.7 * innerHeight))
  await p.click('#language')
  await p.waitForURL(u => u.pathname === '/en/sade/')
  await p.waitForFunction(() => Math.abs(scrollY / innerHeight - 6.7) < .01)
  assert.match(await p.locator('.cv').first().getAttribute('href'), /_EN.pdf/)
  assert.equal(await p.locator('.st-harness .say').textContent(), page.jobLine[1] + ' ' + page.made[1])
  assert.deepEqual(await p.locator('#keys [data-id=klipler] span, #keys [data-id=pencereler] span').allTextContents(), ['VIDEOS', 'WINDOWS'])
  assert.equal(await p.locator('#h-clips').textContent(), 'MUSIC VIDEOS')
  assert.equal(await p.locator('#h-windows').textContent(), 'FOUR WINDOWS')
  assert.equal(await p.locator('.clip-merge > p:not(.acts)').textContent(), page.merge[1])
  await rows(p, true)
  await p.goto(url)
  await ready(p)
  assert.equal(p.url(), url + 'en/')
  await p.close()
  for (const [locale, path] of [['de', 'en/'], ['tr-TR', '']]) {
    const q = await browser.newPage({ locale })
    await q.goto(url + 'sade/?a=1#harness')
    await q.waitForURL(url + path + 'sade/?a=1#harness')
    await q.goto(url + 'en/sade/')
    assert.equal(q.url(), url + 'en/sade/')
    await q.close()
  }
  assert.deepEqual(errors, [])
  console.log('Passed: translations, opening controls, board clearances, metadata, routing, frame, sound, screen, preference and both key rows at six widths')
} finally {
  await browser.close()
  await server.close()
}
