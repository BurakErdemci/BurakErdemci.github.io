import { readFileSync,writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
// Supply the owner's approved 1440x810 source plate (153 s) as argv[2].
// Only the paper silhouette is used. All scenery and moving parts are separate.
const {chromium} = createRequire(import.meta.url)(process.env.HOME + '/.npm/_npx/e41f203b7505f1fb/node_modules/playwright-core')
const browser = await chromium.launch({executablePath:process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'})
try {
const page = await browser.newPage()
const data = await page.evaluate(async sources=>{
  const [src,font]=sources, frame=new Image()
  frame.src='data:image/png;base64,'+src
  await frame.decode()
  const type = new FontFace('Title','url(data:font/woff2;base64,'+font+')')
  const ext = new FontFace('Title','url(data:font/woff2;base64,'+sources[2]+')',{unicodeRange:'U+0100-024F'})
  await ext.load();document.fonts.add(ext)
  await type.load();document.fonts.add(type)
  const canvas=document.createElement('canvas')
  canvas.width=2880;canvas.height=2430
  const c=canvas.getContext('2d'), navy='#111936', night='#192442', cream='#f7ecd0', gold='#f6d053'
  let seed=123
  const rnd=()=>((seed=48271*seed%2147483647)/2147483647)
  function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function shape(path,fill,edge,w=3){
    const s=new Path2D(path)
    if(fill){c.fillStyle=fill;c.fill(s)}
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(s)}
  }
  function tile(i){
    c.setTransform(1,0,0,1,i%2*1440,Math.floor(i/2)*810)
  }
  // Far towers, close tenements and reflections on the water.
  for(let i=0;i<2;i++){
    tile(i)
    if(!i){
      rect('#243258',0,0,1440,810)
      for(let n=0;n<115;n++)rect(cream,1440*rnd(),500*rnd(),1+rnd()*2,2)
    }
    for(let x=0;x<1440;){
      const w=Math.min(1440-x,Math.round((i?70:25)+rnd()*(i?116:70))), y=Math.round((i?248:58)+rnd()*(i?209:260))
      const edge=i?'#777e92':'#566488',base=i?(rnd()>.5?'#101932':'#151f3e'):'#202b49'
      if(rnd()<.45){rect(base,x+5,y-24,w*.52,25);rect(edge,x+5,y-24,w*.52,2);rect(edge,x+w*.4,y-47,2,39)}
      rect(base,x,y,w,552-y);rect(edge,x,y,w,2);rect(edge,x,y,2,552-y)
      for(let j=x+9;j<x+w-7;j+=i?18:13)for(let k=y+10;k<540;k+=i?22:16){
        if(rnd()<.44)rect(i?(rnd()>.4?'#ebc451':'#8b805c'):'#9e977b',j,k,i?8:4,i?12:7)
      }
      x+=w
    }
    if(i){
      rect('#1b284a',0,540,1440,270)
      for(let j=0;j<65;j++)rect(rnd()>.45?'#364366':'#ae9d61',rnd()*1390,550+rnd()*234,5+rnd()*40,2+rnd()*3)
      for(let j=0;j<1440;j+=288){
        rect('#0c1532',j,425,6,117);rect('#dbc269',j,421,44,5);rect(cream,j+20,425,24,4)
      }
    }
  }
  // Ceiling, rails and receding row of upholstered seats.
  tile(2)
  shape('M0 0H1440V29H588L0 287Z',navy,gold,6)
  for(let j=0;j<3;j++)shape('M0 '+(89+j*55)+'L'+(206+125*j)+' 0',null,j===1?gold:cream,j===1?28:4)
  shape('M0 440 L1440 654V810H0Z',navy,cream,5)
  shape('M0 457L1440 671',null,gold,20)
  shape('M0 488L1440 725',null,'#6a7183',3)
  for(const x of [24,204,493,1390]){
    rect(navy,x-8,0,27,810);rect(cream,x,0,6,641);rect(gold,x+7,0,3,610)
  }
  for(const x of [-28,92,246]){
    const y=318+.39*x
    c.save();c.translate(x,y)
    shape('M0 525V35Q0 0 34 0H233Q266 0 266 33L300 512Z',navy,cream,7)
    shape('M7 510V39Q7 4 44 5H221',null,gold,13)
    shape('M35 478V63Q35 29 73 29H245',null,'#354266',4)
    c.restore()
  }
  for(const x of [110,363,1266]){
    const y=x===1266?160:196-x*.14
    rect(navy,x-10,0,20,y);rect(cream,x-4,0,7,y)
    c.save();c.translate(x,y)
    shape('M-6 0Q0 -6 6 0L35 50Q40 59 30 60H-30Q-41 59 -35 50Z',null,navy,18)
    shape('M-6 0Q0 -6 6 0L35 50Q40 59 30 60H-30Q-41 59 -35 50Z',null,gold,10)
    c.restore()
  }
  // A single cut around the actual shoulder, sleeve, resting hand and lap.
  function plate(d){c.save();c.clip(new Path2D(d));c.drawImage(frame,0,0);c.restore()}
  tile(3)
  c.translate(177,12)
  shape('M430 380L474 275L584 343L555 403Z',night)
  plate('M255 812L266 767L235 766L245 691L266 687L261 630L229 622L251 550L270 508L282 487L265 484L314 425L285 425L353 379L340 373L413 355L451 337L448 315L496 297L579 368L601 412Q651 556 637 586Q626 612 536 572L546 657L640 673Q670 684 679 707Q735 705 750 733L766 812Z')
  tile(4)
  c.translate(177,12)
  plate('M425 344L453 330L443 318L452 309L445 278L443 250L434 261L456 222L490 214L483 203L514 198L512 184L529 190L541 181L589 196L607 191L623 215L639 212L630 234L653 260L642 272L655 290L642 296L634 327L625 319L603 339L599 357L568 383L526 368L497 397Z')
  // The companion has only one feature, the vertical cursor.
  const paper='#f7f1df'
  tile(5)
  c.clearRect(0,0,1440,810)
  shape('M1057 715Q1006 623 1039 562L1025 447Q1009 397 1055 347Q1071 315 1050 304C986 278 1009 169 1080 172C1155 169 1177 254 1111 307Q1102 335 1132 363Q1155 400 1139 509Q1185 568 1141 646L1136 728Z',paper,navy,5)
  shape('M1039 226L1039 268',null,navy,9)
  shape('M1108 385Q1117 510 1092 554L1068 637L1038 640L1068 536L1065 395',null,navy,4)
  // Upper arm and bent forearm have a shared elbow at 989,452.
  shape('M1052 360Q1030 378 990 413L974 451Q992 480 1010 454L1060 413',paper,navy,4)
  // Spare area on the left of the reflection sheet: arm, title, heart and ticket.
  c.save();c.translate(0,44)
  shape('M165 333 Q150 350 134 336 L104 204 Q103 194 83 181 L58 168 Q50 162 60 157 L92 167 L78 146 L36 143Q25 137 36 131 L89 131Q108 132 118 154L134 180Z',paper,navy,4)
  c.restore()
  shape('M150 539C132 511 82 491 80 456C79 414 122 404 150 436C181 404 224 416 221 456C218 492 163 522 150 539Z',null,gold,10)
  rect(gold,325,355,85,78);rect('#bd9633',361,348,11,19)
  // Title is paper in the window, independent of the moving dawn line.
  c.save(); c.translate(8,12)
  shape('M0 4L64 0L236 6L317 1L505 5L543 2V123L384 119L276 124L156 120L0 123Z','#223366','#6173a6')
  shape('M542 2L606 6L667 3L793 7L805 120L691 124L542 123Z','#fffaed',navy)
  c.font='96px Title'
  c.save();c.fillStyle=gold;c.translate(27,101);c.scale(485/c.measureText('HER SABAH').width,1);c.fillText('HER SABAH',0,0);c.restore()
  c.fillStyle=navy;c.translate(558,101);c.scale(225/c.measureText('BAŞTAN').width,1);c.fillText('BAŞTAN',0,0)
  c.restore()
  return canvas.toDataURL('image/webp',.93).split(',')[1]
},[readFileSync(process.argv[2]).toString('base64'), readFileSync('public/fonts/anton-latin.woff2').toString('base64'),readFileSync('public/fonts/anton-latin-ext.woff2').toString('base64')])
writeFileSync('public/districts/klip/carriage.webp',Buffer.from(data,'base64'))
} finally {await browser.close()}
