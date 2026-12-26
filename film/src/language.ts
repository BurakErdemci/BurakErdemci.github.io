const button = document.getElementById('language')!
const entry = new URL(location.href)
export const switched = entry.searchParams.get('switch')
if (switched !== null) {
  entry.searchParams.delete('switch')
  history.replaceState(history.state, '', entry)
}

/** Keep an exact frame or a fractional screen only for this navigation.
 * A later reload or a link copied from the address bar still has the normal meaning. */
export function language(position: () => number | undefined) {
  button.onclick = e => {
    e.preventDefault()
    const next = new URL(location.href)
    next.pathname = button.dataset.target!
    next.searchParams.delete('tr')
    const lang = next.pathname.startsWith('/en/') ? 'en' : 'tr'
    try { localStorage.setItem('site-language', lang) }
    catch { if (lang === 'tr') next.searchParams.set('tr', '1') }
    const at = position()
    if (at !== undefined) next.searchParams.set('switch', String(at))
    location.assign(next)
  }
}
