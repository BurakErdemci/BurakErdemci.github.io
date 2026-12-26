/**
 * Where the film begins when the page opens. It begins at the beginning: a reload, Back from the plain view and the key
 * FİLM there all start it over. An address (#/kaynak, ?p=) opened as an address goes to its place. And a page that was
 * never left, but closed by a phone that ran out of memory, goes on where he was: it had no time to say goodbye.
 */
interface Mark { frame?: number; /** the address was put there by the map, not by him */ map?: boolean }
/**
 * His place, kept beside the page while he is on it and taken away when he leaves. Not in the history entry: Chrome
 * gives a crashed page an empty one back (measured), and what is written there during a reload is lost.
 */
const HERE = 'film:here'
const box = <T>(f: (s: Storage) => T) => { try { return f(sessionStorage) } catch { return null } }
const state = () => (history.state ?? {}) as Mark
const plain = () => { const u = new URL(location.href); u.hash = ''; u.searchParams.delete('p'); return u.pathname + u.search }
let kept: number | undefined

/** Once, before anything asks for the address. */
export function begin() {
  const at = box((s) => s.getItem(HERE)), how = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type
  if (at !== null && Number.isFinite(+at)) { kept = +at; return }
  history.replaceState(null, '', how === 'back_forward' || (how === 'reload' && state().map) ? plain() : location.href)
}
/** The frame of a page that was closed under him. */
export const lost = () => kept

let staying = false
/** Told again and again: here he is. The entry is for Back and forward inside the film. */
export const here = (frame: number) => { box((s) => s.setItem(HERE, String(frame))); history.replaceState({ ...state(), frame }, '') }
/** The film itself loads the page again and wants its place back. */
export function again(frame: number) { here(frame); staying = true; location.reload() }

const leave = () => box((s) => s.removeItem(HERE))
addEventListener('pagehide', () => { if (!staying) leave() })
// Out of the browser's own memory it comes back as it was left. It has to be a first visit, with all its keys.
addEventListener('pageshow', (e) => { if (e.persisted && document.documentElement.dataset.started !== undefined) { leave(); history.replaceState(null, '', plain()); staying = true; location.reload() } })
