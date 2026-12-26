import { head, key, redirect } from '../language.mjs'
// Both quick views use the same plates, links and text as their film.
import { film as shared, page as copy, plain, subtitle, translate } from '../words.ts'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..')
const read = (f) => readFileSync(join(ROOT, f), 'utf8')

/* ---- what the film says */
for (const lang of ['tr', 'en']) {
const en = lang === 'en', prefix = en ? 'en/' : ''
const w = { ...translate(shared, lang), ...translate(copy, lang), ...translate(plain, lang) }
const film = read(prefix + 'index.html')
const one = (s, re, what) => { const m = re.exec(s); if (!m) throw new Error('not found in index.html: ' + what); return m[1] }
const section = (id) => one(film, new RegExp(`<section id="${id}"[^>]*>([\\s\\S]*?)</section>`), '#' + id)
const paras = (id) => [...section(id).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => m[1])
const links = (id) => [...section(id).matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: m[1], text: m[2] }))
const rows = (id) => links(id).map((l) => ({ href: l.href, name: one(l.text, /<strong>(.*?)<\/strong>/, 'name'), about: one(l.text, /<span>(.*?)<\/span>/, 'line') }))
const heading = (id) => one(section(id), /<h2[^>]*>(.*?)<\/h2>/, id + ' title')
const cv = [...film.matchAll(/href="(\/cv\/[^"]+_(TR|EN).pdf)"/g)].map(([, href, id]) => ({ href, id, lang: id.toLowerCase() }))
cv.sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang))
const qr = one(section('pop'), /(<svg class="qr"[\s\S]*?<\/svg>)/, 'QR code')
const role = one(film, /<span class="who">[^<]*<b>(.*?)<\/b>/, 'role')
/** A sentence of the film told by several pictures: the pieces must add up to it. */
const pieces = (whole, ...parts) => { if (parts.join(' ') !== whole) throw new Error(`The film now says: ${whole}\nDivide it again in tools/sade/page.mjs.`); return parts }

/* ---- addresses */
const MAIL = 'erdemciburakemre@gmail.com', LINKEDIN = 'https://www.linkedin.com/in/burak-erdemci-a3994833b/', GITHUB = 'https://github.com/BurakErdemci'
const YAKAMOZ = 'https://x.com/jbybrk/status/2135457744161558763'
/** Whoever asks for the film gets it, also on a machine where it would not start by itself (entry.ts). */
const FILM = '/' + prefix + '?film=1'

const ICON = {
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 4h22L12 13.2zM1 6.9V20h22V6.9l-11 9.3z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  enter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 3v12H9v6L0 12.5 9 4v6h9V3z"/></svg>',
}

/* ---- small parts */
const act = (href, text, cls = '', label = '') => `<a class="act${cls && ' ' + cls}" href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}${label && ` aria-label="${label}"`}>${text}</a>`
const inFilm = (id, name) => `<a class="in-film" href="${FILM}#/${id}" aria-label="${name}: ${w.toFilm}">${w.inFilm}</a>`
const cutOut = (word, hot) => `<span aria-hidden="true">${[...word].map((c, i) => `<b${hot === i ? ' class="hot"' : ''}>${c}</b>`).join('')}</span>`
/** The film's own layer for sharp and wide screens, a smaller copy for the others. */
const layer = (small, large, w, h, sizes, cls, more = '') => `<img class="${cls}" src="/sade/${small}.webp" srcset="/sade/${small}.webp 1720w, /art/${large}.webp 3072w" sizes="${sizes}" width="${w}" height="${h}" alt=""${more}>`
const still = (src, w, h, cls, more = '') => `<img class="${cls}" src="${src}" width="${w}" height="${h}" alt="" loading="lazy"${more}>`
const drawing = (name, w, h, cls = '', alt = '') => `<img${cls && ` class="${cls}"`} data-svg src="/sade/${name}.svg" width="${w}" height="${h}" alt="${alt}" loading="lazy">`
const TORN = '<i class="torn" aria-hidden="true"></i>'
const part = (id, title, stage, inner, { n = 1, cls = '', stops = '', data = '' } = {}) => `<section class="part${cls && ' ' + cls}" id="${id}" aria-labelledby="${title}"${n > 1 ? ` style="--n:${n}"` : ''}>${stops}<div class="stage ${stage}"${data}>
${inner}
</div></section>`

/* ---- the keyboard */
const KEYS = [['ben', 'ESC', 'BURAK'], ['harness', '1', heading('tools')], ['gamachine', '2', heading('gama')], ['pop-up-racers', '3', heading('pop')], ['acik-kaynak', '4', heading('contributions')], ['klipler', '5', w.videosKey], ['pencereler', '6', w.windowsKey], ['iletisim', '7', w.contact]]
const small = (href, label, tip, inner, more = '', cls = '') => `<li><a class="key small${cls}" href="${href}"${more} aria-label="${label}" data-tip="${tip}">${inner}</a></li>`
const OUT = ' target="_blank" rel="noopener"'
const languages = { tr: w.turkish[0] + w.turkish.slice(1).toLocaleLowerCase(lang), en: 'English' }
const keyboard = `<nav id="keys" aria-label="${w.shortcuts}">
  <ul class="list">${KEYS.map(([id, cap, name]) => `<li><a class="key" href="#${id}" data-id="${id}"><i aria-hidden="true">${cap}</i><span>${name}</span></a></li>`).join('')}</ul>
  <ul class="always">${small('mailto:' + MAIL, w.email + ': ' + MAIL, w.mail, ICON.mail)}${small(LINKEDIN, 'LinkedIn', 'LINKEDIN', ICON.linkedin, OUT)}${small(GITHUB, 'GitHub', 'GITHUB', ICON.github, OUT)}${cv.map(({href, id, lang: code}) => small(href, 'CV, ' + languages[code] + ', PDF', 'CV, ' + languages[code].toLocaleUpperCase(code === 'tr' && !en ? 'tr' : 'en'), `<span>CV</span><i aria-hidden="true">${id}</i>`, ' target="_blank"', ' cv')).join('')}</ul>
  ${key(lang, true, w)}
  <a class="key enter" id="enter" href="${FILM}" aria-label="${w.fromStart}" data-tip="${w.beginning}"><span>${w.movie}</span>${ICON.enter}</a>
  <div id="runner" aria-hidden="true"><i></i></div>
</nav>`

/* ---- he */
const HIM = ['back', 'body', 'keyboard', 'key', 'keyboard-front', 'impact', 'hand', 'shards-front']
const him = part('ben', 'name', 'st-him', `  <div class="him" aria-hidden="true">${HIM.map((n) => layer('him/' + n, n, 3072, 2048, '(max-aspect-ratio:1/1) 200vw, 105vw', 'him-' + n, n === 'body' || n === 'back' ? ' fetchpriority="high"' : '')).join('')}</div>
  <div class="board">
    <h1 id="name" aria-label="Burak Erdemci">${cutOut('BURAK', 2)} ${cutOut('ERDEMCI', 3)}</h1>
    <p class="role">${role.toLocaleUpperCase(lang).replace('Aİ', 'AI')}</p>
    <p class="say">${w.systems}<br>${w.also}</p>
    <p class="place"><span lang="tr">Eskişehir.</span> ${w.available}</p>
    <p class="bubble">${w.shortcut}<br><b>${w.press}</b></p>
  </div>`)

/* ---- harness */
const STRAPS = [['memory', w.memory, w.noMemory], ['tools', w.tools, w.noTools], ['rules', w.rules, w.noRules], ['audit', w.review, w.noReview]]
const harness = part('harness', 'h-harness', 'st-harness', `  ${TORN}
  <div class="ground" aria-hidden="true"><i class="moon"></i><i class="town"></i><i class="road"></i></div>
  <div class="board">
    <div class="team" role="img" aria-label="${w.horse}">
      ${drawing(en ? 'horse-en' : 'horse', 1080, 780, 'horse')}<span class="driver"><img src="/sade/driver.webp" width="1880" height="460" alt="" loading="lazy"></span>${drawing('raven', 2520, 2420, 'raven')}
    </div>
    <h2 id="h-harness" class="huge">${heading('tools')}</h2>
    <p class="say">${paras('tools')[0]} ${paras('tools')[1].replace('Bu filmi', 'Filmi')}</p>
    <div class="straps" role="group" aria-label="${w.straps}"><p id="straps-say" aria-live="polite">${w.agent}<br>${w.unhook}</p>${STRAPS.map(([id, name, off]) => `<button type="button" aria-pressed="true" data-strap="${id}" data-off="${off}">${name}</button>`).join('')}</div>
    ${inFilm('harness', 'Harness')}
    <div class="strip"><p>${one(section('tools'), /<h3>(.*?)<\/h3>/, 'tools line').toLocaleUpperCase(lang).replace('MİT', 'MIT')}</p><ul>${rows('tools').map((t) => `<li><a href="${t.href}"${OUT}><strong lang="en">${t.name}</strong><span>${t.about}</span></a></li>`).join('')}</ul></div>
  </div>`)

/* ---- gamachine, and what came out of it */
const [work, , vesperLine] = [paras('gama')[0], 0, paras('gama')[1]]
const [first, second] = [one(work, /^(.*?\.) /, 'first sentence'), one(work, /^.*?\. (.*)$/, 'second sentence')]
const [play, find, mend] = pieces(second, w.playGame, w.bugs, w.fix)
const CREW = [['play', play], ['check', find], ['build', mend]]
const [site, code, trailer] = links('gama')
const made = en ? w.vesper : one(vesperLine, /Vesper[’']i (.*?yaptık\.)/, 'how Vesper was made').replace(/^b/, 'B'), hours = one(w.count, /(\d+) /, 'hours'), agents = one(w.count, /, (\d+) /, 'agents')
const watch = w.youtube
const gamachine = part('gamachine', 'h-gama', 'st-gama', `  ${TORN}
  <div class="half upper"><div class="ground"></div><div class="board">
    <h2 id="h-gama" class="huge" aria-label="${heading('gama')}">${[...heading('gama')].map((c, i) => `<b aria-hidden="true" style="--i:${i}">${c}</b>`).join('')}</h2></div></div>
  <div class="half lower"><div class="ground"></div><div class="board">
    <p class="say">${first}</p>
    <p class="acts">${act(site.href, site.text, 'first')}${act(code.href, code.text)}${act(trailer.href, trailer.text, 'third', watch)}${inFilm('gamachine', 'Gamachine')}</p>
    <ul class="crew">${CREW.map(([n, t], i) => `<li class="bot-${n}" style="--i:${i}"><button type="button" aria-label="Robot: ${t}">${drawing('robot-' + n, 480, 570)}</button><p>${t}</p></li>`).join('')}</ul>
  </div></div>
  <div class="vesper">
    <picture aria-hidden="true"><source media="(min-width:1441px),(min-resolution:1.5dppx)" srcset="/sade/vesper.webp"><img class="sky" src="/sade/vesper-1x.webp" width="2560" height="1440" alt="" loading="lazy"></picture><video class="sky" muted playsinline preload="none" data-src="/sade/vesper.mp4" aria-hidden="true"></video>
    <div class="board"><h3 lang="en" aria-label="Good Morning, Vesper"><small>GOOD MORNING,</small>VESPER</h3><p class="say">${w.future} ${made}</p><p class="acts">${act(trailer.href, w.watchNow, 'first', watch)}</p><p class="count"><b>${hours}</b> ${w.hours}</p><p class="count two"><b>${agents}</b> ${w.crew}</p></div>
    ${drawing('stalls', 1600, 330, 'stalls', w.stalls)}
  </div>`, { n: 2, stops: '<i class="stop" id="vesper" style="--at:1.5"></i>' })

/* ---- the book: the film's own camera, 1760 x 700, everything stands where it stood there */
const place = JSON.parse(read('tools/sade/book.json'))
const several = (n, from, name) => Array.from({ length: n }, (_, i) => name + (from + i))
const ORDER = ['stand0', 'stand2', 'stand3', 'stand4', 'stand1', 'stand5', 'phone', ...several(12, 0, 'title'), 'stand6', 'stand7', 'stand8', 'page', 'stand9', 'stand10', 'stand12', 'stand13', 'stand14', 'stand15', 'stand16', 'stand17', 'stand11', 'RACE back', 'stand29', 'RACE fore', 'stand30', 'kart-his', 'stand31', ...several(11, 18, 'stand')]
const kind = (n) => (n === 'page' || n === 'stand30' ? 'page' : n.startsWith('title') ? 'letter' : ['stand2', 'stand3', 'stand4'].includes(n) ? 'cloud' : n === 'kart-his' ? 'kart' : /^stand(1[89]|2[0-8])$/.test(n) ? 'flower' : 'layer')
const book = ORDER.map((n, i) => {
  if (n.startsWith('RACE')) return `<canvas class="race ${n.slice(5)}" width="1240" height="380"></canvas>`
  const [a, b, c, d] = place[n].map((v) => v / 10), rem = (v) => +v.toFixed(2) + 'rem', at = `left:${rem(a)};top:${rem(b)};width:${rem(c - a)};height:${rem(d - b)}`, src = `src="/sade/book/${n}.webp" alt="" loading="lazy"`
  return n === 'phone' ? `<div class="phone" style="${at}"><img ${src}><video muted loop playsinline preload="none" data-src="/sade/phone.mp4"></video></div>`
    : `<img class="${kind(n)}" ${src} style="${at};--i:${i}${kind(n) === 'letter' ? ';--d:' + n.slice(5) : ''}">`
}).join('')
const [store, browser, source] = links('pop'), pop = paras('pop')[0]
const racers = part('pop-up-racers', 'h-pop', 'st-pop', `  ${TORN}
  <div class="board"><h2 id="h-pop" class="sr">${heading('pop')}</h2>
    <div class="book" role="img" aria-label="${w.track}">${book}</div>
    <div class="words"><p class="say">${one(pop, /^(.*?\. .*?\.) /, 'first two sentences')}</p>
    <p class="acts">${act(store.href, store.text, 'first')}${act(browser.href, browser.text.split(' (')[0], '', browser.text)}${act(source.href, source.text)}</p>
    <p class="note">${one(pop, /^.*?\. .*?\. (.*)$/, 'third sentence')}</p>${qr}</div>
    <button type="button" class="fold-key" data-open="${w.unfold}" data-close="${w.fold}">${w.fold}</button>${inFilm('pop-up-racers', 'Pop-Up Racers')}
  </div>`)

/* ---- open source */
const open = part('acik-kaynak', 'h-source', 'st-source', `  ${TORN}
  <div class="board"><div class="works" aria-hidden="true">${still('/sade/wheel.svg', 600, 600, 'wheel')}${still('/sade/hare.svg', 1020, 610, 'hare')}</div>
    <h2 id="h-source" class="huge">${heading('contributions')}</h2><p class="say">${paras('contributions')[0]}</p>
    <ol>${rows('contributions').map((r, i) => { const [, name, no] = /^(.*) (#\d+)$/.exec(r.name); return `<li style="--i:${i}"><a href="${r.href}"${OUT}><strong lang="en">${name} <small>${no}</small></strong><span>${r.about}</span><em aria-hidden="true">${w.stamp}</em></a></li>` }).join('')}</ol>${inFilm('kaynak', w.source)}
  </div>`)

/* ---- the clips: one stage, four worlds */
const wave = JSON.parse(read('tools/sade/wave.json'))
const sea = (n, cls, style = '') => `<picture><source media="(min-width:1441px)" srcset="/sade/wave/${n}.webp"><img class="${cls}"${style && ` style="${style}"`} src="/sade/wave/${n}-1x.webp" srcset="/sade/wave/${n}-1x.webp 1x, /sade/wave/${n}.webp 2x" alt="" loading="lazy"></picture>`
const box = ([x, y, w, h]) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`
const notes = wave.notes.map(([x, y, w, h, l, t], i) => `<i style="--i:${i};left:${l}%;top:${t}%;width:${(w / 19.4532).toFixed(3)}%;height:${(h / 14.86).toFixed(3)}%;background-size:${(wave.sheet[0] / w * 100).toFixed(2)}% ${(wave.sheet[1] / h * 100).toFixed(2)}%;background-position:${(x / (wave.sheet[0] - w) * 100).toFixed(3)}% ${(y / (wave.sheet[1] - h) * 100).toFixed(3)}%"></i>`).join('')
/**
 * The fighters' drawings, with the measures the film gives them: which point stands on the ground, and how large one drawing is
 * beside the next. In em, so that a phone only sets another size. Only the first drawing of each is in the page; the others come
 * when their world is opened (clips.ts).
 */
const PLATES = Function('return ' + one(read('src/districts/clips/fighter.ts'), /const PLATES[^=]*= (\{[\s\S]*?\n\})/, 'plates of the giant'))()
const POSES = JSON.parse(read('src/districts/clips/poses.json'))
const em = (v) => +v.toFixed(2) + 'em', KLIP = '/districts/klip/'
const pose = (src, name, [w, h], [fx, fy], k, shown) => `<img class="pose" data-pose="${name}"${shown ? ` src="${src}" loading="lazy"` : ` data-src="${src}" hidden`} style="width:${em(w * k)};left:${em(-fx * k)};bottom:${em(-(h - fy) * k)}" alt="">`
const giant = (names) => names.map((n, i) => { const { box: [x0, y0, x1, y1], pin, m } = PLATES[n]; return pose(`${KLIP}v-${n}.webp`, n, [x1 - x0, y1 - y0], [pin[0] - x0, pin[1] - y0], m * 0.29, !i) }).join('')
const girl = (names, k) => names.map((n, i) => pose(`${KLIP}pose-${n}.webp`, n, POSES[n].size, POSES[n].foot, k / POSES[n].px, !i)).join('')
const WORLD = {
  yaw: `<i class="rays"></i><i class="crowd one"></i><i class="crowd two"></i>${still(KLIP + 'wrong.webp', 1058, 1768, 'girl')}<div class="sweet"><i class="rays"></i><i class="crowd one"></i>${still(KLIP + 'sweet.webp', 1058, 1768, 'girl')}</div><i class="seam"></i><div class="cast rage">${girl(['raise', 'stomp', 'scream'], 0.85).replace(/ src="([^"]*)" loading="lazy"/, ' data-src="$1" hidden')}</div>`,
  merge: `<i class="rays left"></i><i class="rays right"></i><div class="cast blue">${girl(['b-lunge', 'b-high', 'b-recoil', 'b-kick', 'b-whip'], 0.76)}</div><div class="cast orange">${girl(['o-raise', 'o-recoil', 'o-lunge', 'o-roar', 'o-whip'], 0.76)}</div><i class="crowd one"></i><i class="crowd two"></i>`,
  sabah: `<div class="flood">${sea('wave', 'wave')}${sea('swept', 'swept', box(wave.swept))}<div class="notes">${notes}</div>${sea('front', 'wave-front', box(wave.front))}</div>`,
  vorathul: `<i class="rays"></i>${still(KLIP + 'pillar.webp', 450, 1560, 'pillar a')}${still(KLIP + 'pillar.webp', 450, 1560, 'pillar b')}<i class="floor"></i><div class="cast giant">${giant(['wind', 'slam', 'cock', 'sweep', 'guard', 'horn', 'struck', 'last-try', 'knee', 'topple', 'down', 'rise'])}</div>${still(KLIP + 'knight.webp', 460, 728, 'knight')}<div class="life"><b></b></div><u class="life-name">${w.life}</u>`,
}
const CLIPS = [['yaw', 'klip-w'], ['merge', 'klip-m'], ['sabah', 'klip-s'], ['vorathul', 'klip-v']].map(([id, at]) => { const title = one(section(at), /<h3[^>]*>(.*?)<\/h3>/, at), name = title.replace(/<[^>]+>/g, ''), [izle, kod] = links(at); return { id, name, english: /lang="en"/.test(title), line: paras(at)[0], izle, kod } })
const clips = part('klipler', 'h-clips', 'st-clips', `  ${TORN}
  ${CLIPS.map((c) => `<div class="world w-${c.id}" aria-hidden="true">${WORLD[c.id]}</div>`).join('\n  ')}
  <div class="board"><h2 id="h-clips">${heading('klip')}</h2><p class="say">${paras('klip')[0]}</p>
    <ul class="bill">${CLIPS.map((c) => `<li class="clip-${c.id}"><h3><a href="#${c.id}" data-clip="${c.id}"${c.english ? ' lang="en"' : c.id === 'sabah' ? ' lang="tr"' : ''}>${c.name.replace('ABSOLUTELY ', 'ABSOLUTELY<br>')}</a>${en && c.id === 'sabah' ? `<small>${subtitle}</small>` : ''}</h3><p>${c.line}</p><p class="acts">${act(c.izle.href, c.izle.text, 'first', c.name + ': ' + w.onYouTube)}${c.kod ? act(c.kod.href, c.kod.text, '', c.name + ': ' + w.seeCode) : ''}</p></li>`).join('')}</ul><button type="button" class="patch-key" data-patch="${w.patch}" data-undo="${w.unpatch}">${w.patch}</button>${inFilm('klipler', w.clips)}
  </div>`, { n: 3, cls: 'clips', stops: CLIPS.map((c, i) => `<i class="stop" id="${c.id}" style="--at:${i}"></i>`).join(''), data: ' data-world="yaw" data-ink="yaw"' })

/* ---- the windows */
const FILMS = [['slack', 'SLACK WATER', 'en'], ['yakamoz', 'YAKAMOZ'], ['huzur', 'HUZUR APARTMANI'], ['gemi', 'KÂĞIT GEMİ']]
const windows = part('pencereler', 'h-windows', 'st-windows', `  ${TORN}
  <div class="facade"><picture aria-hidden="true"><source media="(max-width:760px),(max-aspect-ratio:1/1)" srcset="/sade/windows${en ? '-en' : ''}-tall.webp"><source media="(min-width:1441px),(min-resolution:1.5dppx)" srcset="/sade/windows${en ? '-en' : ''}.webp"><img class="front" src="/sade/windows${en ? '-en' : ''}-1x.webp" width="2560" height="1344" alt="" loading="lazy"></picture>
    <h2 id="h-windows" class="sr">${w.windows}</h2><p class="sr">${w.four}</p>
    <ul>${FILMS.map(([id, name, lang]) => `<li><a class="pane pane-${id}" href="${KLIP}${id}.mp4" data-film="${id}" data-name="${name}"${lang ? ` lang="${lang}"` : ' lang="tr"'} aria-label="${name}: ${w.filmLink}"><video muted loop playsinline preload="none" data-src="${KLIP}${id}-loop.mp4" aria-hidden="true"></video>${id === 'gemi' ? `<u>${name}</u>` : ''}<b lang="${lang || (en ? 'en' : 'tr')}">${w.watch}</b></a></li>`).join('')}</ul>
    <a class="pane pane-desk" href="#iletisim" aria-label="${w.deskLink}"><u>${w.desk}</u></a>${act(YAKAMOZ, en ? '<span>' + w.onX.replace('YAKAMOZ', '<span lang="tr">YAKAMOZ</span>') + '</span>' : w.onX, 'on-x')}${inFilm('pencereler', w.windows)}</div>`)

/* ---- the desk */
const desk = (n, cls = '') => layer('desk/' + n, 'finale/' + n, 3072, 2048, '(max-aspect-ratio:1/1) 170vw, 105vw', 'desk-' + n + cls, ' loading="lazy"')
const last = part('iletisim', 'h-last', 'st-desk', `  ${TORN}
  <div class="room">${desk('room')}<i class="desk-dark"></i>
    <div class="glass"><h2 id="h-last">${w.together}</h2>
      <form action="mailto:${MAIL}" method="get"><label class="sr" for="line">${w.oneLine}</label><input id="line" name="body" type="text" autocomplete="off" placeholder="${w.line}"><button type="submit" aria-label="${w.draftLine}">${ICON.enter}</button></form>
      <address><a class="mail" href="mailto:${MAIL}">${MAIL}</a><a href="${LINKEDIN}"${OUT}>LinkedIn</a><a href="${GITHUB}"${OUT}>GitHub</a>${cv.map(({href, lang: code}) => `<a href="${href}" target="_blank">CV ${languages[code]}</a>`).join('')}</address>
      <p><span lang="tr">Eskişehir.</span> ${w.available}</p></div>
    ${['desk', 'items', 'body-away', 'body-turned', 'chair'].map((n) => desk(n)).join('')}</div>`, { cls: 'last' })

const page = `<!doctype html>
<!-- Generated by tools/sade/page.mjs. Edit tools/words.ts for copy. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${redirect(lang)}
${head(lang, true, w)}
<meta name="theme-color" content="#E8001C">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/anton-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/sade/page.css">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/src/sade/sade.ts"></script>
</head>
<body>
${keyboard}
<main>
${[him, harness, gamachine, racers, open, clips, windows, last].join('\n')}
</main>
<dialog id="screening" aria-labelledby="screening-name"><video controls playsinline preload="none"></video><div><h2 id="screening-name"></h2><button type="button">${w.close} <i>ESC</i></button></div></dialog>
</body>
</html>
`
if (/undefined|\$\{/.test(page)) throw new Error('Unresolved word in ' + lang + ' quick view')
const target = join(ROOT, prefix + 'sade/index.html')
if (process.argv.includes('--check')) { let now = ''; try { now = readFileSync(target, 'utf8') } catch {} if (now !== page) { console.error('sade/index.html is not what tools/sade/page.mjs writes'); process.exit(1) } }
else { mkdirSync(dirname(target), { recursive: true }); writeFileSync(target, page) }
}
