const {launch}=require('./chrome.js');const fs=require('fs');(async()=>{const b=await launch();const pg=await b.newPage({viewport:{width:1760,height:700},deviceScaleFactor:2});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://127.0.0.1:4391/?t=2&quality=high');await pg.waitForFunction(()=>window.__film&&window.__film.ready,null,{timeout:60000});await pg.evaluate(()=>window.__film.load());
await pg.addStyleTag({content:'body>*:not(canvas#film){visibility:hidden!important} #film{visibility:visible!important}'});
await pg.evaluate(()=>window.__film.setProgress(1.25));await pg.waitForTimeout(1500);
const names=await pg.evaluate(()=>window.__scene.children.filter(c=>c.visible).map(c=>c.name));console.log(names.join(' '));
fs.mkdirSync('pop',{recursive:true});fs.mkdirSync('popo',{recursive:true});
const shot=async(n,sel)=>{await pg.evaluate(sel=>{window.__filter=()=>{const s=window.__scene,K=window.__karts,P=window.__pop;const was=[];const set=(o,v)=>{was.push([o,o.visible]);o.visible=!!v};
 const extra=Object.values(K)[0].group.parent;
 for(const c of s.children)if(c!==extra)set(c,c.visible&&sel.names.includes(c.name));
 for(const c of extra.children)set(c,c.visible&&((sel.leaf&&(c===P.leaf||c===P.inside))||(sel.screen&&c===P.screenBox)||(sel.kart&&K[sel.kart].group===c)));
 return()=>was.forEach(([o,v])=>o.visible=v)}},sel);
 for(const [k,c] of [['b',0],['w',0xffffff]]){await pg.evaluate(c=>window.__bg=c,c);await pg.waitForTimeout(140);await pg.screenshot({path:`pop/${n}-${k}.png`})}};
await shot('page',{names:['book','cover','print'],leaf:true});
await shot('phone',{names:['phone'],screen:true});
for(const n of names.filter(n=>/^(stand|title)\d/.test(n)))await shot(n,{names:[n]});
await shot('kart-his',{names:[],kart:'his'});
await b.close()})()
