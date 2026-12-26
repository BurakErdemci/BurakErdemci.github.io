const {launch}=require('./chrome.js');(async()=>{const b=await launch();
for(const [w,h,ps] of [[1280,672,[0.62,1.25,1.57,1.94,2.10,2.19,2.33,2.436]],[390,740,[1.25,2.10,2.19,2.33]]]){
const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});
await pg.goto('http://localhost:4205/?quality=high');await pg.waitForFunction(()=>window.__film&&window.__film.ready,null,{timeout:60000});await pg.evaluate(()=>window.__film.load());
await pg.addStyleTag({content:'nav,.hint,[class*=hint]{visibility:hidden!important}'});
for(const p of ps){await pg.evaluate(p=>window.__film.setProgress(p),p);await pg.waitForTimeout(2500);await pg.screenshot({path:`cap/${w}-${p}.png`})}
await pg.close()}
await b.close()})()
