#!/usr/bin/env node
// Exact finite combinatorial replay for two skew line columns.
// No geometry optimization, floating feasibility, or search cap.
"use strict";
const k=7, bits=Array.from({length:49},(_,i)=>1n<<BigInt(i));
const perms=[];
function go(a,i=0){if(i===k){perms.push(a.slice());return;}for(let j=i;j<k;j++){[a[i],a[j]]=[a[j],a[i]];go(a,i+1);[a[i],a[j]]=[a[j],a[i]];}}
go(Array.from({length:k},(_,i)=>i));
function code(p){let z=0;for(let i=0;i<k;i++)z|=p[i]<<(3*i);return z;}
function count(x){let n=0;while(x){x&=x-1n;n++;}return n;}
function minmasks(vals){let a=[...new Set(vals)].map(m=>[m,count(m)]).sort((a,b)=>a[1]-b[1]);let z=[];for(const [m]of a)if(!z.some(q=>(m&q)===q))z.push(m);return z;}

// Arbitrary Latin symbol: after reordering into two forward transitive chains.
let general=[],generalCases=0;
for(let p=0;p<=3;p++)for(let q=0;q<=3;q++){
 function chain(p){return Array.from({length:k},(_,i)=>Array.from({length:(i<p?p:k)-i-1},(_,j)=>i+j+1));}
 let A=chain(p),B=chain(q),best=49,w=null,hist={};
 for(const pi of perms){
  let bad=0n;for(let i=0;i<k;i++)for(let a of A[i])for(let b of B[pi[i]])if(pi[a]!==b)bad|=bits[a*k+b];
  let n=count(bad);hist[n]=(hist[n]||0)+1;generalCases++;
  if(n<best){best=n;w={pi:pi.slice(),bad:bad.toString(16)};}
 }
 general.push({p,q,min:best,hist,w});
}
if(generalCases!==80640||Math.min(...general.map(x=>x.min))!==4)throw Error("general table");

// Keep fixed physical orders: sign zero is positive coefficient, sign one negative.
const rsets=[];
for(let sg=0;sg<2;sg++)for(let p=0;p<=7;p++){
 const A=[];for(let i=0;i<7;i++){
  let a=[];for(let j=0;j<7;j++)if(j!==i&&(i<p)===(j<p)&&((j>i)===(sg===0?(i<p):(i>=p))))a.push(j);A.push(a);
 }
 rsets.push(A);
}
const R=[];
for(let a=0;a<16;a++)for(let b=0;b<16;b++)if(a<8||b<8){
 let v=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++){let x=0n;for(let u of rsets[a][i])for(let w of rsets[b][j])x|=bits[7*u+w];v.push(x);}R.push(v);
}
if(R.length!==192)throw Error("modes");

const cache=new Map();let rawComplete=0,coverCount=0,completeCount=0,modeCases=0,keptCases=0;
for(const p of perms){
 const src=p.map((j,i)=>bits[7*i+j]),sm=src.reduce((a,b)=>a|b,0n),full=new Set(),covers=new Set();
 const deleted=[sm];for(let d=1;d<128;d++){let b=d&-d,i=Math.log2(b);deleted[d]=deleted[d-b]^src[i];}
 for(const F of R){
  modeCases++;let rr=p.map((j,i)=>F[7*i+j]&~sm),U=[0n];
  for(let d=1;d<128;d++){
   let b=d&-d,i=Math.log2(b);U[d]=U[d-b]|rr[i];let z=U[d]|deleted[d];keptCases++;
   if(count(z)<=6)covers.add(z);
  }
  if(count(U[127])<=6)full.add(U[127]);
 }
 rawComplete+=full.size;
 const C=minmasks(covers),F=minmasks(full);
 coverCount+=C.length;completeCount+=F.length;
 cache.set(code(p),{sm,src,C,F});
}
if(rawComplete!==19356)throw Error("complete mask count");
console.log("PRECOMPUTE",JSON.stringify({modeCases,keptCases,rawComplete,completeCount,coverCount}));

const As=perms.filter(p=>p[0]===0&&p[1]===1),Bs=perms.filter(p=>p[0]===0);
let orders=0,ordersWithSeed=0,seeds=0,states=0,branches=0,passes=0,maxdepth=0,coverTests=0,examples=[];
for(const A of As)for(const B of Bs){
 orders++;let inv=[];B.forEach((x,i)=>inv[x]=i);
 let ms=Array.from({length:7},(_,j)=>cache.get(code(A.map(a=>inv[(2*j-a+7)%7]))));
 if(!ms.some(z=>z.F.length))continue;
 ordersWithSeed++;
 let pass=null;
 function run(seed,M0){
  let fixed=ms[seed].sm,visited=new Set();
  function dfs(M,dep){
   if(visited.has(M))return null;
   visited.add(M);states++;maxdepth=Math.max(maxdepth,dep);
   let best=null;
   for(let j=0;j<7;j++){
    if(j===seed)continue;
    let ok=false,ext=[];
    for(const C of ms[j].C){
     coverTests++;
     if((C&M)===C){ok=true;break;}
     if(C&fixed)continue;
     let z=M|C;
     if(count(z)<=6)ext.push(z);
    }
    if(ok)continue;
    if(!ext.length)return null;
    ext=minmasks(ext);
    if(best===null||ext.length<best.length)best=ext;
   }
   if(best===null)return M;
   branches+=best.length;
   for(const X of best){let z=dfs(X,dep+1);if(z!==null)return z;}
   return null;
  }
  return dfs(M0,0);
 }
 for(let j=0;j<7&&!pass;j++)for(const M of ms[j].F){
  seeds++;let z=run(j,M);if(z!==null){pass={A,B,seed:j,mask:z.toString(16),missing:count(z)};break;}
 }
 if(pass){passes++;if(examples.length<10)examples.push(pass);}
 if(orders%20000===0)console.log("PROGRESS",JSON.stringify({orders,seeds,states,passes}));
}
const result={generalCases,general,modeCases,keptCases,rawComplete,completeCount,coverCount,
              orders,ordersWithSeed,seeds,states,branches,passes,maxdepth,coverTests,examples};
console.log(JSON.stringify(result,null,2));
