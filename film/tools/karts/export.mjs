// Pull the real karts out of the owner's open source game (Kâğıt Kart) and pack them for the film.
// node tools/karts/export.mjs <path to a COPY of kagit-kart/src>   (the game folder itself is never touched)
// Writes public/districts/popup/karts.bin, karts.webp, karts.json
import http from 'node:http'
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { ROOT } from '../lib.mjs'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
const src = path.resolve(process.argv[2])
const page0 = `<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><body></body>`
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0])
  if (u === '/') return r.writeHead(200, { 'content-type': 'text/html' }).end(page0)
  const f = u.startsWith('/three/') ? path.join(ROOT, 'node_modules/three', u.slice(7)) : path.join(src, u.replace(/^\/src/, ''))
  if (!existsSync(f) || statSync(f).isDirectory()) return r.writeHead(404).end()
  r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }).end(readFileSync(f))
}).listen(0, '127.0.0.1')
await new Promise((r) => srv.once('listening', r))
const b = await chromium.launch({ executablePath: EXE }), pg = await b.newPage()
pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => m.type() === 'error' && console.log(m.text()))
await pg.goto(`http://127.0.0.1:${srv.address().port}/`)
const out = await pg.evaluate(async () => {
  const { ROSTER } = await import('/src/characters/characters.js'), M = await import('/src/characters/models.js'), A = await import('/src/characters/atlas.js')
  const fox = ROSTER.find((c) => c.id === 'tilki')
  // His own kart: the first car of the game in the film's red, seat empty.
  const list = [...ROSTER.map((c) => ({ c, name: c.id })), { c: { ...fox, colors: { ...fox.colors, kart: '#E8001C', accent: '#F4F1EA' } }, name: 'his', empty: true }]
  const CELL = 512, sheet = new OffscreenCanvas(CELL * 3, CELL * 3), g = sheet.getContext('2d'), karts = []
  g.imageSmoothingQuality = 'high'
  for (const [n, { c, name, empty }] of list.entries()) {
    const atlas = A.paintAtlas(M.atlasSpec(c)), m = M.buildModel(c, atlas), a = m.arrays, bones = m.bones
    const ox = n % 3, oy = Math.floor(n / 3)
    g.drawImage(atlas.canvas, ox * CELL, oy * CELL, CELL, CELL)
    const up = (i) => { const o = []; while (i !== null && i !== undefined && i >= 0) { o.push(bones[i].name); i = typeof bones[i].parent === 'string' ? m.index[bones[i].parent] : bones[i].parent } return o }
    const chain = bones.map((_, i) => up(i))
    const V = a.position.length / 3, pos = [], nor = [], uv = [], part = []
    for (let t = 0; t < V; t += 3) {
      const top = (v) => { let k = 0, w = -1; for (let j = 0; j < 4; j++) if (a.skinWeight[v * 4 + j] > w) { w = a.skinWeight[v * 4 + j]; k = a.skinIndex[v * 4 + j] } return k }
      const names = chain[top(t)]
      if (empty && names.some((q) => /^(torso|head|arm|tail|ear)/.test(q))) continue
      const w = names.some((q) => /^wF/.test(q)) ? 1 : names.some((q) => /^wR/.test(q)) ? 2 : 0
      for (let v = t; v < t + 3; v++) { pos.push(a.position[v * 3], a.position[v * 3 + 1], a.position[v * 3 + 2]); nor.push(a.normal[v * 3], a.normal[v * 3 + 1], a.normal[v * 3 + 2]); uv.push((a.uv[v * 2] + ox) / 3, (1 - a.uv[v * 2 + 1] + oy) / 3); part.push(w) }
    }
    karts.push({ name, pos, nor, uv, part, bones: bones.map((q) => q.name).join(' ') })
  }
  const blob = await sheet.convertToBlob({ type: 'image/webp', quality: 0.9 }), buf = new Uint8Array(await blob.arrayBuffer())
  let s = ''; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode(...buf.subarray(i, i + 8192))
  return { karts, png: btoa(s) }
})
await b.close(); srv.close()
const meta = [], verts = [], index = []; let base = 0
for (const k of out.karts) {
  const n = k.pos.length / 3
  // Hull normals: averaged over vertices that share a place, so the ink outline has no gaps.
  const sum = new Map(), key = (i) => [0, 1, 2].map((j) => Math.round(k.pos[i * 3 + j] * 500)).join()
  for (let i = 0; i < n; i++) { const q = sum.get(key(i)) ?? [0, 0, 0]; for (let j = 0; j < 3; j++) q[j] += k.nor[i * 3 + j]; sum.set(key(i), q) }
  const seen = new Map(), start = index.length, b = base
  for (let i = 0; i < n; i++) {
    const h = sum.get(key(i)), l = Math.hypot(...h) || 1, buf = Buffer.alloc(16)
    for (let j = 0; j < 3; j++) { buf.writeInt16LE(Math.round(k.pos[i * 3 + j] * 10000), j * 2); buf.writeInt8(Math.round(k.nor[i * 3 + j] * 127), 6 + j); buf.writeInt8(Math.round((h[j] / l) * 127), 9 + j) }
    // The moving part rides in the low bits of u: uv is 14 bit.
    buf.writeUInt16LE((Math.round(k.uv[i * 2] * 16383) << 2) | k.part[i], 12); buf.writeUInt16LE(Math.round(k.uv[i * 2 + 1] * 65535), 14)
    const id = buf.toString('latin1'); let v = seen.get(id)
    if (v === undefined) { v = base - b; base++; seen.set(id, v); verts.push(buf) }
    index.push(v)
  }
  meta.push({ name: k.name, base: b, verts: base - b, first: start, count: n }); console.log(k.name, n / 3, 'triangles', base - b, 'vertices')
}
const dir = ROOT + '/public/districts/popup', ib = Buffer.alloc(index.length * 2); index.forEach((v, i) => ib.writeUInt16LE(v, i * 2))
writeFileSync(dir + '/karts.bin', Buffer.concat([...verts, ib])); writeFileSync(dir + '/karts.webp', Buffer.from(out.png, 'base64'))
writeFileSync(dir + '/karts.json', JSON.stringify({ stride: 16, unit: 1 / 10000, verts: base, karts: meta }))
