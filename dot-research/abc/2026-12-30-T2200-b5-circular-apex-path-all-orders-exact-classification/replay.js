
'use strict';
const assert=require('node:assert/strict'),key=(a,b)=>a<b?a+','+b:b+','+a;
const S={orders:0,localReject:0,fiveReject:0,permitted:0,positiveStocks:0,paid:0,ordinaryBlocks:0,invertedBlocks:0,singleBlocks:0,scaffoldRemoved:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankStocks:0,bankStates:0,maxM:0,thetaOrders:0,thetaPlanar:0,thetaNodes:0,thetaInsertions:0,smallCounts:{}};
const demand=(a,b)=>a!==b&&(a===0||b===0||Math.abs(a-b)===1);
function patterns(m){let R=new Map;for(let rev of [false,true])for(let l of [false,true])for(let r of [false,true]){if(m===1&&(l||r)||m<5&&l&&r)continue;let P=Array.from({length:m},(_,i)=>rev?m-i:i+1),O=P.slice();if(l)[O[0],O[1]]=[O[1],O[0]];if(r)[O[m-2],O[m-1]]=[O[m-1],O[m-2]];let k=O.join(',');if(!R.has(k))R.set(k,{O,P,l,r});}return R;}
function local(O){
 let n=O.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){let[a,b,c,d]=[O[i],O[j],O[k],O[l]];if(demand(a,c)&&demand(b,d)&&!((demand(a,b)&&demand(c,d))||(demand(a,d)&&demand(b,c))))return false;}
 return true;
}
function forbiddenFive(O){let n=O.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)for(let m=l+1;m<n;m++){
 let P=[O[i],O[j],O[k],O[l],O[m]];for(let rev of [0,1])for(let q=0;q<5;q++){let[a,s,b,c,d]=Array.from({length:5},(_,z)=>P[(q+(rev?-z:z)+5)%5]);if(demand(a,b)&&demand(s,c)&&demand(s,d)&&!demand(a,c)&&!demand(b,d))return true;}
 }return false;}
function perms(m,cb,P=[]){if(P.length===m){cb(P);return;}for(let i=1;i<=m;i++)if(!P.includes(i))perms(m,cb,P.concat(i));}
for(let m=1;m<=8;m++){let A=patterns(m),cnt={all:0,local:0,templates:0,pass:0};perms(m,P=>{S.orders++;cnt.all++;let L=local([0,...P]),F=forbiddenFive([0,...P]);if(!L){S.localReject++;cnt.local++;}else if(F){S.fiveReject++;cnt.templates++;}let ok=L&&!F;assert.equal(ok,A.has(P.join(',')),JSON.stringify({m,P,L,F}));if(ok){cnt.pass++;S.permitted++;}});S.smallCounts[m]=cnt;}
function blocks(P,l,r){let m=P.length,a=[],single=m%2?null:l&&r?3:r?1:m-1;if(m===2)single=1;for(let i=1;i<m;){let d=i===single?1:2;assert(i+d<=m);a.push(P.slice(i-1,i+d));i+=d;}assert.equal(a.length,Math.floor(m/2));return a;}
function graph(rim){
 let n=rim.length,F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n;
 function add(a,b,M){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...A){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...A);}
 function pair(L,o){let i=L.indexOf(o);assert(i>=0&&L.lastIndexOf(o)===i);let p=N++,q=N++;add(o,p,false);add(p,q,true);let K=L.slice(0,i).concat([o,p,q,p],L.slice(i));replace(L,K);S.physicalInsertions++;return {p,q,L:K};}
 function parts(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);return [L.slice(i,j+1),L.slice(j).concat(L.slice(0,i+1))];}
 function split(L,i,j){let A=parts(L,i,j);assert(A.every(x=>x.length>=3));add(L[i],L[j],false);replace(L,...A);S.physicalInsertions++;return A;}
 function unique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&i===L.lastIndexOf(a)&&j===L.lastIndexOf(b));return split(L,i,j);}
 function solve(P,l,r){
  const K=blocks(P,l,r),pos=new Map(rim.map((x,i)=>[x,i])),M=K.map(B=>B.slice().sort((a,b)=>pos.get(a)-pos.get(b))),bounds=[...new Set(M.flatMap(B=>[B[0],B.at(-1)]))].sort((a,b)=>pos.get(a)-pos.get(b));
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
for(let m=1;m<=128;m++)for(let{O,P,l,r}of patterns(m).values()){if(m===1){project({n:2,N:4,t:1},[[0,2],[1,3]]);S.rotationDarts+=6;S.paid++;}else{let g=graph([0,...O]),{keep,scaffold}=g.solve(P,l,r);assert.equal(g.t,Math.floor(m/2)+1);rotations(g,scaffold);project(g,keep);S.paid+=g.t;}S.positiveStocks++;S.maxM=m;}
// The unique exact t=2 bank stock for the apex over P4 has the real theta minor.
const E0=[[0,6],[0,7],[1,5],[2,6],[2,8],[3,5],[3,7],[4,8],[5,6],[7,8]],paths=[[6,0,7],[6,2,8,7],[6,5,3,7]],V=new Set;for(let L of paths){for(let i=0;i<L.length-1;i++)assert(E0.some(e=>key(...e)===key(L[i],L[i+1])));for(let a of L.slice(1,-1)){assert(!V.has(a));V.add(a);}}
function plane(B,edges){
 let seen=new Set(B),R=edges.slice(),A=[];while(true){let i=R.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let[a,b]=R.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);A.push([a,b]);}assert(R.every(e=>e.every(a=>seen.has(a))));
 function newV(i,F){S.thetaNodes++;if(i===A.length)return oldE(F,R);let[a,b]=A[i];for(let j=0;j<F.length;j++){let L=F[j];for(let x=0;x<L.length;x++)if(L[x]===a){let Q=F.slice();Q[j]=L.slice(0,x).concat([a,b],L.slice(x));S.thetaInsertions++;if(newV(i+1,Q))return true;}}return false;}
 function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let[u,v]=i<z?[i,z]:[z,i];if(v-u>=2&&L.length-v+u>=2)R.push([j,u,v]);}}return R;}
 function oldE(F,R){S.thetaNodes++;if(!R.length)return true;let i=-1,best=null;for(let j=0;j<R.length;j++){let P=places(F,...R[j]);if(!P.length)return false;if(!best||P.length<best.length){i=j;best=P;}}let Q=R.slice();Q.splice(i,1);for(let[j,u,v]of best){let L=F[j],A=F.slice();A.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.thetaInsertions++;if(oldE(A,Q))return true;}return false;}
 return newV(0,[B]);}
perms(4,P=>{S.thetaOrders++;S.thetaPlanar+=+plane([0,...P],E0);});assert.equal(S.thetaPlanar,0);console.log(JSON.stringify(S));
