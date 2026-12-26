import { TextureLoader, type Texture } from 'three'

// VideoTexture samples decoded pixels only. A video element's poster never reaches the shader.
export function posterOnError(video: HTMLVideoElement, map: { value: Texture | null }, has: { value: number }) {
  const original = map.value
  video.addEventListener('error', () => {
    const name = video.src.split('/').pop()!.replace(/\.mp4$/, '.webp')
    new TextureLoader().load('/stills/' + name, poster => {
      if (map.value !== original || !video.error) { poster.dispose(); return }
      map.value = poster
      has.value = 1
    })
  }, { once: true })
}

const blocked = new Map<HTMLVideoElement, number>()
export function pause(video: HTMLVideoElement) {
  blocked.delete(video)
  video.pause()
}
export function playPreview(video: HTMLVideoElement, still: number) {
  if (video.error || blocked.has(video)) return
  video.play().catch(error => {
    if (error?.name === 'AbortError' || video.error || !video.getAttribute('src')) return
    blocked.set(video, still)
    const seek = () => { if (blocked.has(video)) video.currentTime = still }
    if (video.readyState) seek()
    else { video.addEventListener('loadedmetadata', seek, { once: true }); video.load() }
  })
}
function retry() {
  for (const [video, still] of blocked) { blocked.delete(video); playPreview(video, still) }
}
addEventListener('pointerup', retry)
addEventListener('keydown', retry)
