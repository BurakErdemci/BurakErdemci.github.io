import { clamp, mix, smooth, span } from '../../core/rand'
import type { Box } from './street'

export async function passage(snow:HTMLElement, echo:HTMLCanvasElement, base:string) {
  // Independent WebPs in one request. Reversing never waits for a video seek.
  const data = await (await fetch(base+'uykusuz.bin')).arrayBuffer()
  const view = new DataView(data)
  const frames:HTMLImageElement[] = []
  for(let i=0;i<data.byteLength;){
    const n = view.getUint32(i+4,true)+8
    const img = new Image()
    img.src = URL.createObjectURL(new Blob([new Uint8Array(data,i,n)],{type:'image/webp'}))
    frames.push(img)
    i+=n
  }
  try { await Promise.all(frames.map(img=>img.decode())) }
  finally { frames.forEach(img=>URL.revokeObjectURL(img.src)) }
  const sheet=snow.querySelector('canvas')!, ctx=sheet.getContext('2d')!
  sheet.width=frames[0].width; sheet.height=frames[0].height
  echo.width=sheet.width; echo.height=sheet.height
  echo.getContext('2d')!.drawImage(frames[4],0,0)
  let index=-1
  return (t:number,lit:number,w:number,h:number,[x,y,a,b]:Box)=>{
    const door=smooth(span(t,0,.3)), shoulder=smooth(span(t,.58,1))
    const mobile=w/h<1.27 || w<850
    const width=mix(a,w,door), height=mix(b,h,door)
    const n=Math.round(4+(frames.length-5)*span(t,.07,.95))
    if(n!==index){ctx.drawImage(frames[n],0,0);index=n}
    // Match the crown and collar, not the centre of the two pictures.
    const s=mobile?w/2360:Math.min(h/1990,w*1.06/3072)
    const cx=w-(mobile?455:640)*s, cy=h-1490*s
    const fit=Math.max(width/sheet.width,height/sheet.height)
    const ratio=mix(fit,Math.max(w/1280,5.1*s,(h-cy)/299,cx/610),shoulder)
    const dx=mix((width-sheet.width*ratio)/2,clamp(cx-610*ratio,width-sheet.width*ratio,0),shoulder)
    const dy=mix((height-sheet.height*ratio)/2,cy-236*ratio,shoulder)
    Object.assign(snow.style,{
      clipPath:dy>0?`inset(${dy}px 0 0)`:'',
      width:width+'px',height:height+'px',
      transform:`translate(${x*(1-door)}px,${y*(1-door)}px) scaleY(${lit})`,
    })
    sheet.style.transform=`translate(${dx}px,${dy}px) scale(${ratio})`
  }
}
