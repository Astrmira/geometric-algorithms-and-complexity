
const fs=require('fs'),DATA=JSON.parse(fs.readFileSync(process.argv[2]||'data.json','utf8')),data=[{word:DATA.parent,gain:6},{word:DATA.parent,gain:5}];
function canon(w){let m=new Map;return [...w].map(c=>{if(!m.has(c))m.set(c,String.fromCharCode(65+m.size));return m.get(c)}).join('')}
function search(w,gain,cap=100000){
 let n=new Set(w).size,L=w.length,newc=String.fromCharCode(65+n),FULL=(1<<n)-1,bit=[...w].map(c=>1<<(c.charCodeAt(0)-65)),suf=new Int32Array(L+1);
 for(let i=L-1;i>=0;i--)suf[i]=suf[i+1]|bit[i];
 let calls=0,found=0,words=[],slots=[],seen=new Set();
 function inc(r1,r2,r3,r4,H){
  if(r4&H)return null;
  return [r1|H,r2|(r1&H),r3|(r2&H),r4|(r3&H)];
 }
 function addNew(r1,r2,r3,r4,last,suffix){
  let z=inc(r1,r2,r3,r4,last|(~r1&FULL));if(z===null||z[3]&suffix)return null;return z;
 }
 function record(){
  found++;if(words.length>=cap)return;
  let out='',gap=new Set(),split=new Set();
  for(let x of slots){if(x[0]===0)gap.add(x[1]);else split.add(x[1])}
  for(let i=0;i<L;i++){if(gap.has(i))out+=newc;out+=w[i];if(split.has(i))out+=newc+w[i];}
  if(gap.has(L))out+=newc;
  if(out.length!==L+gain)throw Error('length');
  for(let c of new Set(w)){let p=[...out].filter(x=>x===c||x===newc).filter((x,i,a)=>i===0||x!==a[i-1]);if(p.length>4)throw Error('invalid');}
  out=canon(out);if(!seen.has(out)){seen.add(out);words.push(out)}
 }
 function rec(i,g,r1,r2,r3,r4,last){
  ++calls;
  if(g===gain){if(!(r4&suf[i]&~last))record();return;}
  if(i===L){if(g+1===gain){let z=addNew(r1,r2,r3,r4,last,0);if(z){slots.push([0,i]);record();slots.pop()}}return;}
  let b=bit[i];
  function addOld(z,last,g){
   let a=inc(...z,(~last)&b);if(a===null)return;
   let la=last|b;
   rec(i+1,g,...a,la);
   if(g+2<=gain){let d=addNew(...a,la,suf[i]);if(d){let e=inc(...d,b);if(e){slots.push([1,i]);rec(i+1,g+2,...e,b);slots.pop()}}}
  }
  addOld([r1,r2,r3,r4],last,g);
  if(g+1<=gain){let z=addNew(r1,r2,r3,r4,last,suf[i]);if(z){slots.push([0,i]);addOld(z,0,g+1);slots.pop()}}
 }
 rec(0,0,0,0,0,0,0);
 return {n,L,gain,calls,found,words};
}
for(let b of data){let r=search(b.word,b.gain);if(r.gain===6){if(r.found!==0||r.calls!==572467)throw Error('gain6')}else{if(r.found!==462||r.words.length!==462||r.calls!==556333||!r.words.includes(DATA.banks[0].word))throw Error('gain5')}console.log(JSON.stringify({gain:r.gain,calls:r.calls,descendants:r.words.length}))}
