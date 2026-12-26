// Do words and controls grow with the window together? Prints computed sizes in the BUILT site: node tools/sizes.mjs [--size a,b]
import { open, args } from './lib.mjs'
for (const size of String(args().size ?? '1440x900,1000x650,2560x1440,390x844').split(',')) {
  const s = await open({ size, built: true, query: 't=2' })
  console.log(size, JSON.stringify(await s.page.evaluate(() => Object.fromEntries(['nav button', '#gama p', '#gama a', '#pop p', '#pop a', '#klip .now p', '#klip .now a'].flatMap((q) => { const e = document.querySelector(q); return e ? [[q, [parseFloat(getComputedStyle(e).fontSize).toFixed(1), Math.round(e.getBoundingClientRect().height)].join('/')]] : [] })))))
  await s.close()
}
