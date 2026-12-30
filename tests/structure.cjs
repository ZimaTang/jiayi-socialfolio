const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const scripts=fs.readdirSync(path.join(root,'src')).filter(n=>n.endsWith('.js')).map(n=>'src/'+n);
const html=read('index.html');
for(const p of ['index.html','assets/styles.css',...scripts]){
  const t=read(p);
  assert(!/data:image\/[^;\s]+;base64,/i.test(t),p+' includes inline image data');
  assert(Buffer.byteLength(t)<250000,p+' exceeds maintainable code size');
}
for(const p of scripts)assert(html.includes('src="'+p+'"'),p+' not loaded');
const mapping=JSON.parse(read('src/assets.js').match(/var IMG=(\{[\s\S]*?\});/)[1]);
for(const [key,rel] of Object.entries(mapping)){
  assert.equal(rel,'assets/images/'+key);
  assert(fs.statSync(path.join(root,rel)).size>0,rel+' missing');
}
assert.deepEqual(Object.keys(mapping).sort(),fs.readdirSync(path.join(root,'assets/images')).filter(f=>f.endsWith('.webp')).sort());
console.log('PASS structure',scripts.length,'modules',Object.keys(mapping).length,'independent images','HTML',Buffer.byteLength(html),'bytes');
