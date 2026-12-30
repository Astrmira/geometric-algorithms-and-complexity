
const DATA=JSON.parse(process.argv[2] ?? process.argv[1]);
function canon(w){let m=new Map;return [...w].map(x=>{if(!m.has(x))m.set(x,String.fromCharCode(65+m.size));return m.get(x)}).join('')}
function valid(w,n,L){if(w.length!==L||new Set(w).size!==n||canon(w)!==w)throw Error('shape');for(let i=1;i<w.length;i++)if(w[i]===w[i-1])throw Error('adj');let A=[...new Set(w)];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=[...w].filter(c=>c===A[i]||c===A[j]).filter((c,k,a)=>!k||c!==a[k-1]);if(p.length>4)throw Error('pair')}}
function search(w,gain){
 let n=new Set(w).size,L=w.length,newc=String.fromCharCode(65+n),FULL=(1<<n)-1,bit=[...w].map(c=>1<<(c.charCodeAt(0)-65)),suf=new Int32Array(L+1);
 for(let i=L-1;i>=0;i--)suf[i]=suf[i+1]|bit[i];
 let calls=0,found=0,words=[],slots=[],seen=new Set();
 function inc(r1,r2,r3,r4,H){if(r4&H)return null;return [r1|H,r2|(r1&H),r3|(r2&H),r4|(r3&H)];}
 function addNew(r1,r2,r3,r4,last,suffix){let z=inc(r1,r2,r3,r4,last|(~r1&FULL));if(z===null||z[3]&suffix)return null;return z;}
 function record(){found++;let out='',gap=new Set(),split=new Set();for(let x of slots){if(x[0]===0)gap.add(x[1]);else split.add(x[1])}
 for(let i=0;i<L;i++){if(gap.has(i))out+=newc;out+=w[i];if(split.has(i))out+=newc+w[i];}if(gap.has(L))out+=newc;out=canon(out);valid(out,n+1,L+gain);if(!seen.has(out)){seen.add(out);words.push(out)}}
 function rec(i,g,r1,r2,r3,r4,last){++calls;if(g===gain){if(!(r4&suf[i]&~last))record();return;}
 if(i===L){if(g+1===gain){let z=addNew(r1,r2,r3,r4,last,0);if(z){slots.push([0,i]);record();slots.pop()}}return;}let b=bit[i];
 function addOld(z,last,g){let a=inc(...z,(~last)&b);if(a===null)return;let la=last|b;rec(i+1,g,...a,la);if(g+2<=gain){let d=addNew(...a,la,suf[i]);if(d){let e=inc(...d,b);if(e){slots.push([1,i]);rec(i+1,g+2,...e,b);slots.pop()}}}}
 addOld([r1,r2,r3,r4],last,g);if(g+1<=gain){let z=addNew(r1,r2,r3,r4,last,suf[i]);if(z){slots.push([0,i]);addOld(z,0,g+1);slots.pop()}}}
 rec(0,0,0,0,0,0,0);return {calls,found,words};
}
const S=new Set(DATA.words26);if(S.size!==12||DATA.words27.length!==1)throw Error('count');let out=new Set,raw=0,calls=0;
for(let w of S){valid(w,26,133);let r=search(w,6);raw+=r.found;calls+=r.calls;for(let v of r.words)out.add(v)}
if(out.size!==1||!out.has(DATA.words27[0])||raw!==12)throw Error('26->27');
const p=DATA.words27[0];valid(p,27,139);let r=search(p,6);if(r.found||r.words.length)throw Error('27->28');
console.log(JSON.stringify({parents26:S.size,raw26to27:raw,states26to27:calls,unique27:out.size,states27to28:r.calls,unique145:0}))
