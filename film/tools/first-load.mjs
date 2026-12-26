// What a visitor pays before scrolling, and what the next district adds later: node tools/first-load.mjs
import { open } from './lib.mjs'
const s = await open({ built: true, lazy: true })
const sum = () => s.page.evaluate(() => performance.getEntriesByType('resource').map((e) => [e.name.split('/').pop(), Math.round(e.transferSize / 1024)]))
await s.page.waitForTimeout(3000)
const a = await sum(); console.log('first load KB', a.reduce((n, e) => n + e[1], 0), 'district files', a.filter((e) => /karts|phone|build-|runner-kart/.test(e[0])).length)
await s.page.evaluate(() => window.__film.setProgress(0.56)); await s.page.waitForTimeout(4000)
const b = (await sum()).slice(a.length); console.log('added near the district KB', b.reduce((n, e) => n + e[1], 0), b.map((e) => e.join(':')).join(' '))
const c = await sum(); await s.page.evaluate(() => window.__film.setProgress(1.21)); await s.page.waitForTimeout(3000); await s.page.evaluate(() => window.__film.setProgress(1.45)); await s.page.waitForTimeout(1500); await s.page.evaluate(() => window.__film.setProgress(1.6)); await s.page.waitForTimeout(1500); await s.page.evaluate(() => window.__film.setProgress(1.74)); await s.page.waitForTimeout(2000)
const d = (await sum()).slice(c.length).filter((e) => !/phone|kart/.test(e[0])); console.log('added by the clips KB', d.reduce((n, e) => n + e[1], 0), d.map((e) => e.join(':')).join(' '))
await s.close()
