import type { Texture } from 'three'

/**
 * A decoded picture stays in memory beside its copy on the graphics card: 700 MB over the whole film, and a phone closes
 * the page long before that. Once uploaded only its size is still asked for. A lost card therefore means a reload (main.ts).
 */
export function onlyOnCard(t: Texture) {
  t.onUpdate = () => {
    const b = t.source.data
    if (typeof ImageBitmap === 'undefined' || !(b instanceof ImageBitmap)) return
    t.source.data = { width: b.width, height: b.height }; b.close()
  }
  return t
}
