import {chromium} from "playwright";
import {spawn} from "node:child_process";
import {PNG} from "pngjs";
import fs from "node:fs";
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-p','3101','-H','127.0.0.1'],{stdio:"inherit"});
const browser=await chromium.launch({channel:"chrome"});
try {
await new Promise(r=>setTimeout(r,5000)); for(const width of [390,320,360,375,414,430,768,1440]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:800},hasTouch:width<768,isMobile:width<768,deviceScaleFactor:width===390?3:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text()+m.location().url)});
 await page.addInitScript(()=>{
   const proto=WebGL2RenderingContext.prototype, draw=proto.drawArrays;
   proto.drawArrays=function(mode,start,count){
     if(mode===0 && this.canvas.closest('#hero')) window.points=Math.max(window.points||0,count);
     return draw.call(this,mode,start,count);
   };
 });
 await page.goto('http://127.0.0.1:3101',{waitUntil:'networkidle'});
 const skip=page.locator('[data-cursor=SKIP]');
 if(await skip.isVisible())await skip.click();
 await page.waitForTimeout(550);
 console.log(width,JSON.stringify(await page.evaluate(()=>['#hero','header','#who-i-am'].map(sel=>{
   const root=document.querySelector(sel), all=q=>[...root.querySelectorAll(q)];
   const count=(q,test)=>all(q).filter(e=>test(e.getBoundingClientRect(),getComputedStyle(e))).length;
   return [count('section,header,nav,div,h1,h2,p,button,a,svg,pre,code',r=>r.width&&r.height&&(r.left< -1||r.right>innerWidth+1)),
   count('a,button',r=>r.width&&r.height&&(r.width<44||r.height<44)),
   count('p,li',(_,s)=>parseFloat(s.fontSize)<16),
   count('span,div,button,a',(_,s)=>s.fontFamily.toLowerCase().includes('mono')&&parseFloat(s.fontSize)<11)];
 }))),errors.length,errors);
 if(width<768){
   const ctas=await page.locator('#hero .opening button[data-cursor]').evaluateAll(buttons=>buttons.map(el=>[el.offsetWidth,el.offsetHeight]));
   console.log("CTA sizes",width,ctas);
   if(ctas.length!==2 || ctas.some(([w,h])=>w!==width-32 || h!==48)) throw Error("Unexpected CTA size");
 }
 if(width===390){
 const details=await page.evaluate(()=>{
   const size=q=>{const {width,height}=document.querySelector(q).getBoundingClientRect();return [width,height]};
   return {portrait:size('#hero-portrait-target'),topology:size('#who-i-am canvas'),pills:size('.chapter-strip button'),audio:size('button[data-cursor=AUDIO]')};
 });
 console.log(details);
 console.log(await page.evaluate(async()=>{
   const frames=[];for(let i=0;i<=90;i++)frames.push(await new Promise(requestAnimationFrame));
   return {points:window.points,ms:(frames[90]-frames[0])/90};
 }));
 if(process.argv.includes('--sheet')){
 const panels=[];
 for(const selector of ['#hero','.chapter-menu','#who-i-am']){
   if(selector==='.chapter-menu'){
     await page.locator('button[aria-expanded]').tap();
     await page.keyboard.press('Shift+Tab');
     console.log('focus wrapped:',await page.evaluate(()=>document.activeElement===document.querySelector('.chapter-menu a:last-child')));
   }
   if(selector==='#who-i-am'){
     await page.keyboard.press('Escape');
     console.log('restored:',await page.evaluate(()=>document.activeElement===document.querySelector('button[aria-expanded]')));
     await page.evaluate(()=>document.querySelector('#who-i-am').scrollIntoView({behavior:'instant'}));
   }
   await page.waitForTimeout(450);
   const clip=await page.locator(selector).evaluate(el=>({x:0,y:Math.round(el.getBoundingClientRect().top+scrollY),width:390,height:el.offsetHeight}));
   panels.push(PNG.sync.read(await page.screenshot({clip,fullPage:true,scale:'css'})));
 }
 const sheet=new PNG({width:1170,height:Math.max(...panels.map(p=>p.height))});
 panels.forEach((panel,i)=>PNG.bitblt(panel,sheet,0,0,390,panel.height,i*390,0));
 fs.writeFileSync('qa/step2a.png',PNG.sync.write(sheet));
 console.log('post-interaction errors:', errors.length);
 }
 }
 await page.close();
}
}finally{await browser.close();server.kill()}
