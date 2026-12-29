'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x)),eset=E=>new Set(E.map(e=>key(...e))),pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
function compress(p,q,E){
 const A=Array.from({length:p},()=>[]),usedB=new Set;for(const[a,b]of E){A[a].push(b);usedB.add(b)}
 const oldA=[],oldB=[...usedB].sort((x,y)=>x-y),rank=new Map(oldB.map((a,i)=>[a,i])),L=[],R=[];
 for(let i=0;i<p;i++)if(A[i].length){oldA.push(i);const N=A[i].map(b=>rank.get(b));L.push(Math.min(...N));R.push(Math.max(...N));if(N.length!==R.at(-1)-L.at(-1)+1)return null}
 for(let i=1;i<L.length;i++)if(L[i]<L[i-1]||R[i]<R[i-1])return null;
 return{L,R,oldA,oldB};
}
function closed(p,q,E){const H=eset(E.map(([a,b])=>[a,p+b]));for(const[a,b]of E)for(const[c,d]of E)if(a<c&&b>d)if(!H.has(key(a,p+d))||!H.has(key(c,p+b)))return false;return true}
function runs(L,R){
 const r=[],I=[],ell=[],K=[];
 for(let i=0;i<R.length;i++)if(i===0||R[i]!==R[i-1]){r.push(R[i]);I.push(i)}
 for(let k=0;k<L.length;k++)if(k===L.length-1||L[k]!==L[k+1]){ell.push(L[k]);K.push(k)}
 return{r,I,ell,K}
}
function countF(L,R){
 const{r,I,ell,K}=runs(L,R);let lo=0,hi=0,F=0,adv=0;
 for(let x=0;x<r.length;x++){while(lo<K.length&&K[lo]<=I[x]){lo++;adv++}while(hi<ell.length&&ell[hi]<r[x]){hi++;adv++}F+=Math.max(0,hi-lo)}
 ok(adv<=2*ell.length,'pointer not monotone');return{F,adv}
}
function directF(L,R){const F=new Set;for(let i=0;i<L.length;i++)for(let k=i+1;k<L.length;k++)if(L[k]<R[i])F.add(L[k]+','+R[i]);return F.size}
function binaryF(L,R){
 const{r,I,ell,K}=runs(L,R);let F=0;
 const first=(a,p)=>{let l=0,h=a.length;while(l<h){const m=Math.floor((l+h)/2);if(p(a[m]))h=m;else l=m+1}return l};
 for(let x=0;x<r.length;x++)F+=Math.max(0,first(ell,v=>v>=r[x])-first(K,v=>v>I[x]));return F;
}
function residual(L,R){
 const E=[];
 for(let i=0;i<L.length;i++){
  // subtract up to two actual nonempty square-producing row intersections.
  const cuts=[];
  if(i>0&&R[i-1]-L[i]>=1)cuts.push([L[i],R[i-1]]);
  if(i+1<L.length&&R[i]-L[i+1]>=1)cuts.push([L[i+1],R[i]]);
  cuts.sort((a,b)=>a[0]-b[0]);let j=L[i];
  for(const[a,b]of cuts){for(;j<a;j++)E.push([i,j]);j=Math.max(j,b+1)}
  for(;j<=R[i];j++)E.push([i,j]);
 }
 return E;
}
function edges(L,R){const E=[];for(let i=0;i<L.length;i++)for(let j=L[i];j<=R[i];j++)E.push([i,j]);return E}
function squareResidual(L,R,E){
 const S=new Set,p=L.length;
 for(let i=0;i<p;i++)for(let k=i+1;k<p;k++){
  const a=Math.max(L[i],L[k]),b=Math.min(R[i],R[k]);if(a<b)for(let j=a;j<=b;j++){S.add(key(i,p+j));S.add(key(k,p+j))}
 }
 return E.filter(([a,b])=>!S.has(key(a,p+b)));
}
function bridges(p,q,E){
 const G=Array.from({length:p+q},()=>[]);for(const[a,b]of E){G[a].push(p+b);G[p+b].push(a)}
 const inTime=new Int32Array(G.length).fill(-1),low=new Int32Array(G.length),B=new Set;let time=0;
 function dfs(u,p0){inTime[u]=low[u]=time++;for(const v of G[u])if(v!==p0){
  if(inTime[v]<0){dfs(v,u);low[u]=Math.min(low[u],low[v]);if(low[v]>inTime[u])B.add(key(u,v))}
  else low[u]=Math.min(low[u],inTime[v])
 }}
 for(let u=0;u<G.length;u++)if(inTime[u]<0)dfs(u,-1);return B;
}
function treeCover(p,E){
 const G=new Map;for(const[a,b0]of E){const b=p+b0;if(!G.has(a))G.set(a,[]);if(!G.has(b))G.set(b,[]);G.get(a).push(b);G.get(b).push(a)}
 const seen=new Set,C=new Set,dp=new Map,parent=new Map,children=new Map;let cost=0;
 for(const a of G.keys())if(!seen.has(a)){
  const Q=[a];seen.add(a);parent.set(a,-1);
  for(let k=0;k<Q.length;k++){const u=Q[k],kids=[];for(const v of G.get(u))if(v!==parent.get(u)){ok(!seen.has(v),'residual graph has a cycle');seen.add(v);parent.set(v,u);kids.push(v);Q.push(v)}children.set(u,kids)}
  for(let i=Q.length-1;i>=0;i--){const u=Q[i],kids=children.get(u);dp.set(u,[kids.reduce((s,v)=>s+dp.get(v)[1],0),1+kids.reduce((s,v)=>s+Math.min(...dp.get(v)),0)])}
  const val=dp.get(a),pick=val[0]<=val[1]?0:1;cost+=val[pick];const T=[[a,pick]];
  for(let j=0;j<T.length;j++){const[u,x]=T[j];if(x)C.add(u);for(const v of children.get(u)){const f=dp.get(v);T.push([v,!x?1:f[0]<=f[1]?0:1])}}
 }
 ok(C.size===cost&&E.every(([a,b])=>C.has(a)||C.has(p+b)),'cover witness wrong');return{cost,C};
}
function brute(p,q,E){
 let b=Infinity;for(let m=0;m<1<<(p+q);m++)if(pc(m)<b&&E.every(([a,b])=>(m&(1<<a))||(m&(1<<(p+b)))))b=pc(m);return b;
}
function stats(){return{stocks:0,closed:0,controls:0,isolated:0,forced:0,pointerAdvances:0,demand:0,bridges:0,forbiddenBridges:0,copies:0,bruteCovers:0}}
function check(L,R,q,S,D){
 if(!L.length)return;
 const p=L.length,E=edges(L,R),a=countF(L,R),b=directF(L,R),c=binaryF(L,R);ok(a.F===b&&b===c,'forced count mismatch');
 const res=residual(L,R),Q=eset(res.map(([a,b])=>[a,p+b])),Z=eset(squareResidual(L,R,E).map(([a,b])=>[a,p+b])),B=bridges(p,q,E);ok(eq(Q,Z)&&eq(Q,B),'adjacent intersection / square / bridge discrepancy');
 ok(res.length<=p+q-1,'residual output not linear forest');
 const F=res.filter(([a,b])=>!D.has(key(a,p+b))),T=treeCover(p,F);
 if(p+q<=14){ok(T.cost===brute(p,q,F),'tree cover not exact');S.bruteCovers++}
 S.controls++;S.forced+=a.F;S.pointerAdvances+=a.adv;S.demand+=E.length;S.bridges+=res.length;S.forbiddenBridges+=F.length;S.copies+=T.cost;
}
function small(){
 const S=stats();
 for(let n=2;n<=8;n++)for(let p=1;p<n;p++){
  const q=n-p,E0=[];for(let a=0;a<p;a++)for(let b=0;b<q;b++)E0.push([a,b]);
  for(let m=0;m<1<<E0.length;m++){
   const E=E0.filter((e,i)=>m&(1<<i)),C=compress(p,q,E);S.stocks++;ok(!!C===closed(p,q,E),'closure interval equivalence mismatch');if(!C)continue;S.closed++;
   S.isolated+=n-C.oldA.length-C.oldB.length;const H=edges(C.L,C.R),D=eset(H.filter((e,i)=>(i+m)%3===0).map(([a,b])=>[a,C.L.length+b]));
   check(C.L,C.R,C.oldB.length,S,D)
  }
 }
 return S;
}
function random(){
 let seed=0x000991ae;const u=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};const S=stats();
 for(let z=0;z<3000;z++){
  const p=2+Math.floor(19*u()),q=2+Math.floor(19*u()),L=[],R=[];let a=0,b=0;
  for(let i=0;i<p;i++){a=Math.min(q-1,a+Math.floor(3*u()));b=Math.max(a,Math.min(q-1,b+Math.floor(4*u())));L.push(a);R.push(b)}
  const keep=Array.from({length:p},()=>z%2===0||u()>.08),E=edges(L,R).filter(([i])=>keep[i]),C=compress(p,q,E);ok(C,'random monotone intervals not compressible');S.stocks++;S.closed++;S.isolated+=p+q-C.oldA.length-C.oldB.length;
  const H=edges(C.L,C.R),D=eset(H.filter(()=>u()<.5).map(([a,b])=>[a,C.L.length+b]));
  check(C.L,C.R,C.oldB.length,S,D)
 }
 return S;
}
function large(){
 const out=[];for(const m of[1000,10000,100000,1000000]){
  const L=new Int32Array(m),R=new Int32Array(m);for(let i=0;i<m;i++){L[i]=i;R[i]=i+m}
  const a=countF(L,R),b=binaryF(L,R),E=residual(L,R),C=treeCover(m,E);
  ok(a.F===m*(m-1)/2&&a.F===b&&E.length===2&&C.cost===2,'large sliding count differs');
  out.push({m,old:3*m,F:a.F,exactBudget:a.F+2,residual:E,pointerAdvances:a.adv})
 }
 return out;
}
function run(){return{small:small(),random:random(),large:large()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
