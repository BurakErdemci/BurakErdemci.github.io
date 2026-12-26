// Shared by the capture tools: starts its own vite server and Chrome, and closes both.
import { createServer, preview } from 'vite'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const require = createRequire(import.meta.url)
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const { chromium } = require(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
export const EXE = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'

export function args() {
  const o = {}
  const a = process.argv.slice(2)
  for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[i + 1]?.startsWith('--') || a[i + 1] === undefined ? true : a[++i]
  return o
}

export async function open({ size = '1440x900', dpr = 1, query = '', built = false, touch = false, reduced = false, lazy = false, free = false } = {}) {
  const port = Number(process.env.PORT) || 5200 + Math.floor(Math.random() * 700)
  const srv = built
    ? await preview({ root: ROOT, logLevel: 'error', preview: { port, host: '127.0.0.1' } })
    : await createServer({ root: ROOT, logLevel: 'error', server: { port, host: '127.0.0.1', hmr: false } })
  if (!built) await srv.listen()
  const base = (srv.resolvedUrls?.local?.[0]) ?? `http://127.0.0.1:${port}/`
  const [width, height] = size.split('x').map(Number)
  const browser = await chromium.launch({ executablePath: EXE, args: ['--use-angle=metal', '--enable-gpu', '--hide-scrollbars', ...(free ? ['--disable-frame-rate-limit', '--disable-gpu-vsync'] : [])] })
  const ctx = await browser.newContext({ locale: 'tr-TR', viewport: { width, height }, deviceScaleFactor: Number(dpr), hasTouch: touch, isMobile: touch, reducedMotion: reduced ? 'reduce' : 'no-preference' })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`) })
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + e.stack))
  page.on('requestfailed', (r) => { if (!r.url().includes('.mp4')) errors.push('failed: ' + r.url()) })
  await page.goto(base + '?' + query)
  try { await page.waitForFunction(() => window.__film?.ready, null, { timeout: 25000 }) }
  catch { console.error('not ready', errors); }
  if (!lazy) await page.evaluate(() => window.__film?.load?.()).catch(() => {})
  const close = async () => { await browser.close(); await (srv.close ? srv.close() : new Promise((r) => srv.httpServer.close(r))) }
  return { page, errors, close, base, width, height, ctx }
}
export const pad = (p) => String(Math.round(p * 10000)).padStart(5, '0')
