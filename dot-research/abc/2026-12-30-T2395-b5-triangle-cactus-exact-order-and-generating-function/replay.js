'use strict';const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;let D;const demand=(a,b)=>a!==b&&(!a||!b||D.has(key(a,b)));let S={graphs:0,cacti:0,admissible:0,stocks:0,paid:0,ordinaryBlocks:0,invertedBlocks:0,singleBlocks:0,trianglePairs:0,scaffoldRemoved:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankStocks:0,bankStates:0,maxM:0,gapEnumerated:0,gapCounts:{},gfCounts:{},census:{},reject:{},longHoleChecks:0};
function decompose(V,E){let A=new Map(V.map(a=>[a,[]]));for(let [u,v]of E){A.get(u).push(v);A.get(v).push(u);}let time=0,disc=new Map,low=new Map,edgeStack=[],B=[],comps=[];
 function dfs(u,p,Q){disc.set(u,++time);low.set(u,time);Q.push(u);for(let v of A.get(u)){if(v===p)continue;if(!disc.has(v)){edgeStack.push([u,v]);dfs(v,u,Q);low.set(u,Math.min(low.get(u),low.get(v)));if(low.get(v)>=disc.get(u)){let Z=[],e;do{e=edgeStack.pop();Z.push(e);}while(e[0]!==u||e[1]!==v);B.push({E:Z,V:[...new Set(Z.flat())].sort((a,b)=>a-b)});}}else if(disc.get(v)<disc.get(u)){edgeStack.push([u,v]);low.set(u,Math.min(low.get(u),disc.get(v)));}}}
 for(let u of V)if(!disc.has(u)){let Q=[];dfs(u,-1,Q);assert(!edgeStack.length);Q.sort((a,b)=>a-b);comps.push(Q);}if(B.some(b=>b.E.length!==1&&!(b.E.length===3&&b.V.length===3)))return null;
 let membership=new Map(V.map(a=>[a,0]));for(let b of B)for(let u of b.V)membership.set(u,membership.get(u)+1);let cuts=new Set(V.filter(a=>membership.get(a)>1));return {A,B,comps,cuts};
}
function structure(V,E){let d=decompose(V,E);if(!d)return {cactus:false,ok:false};let {B,comps,cuts}=d;let atoms=[],blocks=[],isolates=[],triangles=B.filter(b=>b.V.length===3).length,reason;const fail=why=>({cactus:true,ok:false,reason:why});
 for(let Q of comps){if(Q.at(-1)-Q[0]+1!==Q.length)return fail('contiguity');let P=Q.filter(a=>cuts.has(a)),bs=B.filter(b=>Q.includes(b.V[0])),at=[];
  if(!P.length){if(Q.length===1){isolates.push(Q[0]);continue;}if(Q.length===2)at.push([Q,Q[0],[]]);else{assert.equal(Q.length,3);at.push([Q,Q[0],[[Q[1],Q[2]]]]);}}
  else{let gaps=Array.from({length:P.length+1},()=>({groups:[],connector:null}));for(let b of bs){let H=b.V.filter(a=>cuts.has(a)),R=b.V.filter(a=>!cuts.has(a));if(H.length>2)return fail('3cuts');assert(H.length>=1);if(H.length===2){let i=P.indexOf(H[0]);if(P[i+1]!==H[1]||gaps[i+1].connector)return fail('spine');if(R.length&&!(H[0]<R[0]&&R[0]<H[1]))return fail('middle');gaps[i+1].connector={H,R};}else {let u=H[0],i=P.indexOf(u),g;if(R.every(x=>x<u))g=i;else if(R.every(x=>x>u))g=i+1;else return fail('straddle');let lo=g===0?Q[0]:P[g-1]+1,hi=g===P.length?Q.at(-1):P[g]-1;if(R.some(x=>x<lo||x>hi))return fail('crosscut');if(R.length===2&&R[1]!==R[0]+1)return fail('mates');gaps[g].groups.push({u,R});}}
   for(let i=0;i<gaps.length;i++){let {groups,connector}=gaps[i],owners=[...new Set(groups.map(g=>g.u))];if(owners.length>1)return fail('mixed');let [owner]=owners;
    if(i>0&&i<P.length){if(!connector)return fail('gap connector');let [u,v]=connector.H,mid=connector.R[0];if(mid!==undefined&&((owner===u&&groups.some(g=>g.R.some(x=>x>mid)))||(owner===v&&groups.some(g=>g.R.some(x=>x<mid)))))return fail('triangle side');
     let C=owner??u,other=C===u?v:u,extras=groups.filter(g=>g.R.length===2).map(g=>g.R);if(mid!==undefined){assert.equal(Math.abs(mid-other),1);extras.push([mid,other]);}at.push([Array.from({length:v-u+1},(_,j)=>u+j),C,extras]);}
    else if(groups.length){let C=owner,a=i===0?Q[0]:C,b=i===0?C:Q.at(-1);at.push([Array.from({length:b-a+1},(_,j)=>a+j),C,groups.filter(g=>g.R.length===2).map(g=>g.R)]);}}
  }
  atoms.push(...at);for(let i=0;i<at.length;){let [R,C,X]=at[i];if(R.length===2&&i+1<at.length&&at[i+1][0].length===2){let T=at[i+1][0];assert.equal(R[1],T[0]);blocks.push([[R[0],R[1],T[1]],R[1],[]]);i+=2;}else {blocks.push([R,C,X]);i++;}}
 }
 let e=blocks.flatMap(([R,C,X])=>R.filter(v=>v!==C).map(v=>key(v,C)).concat(X.map(e=>key(...e))));assert.deepEqual(e.sort(),E.map(e=>key(...e)).sort());return {cactus:true,ok:true,blocks,isolates,triangles,atoms};
}
function local(V,E){let X=new Set(E.map(e=>key(...e))),has=(a,b)=>X.has(key(a,b));for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let[a,b]=E[i].slice().sort((a,b)=>a-b),[c,d]=E[j].slice().sort((a,b)=>a-b);if(a<c&&c<b&&b<d||c<a&&a<d&&d<b)return false;}
 for(let e of E){let[a,b]=e.slice().sort((a,b)=>a-b),owners=new Set;for(let w=a+1;w<b;w++){let A=has(a,w),B=has(b,w);if(!A&&!B)return false;if(A!==B)owners.add(A?a:b);}if(owners.size>1)return false;}return true;
}
function graph(rim){
 let n=rim.length,F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n;
 function add(a,b,M){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...A){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...A);}
 function pair(L,o){let i=L.indexOf(o);assert(i>=0&&L.lastIndexOf(o)===i);let p=N++,q=N++;add(o,p,false);add(p,q,true);let K=L.slice(0,i).concat([o,p,q,p],L.slice(i));replace(L,K);S.physicalInsertions++;return {p,q,L:K};}
 function parts(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);return [L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1))];}
 function split(L,i,j){let A=parts(L,i,j);assert(A.every(x=>x.length>=3));add(L[i],L[j],false);replace(L,...A);S.physicalInsertions++;return A;}
 function unique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&i===L.lastIndexOf(a)&&j===L.lastIndexOf(b));return split(L,i,j);}
 function solve(E){ const info=structure(rim.slice(1),E),M=info.blocks,K=M.map(B=>[B[0],B[1]]),bounds=[...new Set(M.flatMap(([B])=>[B[0],B.at(-1)]).concat(info.isolates))].sort((a,b)=>a-b);assert(info.ok);let L=F[0],X=pair(L,0),p=X.p,q=X.q,forceQ=new Set;L=X.L;
  for(let i=0;i<bounds.length;i++){let A=unique(L,q,bounds[i]);if(i+1<bounds.length){L=A.find(F=>F.includes(bounds[i+1]));assert(L);}}
  for(let i=0;i<K.length;i++){
   let [B,C,extras]=M[i],L=F.find(L=>L.includes(q)&&B.every(x=>L.includes(x)));assert(L);
   if(B.length===2){S.singleBlocks++;let[aO,bO]=B;let X=pair(L,bO),b=X.p,a=X.q;forceQ.add(aO);let A=unique(X.L,a,aO),inner=A.find(K=>K.includes(q)&&K.includes(b));assert(inner);let j=inner.indexOf(b),k=inner.indexOf(q);split(inner,j,k);}
   else if(B.length===3&&B[1]===C){S.ordinaryBlocks++;let[aO,M,cO]=B,X=pair(L,aO),b=X.p,a=X.q;forceQ.add(M);L=X.L;let j=L.indexOf(cO),ix=-1;
    for(let h=0;h<L.length;h++)if(L[h]===b){let A=parts(L,h,j),cap=A.find(K=>K.includes(a));if(cap&&cap.includes(M)&&!cap.includes(q)){ix=h;break;}}
    assert(ix>=0);let A=split(L,ix,j),cap=A.find(K=>K.includes(a)),inner=A.find(K=>K.includes(q));assert(cap!==inner&&cap.includes(M));unique(cap,a,M);unique(inner,q,b);}
   else {S.invertedBlocks++;let leaves=B.filter(x=>x!==C);assert(leaves.length>=2&&(C===B[0]||C===B.at(-1)));leaves.forEach(x=>forceQ.add(x));let X=pair(L,leaves[0]),a=X.p,b=X.q;L=X.L;for(let leaf of leaves.slice(1)){let j=L.indexOf(leaf),ix=-1;for(let h=0;h<L.length;h++)if(L[h]===a){let P=parts(L,h,j),inner=P.find(K=>K.includes(b));if(inner&&inner.includes(q)&&inner.includes(C)){ix=h;break;}}assert(ix>=0);let A=split(L,ix,j);L=A.find(K=>K.includes(b));assert(L.includes(q)&&L.includes(C));}let B2=unique(L,q,b),Q=B2.find(K=>K.includes(C)&&K.includes(b));assert(Q);unique(Q,C,b);
    for(let[u,v]of extras){let cap=F.find(K=>K.includes(a)&&K.includes(u)&&K.includes(v)&&!K.includes(q));assert(cap);let D=pair(cap,u);unique(D.L,D.q,v);S.trianglePairs++;}}

  }
  let keep=comp.filter(([a,b])=>!(a===q&&b<n&&forceQ.has(b)||b===q&&a<n&&forceQ.has(a)));assert(M.flatMap(([B])=>B).filter(a=>!forceQ.has(a)).every(a=>bounds.includes(a)));S.scaffoldRemoved+=comp.length-keep.length;assert.equal((N-n)/2,1+M.length+info.triangles);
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
 assert.equal(g.N-seen.size/2+faces.length,2);let outer=faces.find(L=>L.length===g.n&&L.every(x=>x<g.n));assert(outer);for(let i=0;i<outer.length;i++)assert.equal(outer[(i+1)%outer.length],g.rim[(g.rim.indexOf(outer[i])-1+g.n)%g.n]);S.rotationDarts+=seen.size;return faces;
}
function project(g,comp){
 let {n,N,t}=g,A=Array.from({length:N},()=>[]),mate=p=>n+((p-n)^1);for(let[a,b]of comp){A[a].push(b);A[b].push(a);}
 for(let a=0;a<n;a++){let Q=[],V=new Set;for(let p of A[a])if(!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let i=0;i<Q.length;i++)for(let p of A[Q[i]])if(p>=n&&!V.has(mate(p))){V.add(mate(p));Q.push(mate(p));}for(let b=a;b<n;b++){assert.equal(A[b].some(p=>V.has(p)),demand(a,b));S.projectionChecks++;}}
 if(t<=11){let W=A.slice(0,n),E=comp.filter(e=>e.every(x=>x>=n)),T=W.map(()=>[]),neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1);
 for(let s=0;s<1<<t;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b))){S.bankStates++;for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a].push(s);}assert(T.every(L=>L.length));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal(!T[a].some(s=>T[b].includes(s)),demand(a,b));S.bankStocks++;}
}


function run(m,E,info){let V=Array.from({length:m},(_,i)=>i+1);D=new Set(E.map(e=>key(...e)));if(m===1)return;let g=graph([0,...V]),{keep,scaffold}=g.solve(E);rotations(g,scaffold);project(g,keep);assert.equal(g.t,1+info.blocks.length+info.triangles);S.stocks++;S.paid+=g.t;S.maxM=Math.max(S.maxM,m);}
for(let m=1;m<=6;m++){let V=Array.from({length:m},(_,i)=>i+1),E=[];for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++)E.push([i,j]);let c={graphs:0,cacti:0,ok:0};for(let b=0;b<1<<E.length;b++){let F=E.filter((e,i)=>b>>i&1);let d=structure(V,F);S.graphs++;c.graphs++;if(!d.cactus)continue;S.cacti++;c.cacti++;assert.equal(d.ok,local(V,F),JSON.stringify({m,F,d,local:local(V,F)}));if(d.ok){S.admissible++;c.ok++;run(m,F,d);}else S.reject[d.reason]=(S.reject[d.reason]||0)+1;}S.census[m]=c;}
let seed=30102026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let z=0;z<300;z++){let h=1+rand(12),order=[],cuts=[],E=[],old=1;function group(u){let a=old++;E.push([u,a]);if(rand(2)){let b=old++;E.push([u,b],[a,b]);}}let data=[];for(let i=0;i<=h;i++)data.push({g:rand(4),owner:i===0?0:i===h?h-1:i-1+rand(2),tri:i>0&&i<h&&rand(2)});if(h>1){data[0].g++;data[h].g++;}else if(data[0].g+data[h].g<2)data[0].g+=2;let raw=[],P=Array.from({length:h},(_,i)=>'c'+i);for(let i=0;i<=h;i++){let x=data[i],U=P[x.owner],tri=i>0&&i<h?'m'+i:null;function mates(){for(let j=0;j<x.g;j++){let a='l'+i+'_'+j;raw.push(a);E.push([U,a]);if(rand(2)){let b='t'+i+'_'+j;raw.push(b);E.push([U,b],[a,b]);}}}if(tri&&x.owner===i)raw.push(tri);mates();if(tri&&x.owner===i-1)raw.push(tri);if(i<h)raw.push(P[i]);if(i>0&&i<h){E.push([P[i-1],P[i]]);if(tri)E.push([P[i-1],tri],[tri,P[i]]);}}
 let pos=new Map(raw.map((a,i)=>[a,i+1]));let F=E.map(e=>e.map(a=>pos.get(a))),V=raw.map((_,i)=>i+1),d=structure(V,F);assert(d.ok&&local(V,F));run(V.length,F,d);}

function seq(w,cb,L=[]){if(w===0){cb(L);return;}for(let d of [1,2])if(w>=d)seq(w-d,cb,L.concat(d));}
function generate(m,cb){if(m===1){cb([]);return;}if(m===2){cb([[1,2]]);return;}if(m===3)cb([[1,2],[1,3],[2,3]]);
 for(let h=1;h<=m;h++){let L=[],rem=m-h;function rec(i){if(i===h+1){if(rem)return;if(h===1){if(L[0].seq.length+L[1].seq.length<2)return;}else if(!L[0].seq.length&&!(L[1].owner===0&&L[1].seq.length)||!L[h].seq.length&&!(L[h-1].owner===h-1&&L[h-1].seq.length))return;
   let raw=[],P=Array.from({length:h},(_,i)=>'c'+i),F=[];for(let j=0;j<=h;j++){let x=L[j],U=P[x.owner],mid=x.tri?'m'+j:null;if(mid&&x.owner===j)raw.push(mid);for(let[k,d]of x.seq.entries()){let a='l'+j+'_'+k;raw.push(a);F.push([U,a]);if(d===2){let b='t'+j+'_'+k;raw.push(b);F.push([U,b],[a,b]);}}if(mid&&x.owner===j-1)raw.push(mid);if(j<h)raw.push(P[j]);if(j>0&&j<h){F.push([P[j-1],P[j]]);if(mid)F.push([P[j-1],mid],[mid,P[j]]);}}
   let pos=new Map(raw.map((a,j)=>[a,j+1]));assert.equal(pos.size,m);cb(F.map(e=>e.map(a=>pos.get(a))));return;}
  for(let tr of (i===0||i===h?[0]:[0,1]))for(let w=0;w+tr<=rem;w++){let owners=i===0?[0]:i===h?[h-1]:w?[i-1,i]:[i-1];rem-=w+tr;for(let o of owners)seq(w,A=>{L[i]={owner:o,tri:tr,seq:A};rec(i+1);});rem+=w+tr;}
 }rec(0);}
}
// Independent coefficients from rational connected and sequence GF recurrences.
let C=[0n],A=[1n],numC=[0n,1n,-1n,-1n],numA=[1n,-2n,-3n,-2n,-1n];
for(let n=1;n<=40;n++){C[n]=(numC[n]||0n)+[2n,3n,2n,1n].reduce((s,v,i)=>s+v*(C[n-i-1]||0n),0n);A[n]=(numA[n]||0n)+[3n,2n,1n,1n].reduce((s,v,i)=>s+v*(A[n-i-1]||0n),0n);assert.equal(A[n],C.slice(1,n+1).reduce((s,v,i)=>s+v*A[n-i-1],0n));S.gfCounts[n]={connected:C[n].toString(),all:A[n].toString()};if(n<=6)assert.equal(BigInt(S.census[n].ok),A[n]);}
for(let m=1;m<=9;m++){let seen=new Set,V=Array.from({length:m},(_,i)=>i+1);generate(m,E=>{let id=E.map(e=>key(...e)).sort().join(';');assert(!seen.has(id));seen.add(id);let d=structure(V,E);assert(d.cactus&&d.ok&&local(V,E));S.gapEnumerated++;if(m>=7)run(m,E,d);});assert.equal(BigInt(seen.size),C[m]);S.gapCounts[m]=seen.size;}
function perm(m,fn,L=[]){if(L.length===m){fn(L);return;}for(let i=1;i<=m;i++)if(!L.includes(i))perm(m,fn,L.concat(i));}
for(let m=5;m<=8;m++){let V=Array.from({length:m},(_,i)=>i+1);perm(m,L=>{let E=L.map((a,i)=>[a,L[(i+1)%m]]);assert(!local(V,E));S.longHoleChecks++;});}
console.log(JSON.stringify(S));