// Gamachine 4.3's own robots (its renderer/components/robot) as one SVG each, parts in named groups.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { stripTypeScriptTypes } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
// Usage: node tools/sade/robots.mjs <Gamachine's renderer/components/robot>
const src = resolve(process.argv[2] ?? '../malzeme-gamachine/kaynak-43/Frontend/frontend/renderer/components/robot')
const out = join(dirname(fileURLToPath(import.meta.url)), '../../public/sade'), dir = mkdtempSync(join(tmpdir(), 'sade-robot-'))
try {
  const ts = f => stripTypeScriptTypes(readFileSync(join(src, f + '.ts'), 'utf8'), { mode: 'transform' }).replace("'./robotArt'", "'./robotArt.mjs'")
  writeFileSync(join(dir, 'robotArt.mjs'), ts('robotArt') + '\nexport { skull, TORSO, LEG, ARM, FOREARM, lower, SPRINGS, paint }')
  writeFileSync(join(dir, 'poses.mjs'), ts('poses'))
  const A = await import(pathToFileURL(join(dir, 'robotArt.mjs'))), { POSES } = await import(pathToFileURL(join(dir, 'poses.mjs')))
  const O = { upper: [300, 505.6], head: [300, 371], gear: [300, 181.8], eyes: [300, 256], mouth: [300, 294], held: [300, 473.6], arm: [206, 402], fore: [206, 448] }
  const g = (n, body, at = {}) => { const { x = 0, y = 0, r = 0 } = at, [a, b] = O[n] ?? [0, 0]
    const t = x || y || r ? ` transform="translate(${x} ${y}) rotate(${(+r).toFixed(1)} ${a} ${b})"` : ''
    return `<g${t}><g class="r-${n}">${body}</g></g>` }
  const robot = (cast, phase, eyes) => {
    const p = POSES[phase], q = p.parts
    const arm = s => { const k = s === 'left' ? 'L' : 'R'
      return `<g class="r-${s}">` + g('arm', A.ARM + g('fore', A.FOREARM, q['fore' + k]), q['arm' + k]) + '</g>' }
    const flip = s => `<g transform="matrix(-1 0 0 1 600 0)">${s}</g>`, cream = s => `<g fill="#F1EEE6" stroke="none">${s}</g>`
    const head = g('head', (A.SPRINGS[cast] ? g('gear', A.SPRINGS[cast]) : '') + A.skull(cast)
      + g('eyes', `<g class="e-is">${cream(A.EYES[eyes ?? p.eyes])}</g><g class="e-glad" style="display:none">${cream(A.EYES.glad)}</g>`, q.eyes) + g('mouth', `<g class="e-is">${cream(A.MOUTHS[p.mouth])}</g><g class="e-glad" style="display:none">${cream(A.MOUTHS.glad)}</g>`), q.head)
    const body = A.LEG + flip(A.LEG) + g('upper', A.TORSO + head + (p.held ? g('held', A.lower(p.held)) : '') + arm('left') + flip(arm('right')))
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 60 480 570" stroke="#141826" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"><g class="r-all">${A.paint(body, cast)}</g></svg>`
  }
  for (const [n, c, p] of [['robot-check', 'claude', 'lead'], ['robot-build', 'codex', 'write'], ['robot-play', 'antigravity', 'play']]) writeFileSync(join(out, n + '.svg'), robot(c, p))
} finally { rmSync(dir, { recursive: true }) }
