
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
const S={positiveStocks:0,paid:0,components:0,isolated:0,ordinaryBlocks:0,invertedBlocks:0,singleBlocks:0,scaffoldRemoved:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankStocks:0,bankStates:0,maxM:0,maxComponents:0,maxPaid:0};
let FE=new Set;
const demand=(a,b)=>a!==b&&(a===0||b===0||FE.has(key(a,b)));
function patterns(m){let R=new Map;for(let rev of [false,true])for(let l of [false,true])for(let r of [false,true]){if(m===1&&(l||r)||m<5&&l&&r)continue;let P=Array.from({length:m},(_,i)=>rev?m-i:i+1),O=P.slice();if(l)[O[0],O[1]]=[O[1],O[0]];if(r)[O[m-2],O[m-1]]=[O[m-1],O[m-2]];let k=O.join(',');if(!R.has(k))R.set(k,{O,P,l,r});}return R;}
function blocks(P,l,r){let m=P.length,a=[],single=m%2?null:l&&r?3:r?1:m-1;if(m===2)single=1;for(let i=1;i<m;){let d=i===single?1:2;assert(i+d<=m);a.push(P.slice(i-1,i+d));i+=d;}assert.equal(a.length,Math.floor(m/2));return a;}
function graph(rim){
 let n=rim.length,F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n;
 function add(a,b,M){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...A){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...A);}
 function pair(L,o){let i=L.indexOf(o);assert(i>=0&&L.lastIndexOf(o)===i);let p=N++,q=N++;add(o,p,false);add(p,q,true);let K=L.slice(0,i).concat([o,p,q,p],L.slice(i));replace(L,K);S.physicalInsertions++;return {p,q,L:K};}
 function parts(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);return [L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1))];}
 function split(L,i,j){let A=parts(L,i,j);assert(A.every(x=>x.length>=3));add(L[i],L[j],false);replace(L,...A);S.physicalInsertions++;return A;}
 function unique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&i===L.lastIndexOf(a)&&j===L.lastIndexOf(b));return split(L,i,j);}
 function solve(K,isolated){
  const pos=new Map(rim.map((x,i)=>[x,i])),M=K.map(B=>B.slice().sort((a,b)=>pos.get(a)-pos.get(b))),bounds=[...new Set(M.flatMap(B=>[B[0],B.at(-1)]).concat(isolated))].sort((a,b)=>pos.get(a)-pos.get(b));
  let L=F[0],X=pair(L,0),p=X.p,q=X.q,forceQ=new Set;L=X.L;
  for(let i=0;i<bounds.length;i++){let A=unique(L,q,bounds[i]);if(i+1<bounds.length){L=A.find(F=>F.includes(bounds[i+1]));assert(L);}}
  for(let i=0;i<K.length;i++){
   let B=M[i],C=K[i][1],L=F.find(L=>L.includes(q)&&B.every(x=>L.includes(x)));assert(L);
   if(B.length===2){S.singleBlocks++;let[aO,bO]=B;let X=pair(L,bO),b=X.p,a=X.q;forceQ.add(aO);let A=unique(X.L,a,aO),inner=A.find(K=>K.includes(q)&&K.includes(b));assert(inner);let j=inner.indexOf(b),k=inner.indexOf(q);split(inner,j,k);}
   else if(B[1]===C){S.ordinaryBlocks++;let[aO,M,cO]=B,X=pair(L,aO),b=X.p,a=X.q;forceQ.add(M);L=X.L;let j=L.indexOf(cO),ix=-1;
    for(let h=0;h<L.length;h++)if(L[h]===b){let A=parts(L,h,j),cap=A.find(K=>K.includes(a));if(cap&&cap.includes(M)&&!cap.includes(q)){ix=h;break;}}
    assert(ix>=0);let A=split(L,ix,j),cap=A.find(K=>K.includes(a)),inner=A.find(K=>K.includes(q));assert(cap!==inner&&cap.includes(M));unique(cap,a,M);unique(inner,q,b);}
   else {S.invertedBlocks++;let leaves=B.filter(x=>x!==C);assert.equal(leaves.length,2);leaves.forEach(x=>forceQ.add(x));let X=pair(L,leaves[0]),a=X.p,b=X.q;L=X.L;let j=L.indexOf(leaves[1]),ix=-1;
    for(let h=0;h<L.length;h++)if(L[h]===a){let A=parts(L,h,j),inner=A.find(K=>K.includes(b));if(inner&&inner.includes(q)&&inner.includes(C)){ix=h;break;}}
    assert(ix>=0);let A=split(L,ix,j),inner=A.find(K=>K.includes(b));assert(inner.includes(q)&&inner.includes(C));let B2=unique(inner,q,b),Q=B2.find(K=>K.includes(C)&&K.includes(b));assert(Q);unique(Q,C,b);}
  }
  let keep=comp.filter(([a,b])=>!(a===q&&b<n&&forceQ.has(b)||b===q&&a<n&&forceQ.has(a)));assert(K.flat().filter(a=>!forceQ.has(a)).every(a=>bounds.includes(a)));S.scaffoldRemoved+=comp.length-keep.length;
  return {keep,scaffold:comp.filter(e=>!keep.includes(e))};
 }
 return{get n(){return n},get N(){return N},get t(){return (N-n)/2},rim,F,E,match,comp,solve};
}
function rotations(g,scaffold){
 let F=g.F.concat([g.rim.slice().reverse()]),R=Array.from({length:g.N},()=>new Map()),seen=new Set;
 for(let L of F)for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(g.E.has(key(a,b))&&!seen.has(k));seen.add(k);assert(!R[b].has(a));R[b].set(a,c);}
 assert.equal(seen.size,2*g.E.size);assert.equal(g.N-g.E.size+F.length,2);
 let V=R.map(M=>{let a=[...M.keys()][0],u=a,L=[];do{L.push(u);u=M.get(u);assert(u!==undefined&&L.length<=M.size);}while(u!==a);assert.equal(L.length,M.size);return L;});
 for(let[a,b]of scaffold){V[a]=V[a].filter(x=>x!==b);V[b]=V[b].filter(x=>x!==a);}
 seen=new Set;let faces=[];for(let a=0;a<g.N;a++)for(let b of V[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{assert(!seen.has(u+','+v));seen.add(u+','+v);L.push(u);let M=V[v],i=M.indexOf(u);assert(i>=0);[u,v]=[v,M[(i+1)%M.length]];}while(u!==a||v!==b);faces.push(L);}
 assert.equal(g.N-seen.size/2+faces.length,2);let outer=faces.find(L=>L.length===g.n&&L.every(x=>x<g.n));assert(outer);for(let i=0;i<outer.length;i++)assert.equal(outer[(i+1)%outer.length],g.rim[(g.rim.indexOf(outer[i])-1+g.n)%g.n]);S.rotationDarts+=seen.size;
}
function project(g,comp){
 let {n,N,t}=g,A=Array.from({length:N},()=>[]),mate=p=>n+((p-n)^1);for(let[a,b]of comp){A[a].push(b);A[b].push(a);}
 for(let a=0;a<n;a++){let Q=[],V=new Set;for(let p of A[a])if(!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let i=0;i<Q.length;i++)for(let p of A[Q[i]])if(p>=n&&!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let b=a;b<n;b++){assert.equal(A[b].some(p=>V.has(p)),demand(a,b));S.projectionChecks++;}}
 if(t<=11){let W=A.slice(0,n),E=comp.filter(e=>e.every(x=>x>=n)),T=W.map(()=>[]),neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1);
 for(let s=0;s<1<<t;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b))){S.bankStates++;for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a].push(s);}assert(T.every(L=>L.length));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(!T[a].some(s=>T[b].includes(s)),demand(a,b));S.bankStocks++;}
}

let seed=0x331a7f95;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stock(P){
 let offset=0,old=[],K=[],isolated=[],r=0;FE=new Set;
 for(let{O,P:path,l,r:rr}of P){let m=O.length;old.push(...O.map(a=>a+offset));for(let i=1;i<m;i++)FE.add(key(offset+i,offset+i+1));if(m===1)isolated.push(offset+1);K.push(...blocks(path,l,rr).map(B=>B.map(a=>a+offset)));r+=Math.floor(m/2);offset+=m;}
 assert.equal(K.length,r);if(offset===1){project({n:2,N:4,t:1},[[0,2],[1,3]]);S.rotationDarts+=6;S.paid++;}else{let g=graph([0,...old]),{keep,scaffold}=g.solve(K,isolated);assert.equal(g.t,r+1);rotations(g,scaffold);project(g,keep);S.paid+=g.t;}
 S.positiveStocks++;S.components+=P.length;S.isolated+=isolated.length;S.maxM=Math.max(S.maxM,offset);S.maxComponents=Math.max(S.maxComponents,P.length);S.maxPaid=Math.max(S.maxPaid,r+1);
}
function comps(n,cb,A=[]){if(!n){cb(A);return;}for(let k=1;k<=n;k++)comps(n-k,cb,A.concat(k));}
function choices(C,i,P){if(i===C.length){stock(P);return;}for(let x of patterns(C[i]).values())choices(C,i+1,P.concat(x));}
for(let m=1;m<=8;m++)comps(m,C=>choices(C,0,[]));
for(let i=0;i<300;i++){let P=[],c=1+rn(25);for(let j=0;j<c;j++){let m=1+rn(16),A=[...patterns(m).values()];P.push(A[rn(A.length)]);}stock(P);}
assert(S.invertedBlocks&&S.isolated&&S.maxComponents>20);console.log(JSON.stringify(S));
