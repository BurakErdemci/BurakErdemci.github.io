const {launch}=require('./chrome.js');const fs=require('fs');(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1760,height:700},deviceScaleFactor:2});
await pg.goto('http://127.0.0.1:4391/?t=2&quality=high');await pg.waitForFunction(()=>window.__film&&window.__film.ready,null,{timeout:60000});await pg.evaluate(()=>window.__film.load());
await pg.addStyleTag({content:'body>*:not(canvas#film){visibility:hidden!important} #film{visibility:visible!important}'});
await pg.evaluate(()=>window.__film.setProgress(1.25));await pg.waitForTimeout(1500);
fs.mkdirSync('kart',{recursive:true});const at={};const N=36;
for(const k of ['kurbaga','ahtapot','baykus','tavsan','ayi']){at[k]=[];
 await pg.evaluate(k=>{window.__filter=()=>{const s=window.__scene,K=window.__karts;const was=[];const set=(o,v)=>{was.push([o,o.visible]);o.visible=!!v};const extra=K.his.group.parent;
 for(const c of s.children)if(c!==extra)set(c,false);for(const c of extra.children)set(c,c===K[k].group);return()=>was.forEach(([o,v])=>o.visible=v)}},k);
 for(let f=0;f<N;f++){for(const [m,c] of [['b',0],['w',0xffffff]]){await pg.evaluate(([c,l])=>{window.__bg=c;window.__lap=l;return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},[c,f/N*2*Math.PI]);await pg.screenshot({path:`kart/${k}-${String(f).padStart(2,'0')}-${m}.png`,clip:{x:600,y:430,width:620,height:190}})}
 at[k].push(await pg.evaluate(k=>{const g=window.__karts[k].group,v=g.position.clone().project(window.__cam);const w=(window.__karts[k].group.position);return [(v.x+1)/2*1760,(1-v.y)/2*700]},k))}}
fs.writeFileSync('kart/at.json',JSON.stringify(at));await b.close()})()
