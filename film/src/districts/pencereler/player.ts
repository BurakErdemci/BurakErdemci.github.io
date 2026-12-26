import { words } from '../../words'
import { films } from './street'
import './player.css'

export function player(buttons:HTMLButtonElement[], base:string, sound:()=>boolean, stop:()=>void) {
  const dialog=document.createElement('dialog')
  dialog.id='showing'
  dialog.setAttribute('aria-labelledby','film-name')
  dialog.innerHTML=`<video controls playsinline preload="none"></video>
    <div><h2 id="film-name"></h2><button type="button"></button><button type="button">${words.close} ×</button></div>`
  document.body.append(dialog)
  const film=dialog.querySelector('video')!, name=dialog.querySelector('h2')!
  const [volume,close]=dialog.querySelectorAll('button')
  const calm=matchMedia('(prefers-reduced-motion: reduce)')
  let at=0, closing=false, leaving=false
  function move(back:boolean) {
    const a=buttons[at].getBoundingClientRect(), b=film.getBoundingClientRect()
    const dx=a.x+a.width/2-b.x-b.width/2, dy=a.y+a.height/2-b.y-b.height/2
    const frames=[
      {transform:`translate(${dx}px,${dy}px) scale(${a.width/b.width},${a.height/b.height})`,borderRadius:at===1?'50%':'0'},
      {transform:'none',borderRadius:'0'},
    ]
    dialog.classList.toggle('closing',back)
    return film.animate(frames,{duration:calm.matches?0:back?280:410,direction:back?'reverse':'normal',easing:'cubic-bezier(.22,.74,.22,1)'})
  }
  const signal=(event:string)=>window.dispatchEvent(new CustomEvent('windows:'+event,{detail:{id:films[at][0]}}))
  function finish(){
    if(!dialog.open || closing)return
    closing=true
    film.pause()
    move(true).onfinish=()=>{
      dialog.close()
      film.removeAttribute('src')
      film.load()
      stop()
      buttons[at].focus({preventScroll:true})
      signal('close')
      closing=leaving=false
    }
  }
  // Back consumes precisely the entry that this screening put on the stack.
  function leave(){
    if(!dialog.open || closing || leaving)return
    leaving=true
    if(history.state?.showing===films[at][0])history.back()
    else finish()
  }
  window.addEventListener('popstate',finish)
  dialog.oncancel=e=>{e.preventDefault();leave()}
  close.onclick=leave
  const label=()=>{volume.textContent=film.muted?words.unmute:words.mute}
  film.onvolumechange=label
  volume.onclick=()=>{film.muted=!film.muted;label()}
  dialog.onkeydown=e=>{
    e.stopPropagation()
    if(e.key.toLowerCase()==='m'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();volume.click()}
    if(['ArrowUp','ArrowDown','Home','End','PageUp','PageDown',' '].includes(e.key)&&e.target===dialog)e.preventDefault()
  }
  dialog.onwheel=e=>{e.stopPropagation();if(!e.ctrlKey)e.preventDefault()}
  for(const event of ['touchstart','touchmove','touchend','touchcancel'])dialog.addEventListener(event,e=>e.stopPropagation())
  buttons.forEach((button,i)=>button.onclick=()=>{
    if(dialog.open)return
    // A keyboard activation need not light-dismiss the CV before the dialog takes Escape.
    document.getElementById('cv')?.hidePopover?.()
    at=i
    stop()
    const [id,title]=films[i]
    history.pushState({...history.state,showing:id},'')
    signal('open')
    name.textContent=title; name.lang=i===0?'en':'tr'
    film.style.aspectRatio=i===1?'16 / 9':'4 / 5'
    film.muted=!sound()
    label()
    film.poster=base+id+'.webp'
    film.src=base+id+'.mp4'
    dialog.showModal()
    close.focus({preventScroll:true})
    move(false)
    void film.play().catch(()=>{
      if(!closing && dialog.open && !film.muted){
        film.muted=true
        void film.play().catch(()=>{})
      }
    })
  })
  return dialog
}
