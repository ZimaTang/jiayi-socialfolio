const assert=require("node:assert/strict"),fs=require('fs')
const width=Number(process.argv[2]||390), height=width>899?900:844, desktop=width>=900
const root='file://'+__dirname+'/../index.html', prefix=desktop?'desktop':'mobile'
const errors=[],external=[],images=new Set(),steps=[]
let checks=0
function ok(test,n){assert(test,n);checks++}
;(async()=>{
const browser=await require('./launch.cjs')()
try{
let p=await browser.newPage({viewport:{width,height},isMobile:!desktop,hasTouch:!desktop,reducedMotion:'reduce'})
p.setDefaultTimeout(2500)
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
p.on('requestfailed',r=>errors.push(r.url().slice(0,100)));p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))external.push(r.url().slice(0,100))})
const shot=async n=>{}
const wait=async()=>p.waitForTimeout(40), ev=(fn,arg)=>p.evaluate(fn,arg)
const click=async s=>{let l=p.locator(s).first();await (desktop?l.click():l.tap());await wait()}
const detail='#detail-body ',sheet='#detail-sheet'
const open=(id,area=detail)=>click(area+'[data-open="'+id+'"]')
const nav=id=>click('.tabbar [data-nav="'+id+'"]')
const top=()=>ev(()=>active.stack.at(-1)?.id||curPage)
const back=async (dest,mode='btn')=>{
 if(mode==='btn')await click('#detail-back')
 if(mode==='browser')await p.goBack()
 if(mode==='esc')await p.keyboard.press('Escape')
 if(mode==='mask')await p.mouse.click(10,300)
 await p.waitForFunction(id=>(active.stack.at(-1)?.id||curPage)===id,dest)
 await wait();ok(await top()===dest,'back to '+dest)
}
const scan=async lab=>{
 let data=await ev(async()=>{
  const els=[...document.images];await Promise.all(els.map(i=>i.decode().catch(()=>{})))
  const visible=document.querySelector('.detail.on .sheet')||document.documentElement
  return {bad:els.filter(i=>!(i.complete&&i.naturalWidth>0&&i.naturalHeight>0)).map(i=>i.alt),
  keys:els.map(i=>Object.keys(IMG).find(k=>IMG[k]===i.getAttribute('src'))),
  overflow:visible.scrollWidth-visible.clientWidth,
  ids:[...document.querySelectorAll('[id]')].map(e=>e.id),
  invalid:[...document.querySelectorAll('[data-open]')].map(b=>b.dataset.open).filter(x=>!DETAILS[x]),
  stale:/第一招|影石|你再进一个|已提交|策划视角/.test(document.body.innerText)}
 })
 ok(!data.bad.length,lab+JSON.stringify(data.bad))
 ok(data.overflow<2,lab+' overflow '+data.overflow)
 ok(new Set(data.ids).size===data.ids.length,lab+' duplicate')
 ok(!data.invalid.length&&!data.stale,lab+' stale or invalid')
 data.keys.forEach(k=>{ok(!!k,lab+' bad image key');images.add(k)})
 steps.push(lab)
}
await p.goto(root);await scan('home');await shot('home')
ok(await ev(()=>!!document.querySelector('[data-proj]')&&document.querySelectorAll('#home-proj .card').length===3),'feed')
const all=await ev(async()=>Promise.all(Object.keys(IMG).map(async k=>{
 let i=new Image;i.src=resolveImage(k);await i.decode();return [k,i.complete,i.naturalWidth,i.naturalHeight]
})))
ok(all.length===38&&all.every(a=>a[1]&&a[2]&&a[3]),'all resources')
await open('resume','.quick ');ok(await top()==='resume','resume in 1')
await scan('resume');await shot('resume')
await ev(()=>document.querySelector('[data-open="chat-contract"]').scrollIntoView({block:'center'}));await wait()
let pos=await ev(()=>document.querySelector('#detail-sheet').scrollTop)
await open('chat-contract');await click(detail+'[data-stage-jump="st-contract-2"]')
await back('resume','browser')
ok(await ev(()=>document.querySelector('#detail-sheet').scrollTop)===pos&&pos>0,'resume scroll')
await back('home','esc')
await p.goForward();await wait()
ok(await top()==='resume'&&await ev(()=>document.querySelector('#detail-sheet').scrollTop)===pos,'forward')
await back('home')
const rect=await p.locator('#banner').boundingBox()
const y=rect.y+rect.height/2, x1=rect.x+rect.width*.8,x2=rect.x+rect.width*.2
if(desktop){await p.mouse.move(x1,y);await p.mouse.down();await p.mouse.move(x2,y,{steps:8});await p.mouse.up()}
else{
 let client=await p.context().newCDPSession(p)
 const touch=(type,x,y)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
 await touch('touchStart',x1,y);for(let i=1;i<=8;i++)await touch('touchMove',x1+(x2-x1)*i/8,y);await touch('touchEnd')
 await p.waitForTimeout(180)
}
ok(await ev(()=>faceP===1&&!active.stack.length),'swipe')
await shot('scene')
await click('#banner');ok(await top()==='star-activity','banner tap');await scan('star');await shot('activity')
await click('.film-wrap');await scan('storyboard');await back('star-activity')
ok(await ev(()=>document.querySelector('#detail-sheet').scrollTop>0),'film restore')
await back('home',desktop?'mask':'browser')
ok(await ev(()=>faceP===1),'scene restored')
await open('star-activity','#home-proj ');await back('home')
for(let id of ['laomi','prism','entrance']){
 await open(id,'#home-proj ');await scan(id)
 ok(await ev(()=>!!document.querySelector('.comment .reply-line')&&!!document.querySelector('.post-tags')),'post')
 await click('[data-slide="1"]')
 ok(await ev(()=>document.querySelector('.carousel').scrollLeft>0),'album slide')
 await back('home')
}
await ev(()=>window.scrollTo(0,180));await wait()
let y0=await ev(()=>window.scrollY)
await open('directory','.quick ');await scan('directory');await shot('directory')
let ids=await ev(()=>Array.from(document.querySelectorAll('.directory [data-open]'),n=>n.dataset.open))
ok(ids.length===12&&new Set(ids).size===12,'12 ids')
for(let id of ids){
 await open(id);ok(await top()===id,'2 taps '+id);await scan(id)
 if(['cpa','sim','metro','tanbar'].includes(id)){
  ok(await ev(()=>!!document.querySelector('.overview dd')&&!document.querySelector('[data-decision]')),'overview')
  await shot(id)
  if(id==='metro'){
   await click('[data-metro-toggle]');ok(await ev(()=>document.querySelector('#metro-name').textContent==='仙林中心'&&document.querySelector('#metro-img-real').offsetWidth>0),'metro')
   await click('[data-metro="concept"]')
  }
  await click('[data-scroll-to]')
  ok(await ev(()=>{let t=document.querySelector('[id^=proof-]').getBoundingClientRect();return t.top>=46&&t.top<innerHeight}),'proof '+id)
  await scan('proof '+id)
 }
 if(id.startsWith('chat-')){
  await click(detail+'[data-stage-jump="results"]')
  ok(await ev(()=>{let t=document.querySelector('.results').getBoundingClientRect();return t.top>=44&&t.bottom<=innerHeight+1}),'one click results '+id)
  await shot('results-'+id)
  await click(detail+'.results button[data-stage-jump^=st-]')
  ok(await ev(()=>{let k=document.querySelector('.results button').dataset.stageJump;let r=document.querySelector('[data-stage="'+k+'"]').getBoundingClientRect();return r.top>44&&r.top<innerHeight}),'material '+id)
  await click(detail+'[data-stage-jump="top"]')
  ok(await ev(()=>document.querySelector('#detail-sheet').scrollTop===0),'top')
  const chips=await p.locator(detail+'.stage-chips button').all()
  for(let l of chips){
   let key=await l.getAttribute('data-stage-jump')
   await l.click();await wait()
   ok(await ev(k=>{let t=document.querySelector('[data-stage="'+k+'"]').getBoundingClientRect();return t.top>=44&&t.top<innerHeight},key),'jump '+key)
  }
 }
 await back('directory','browser')
}
await back('home');ok(await ev(()=>scrollY)===y0,'home scroll')
await click('.brand');await scan('me');await shot('me')
for(let a of ['featured','beili','tang']){
 await click('[data-acct="'+a+'"]')
 const notes=await ev(()=>Array.from(document.querySelectorAll('#me-feed .card'),e=>e.dataset.open))
 for(let id of notes){await open(id,'#me-feed ');await scan(a+id);await back('me');ok(await ev(()=>document.querySelector('[data-acct].on').dataset.acct)===a,'account')}
}
await nav('market');await scan('market');await shot('market')
for(let id of ['cpa','sim','metro','tanbar']){await open(id,'#market-list ');await back('market')}
await open('metro','#market-list ');await click('[data-metro="real"]');await back('market')
await p.goForward();await wait()
ok(await ev(()=>document.querySelector('[data-metro].on').dataset.metro==='real'),'metro forward')
await back('market')
await nav('drafts');await scan('drafts');ok(await p.locator('#if-page button').count()===0,'empty');await shot('ideas')
await nav('messages');await scan('messages');await shot('messages')
for(let id of ['qiwei','firstcall','contract','ops','meal']){
 await click('[data-chat="'+id+'"]');await scan('msg '+id)
 let scope=desktop?'#msg-pane ':detail
 if(id==='qiwei')await shot('chat')
 await click(scope+'[data-stage-jump="results"]')
 ok(await ev(s=>{let t=document.querySelector(s+'.results').getBoundingClientRect(),r=document.querySelector(s.trim()).getBoundingClientRect();return t.top>45&&t.top<innerHeight&&t.bottom<=Math.min(r.bottom,innerHeight)+1},scope),'results '+id)
 if(!desktop)await back('messages')
}
if(desktop){
 let off=await ev(()=>document.querySelector('#msg-pane').scrollTop)
 await open('directory','.quick ');await open('chat-meal');await scan('overlay');await back('directory');await back('messages')
 ok(await ev(()=>document.querySelector('#msg-pane').scrollTop)===off&&off>0,'pane scroll')
}
await nav('home');await open('directory','.quick ');await click('[data-accounts]');ok(await top()==='me','accounts page');await back('directory','browser');await back('home')
for(let id of ['cpa','chat-firstcall','storyboard','note-G','resume','lily-plan']){
 await p.goto('about:blank');await p.goto(root+'#'+id);await wait()
 ok(await top()===(id==='lily-plan'?'home':id),'direct '+id)
 if(id!=='lily-plan')await back(({cpa:'market','chat-firstcall':'messages',storyboard:'star-activity','note-G':'me',resume:'home'})[id])
}
ok(!errors.length&&!external.length,'errors '+errors+' / '+external)
const result={width,height,browser:browser.version(),checks,steps,errors,external,seen:images.size,unused:all.filter(a=>!images.has(a[0])).map(a=>a[0]),all}
// Output only the compact verdict; do not print large test fixtures.
console.log('PASS',width,checks,steps.length,images.size)
} catch(e){console.log('FAIL',width,steps.length,String(e).replace(/[A-Za-z0-9_+\/=.-]{40,}/g,'…').slice(0,155));process.exitCode=1}finally{await browser.close()}
})()
