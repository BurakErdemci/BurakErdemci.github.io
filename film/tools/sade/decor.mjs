// The rest of the vector scenery: the night skyline, the people at the kerb, the eighty in the stalls.
import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../../public/sade')
const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296
const doc = (box, body, more = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"${more}>${body}</svg>`

// Skyline, after sets.ts: three rows of flat blocks, a few lit windows.
{ const r = rng(37), W = 2400, H = 330, f = n => +n.toFixed(1); let s = ''
  for (const [tone, lift, k] of [['#3a3a3f', 110, 1], ['#232326', 60, .86], ['#0a0a0a', 0, .72]]) {
    let d = '', w1 = '', w2 = '', w3 = ''
    for (let x = -20; x < W;) { const w = 70 + r() * 130, h = (90 + r() * 120) * k + lift, y = H - h
      d += `M${f(x)} ${H}V${f(y)}h${f(w * .3)}v-14h${f(w * .34)}v14h${f(w * .36)}V${H}z`
      if (r() > .5) d += `M${f(x + 18)} ${f(y)}v-44h4v44zM${f(x + 6)} ${f(y - 34)}h28v3h-28zM${f(x + 10)} ${f(y - 24)}h20v3h-20z`
      for (let a = x + 12; a < x + w - 18; a += 25) for (let b = y + 18; b < H - 20; b += 30) if (r() > .76) { const q = `M${f(a)} ${f(b)}h11v15h-11z`, z = r(); if (z < .34) w1 += q; else if (z < .7) w2 += q; else w3 += q }
      x += w + 3 }
    s += `<path fill="${tone}" d="${d}"/><path fill="#e8001c" d="${w1}"/><path fill="#f4f1ea" d="${w2}"/><path fill="#9d9b96" d="${w3}"/>`
  }
  writeFileSync(resolve(out, 'town.svg'), doc(`0 0 ${W} ${H}`, s, ' preserveAspectRatio="xMidYMax slice"')) }

// One of the people at the kerb (popup/build.ts, fan()), arms up or down. One file for each world: painting is cheaper than masking.
{ const r = rng(90), W = 1600, H = 200; const who = (up, x, s) => {
    const L = up & 1 ? [[-1, 4.2], [-1.7, 6.6], [-1.25, 6.8], [-.62, 4.9]] : [[-1.05, 2.5], [-.72, 2.5], [-.7, 4.4]], R = up & 2 ? [[.62, 4.9], [1.25, 6.8], [1.7, 6.6], [1, 4.2]] : [[.7, 4.4], [.72, 2.5], [1.05, 2.5]]
    const p = [[-.62, -3], [-.16, -3], [0, 2.2], [.16, -3], [.62, -3], [.66, 3.4], ...[...R].reverse(), [.24, 5], [.55, 5.5], [.4, 6.2], [-.4, 6.2], [-.55, 5.5], [-.24, 5], ...[...L].reverse(), [-.66, 3.4]]
    return 'M' + p.map(([a, b]) => `${(x + a * s).toFixed(1)} ${(H - b * s + 6).toFixed(1)}`).join('L') + 'Z' }
  for (const n of [1, 2]) { let d = ''; for (let x = n * 11; x < W; x += 30 + r() * 26) d += who(r() < .3 ? 1 : r() < .5 ? 2 : 3, x, 18 + r() * 9)
    for (const [w, tone] of [['yaw', ['#4a0009', '#0a0a0a']], ['sweet', ['#8f74e0']], ['merge', ['#6b21c9', '#1b0648']]]) if (tone[n - 1])
      writeFileSync(resolve(out, `crowd-${n}-${w}.svg`), doc(`0 0 ${W} ${H}`, `<path fill="${tone[n - 1]}" d="${d}"/>`, ' preserveAspectRatio="xMidYMax slice"')) } }

// Eighty robots watch the game they worked on, seen from behind: 17 + 19 + 21 + 23. The sun they look into draws
// one thin line round each; only the three of the crew keep their colours.
{ const r = rng(8), SUN = '#ffcf8a', GEAR = ['<path d="M-13-44L-19-70M13-44L19-70M0-46V-76"/><circle cx="-20" cy="-74" r="6"/><circle cx="20" cy="-74" r="6"/><circle cx="0" cy="-81" r="7"/>',
    '<path d="M0-46V-64"/><path d="M0-92l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z"/>', '<path d="M-20-44Q-28-58-18-68M20-44Q28-58 18-68"/><circle cx="-18" cy="-73" r="7"/><circle cx="18" cy="-73" r="7"/>',
    '<path d="M-28-44Q-28-74 0-74Q28-74 28-44z"/>', '<path d="M-38-38L-32-72L-12-48zM38-38L32-72L12-48z"/>']
  const CREW = { 68: [0, '#F0B08A', '#7C5B55'], 69: [1, '#6FA8FF', '#40609B'], 70: [2, '#B592FF', '#6350A0'] }
  let s = '', no = 0
  for (const [n, y, k, tone] of [[17, 84, .7, '#3a2836'], [19, 142, .84, '#291c2b'], [21, 210, 1, '#191220'], [23, 290, 1.18, '#0a0a0a']]) {
    for (let i = 0; i < n; i++, no++) { const c = CREW[no], x = 34 + (1532 / (n - 1)) * i + (r() - .5) * 12, body = c ? c[2] : tone, line = c ? c[1] : SUN, g = GEAR[c ? c[0] : Math.floor(r() * 5)], w = c ? 5 : 2.6
      s += `<g transform="translate(${x.toFixed(1)} ${(y + r() * 7).toFixed(1)}) scale(${k})"><g class="seat" style="--i:${no}" fill="${body}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">`
        + `<g class="arms" style="display:none"><path d="M-40 30L-50-34a9 9 0 0 1 17-4L-22 24zM40 30L50-34a9 9 0 0 0-17-4L22 24z"/></g>${g}`
        + `<rect x="-42" y="-30" width="84" height="26" rx="12"/><rect x="-35" y="-48" width="70" height="62" rx="22"/><path d="M-42 110V36Q-42 14-22 14H22Q42 14 42 36V110z"/></g></g>` }
  }
  writeFileSync(resolve(out, 'stalls.svg'), doc('0 0 1600 330', s, ' preserveAspectRatio="xMidYMax slice"')); if (no !== 80) throw new Error('not eighty: ' + no) }

// The wheel the hare runs out of (sets.ts, wheel()): one drawing, so that turning it costs nothing.
{ const P = (a, r) => [300 + r * Math.sin(a), 300 - r * Math.cos(a)].map(v => v.toFixed(1)).join(' '), D = Math.PI / 180
  const cog = (n, w, r0, r1, off = 0) => Array.from({ length: n }, (_, i) => { const a = (i * 360 / n + off) * D, b = a + w * D; return `M${P(a, r0)}L${P(b, r0)}L${P(b, r1)}L${P(a, r1)}z` }).join('')
  const ring = (r, f) => `<circle cx="300" cy="300" r="${r}" fill="${f}"/>`
  writeFileSync(resolve(out, 'wheel.svg'), doc('0 0 600 600', ring(300, '#0a0a0a') + `<path fill="#f4f1ea" d="${cog(80, 2.25, 264, 293)}"/>` + ring(264, '#f4f1ea') + `<path fill="#0a0a0a" d="${cog(10, 9, 216, 240, 8)}"/>` + ring(106, '#0a0a0a') + ring(103, '#e8001c') + ring(41, '#0a0a0a') + ring(38, '#f4f1ea'))) }
