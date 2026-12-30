const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),launch=require('./launch.cjs')
const site=path.resolve(__dirname,'../index.html'),root='file://'+site
const safe=s=>String(s).replace(/[A-Za-z+/0-9=_-]{42,}/g,'…').slice(0,160)
async function run(width){
 const browser=await launch()
 let stage='init',num=0
 try{
 const desktop=width>=900,height=desktop?720:844,errors=[]
 const p=await browser.newPage({viewport:{width,height},isMobile:!desktop,hasTouch:!desktop})
 p.setDefaultTimeout(3500)
 const el=s=>p.locator(s).first(),click=s=>el(s).click(),wait=ms=>p.waitForTimeout(ms)
 const ok=(c,msg)=>{assert(c,msg);num++}
 const route=async hash=>{await p.waitForFunction(h=>location.hash==='#'+h,hash);await wait(60)}
 const back=async h=>{await p.goBack();await route(h)}
 const order=async i=>{await p.waitForFunction(i=>document.querySelector('[data-drink][aria-pressed="true"]')?.dataset.drink==String(i),i);ok(await p.evaluate(i=>document.querySelector('.coffee-demo img').src===new URL(IMG[COFFEE[i][0]],location.href).href,i),'photo')}
 p.on('pageerror',e=>errors.push(safe(e.message)))
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('network')})
 await p.goto(root);await click('[data-proj="1"]');await route('coffee')
 const b=await el('#banner').boundingBox(),x=b.x+b.width*.75,y=b.y+b.height*.51
 stage='swipe'
 if(desktop){
   await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-b.width*.4,y,{steps:10});await p.mouse.up()
 }else{
   const session=await p.context().newCDPSession(p)
   const touch=(type,xx)=>session.send("Input.dispatchTouchEvent",{type,touchPoints:xx?[{x:xx,y}]:[]})
   await touch('touchStart',x);for(let j=1;j<=7;j++)await touch('touchMove',x-b.width*j/15);await touch('touchEnd')
 }
 await wait(580)
 ok(await p.evaluate(()=>faceP===1&&!document.querySelector('#detail.on')&&document.querySelector('#face-b').style.opacity==='1'),'swipe vs tap')
 await click('#banner');await route('coffee-activity');await order(desktop?4:0)
 stage='drink/storyboard'
 for(const i of [4,2,1,0,3,4]){await click('[data-drink="'+i+'"]');await order(i)}
 await el('.coffee-film').scrollIntoViewIfNeeded()
 const top=()=>el('#detail-sheet').evaluate(e=>e.scrollTop),before=await top()
 await click('.coffee-film');await route('coffee-storyboard')
 ok(await p.locator('.shot').count()===4,'shot count');await back('coffee-activity');await order(4)
 ok(Math.abs(await top()-before)<3,'retained position')
 await click('#detail-back');await route('coffee')
 for(const [name,idx,i] of [['order',0,4],['receipt',1,3],['menu',1,2],['menu',3,4]]){
   stage=name+' '+idx
   await click('[data-open="coffee-'+name+'"]');await route('coffee-'+name)
   await click('[data-slide="'+idx+'"]');await wait(650)
   ok(await el('[data-same]').getAttribute('data-same')==String(i),'link')
   await click('[data-same]');await route('coffee-activity');await order(i)
   await back('coffee-'+name)
   ok(await el('[data-carousel]').evaluate((c,idx)=>Math.round(c.scrollLeft/c.clientWidth)===idx,idx),'restored slide')
   await click('#detail-back');await route('coffee')
 }
 stage='directory'
 await click('.quick [data-open="directory"]')
 ok((await p.locator('.directory [data-open]').count())===12,'projects')
 await click('.directory [data-open="coffee-activity"]');await route('coffee-activity')
 ok(await el('#detail-body').evaluate(e=>e.textContent.split('一人点一杯，把上海打包').length===2 && e.textContent.indexOf('商业化可能性')<e.textContent.indexOf('一人点一杯，把上海打包')),'commercial')
 await back('directory');await back('coffee');await click('[data-proj="0"]');await route('home')
 await click('#banner');await route('star-activity');await back('home')
 stage='links'
 for(const id of ['coffee','coffee-activity','coffee-storyboard','coffee-menu','coffee-order','coffee-receipt']){
   await p.goto('about:blank');await p.goto(root+'#'+id);await route(id)
   ok(await el('.proj-head h1').textContent()==='#点单即Prompt','project')
   if(id==='coffee-storyboard')await back('coffee-activity')
   if(id!=='coffee')await back('coffee')
 }
 ok(!errors.length,'page errors '+errors.length)
 console.log('PASS journey',width,num)
 }catch(e){console.log('FAIL',width,stage,safe(e));process.exitCode=1}finally{await browser.close()}
}
;(async()=>{for(let x of [1280,390])await run(x)})()
