// Pure logical signed coefficient all-word controls for weighted collision acquisition.
'use strict';const assert=require('node:assert/strict');
const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
function rank(vs){let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B.filter(Boolean).length}
function comps(D){let B=[],tags=[],base=[],p=[];function f(i){while(p[i]!==i)i=p[i];return i}function u(a,b){p[f(a)]=f(b)}
 for(let x0 of D){let x=x0,t=0;while(x){let j=31-Math.clz32(x);if(B[j]){x^=B[j];t^=tags[j]}else{let i=base.length;base.push(x0);p.push(i);B[j]=x;tags[j]=t^(1<<i);break}}if(!x){let a=base.map((_,j)=>j).filter(j=>t>>j&1);for(let i of a)u(a[0],i);}}
 let M=new Map;for(let i=0;i<base.length;i++){let a=f(i);if(!M.has(a))M.set(a,[]);M.get(a).push(base[i]);}return [...M.values()]}
function reduce(x,B){for(let j=B.length-1;j>=0;j--)if((x>>j&1)&&B[j])x^=B[j];return x}
function basis(vs){let B=[];for(let x of vs)while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break}}return B}
function fixture(m,k,cancel,M0){let d=m*k,A=[],O=[],rows=[],labels=[],deg=[],blocks=Array.from({length:m},(_,i)=>((1<<k)-1)<<(i*k));
 const v=(name,n,o)=>{let i=labels.length;labels.push(name);A.push(n);O.push(o);deg.push(0);return i};
 const r=(a,b,c)=>{assert(new Set([a,b,c]).size===3);rows.push([a,b,c]);for(let i of [a,b,c])deg[i]++;assert.equal(A[a]^A[b]^A[c],0);assert.equal((O[a]^O[b]^O[c]),1)};
 let Pn=v('P',0,1),F=v('F',0,0),G=v('G',0,0),J=v('J',0,0);r(Pn,F,G);r(Pn,G,J);r(Pn,J,F);
 let X=Array.from({length:d},(_,i)=>v('x'+i,1<<i,0)),NX=[],pure=[...X],pairs=[];
 if(cancel)for(let i=0;i<d;i++){let u=v('notx'+i,1<<i,1);NX.push(u);r(X[i],F,u)}
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
  let same=Math.floor(i/k)===Math.floor(j/k),reps=same&&!cancel?M0:1;
  for(let t=0;t<reps;t++){let z=v('z'+i+'_'+j+'_'+t,A[X[i]]^A[X[j]],1);r(X[i],X[j],z);
   if(same&&cancel){let u=v('notz'+i+'_'+j,A[z],0);r(z,F,u);pure.push(u)}
  }
  if(!same&&cancel){let z=v('nz'+i+'_'+j,A[X[i]]^A[NX[j]],0);r(X[i],NX[j],z);}
 }
 let Rbase=rows.length,M=cancel?2*Rbase+2:M0;if(cancel)for(let t of pure)for(let j=0;j<M;j++){let w=v('unary'+t+'_'+j,A[t],0);r(t,Pn,w)}
 let R=rows.length,C2=12*R,coeff=new Map;for(let i=0;i<labels.length;i++)if(!A[i])C2+=2*deg[i]*O[i];else{C2+=deg[i];coeff.set(A[i],(coeff.get(A[i])||0)+(O[i]?1:-1)*deg[i]);}
 let H=[...new Set([0,...A])],hist=new Map;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let z=H[i]^H[j];hist.set(z,(hist.get(z)||0)+1)}
 const pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
 for(let [h,p] of hist){if(pop(h)<=2)assert.equal(p,d);else assert(p<=3)}
 const blockOf=v=>blocks.findIndex(b=>(v&b)===v),mu=new Map([...coeff].filter(([v,c])=>c).map(([v,c])=>[v,Math.abs(c)]));
 let max=Math.max(...mu.values()),eta=[...mu].filter(([v])=>blockOf(v)<0).reduce((s,[_,w])=>s+w,0),wh=new Map,lab=[...mu.keys()];
 for(let i=0;i<lab.length;i++)for(let j=i+1;j<lab.length;j++){let h=lab[i]^lab[j];wh.set(h,(wh.get(h)||0)+Math.min(mu.get(lab[i]),mu.get(lab[j])))}
 const high=[...wh].filter(([v,w])=>w>max+eta).map(([v])=>v),C=comps(high);assert.equal(C.length,m);for(let V of C)assert.equal(new Set(V.map(blockOf)).size,1);
 let final=[];
 for(let U of C){assert.equal(rank(U),cancel?k:k-1);if(cancel){final.push(U);continue}let B=basis(U),mass=new Map,reps=new Map;for(let [v,w] of mu){let r=reduce(v,B);if(!r)continue;mass.set(r,(mass.get(r)||0)+w);reps.set(r,v)}let ord=[...mass].sort((a,b)=>b[1]-a[1]);assert(ord[0][1]>ord[1][1]);let q=reps.get(ord[0][0]);assert.equal(blockOf(q),blockOf(U[0]));let E=[...U,q];assert.equal(rank(E),k);final.push(E)}
 assert.equal(rank(final.flat()),d);
 if(cancel)assert.equal(eta,0);
 let exact=0,checks=0,minimum=Infinity;for(let x=0;x<1<<d;x++){
  let val=A.map((n,i)=>O[i]^parity(n&x)),Q=0;for(let rr of rows){let s=rr.reduce((a,i)=>a+val[i],0);assert(s===1||s===3);if(s===3)Q++;checks++}
  let direct=6*R+val.reduce((s,x,i)=>s+deg[i]*x,0);assert.equal(direct,7*R+2*Q);let signed=C2;for(let [v,w] of coeff)signed+=w*(parity(v&x)?-1:1);assert.equal(signed,2*direct);minimum=Math.min(minimum,direct);if(Q===0)exact++;
 }
 assert.equal(minimum,7*R);assert.equal(exact,cancel?1:d+1);
 return{m,k,d,cancel,M,Rbase,R,Nphys:21*R,labels:labels.length,H:H.length,exact,checks,muMaxTwice:max,etaTwice:eta,high:high.length,components:C.map(V=>rank(V)),finalRanks:final.map(V=>rank(V))};
}
console.log(JSON.stringify([fixture(2,3,true,0),fixture(3,3,true,0),fixture(2,4,false,20),fixture(3,4,false,100)]));
