import { english, words } from './words'
const status = document.querySelector<HTMLElement>('#wait')!
let timer = 0
export function waitForFilm(waiting: boolean) {
  if (waiting && !timer) timer = window.setTimeout(() => { status.textContent = words.loading }, 650)
  if (!waiting && timer) { clearTimeout(timer); timer = 0; status.textContent = '' }
}

/**
 * SADE GÖRÜNÜM, on the screen that shows what the film shows at `position`. A real navigation also releases the renderer
 * and evicts the browser's failed module map. A film that has not stood
 * yet gives no position: its address says where to go, and nothing more of it has to be fetched.
 */
export async function openPage(position?: number, failed = false) {
  const url = (english ? '/en/sade/' : '/sade/') + (position !== undefined ? await import('./sade/station').then((m) => m.station(position), () => '') : location.hash)
  if (failed) location.replace(url)
  else location.assign(url)
}
