#!/usr/bin/env node
// Independently direct mode-based search for <=6 missing; no cover antichain.
"use strict";
const k=7,bit=Array.from({length:49},(_,i)=>1n<<BigInt(i));
let perms=[];function go(a,i=0){if(i===k){perms.push(a.slice());return;}for(let j=i;j<k;j++){[a[i],a[j]]=[a[j],a[i]];go(a,i+1);[a[i],a[j]]=[a[j],a[i]];}}go(Array.from({length:k},(_,i)=>i));
function code(p){let z=0;for(let i=0;i<7;i++)z|=p[i]<<(3*i);return z;}
function cnt(x){let n=0;while(x){x&=x-1n;n++;}return n;}
const rsets=[];for(let sg=0;sg<2;sg++)for(let p=0;p<=7;p++){const A=[];for(let i=0;i<7;i++){let a=[];for(let j=0;j<7;j++)if(j!==i&&(i<p)===(j<p)&&((j>i)===(sg===0?(i<p):(i>=p))))a.push(j);A.push(a);}rsets.push(A);}
const R=[];for(let a=0;a<16;a++)for(let b=0;b<16;b++)if(a<8||b<8){let v=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++){let x=0n;for(let u of rsets[a][i])for(let w of rsets[b][j])x|=bit[7*u+w];v.push(x);}R.push(v);}
const U=new Map();for(const pi of perms){let sm=pi.reduce((z,j,i)=>z|bit[7*i+j],0n),a=new Set();for(const F of R){let x=0n;for(let i=0;i<7;i++)x|=F[7*i+pi[i]];x&=~sm;if(cnt(x)<=6)a.add(x.toString(16));}U.set(code(pi),[...a].map(x=>BigInt("0x"+x)));}
const As=perms.filter(p=>p[0]===0&&p[1]===1),Bs=perms.filter(p=>p[0]===0);

let total=0,can4=0,can5=0,can6=0,ex4=null,ex5=null,ex6=null;
let candidateOrder=0,candidateMasks=0,passes=0,best=null,failedBy=Array(7).fill(0),compatTests=0;
for(const A of As)for(const B of Bs){total++;let inv=[];B.forEach((x,i)=>inv[x]=i);const ps=[],masks=[];for(let k=0;k<7;k++){const p=A.map(a=>inv[(2*k-a+7)%7]);ps.push(p);let z=0n;for(let i=0;i<7;i++)z|=bit[i*7+p[i]];masks.push(z);}
let u=ps.map(p=>U.get(code(p)));let f=new Map(),b4=false,b5=false,b6=u.some(ar=>ar.length);
for(let k=0;k<7;k++)for(const m of u[k])if(cnt(m)===4){let key=m.toString(16);let x=(f.get(key)||0)|1<<k;f.set(key,x);if((x.toString(2).match(/1/g)||[]).length>=3)b4=true;}
if(b4){can4++;if(!ex4)ex4={A,B,sets:[...f]};}
let cand=new Set();
for(let k=0;k<7;k++)for(let l=k+1;l<7;l++)for(const a of u[k]){if(cnt(a)>5)continue;for(const b of u[l]){let m=a|b;if((m&(masks[k]|masks[l]))!==0n||cnt(m)>5)continue;
b5=true;
if(cnt(m)===5)cand.add(m.toString(16));else if(cnt(m)===4){for(let i=0;i<49;i++)if((bit[i]&(m|masks[k]|masks[l]))===0n)cand.add((m|bit[i]).toString(16));}
}}
if(b5){can5++;if(!ex5)ex5={A,B};}
if(b6){can6++;if(!ex6)ex6={A,B};}
if(!cand.size)continue;candidateOrder++;candidateMasks+=cand.size;
for(const cs of cand){let M=BigInt("0x"+cs);let all=true;for(let k=0;k<7;k++){let ok=false,ignore=M|masks[k],p=ps[k];for(const F of R){compatTests++;let good=true;for(let i=0;i<7;i++)if((M&bit[i*7+p[i]])===0n&&(F[i*7+p[i]]&~ignore)!==0n){good=false;break;}if(good){ok=true;break;}}if(!ok){all=false;failedBy[k]++;break;}}
if(all){passes++;if(!best)best={A,B,M:cs};}}
}
console.log(JSON.stringify({completeMaskScreen:{total,can4,can5,can6,ex4,ex5,ex6},allSymbolM5:{candidateOrder,candidateMasks,passes,best,failedBy,compatTests}},null,2));
