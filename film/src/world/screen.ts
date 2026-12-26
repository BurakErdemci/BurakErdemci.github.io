import { words } from '../words'
import * as THREE from 'three'
import { pause, playPreview } from '../core/preview'
import { smooth, span } from '../core/rand'
import { KEY_T, SCREEN, toWorld } from './site'
import { G, UPRIGHT } from './timing'

/** Keyframe in vesper.mp4, see tools/crew-media.sh. */
const NIGHT_AGAIN = 3.2

/** `again`: second of the file a later round starts from. */
async function reel(name: string, still: boolean, again = 0) {
  const poster = await new THREE.TextureLoader().loadAsync('/stills/' + name + '.webp')
  if (still) return { poster, sample: () => poster }
  const v = document.createElement('video')
  let playing = false
  Object.assign(v, { muted: true, playsInline: true, loop: !again, preload: 'auto' })
  // The glass breaks once. After the sunrise the film goes on over the roofs, without the white of the skylight.
  if (again) v.addEventListener('ended', () => { v.currentTime = again; if (playing) playPreview(v, 0) })
  v.setAttribute('muted', '')
  v.src = '/media/' + name + '.mp4'
  const live = new THREE.VideoTexture(v)
  return {
    poster,
    sample(want: boolean) {
      if (playing !== want) {
        playing = want
        if (want) playPreview(v, 0)
        else {
          pause(v)
          if (v.readyState) v.currentTime = 0
        }
      }
      return playing && v.readyState >= 2 && !v.error ? live : poster
    },
  }
}

function prompt() {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 864
  const ctx = canvas.getContext('2d')!
  const texture = new THREE.CanvasTexture(canvas)
  texture.generateMipmaps = false
  texture.minFilter = THREE.LinearFilter
  const lines = words.prompt.split('\n')
  const total = lines.join('').length
  let last = -1
  return {
    texture,
    type(p: number) {
      const count = Math.round(span(p, KEY_T + .001, G.prompt) * total)
      if (count === last) return
      last = count
      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, 1536, 864)
      ctx.font = '700 121px Archivo'
      let left = count
      for (const [i, line] of lines.entries()) {
        const s = line.slice(0, left), y = 155 + i * 129
        ctx.fillStyle = '#f4f1ea'
        ctx.fillText(s, 148, y)
        if (left <= line.length) {
          ctx.fillStyle = '#e8001c'
          ctx.fillRect(158 + ctx.measureText(s).width, y - 97, 29, 100)
          break
        }
        left -= line.length
      }
      if (count === total) {
        ctx.font = '740 61px Archivo'
        ctx.fillStyle = '#f4f1ea'
        ctx.fillText(words.ai, 146, 550)
        ctx.fillStyle = '#e8001c'
        ctx.fillRect(100, 504, 19, 46)
      }
      texture.needsUpdate = true
    },
  }
}

export async function screen(still: boolean) {
  const [game, editor] = await Promise.all([reel('vesper', still, NIGHT_AGAIN), reel('crew-replay', still)])
  const line = prompt()
  const glass = { value: line.texture as THREE.Texture }, ghost = { value: 0 }, curtain = { value: 0 }
  const mat = new THREE.ShaderMaterial({
    uniforms: { glass, ghost, curtain, plates: { value: 0 } },
    vertexShader: `varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec2 v; uniform sampler2D glass; uniform float ghost,curtain,plates;
      void main(){
        vec3 c=texture2D(glass,v).rgb;
        float d=(v.x+.18*v.y)/1.18;
        if(curtain>0. && d<curtain)c=vec3(.04);
        if(curtain>0. && abs(d-curtain)<.021)c=vec3(.91,0.,.11);
        if(plates>0. && v.y>.345 && ghost>.5){ gl_FragColor=vec4(c,1.); return; }
        if(plates>0. && v.y<.31 && v.y>.04){
          float strip=(v.x-.125-(v.y-.18)*.09)*8.+.5;
          int i=int(floor(strip));
          // Backing plates borrow the CLI shell colours from the original drawings.
          vec3 paper[7]=vec3[7](vec3(240,176,138),vec3(255,143,179),vec3(111,168,255),
            vec3(181,146,255),vec3(95,211,154),vec3(255,211,92),vec3(213,218,230));
          if(i>=0 && i<7 && fract(strip)<.92 && v.y<.04+.27*plates)c=paper[i]/255.;
        }
        float line=fwidth(dot(c,vec3(.333)));
        gl_FragColor=ghost>.5?vec4(vec3(.05+.9*min(1.,line*3.)),0.):vec4(c,1.);
      }`,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.w, SCREEN.h), mat)
  mesh.rotation.y = -Math.PI / 2
  function update(p: number, sink: number) {
    const a = game.sample(p >= G.glass && p <= G.back)
    const b = editor.sample(p >= G.editor && p < 1.05)
    mesh.visible = p > KEY_T && p < 1.055 && sink < 1
    if (p <= KEY_T || p >= 1.055) return
    mesh.position.set(...toWorld(SCREEN.x, SCREEN.y - 58 * sink, .55))
    if (p < G.play) line.type(p)
    mat.uniforms.plates.value = smooth(span(p, G.prompt - .0005, .785)) * (1 - smooth(span(p, .796, .801)))
    glass.value = p < G.play ? line.texture : p >= G.editor ? b : a
    // Close the shutters completely between the game and the unrelated editor replay.
    curtain.value = 1.04 * (smooth(span(p, .944, G.editor)) - smooth(span(p, G.editor, .956)))
  }
  return { mesh, update, ghost, sunrise: game.poster, textures: [game.poster, editor.poster, line.texture] }
}

/** Extend the actual blocks into strips of the incoming picture. Leave a corridor
 * around the optical axis for the camera, even on the narrowest phone. */
export function skyline(wall: Awaited<ReturnType<typeof screen>>) {
  const root = new THREE.Group()
  const mat = new THREE.ShaderMaterial({
    uniforms: { glass: { value: wall.sunrise }, ghost: wall.ghost },
    vertexShader: `varying vec2 v; varying vec3 n; varying vec3 local;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        v=vec2((w.z+296.)/64.,(w.y-1.)/45.);
        local=position; n=normal;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: `varying vec2 v; varying vec3 n; varying vec3 local;
      uniform sampler2D glass; uniform float ghost;
      void main(){
        vec3 c=texture2D(glass,clamp(v,.001,.999)).rgb;
        vec2 u=vec2(abs(n.z)>.5?local.x:local.z,local.y);
        vec2 bar=fract(vec2(u.x*5.,v.y*18.));
        float pane=step(.10,bar.x)*step(.18,bar.y);
        float rim=step(.475,max(abs(u.x),abs(u.y)));
        c=mix(.15*c,c,pane)*(.45+.55*abs(n.z));
        if(rim>.5)c=vec3(.04);
        gl_FragColor=ghost>.5?vec4(vec3(.05+.9*(1.-pane)),0.):vec4(c,1.);
      }`,
  })
  const cube = new THREE.BoxGeometry()
  const towers = [
    [-25.5, 2.6, 26, 9, 27], [-13.5, 6, 26, 9, 11], [6, 9.6, 26, 10, 44],
    [-41, 0, 18, 12, 54], [-33, 0, 14, 6, 36], [16, 0, 16, 8, 65], [-6, 0, 13, 5, 25],
  ]
    .map(([x, y, z, w, h], i) => {
      const mesh = new THREE.Mesh(cube, mat)
      root.add(mesh)
      mesh.rotation.y = -Math.PI / 2
      return (p: number, tall: boolean) => {
        const [dx, dz] = tall && i < 3 ? UPRIGHT[i] : [0, 0]
        const t = span(p, G.play + .0008 * i, .914 + .0006 * i)
        const height = 6.15 + h * smooth(t)
        mesh.visible = t > 0
        mesh.position.set(...toWorld(x + dx, y + height / 2, z + dz))
        mesh.scale.set(w + .45, height, 12.5)
      }
    })
  function update(p: number, tall: boolean) {
    root.visible = p >= G.play && p < G.inside
    if (!root.visible) return
    for (const tower of towers) tower(p, tall)
    root.position.y = -70 * smooth(span(p, .914, .923))
  }
  return { root, update }
}
