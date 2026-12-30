
'use strict';
const assert=require('node:assert/strict');
const C=[0,0,1,1,0,0,2,2],n=C.length,t=3,N=6,ALL=255;
const S={banks:0,irredundantBanks:0,canonicalBanks:0,triples:0,assignmentNodes:0,leaves:0,relativeMinimal:0,canonicalWordStocks:0,contactCapReject:0,starReject:0,diamondReject:0,pathPassed:0,alternatingReject:0,gapReject:0,verifiedWitnesses:0};
const key=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let r=0;while(x){x&=x-1;r++;}return r;},neg=(s,v)=>((s>>(v>>1))&1)===(v&1);
let ED=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if((a>>1)!==(b>>1))ED.push([a,b]);
function perm(A){if(!A.length)return[[]];return A.flatMap((a,i)=>perm(A.filter((_,j)=>i!==j)).map(L=>[a,...L]));}
let auto=[];for(let P of perm([0,1,2]))for(let f=0;f<8;f++)auto.push(Array.from({length:6},(_,v)=>2*P[v>>1]+((v&1)^(f>>(v>>1)&1))));
let emap=new Map(ED.map((e,i)=>[key(...e),i]));
function bank(E){let M=0;for(let s=0;s<8;s++)if(E.every(([a,b])=>neg(s,a)||neg(s,b)))M|=1<<s;return M;}
function canonical(E,m){for(let A of auto){let u=0;for(let[a,b]of E)u|=1<<emap.get(key(A[a],A[b]));if(u<m)return false;}return true;}
let banks=[];
for(let m=0;m<1<<ED.length;m++){
 let E=ED.filter((_,i)=>m>>i&1),B=bank(E);if(pc(B)<3)continue;S.banks++;
 if(E.some((_,i)=>bank(E.filter((_,j)=>j!==i))===B))continue;S.irredundantBanks++;if(!canonical(E,m))continue;S.canonicalBanks++;banks.push({E,B});
}
function trace(B,w){let M=0;for(let s=0;s<8;s++)if(B>>s&1){let ok=true;for(let v=0;v<6;v++)if((w>>v&1)&&!neg(s,v)){ok=false;break;}if(ok)M|=1<<s;}return M;}
function words(B){let L=[];for(let w=1;w<64;w++){if(Array.from({length:3},(_,i)=>i).some(i=>(w>>(2*i)&3)===3))continue;let T=trace(B,w);if(!T)continue;if(Array.from({length:6},(_,i)=>i).some(v=>(w>>v&1)&&trace(B,w^(1<<v))===T))continue;L.push({w,T,d:pc(w)});}return L;}
function onside(a,b,x){return a<b?a<x&&x<b:x>a||x<b;}
function leavesGap(L,a){let i=L.indexOf(a);if(i>=0)return new Set([i,(i+L.length-1)%L.length]);for(let i=0;i<L.length;i++)if(onside(L[i],L[(i+1)%L.length],a))return new Set([i]);assert(false);}
function star(W,B){
 for(let j=0;j<3;j++){
  let h=2*j,q=h+1,A=[],D=[];for(let a=0;a<n;a++){if(W[a].w>>h&1)A.push(a);if(W[a].w>>q&1)D.push(a);}
  // Opposite directed spoke fans sharing the actual matching edge cannot interleave among leaves.
  if(A.length>=2&&D.length>=2)for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++){let u=D.find(x=>onside(A[a],A[b],x)),v=D.find(x=>!onside(A[a],A[b],x));if(u!==undefined&&v!==undefined)return{kind:'alternating',pair:j,ends:[A[a],u,A[b],v]};}
  let L=A.concat(D).sort((a,b)=>a-b);
  if(L.length<2)continue;
  let G=Array.from({length:n},(_,a)=>leavesGap(L,a));
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(C[a]!==C[b]){
   // Both old words compatible with the same literal means every conflict route avoids the whole coordinate.
   let same=null;for(let bit=0;bit<2;bit++){let v=2*j+bit,M=0;for(let s=0;s<8;s++)if(neg(s,v))M|=1<<s;if((W[a].T&M)&&(W[b].T&M))same=v;}
   if(same!==null&&![...G[a]].some(g=>G[b].has(g)))return{kind:'gap',pair:j,sign:same,ends:[a,b],leaves:L,gaps:[[...G[a]],[...G[b]]]};
  }
 }
 return null;
}
function verify(record){
 const {B,W,trace:T,reason:r}=record,j=r.pair,p=2*j;
 assert(T.every((m,a)=>m===trace(B,W[a])&&m!==0));
 if(r.kind==='alternating'){
  let[a,b,c,d]=r.ends;assert(new Set(r.ends).size===4);assert((W[a]>>p&1)&&(W[c]>>p&1)&&(W[b]>>(p+1)&1)&&(W[d]>>(p+1)&1));
  let dist=x=>(x-a+n)%n;assert(0<dist(b)&&dist(b)<dist(c)&&dist(c)<dist(d));
 }else{
  let[a,b]=r.ends;assert(C[a]!==C[b]&&T[a]&&T[b]&&(T[a]&T[b])===0);
  assert(r.sign===p||r.sign===p+1);
  let M=0;for(let s=0;s<8;s++)if(neg(s,r.sign))M|=1<<s;assert(T[a]&M);assert(T[b]&M);
  let L=Array.from({length:n},(_,i)=>i).filter(i=>(W[i]>>(2*j)&3)!==0);assert.deepEqual(L,r.leaves);assert(L.length>=2);
  for(let i=0;i<L.length;i++){let x=L[i],y=L[(i+1)%L.length],d=v=>(v-x+n)%n;
   let closed=v=>d(v)<=d(y);assert(!(closed(a)&&closed(b)));}
 }
 S.verifiedWitnesses++;
}
function diamond(W){
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let common=W[a].w&W[b].w;if(pc(common)<2)continue;
  for(let x=0;x<6;x++)if(common>>x&1)for(let y=x+1;y<6;y++)if(common>>y&1){
   let p=x>>1,q=y>>1,left=[],right=[];
   for(let u=0;u<n;u++)if(u!==a&&u!==b){if(W[u].w>>(2*p)&3)left.push(onside(a,b,u));if(W[u].w>>(2*q)&3)right.push(onside(a,b,u));}
   if(left.length&&left.some(v=>v!==left[0])||right.length&&right.some(v=>v!==right[0]))return false;
   if(left.length&&right.length&&left[0]===right[0])return false;
  }
 }
 return true;
}
const sym=[];for(let rev of [false,true])for(let sh=0;sh<n;sh++){
 let P=Array.from({length:n},(_,i)=>(sh+(rev?-i:i)+n)%n);
 if(P.every((a,i)=>P.every((b,j)=>(C[a]===C[b])===(C[i]===C[j]))))sym.push(P);
}
function wcanon(W){let a=W.map(x=>x.w);for(let P of sym){let b=P.map(i=>a[i]);let gt=false;for(let i=0;i<n;i++)if(a[i]!==b[i]){gt=a[i]>b[i];break;}if(gt)return false;}return true;}
let passed=[],records=[],ledger=[];
for(let {E,B}of banks){
 let start=records.length,beginNodes=S.assignmentNodes;let L=words(B),models=Array.from({length:8},(_,i)=>i).filter(i=>B>>i&1),done=new Set;
 for(let A of models)for(let X of models)for(let Y of models)if(A!==X&&A!==Y&&X!==Y){S.triples++;
  let w=[A,X,Y],G=w.map((s,i)=>L.filter(o=>(o.T>>s&1)&&w.every((r,j)=>i===j||!(o.T>>r&1))));
  if(G.some(g=>!g.length))continue;let W=Array(n),order=Array.from({length:n},(_,a)=>a).sort((a,b)=>G[C[a]].length-G[C[b]].length),used=[0,0,0];
  function rec(i,degree){
   S.assignmentNodes++;if(i===n){S.leaves++;
    let k=W.map(o=>o.w).join(',');if(done.has(k))return;done.add(k);if(!wcanon(W))return;S.canonicalWordStocks++;
    for(let a=0;a<n;a++)for(let v=0;v<6;v++)if(W[a].w>>v&1){let T=trace(B,W[a].w^(1<<v));if(W.every((o,b)=>C[a]===C[b]||(T&o.T)===0))return;}
    S.relativeMinimal++;
    let reason=star(W,B);if(reason){S.starReject++;if(reason.kind==='alternating')S.alternatingReject++;else S.gapReject++;let record={bank:E.map(e=>key(...e)),B,W:W.map(o=>o.w),trace:W.map(o=>o.T),reason};verify(record);records.push(record);return;}S.pathPassed++;passed.push({E,B,W:W.map(o=>o.w)});return;
   }
   let a=order[i],c=C[a];for(let o of G[c]){if(degree+o.d+n-i-1>12){S.contactCapReject++;continue;}if(used.some((v,j)=>j!==c&&(v&o.T)))continue;let pre=used[c];used[c]|=o.T;W[a]=o;rec(i+1,degree+o.d);used[c]=pre;}
  }
  rec(0,0);
 }
 ledger.push({E,B,records:records.length-start,assignmentNodes:S.assignmentNodes-beginNodes});
}
assert.equal(passed.length,0);assert.equal(records.length,S.relativeMinimal);console.log(JSON.stringify({stats:S,ledger,records}));
