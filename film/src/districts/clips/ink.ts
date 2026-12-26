import * as THREE from 'three'

/** Small cels in the same coordinates as the cut-outs. Only the ink that changes is stored. */
export function acetate(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  paint(c.getContext('2d')!)
  const map = new THREE.CanvasTexture(c)
  map.flipY = false; map.premultiplyAlpha = true
  return map
}

export function microphone() {
  return acetate(480, 720, g => {
    g.scale(4, 4); g.translate(60, 77)
    g.strokeStyle = '#100922'; g.lineWidth = 6; g.lineJoin = 'round'
    const fill = (d: string, color: string, line = false) => {
      const a = new Path2D(d); g.fillStyle = color; g.fill(a); if (line) g.stroke(a)
    }
    fill('M-55 -6V28Q-55 80 0 80T55 28V-6H43V26Q43 66 0 66T-43 26V-6Z', '#ffedbf', true)
    g.beginPath(); g.roundRect(-43, -72, 86, 131, 37); g.fillStyle = '#fff1d7'; g.fill()
    fill('M0 -70Q-42 -70 -42 -32V19Q-42 57 0 57', '#68d4ff')
    fill('M18 -68Q42 -54 42 -32V19Q42 47 18 55', '#ff8836')
    g.stroke(); g.lineCap = 'round'; g.lineWidth = 9
      ;[24, 32, 35, 35, 35, 31, 23].forEach((d, i) => {
        const y = i * 14 - 46
        g.stroke(new Path2D(`M${-d} ${y} Q-26 ${y - 5} -7 ${y - 5} M7 ${y - 5} Q26 ${y - 5} ${d} ${y}`))
      })
    fill('M-38 1L23 -60L33 -50L-38 21Z', '#ffffff40')
    g.beginPath(); g.arc(0, 76, 11, 0, 2 * Math.PI); g.fillStyle = '#ff477f'; g.fill()
    g.lineWidth = 6; g.stroke()
  })
}
