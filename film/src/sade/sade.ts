import { language, switched } from '../language'
import './page.css'
import { start, parts, measure } from './page'
import './keys'
import './him'
import './harness'
import './gamachine'
import './book'
import './source'
import './clips'
import './windows'
import './desk'
import { runner } from './runner'

// An address of the film (/#/kaynak) leads to the screen that shows the same.
const film = /^#\/(.+)/.exec(location.hash)?.[1]
if (film) location.replace('#' + ({ kaynak: 'acik-kaynak', final: 'iletisim' }[film] ?? film))

start()
language(() => {
  const i = parts.reduce((last, s, i) => s.top <= scrollY + 1 ? i : last, 0)
  const part = parts[i]
  return i + Math.max(0, scrollY - part.top) / (part.len * innerHeight)
})
if (switched !== null) {
  const at = Number(switched), part = parts[Math.floor(at)]
  if (part) addEventListener('load', () => {
    measure()
    scrollTo(0, part.top + (at % 1) * part.len * innerHeight)
  }, { once: true })
}
void runner.start()
