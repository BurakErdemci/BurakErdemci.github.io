import { head, key, redirect } from './language.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { film, page, wall, translate, opening, subtitle } from './words.ts'

function write(path, html) {
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8') !== html) throw new Error('Stale page: ' + path)
    return
  }
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, html)
}

const template = readFileSync('tools/film.html', 'utf8')
for (const lang of ['tr', 'en']) {
  if (!subtitle?.trim()) throw new Error('Missing subtitle')
  const runtime = translate(film, lang)
  const labels = { ...runtime, ...opening(runtime.sentence, lang), ...(lang === 'en' ? { subtitle } : {}) }
  const fixed = translate(page, lang), compact = translate(wall, lang)
  const en = lang === 'en'
  const trCV = `<a href="/cv/Burak_Erdemci_CV_TR.pdf" target="_blank">${fixed.turkish}<small>${fixed.pdf}</small></a>`
  const enCV = '<a href="/cv/Burak_Erdemci_CV_EN.pdf" target="_blank" lang="en">ENGLISH<small>PDF, 1 page</small></a>'
  const data = {
    home: en ? '/en/' : '/', cv: en ? enCV + trCV : trCV + enCV,
    redirect: redirect(lang), head: head(lang, false, { ...fixed, ...labels }), key: key(lang, false, fixed),
    ...fixed, ...labels, lang,
    wallCaption: en ? ` data-wall="${compact.merge}"` : '',
    wallAction: en ? ` data-wall="${compact.code}"` : '',
    morningTitle: en ? '<span lang="tr">HER SABAH BAŞTAN</span>' : 'HER SABAH BAŞTAN',
    plainKey: fixed.plain.replace(' ', '<span>&nbsp;') + '</span>',
    agentLine: labels.agents.replace('&', '&amp;'),
    location: `${en ? '<span lang="tr">' + labels.city + '</span>' : labels.city} · ${labels.remote} ${labels.move}`,
    originHtml: en ? fixed.origin.replace('Kâğıt Kart', '<span lang="tr">Kâğıt Kart</span>') : fixed.origin,
    words: JSON.stringify(labels).replaceAll('<', '\\u003c') }
  const html = template.replace(/{{(\w+)}}/g, (_, key) => {
    if (data[key] == null) throw new Error('Unknown word: ' + key)
    return data[key]
  })
  write(lang === 'en' ? 'en/index.html' : 'index.html', html)
}
