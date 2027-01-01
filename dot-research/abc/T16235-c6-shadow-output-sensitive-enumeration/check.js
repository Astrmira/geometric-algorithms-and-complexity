
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function prim(a){let g=a.reduce((s,x)=>gcd(s,x),0n);assert(g!==0n);return a.map(x=>x/g)}
function cr(a,b){return a[0]*b[1]-a[1]*b[0]}
function half(a){return a[1]>0n||(a[1]===0n&&a[0]>=0n)?0:1}
function polar(a,b){return half(a)-half(b)||-sig(cr(a,b))}
function pair(a,b){return a<b?[a,b]:[b,a]}
function keyPair(a,b){return pair(a,b).join(",")}
function sweep(P){let n=P.length,map=new Map(),tri=new Map(),cir=new Map(),eventCount=0,flipInit=0;
 function add(I){I=I.slice().sort((a,b)=>a-b);let k=key(I);assert(!tri.has(k),"dup tri");tri.set(k,I);for(let a=0;a<3;a++){let e=keyPair(I[a],I[(a+1)%3]),L=map.get(e)||[];L.push(k);assert(L.length<=2);map.set(e,L)}}
 function del(k){let I=tri.get(k);assert(I);for(let a=0;a<3;a++){let e=keyPair(I[a],I[(a+1)%3]),L=map.get(e),i=L.indexOf(k);assert(i>=0);L.splice(i,1);if(!L.length)map.delete(e)}tri.delete(k)}
 function info(e,L){let I=[...new Set([...tri.get(L[0]),...tri.get(L[1])])].sort((a,b)=>a-b);assert(I.length===4);let k=key(I),c=cir.get(k);if(!c){let l=kerRows(I.map(a=>P[a].slice(0,3)));if(l[0]<0n)l=l.map(x=>-x);assert(l.every((x,j)=>j%2?x<0n:x>0n));c=[3,4].map(j=>I.reduce((s,a,i)=>s+l[i]*P[a][j],0n));if(c.every(x=>x===0n))throw Error("rank degeneracy");c=prim(c);cir.set(k,c)}let d0=keyPair(I[0],I[2]),d1=keyPair(I[1],I[3]);assert(e===d0||e===d1);return {I,c,e,other:e===d0?d1:d0,d0,d1,L:L.slice()}}
 function flip(t){for(let k of t.L)del(k);let d=t.other.split(",").map(Number);for(let a of t.I)if(!d.includes(a))add([...d,a]);assert(tri.size===n-2)}
 for(let j=1;j<n-1;j++)add([0,j,j+1]);
 while(true){let move=null;for(let [e,L] of map)if(L.length===2){let q=info(e,L),v=q.c[0];if(v===0n)throw Error("start degeneracy");if((v<0n?q.d0:q.d1)!==e){move=q;break}}if(!move)break;flip(move);flipInit++;assert(flipInit<n*n,"init flips bound")}
 let initial=[...tri.keys()].sort().join(";"),cur=[1n,0n],F=[],uniq=new Set(),events=[];
 while(true){let best=null,bh=null;for(let [e,L] of map)if(L.length===2){let q=info(e,L),h=[q.c[1],-q.c[0]];for(let d of [h,h.map(x=>-x)])if(polar(cur,d)<0){if(bh===null||polar(d,bh)<0){bh=d;best=q}else if(polar(d,bh)===0&&best.e!==q.e)throw Error("simultaneous event")}}
 if(!best)break;let k=key(best.I);if(uniq.has(k))throw Error("repeated quad");uniq.add(k);F.push(best.I);events.push({h:prim(bh),removed:best.e,added:best.other});flip(best);cur=bh;eventCount++;assert(eventCount<=n*(n-3)/2,"UBT")}
 assert([...tri.keys()].sort().join(";")===initial,"nonreturn");
 return {F,events,flipInit,circuitsComputed:cir.size}
}

class Heap{
 constructor(){this.A=[];this.idx=new Map();this.compares=0}
 less(x,y){this.compares++;return polar(x.h,y.h)<0}
 swap(i,j){let A=this.A;[A[i],A[j]]=[A[j],A[i]];this.idx.set(A[i].e,i);this.idx.set(A[j].e,j)}
 up(i){while(i>0){let p=(i-1)>>1;if(!this.less(this.A[i],this.A[p]))break;this.swap(i,p);i=p}return i}
 down(i){while(true){let j=2*i+1;if(j>=this.A.length)break;if(j+1<this.A.length&&this.less(this.A[j+1],this.A[j]))j++;if(!this.less(this.A[j],this.A[i]))break;this.swap(i,j);i=j}return i}
 del(e){if(!this.idx.has(e))return;let i=this.idx.get(e),a=this.A.pop();this.idx.delete(e);if(i===this.A.length)return;this.A[i]=a;this.idx.set(a.e,i);this.down(this.up(i))}
 add(q){assert(!this.idx.has(q.e));let i=this.A.length;this.A.push(q);this.idx.set(q.e,i);this.up(i)}
 head(){return this.A[0]}
}
function heapSweep(P){
 let n=P.length,map=new Map(),tri=new Map(),initRemoved=new Set(),h0=[1n,0n],initEvents=0,profile={certs:0,heapCompares:0,maxHeap:0,updates:0,initTests:0};
 function add(I){I=I.slice().sort((a,b)=>a-b);let k=key(I);assert(!tri.has(k));tri.set(k,I);for(let a=0;a<3;a++){let e=keyPair(I[a],I[(a+1)%3]),L=map.get(e)||[];L.push(k);assert(L.length<=2);map.set(e,L)}}
 function del(k){let I=tri.get(k);assert(I);for(let a=0;a<3;a++){let e=keyPair(I[a],I[(a+1)%3]),L=map.get(e),i=L.indexOf(k);assert(i>=0);L.splice(i,1);if(!L.length)map.delete(e)}tri.delete(k)}
 function info(e,L){
   let I=[...new Set([...tri.get(L[0]),...tri.get(L[1])])].sort((a,b)=>a-b);assert(I.length===4);
   let l=kerRows(I.map(a=>P[a].slice(0,3)));if(l[0]<0n)l=l.map(x=>-x);
   assert(l.every((x,j)=>j%2?x<0n:x>0n));let c=[3,4].map(j=>I.reduce((s,a,i)=>s+l[i]*P[a][j],0n));assert(c.some(z=>z!==0n));c=prim(c);
   let d0=keyPair(I[0],I[2]),d1=keyPair(I[1],I[3]);assert(e===d0||e===d1);profile.certs++;return {I,c,e,other:e===d0?d1:d0,d0,d1,L:L.slice()};
 }
 function flip(q){for(let k of q.L)del(k);let d=q.other.split(",").map(Number);for(let a of q.I)if(!d.includes(a))add([...d,a]);assert(tri.size===n-2);return [q.e,q.other,...q.I.map((x,j)=>keyPair(x,q.I[(j+1)%4]))]}
 for(let j=1;j<n-1;j++)add([0,j,j+1]);
 // Local queue for invalid folds. Changed quadrilateral sides only.
 let pending=[...map.keys()],pendingSet=new Set(pending);
 function mark(e){if(!pendingSet.has(e)){pendingSet.add(e);pending.push(e)}}
 while(pending.length){let e=pending.pop();pendingSet.delete(e);let L=map.get(e);if(L?.length!==2)continue;let q=info(e,L),v=q.c[0];assert(v!==0n,"nongeneric start");profile.initTests++;
   if((v<0n?q.d0:q.d1)!==e){assert(!initRemoved.has(e),"removed initial diagonal reinserted");initRemoved.add(e);for(let f of flip(q))mark(f);initEvents++;}
 }
 // Whole circle from the unique valid initial triangulation.
 let initial=[...tri.keys()].sort().join(";"),cur=h0,H=new Heap(),F=[],events=[],uniq=new Set();
 function refresh(e){H.del(e);let L=map.get(e);if(L?.length!==2)return;
   let q=info(e,L),root=[q.c[1],-q.c[0]],best=null;
   for(let h of [root,root.map(z=>-z)])if(polar(cur,h)<0&&(best===null||polar(h,best)<0))best=h;
   if(best!==null)H.add({...q,h:prim(best)});profile.updates++;profile.maxHeap=Math.max(profile.maxHeap,H.A.length);
 }
 for(let e of map.keys())refresh(e);
 while(H.A.length){let q=H.head();assert(polar(cur,q.h)<0);assert(map.get(q.e).every(k=>q.L.includes(k)));
   // Distinct event roots on actual quads; a stale equality would expose two quads.
   let Ikey=key(q.I);assert(!uniq.has(Ikey));uniq.add(Ikey);F.push(q.I);events.push({h:q.h.map(String),removed:q.e,added:q.other});
   cur=q.h;for(let e of flip(q))refresh(e);assert(F.length<=n*(n-3)/2);
 }
 assert([...tri.keys()].sort().join(";")===initial);
 assert(initEvents<=n*(n-3)/2);profile.heapCompares=H.compares;
 return {F,events,initEvents,profile};
}
let seed=827362;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function perm(n){let A=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd()%(j+1);[A[j],A[k]]=[A[k],A[j]]}return A}
function randP(n){return Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(rnd()%100003)-50001n,B(rnd()%100019)-50009n])}
function exactFacets(P){let n=P.length,F=[];for(let I of comb(n,4)){let c=support(I.map(a=>P[a])),O=P.filter((_,a)=>!I.includes(a)).map(r=>dot(c,r));if(!O.every(x=>x!==0n))throw Error("nongp");if(O.every(x=>x>0n)||O.every(x=>x<0n))F.push(I)}return F}

function check(){let result=[];
for(let n=5;n<=10;n++)for(let j=0;j<12;j++){let P=randP(n),T=heapSweep(P),F=exactFacets(P),S=sweep(P);assert(F.length===T.F.length&&F.every(I=>T.F.some(J=>key(I)===key(J))));assert(T.events.length===S.events.length&&T.events.every((e,i)=>e.removed===S.events[i].removed&&e.added===S.events[i].added&&key(e.h)===key(S.events[i].h.map(String))));result.push({n,facets:F.length,init:T.initEvents,...T.profile})}
for(let n of [16,32,64,96,128])for(let j=0;j<4;j++){let P=randP(n),T=heapSweep(P),S=sweep(P);assert(T.events.length===S.events.length&&T.events.every((e,i)=>e.removed===S.events[i].removed&&e.added===S.events[i].added&&key(e.h)===key(S.events[i].h.map(String))));result.push({n,facets:T.F.length,init:T.initEvents,...T.profile})}
return result}
let result=check();if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
