const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const launch = require('./launch.cjs');
const fs = require('node:fs');
const {PNG} = require('pngjs');
const old = process.argv[2];
if (!old) throw new Error('Usage: node tests/visual-compare.cjs /path/to/baseline/index.html');
const roots = [old, path.join(__dirname, '..', 'index.html')].map(p => pathToFileURL(path.resolve(p)).href);
const hashes = ['home','star-activity','coffee','coffee-activity','coffee-menu','market','cpa','sim','metro','tanbar','drafts','messages','chat-contract','me','resume','note-G'];
const digest = v => createHash('sha256').update(v).digest('hex');
async function compare(width) {
  const browser = await launch();
  try {
    const p = await browser.newPage({viewport:{width,height:width >= 900 ? 900 : 844},reducedMotion:'reduce',isMobile:width < 900,hasTouch:width < 900});
    const errors = [];
    p.on('pageerror', e => errors.push(e.message.slice(0,120)));
    let same = 0, minor = 0, different = [];
    let maxPercent=0,maxChannel=0;
    for (const route of hashes) {
      const outputs = [];
      const shots = [];
      for (const root of roots) {
        await p.goto('about:blank');
        await p.goto(root+'#'+route);
        await p.evaluate(async()=>{
          await document.fonts.ready;
          await Promise.all([...document.images].map(i=>i.decode()));
        });
        await p.waitForTimeout(80);
        const state = await p.evaluate(()=>{
          // Canonicalize image URLs by their original keys before comparing DOM.
          const roots = ['#app','.tabbar','#detail'].map(s=>document.querySelector(s).cloneNode(true));
          const entries = Object.entries(IMG);
          for (const r of roots) for(const i of r.querySelectorAll('img')) {
            const u=i.getAttribute('src');
            const item=entries.find(([,v])=>v===u);
            if(!item)throw new Error('Unmapped image');
            i.setAttribute('src',item[0]);
          }
          return roots.map(r=>r.outerHTML).join('');
        });
        const shot = await p.screenshot({animations:'disabled'});
        shots.push(shot);
        outputs.push([digest(state),digest(shot)]);
      }
      assert.equal(outputs[0][0],outputs[1][0],width+' DOM mismatch '+route);
      if(outputs[0][1]===outputs[1][1])same++;
      else {
        const a=PNG.sync.read(shots[0]),b=PNG.sync.read(shots[1]);
        assert.equal(a.width,b.width); assert.equal(a.height,b.height);
        let count=0,max=0;
        for(let i=0;i<a.data.length;i+=4){
          const d=Math.max(...[0,1,2,3].map(k=>Math.abs(a.data[i+k]-b.data[i+k])));
          if(d){count++;max=Math.max(max,d);}
        }
        const percent=count/(a.width*a.height)*100;
        maxPercent=Math.max(maxPercent,percent);maxChannel=Math.max(maxChannel,max);
        // A few sub-pixel rounded-corner antialias differences are expected from Chromium.
        if(percent<=0.1 && max<=4)minor++;
        else {
          different.push(route);
          if(process.env.VISUAL_DIFF_DIR){
            for(let i=0;i<2;i++)fs.writeFileSync(path.join(process.env.VISUAL_DIFF_DIR,width+'-'+route+'-'+i+'.png'),shots[i]);
          }
        }
      }
    }
    assert.deepEqual(errors,[]);
    console.log('DOM MATCH',width,hashes.length,'PIXEL-IDENTICAL',same,'SUBPIXEL',minor,'MAX_DIFF_PERCENT',maxPercent.toFixed(3),'MAX_CHANNEL_DELTA',maxChannel,'FAIL',different.join(',')||'none');
    if(different.length) process.exitCode=1;
  } finally {await browser.close();}
}
(async()=>{for(const width of [390,1440]) await compare(width)})().catch(e=>{console.error(String(e).slice(0,300));process.exitCode=1});
