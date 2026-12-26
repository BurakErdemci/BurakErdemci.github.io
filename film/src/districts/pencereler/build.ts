import { words } from '../../words'
import { Group } from 'three'
import { pause, playPreview } from '../../core/preview'
import { span, smooth } from '../../core/rand'
import { F } from '../final/score'
import { W } from './score'
import { type Box, attic, dormer, films, flotilla, lintel, narrow, reflections, scarf, sign, tiles, wide } from './street'
import { tide } from './tide'
import { arm, rig } from './arm'
import { passage } from './passage'
import { player } from './player'
import './street.css'

export type Windows = Awaited<ReturnType<typeof build>>
const path = '/districts/klip/'
const frame = (el:HTMLElement,[x,y,w,h]:Box) => {
  Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
}

// Chrome caches outlying SVG paths at the scale they first entered a screen tile.
// Print the spill once with a full bleed, so a rewind samples the same edges.
async function print(el:SVGSVGElement){
  const {width:w,height:h}=el.viewBox.baseVal
  const paper=document.createElement('div'), plate=document.createElement('canvas')
  paper.className='print'
  paper.append(plate)
  const [x,y,width,height]=el.closest('.gemi')?[-260,160,760,200]:
    el.closest('.huzur')?[240,-60,250,270]:[-290,130,420,125]
  el.replaceWith(paper)
  const image=new Image()
  el.setAttribute('viewBox',[x,y,width,height].join(' '))
  el.setAttribute('width',String(width*3))
  el.setAttribute('height',String(height*3))
  image.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(el))
  await image.decode()
  plate.width=image.width; plate.height=image.height
  plate.getContext('2d')!.drawImage(image,0,0)
  Object.assign(plate.style,{left:x/w*100+'%',top:y/h*100+'%',width:width/w*100+'%',height:height/h*100+'%'})
}

export async function build(sound:()=>boolean, stop:()=>void) {
  const root = document.createElement('section')
  root.id='pencereler'
  root.hidden=true
  root.setAttribute('aria-label',words.windows)
  const spills=[scarf(),'',tiles(),flotilla()]
  root.innerHTML=`<div class="street">${tide()}<div class="houses">${reflections()}</div>
    <header>${sign()}<h2>${words.windows}</h2><p>${words.four}</p></header>
    ${films.map(([id,name],i)=>`<button class="${id}" type="button" aria-label="${words.watchFilm.replace('%s', name)}" style="--cast:${['#63d4aa','#ffba46','#f4ada4','#8ee6f0'][i]}">
      ${lintel(wide[i][2],wide[i][3],i)}
      <div class="face"><img alt="" src="${path+id}.webp"><canvas hidden></canvas><video hidden muted playsinline loop></video></div>
      <div class="escape">${spills[i]}</div><span lang="${i===0?'en':'tr'}">${name}${i===0?'<b>'+words.watch+'</b>':''}</span></button>`).join('')}
    <div class="light"></div>${arm}<canvas class="echo" hidden></canvas></div>
    <div class="snow"><canvas role="img" aria-label="${words.snow}"></canvas></div>`
  const get=(s:string)=>root.querySelector<HTMLElement>(s)!
  const street=get('.street'), title=get('header'), houses=get('.houses'), light=get('.light'), snow=get('.snow')
  const sea=root.querySelector<SVGSVGElement>('.tide')!
  const machine=root.querySelector<SVGSVGElement>('.arm')!
  const swing=rig(machine)
  const echo=root.querySelector<HTMLCanvasElement>('.echo')!
  const [enterRoom]=await Promise.all([passage(snow,echo,path),
    ...Array.from(root.querySelectorAll<SVGSVGElement>('.escape svg'),print)])
  const buttons=Array.from(root.querySelectorAll('button'))
  const panes=buttons.map(button=>({
    button, pending:0, video:button.querySelector('video')!, surface:button.querySelector('canvas')!,
    face:button.querySelector<HTMLElement>('.face')!,
    escape:button.querySelector<HTMLElement>('.escape')!,
  }))
  document.querySelector('main')!.prepend(root)
  let last=''
  const play=(i:number,active:boolean)=>{
    const pane=panes[i], {video:v,surface}=pane
    if(active===v.hasAttribute('src'))return
    if(active){
      v.muted=true
      // Four visible video layers can halve the compositor rate. Copy only new exposures.
      const ctx=surface.getContext('2d')!
      const expose=()=>{
        if(v.paused || !v.hasAttribute('src'))return
        if(v.readyState>=2){
          if(surface.width!==v.videoWidth || surface.height!==v.videoHeight){
            surface.width=v.videoWidth
            surface.height=v.videoHeight
          }
          ctx.drawImage(v,0,0)
          surface.hidden=false
        }
        pane.pending=v.requestVideoFrameCallback?.(expose) ?? requestAnimationFrame(expose)
      }
      v.onplaying=()=>{ v.onplaying=null; expose() }
      v.src=path+films[i][0]+'-loop.mp4'
      playPreview(v,0)
    } else {
      if(v.cancelVideoFrameCallback)v.cancelVideoFrameCallback(pane.pending)
      else cancelAnimationFrame(pane.pending)
      surface.hidden=true
      v.onplaying=null
      pause(v)
      v.removeAttribute('src')
      v.load()
    }
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)panes.forEach((_,i)=>play(i,false))
    last=''
  })
  const hint=get('button b')
  try { hint.hidden=sessionStorage.getItem('windows-seen')==='yes' } catch {}
  for(const button of buttons){
    // Touch browsers can defer :active until the finger has already lifted.
    button.addEventListener('touchstart',()=>button.classList.add('pressed'),{passive:true})
    for(const event of ['touchend','touchcancel','touchmove']){
      button.addEventListener(event,()=>button.classList.remove('pressed'),{passive:true})
    }
    button.addEventListener('click',()=>{
      hint.hidden=true
      try { sessionStorage.setItem('windows-seen','yes') } catch {}
    },{once:true})
  }
  const dialog=player(buttons,path,sound,stop)
  function update(p:number,w:number,h:number,glass:string,aspect:number | undefined,frozen:boolean){
    const watching=dialog.open
    const monitor=p>F.start && p<F.blink
    const q=monitor?W.hold:p
    const on=q>W.strike && q<=W.end
    if(!on){
      if(!root.hidden){
        root.hidden=true
        last=''
        panes.forEach((_,i)=>play(i,false))
      }
      return
    }
    const key=[q,w,h,glass,frozen,watching,document.hidden].join('/')
    if(last===key)return
    last=key
    root.hidden=false
    const inert=monitor||q<W.lit||q>W.leave
    if(inert && root.contains(document.activeElement))document.getElementById('plain')?.focus({preventScroll:true})
    root.inert=inert
    const rise=span(q,W.strike,W.lit), enter=span(q,W.leave,W.end)
    const screenH=h
    if(monitor && aspect) h=w/aspect
    const small=w/h<1.12
    const boxes=small?narrow:wide
    const scale=small?Math.min(w/390,h/750):Math.min(w/1440,h/840)
    const x=(w-(small?390:1440)*scale)/2, y=(h-(small?844:900)*scale)/2
    root.style.height=h+'px'
    root.style.transform=monitor?glass+' scaleY('+(screenH/h)+')':''
    root.classList.toggle('portrait',small)
    street.classList.toggle('small',small)
    const split=small && enter>.5
    const push=1+1.35*smooth(span(enter,0,.3))
    street.style.transform=`translate(${w/2+(x-w/2)*push}px,${h/2+(y-h/2)*push}px) scale(${scale*push})`
    echo.hidden=!split
    if(split)street.style.transform=`translate(${w/2}px,0) scale(${Math.min(w/390,h/1330)}) translate(-195px,0)`
    const surge=smooth(span(rise,0,.31)), settle=smooth(span(rise,.31,.86))
    sea.style.transform=`translateY(${(1-surge)*65}%) scaleY(${surge*(1.14-.14*settle)})`
    sea.style.clipPath=`inset(0 0 ${(1-surge)*100}% -70%)`
    machine.setAttribute('viewBox',small?'0 0 390 844':'0 0 1440 900')
    swing(small,span(rise,.36,.95))
    const spread=smooth(span(rise,.18,.64))
    frame(houses,small?[28,202,335,342]:[0,0,1440,900])
    houses.style.transform=`scaleX(${spread})`
    title.style.transform=`translate(${small?-65:470}px,${small?-1:84}px) scale(${(small?.55:1)*smooth(span(rise,.2,.51))})`
    panes.forEach(({button,face,escape},i)=>{
      const start=[.04,.3,.465,.635][i]
      const t=smooth(span(rise,start,start+(i===0?.31:.185)))
      const [a,,d]=boxes[i]
      frame(button,boxes[i])
      button.hidden=t===0
      const travel=((small?195:728)-a-d/2)*(1-t)*.77
      button.style.transform=i===1?`scale(${t})`:`translateX(${travel}px) scaleX(${.45+.55*t})`
      button.style.clipPath=t===1||i===1?'':`inset(${(1-t)*105-5}% -115% -100%)`
      const open=smooth(span(t,0,.49))
      face.style.clipPath=i===1?`circle(${open*50}%)`:`inset(${(1-open)*100}% 0 0)`
      const out=smooth(span(t,.46,1))
      if(i===1)button.style.setProperty('--surface',String(out))
      else if(out===1)escape.style.transform='none'
      else if(i===0)escape.style.transform=`scaleX(${out}) rotate(${(1-out)*16}deg)`
      else if(i===2)escape.style.transform=`perspective(480px) rotateY(${(1-out)*87}deg) scaleX(${out})`
      else if(i===3)escape.style.transform=`translateY(${(out-1)*19}%) scale(${out})`
      houses.style.setProperty('--beam'+i,String(open))
      play(i,open>0 && enter<(i===1?.18:.23) && !monitor && !frozen && !watching && !document.hidden)
    })
    const [sx,sy,sw,sh]=small?dormer:attic
    const lit=smooth(span(rise,.83,1))
    frame(light,small?[69,389,241,328]:[491,523,441,274])
    light.style.clipPath=small?'polygon(37% 0,63% 0,85% 100%,0 100%)':'polygon(25% 0,83% 0,70% 100%,0 100%)'
    light.style.transform=`scaleY(${lit})`
    snow.hidden=!lit
    if(!lit)return
    enterRoom(enter,lit,w,h,[x+sx*scale,y+sy*scale,sw*scale,sh*scale])
  }
  return { frame:update, chunks:[], textures:[], extra:new Group(), get watching(){return dialog.open} }
}
