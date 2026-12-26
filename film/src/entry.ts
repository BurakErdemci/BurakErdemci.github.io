import { language, switched } from './language'
import { begin, lost } from './place'
import { openPage, waitForFilm } from './view'

begin()
const url = new URL(location.href)
const root = document.documentElement
// A visitor on his way to the plain view must not start the film (index.html).
if (!root.hasAttribute('data-redirect') && !url.searchParams.has('sade')) {
  root.dataset.started = ''
  history.scrollRestoration = 'manual'
  const resume = lost() ?? (switched === null ? Number(url.searchParams.get('p')) || undefined : Number(switched))
  language(() => resume)
  const fallback = () => openPage(resume, true)
  const button = document.querySelector<HTMLButtonElement>('#plain')!
  button.onclick = e => { e.preventDefault(); openPage(resume) }
  waitForFilm(true)
  const canvas = document.querySelector<HTMLCanvasElement>('#film')!
  const gl = canvas.getContext('webgl2', { antialias: true, stencil: true, alpha: true, powerPreference: 'high-performance' })
  const debug = gl?.getExtension('WEBGL_debug_renderer_info')
  const software = debug && /swiftshader|llvmpipe|softpipe|software rasterizer/i.test(gl!.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  if (!gl || (software && !url.searchParams.has('film'))) fallback()
  else {
    // Preserve the latest command even if it arrives during the module download.
    const pending = new AbortController()
    const options = { passive: true, signal: pending.signal }
    let command: KeyboardEvent | WheelEvent | undefined, finger: number | undefined
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.code === 'Space' && e.target instanceof HTMLButtonElement)) return
      if ((e.key === 'Enter' && e.target === document.body) || /^(ArrowDown|ArrowUp|PageDown|PageUp|End|Home|Space)$/.test(e.code)) command = new KeyboardEvent('keydown', e)
    }, options)
    addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey && e.deltaY) command = new WheelEvent('wheel', e)
    }, options)
    // The layout viewport can still change size as the mobile page first paints.
    addEventListener('touchstart', e => { finger = e.touches.length === 1 ? e.touches[0].clientY : undefined }, options)
    addEventListener('touchmove', e => {
      if (finger === undefined || e.touches.length !== 1 || (visualViewport?.scale ?? 1) > 1) return
      const dy = finger - e.touches[0].clientY
      if (Math.abs(dy) <= 24) return
      finger = e.touches[0].clientY
      command = new KeyboardEvent('keydown', { code: dy > 0 ? 'PageDown' : 'PageUp', bubbles: true })
    }, options)
    import('./main').then(() => {
      pending.abort()
      if (command) document.body.dispatchEvent(command)
    }, fallback)
  }
}
