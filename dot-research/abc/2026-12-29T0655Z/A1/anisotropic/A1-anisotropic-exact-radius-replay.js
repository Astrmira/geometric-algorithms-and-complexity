"use strict";
let strictScalar=false;
// Node, deterministic exhaustive order-type oracle vs widest-label algorithm.
const must=(p,m)=>{if(!p)throw Error(m)};let seed=924613;function rng(k){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%k}
function grid(L,U,prio){const n=L.length,m=n+1,ends=[...new Set([...L,...U])].sort((a,b)=>a-b),rank=x=>m*ends.indexOf(x);
 return {B:m,l:L.map((x,i)=>m*rank(x)+prio[i]),u:U.map((x,i)=>m*rank(x)+prio[i])}}
function run(G,r,s,B=1){const out=[s];let v=s;for(;;){let a=v;for(const u of G[v])if(r[u]<r[a])a=u;if(a===v||(strictScalar&&Math.floor(r[a]/B)===Math.floor(r[v]/B)))break;out.push(a);v=a}return out}
function widest(G,L,U,prio,s,X,custom){
 const n=G.length,{B,l,u}=custom||grid(L,U,prio),D=Array(n).fill(-1),par=Array(n).fill(-1),done=Array(n).fill(false),reachable=Array(n).fill(false);
 const neighbors=G.map((adj,i)=>[...adj,i]);
 if(!X.has(s))D[s]=u[s];
 for(;;){let a=-1;for(let i=0;i<n;i++)if(!done[i]&&D[i]>=0&&(a<0||D[i]>D[a]))a=i;if(a<0)break;done[a]=true;
  const order=neighbors[a].slice().sort((i,j)=>u[i]-u[j]);for(const b of G[a])if(!X.has(b)&&!done[b]){
   const com=order[0]===b?u[order[1]]:u[order[0]],cap=Math.min(com,strictScalar?B*Math.floor(D[a]/B):D[a])-1;
   let lab=Math.min(u[b],prio[b]+B*Math.floor((cap-prio[b])/B));
   if(lab>=l[b]&&lab>D[b]){D[b]=lab;par[b]=a}
  }
 }
 for(let t=0;t<n;t++)if(D[t]>=0&&G[t].every(j=>strictScalar?Math.floor(l[t]/B)<=Math.floor(u[j]/B):l[t]<u[j])){
   reachable[t]=true;const assignment=u.slice(),path=[];for(let v=t;v>=0;v=par[v]){path.push(v);assignment[v]=D[v]}assignment[t]=l[t];
   const tr=run(G,assignment,s,B);must(tr.at(-1)===t&&!tr.some(i=>X.has(i)),"constructed assignment");must(tr.every(i=>path.includes(i)),"off-walk terminal proof");
 }
 return reachable
}
function canonical(G,L,U,z,P,X){
 const n=G.length,base=grid(L,U,z),{B}=base,ans=Array(n).fill(false),idx=Array(n).fill(-1),l=base.l.slice(),u=base.u.slice();
 for(let i=0;i<P.length;i++){if(idx[P[i]]>=0)return ans;idx[P[i]]=i}
 let mx=u[P[0]];
 for(let i=0;i+1<P.length;i++){
  const a=P[i],b=P[i+1];if(!G[a].includes(b))return ans;
  let cap=(strictScalar?B*Math.floor(mx/B):mx)-1;
  for(const w of G[a]){
   if(idx[w]>i+1)return ans;
   if(idx[w]<0){l[w]=u[w];cap=Math.min(cap,u[w]-1)}
  }
  l[a]=u[a]=mx;mx=Math.min(u[b],z[b]+B*Math.floor((cap-z[b])/B));
  if(mx<l[b])return ans;
 }
 u[P.at(-1)]=mx;
 return widest(G,L,U,z,P.at(-1),X,{B,l,u})
}

const rat=(a,b=1)=>{let n=BigInt(a),d=BigInt(b);if(d<=0n)throw Error("nonpositive denom");let k=n<0n?-n:n,l=d;while(l){let u=k%l;k=l;l=u}return {n:n/k,d:d/k}};
const ZERO=rat(0),cmp=(a,b)=>a===null?b===null?0:1:b===null?-1:a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0,bc=(a,b)=>a<b?-1:a>b?1:0,repr=a=>a===null?'inf':String(a.n)+'/'+String(a.d);
function lc(a,b,q,right=false){if(q===null)return bc(a[1],b[1])||bc(a[0],b[0]);let v=bc(a[0]*q.d+a[1]*q.n,b[0]*q.d+b[1]*q.n);return v||(right?bc(a[1],b[1]):0)}
const lowerBound=(A,v,comp)=>{let i=0,j=A.length;while(i<j){let k=(i+j)>>1;if(comp(A[k],v)<0)i=k+1;else j=k}return i};
function rankEndpoints(L,U,q,right){let n=L.length,ends=L.concat(U),ix=ends.map((_,i)=>i);ix.sort((i,j)=>lc(ends[i],ends[j],q,right));let rank=-1,last=-1,a=[];for(let i of ix){if(last===-1||lc(ends[last],ends[i],q,right))rank++;a[i]=rank;last=i}return[a.slice(0,n),a.slice(n)]}
function makeFenwick(n){let b=Array(n+1).fill(0);return{add(i){for(let j=i+1;j<=n;j+=j&-j)b[j]++},sum(i){let s=0;for(let j=i;j>0;j-=j&-j)s+=b[j];return s}}}
const data={bank:0,cases:0,weakMaps:0,zero:0,infinity:0,attainedPositive:0,unattainedPositive:0,weightedDraws:0,maxDraws:0,rangeCountPairs:0,dominationControls:0,endpointOracles:0};
function counts(L,U,lo,hi){let n=L.length,Lu=L.slice().sort((a,b)=>lc(a,b,lo)),Uu=U.slice().sort((a,b)=>lc(a,b,lo)),a=L.map((_,i)=>i).sort((i,j)=>lc(L[i],L[j],lo)),b=U.map((_,i)=>i).sort((i,j)=>lc(U[i],U[j],lo)),atHi=L.concat(U).sort((a,b)=>lc(a,b,hi)),t=makeFenwick(2*n);let ins=0,v=Array(n),sum=0;
 for(let i of a){while(ins<n&&lc(U[b[ins]],L[i],lo)<0){t.add(lowerBound(atHi,U[b[ins]],(a,b)=>lc(a,b,hi)));ins++}let k=lowerBound(atHi,L[i],(a,b)=>lc(a,b,hi)<=0?-1:1);v[i]=ins-t.sum(k);sum+=v[i]}
 // Audit count with all-pairs exact crossing, independent of ordering sweep.
 let total=0;for(let i=0;i<n;i++){let actual=0;for(let j=0;j<n;j++){if(lc(L[i],U[j],lo)>0&&lc(L[i],U[j],hi)<0)actual++;data.rangeCountPairs++}
 must(actual===v[i],"sweep count");total+=actual}must(total===sum,"total");data.dominationControls++;return [v,sum]}
function randomRadius(G,L,U,z,P,X,t){function test(q,right){data.endpointOracles++;let [a,b]=rankEndpoints(L,U,q,right);return canonical(G,a,b,z,P,X)[t]}
 if(test(ZERO,true))return[ZERO,test(ZERO,false)];
 if(!test(null,true))return[null,false];
 let lo=ZERO,hi=null,steps=0;for(;;){let [C,M]=counts(L,U,lo,hi);if(!M)break;steps++;data.weightedDraws++;
 // Fixed reproducible sampler in tests; theorem requires unbiased uniform integer ranks.
 let k=rng(M),i=0;while(k>=C[i])k-=C[i++];
 let j=0;for(;j<U.length;j++)if(lc(L[i],U[j],lo)>0&&lc(L[i],U[j],hi)<0){if(!k)break;k--}
 must(j<U.length,"ranked pair");let q=rat(L[i][0]-U[j][0],U[j][1]-L[i][1]);must(cmp(q,lo)>0&&cmp(q,hi)<0,"pivot");
 if(test(q,true))hi=q;else lo=q
 }
 data.maxDraws=Math.max(data.maxDraws,steps);must(hi!==null,"finite true endpoint");return[hi,test(hi,false)]}
function allOrderRadius(ord,L,U){const n=L.length;let best=ZERO;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ord[i]<=ord[j]){
 let d=L[i][0]-U[j][0],v=U[j][1]-L[i][1];if(!v){if(d>0n||d===0n&&ord[i]<ord[j])return[null,false];continue}let q=rat(d,v);if(cmp(q,best)>0)best=q
 }
 let eq=true;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ord[i]<ord[j]&&lc(L[i],U[j],best)===0)eq=false;
 return[best,eq]}

// Deterministic parametric sort, with each layer generated directly.
function dRadius(G,L,U,z,P,X,t){
 function test(q,right){data.detEndpointOracles++;let[a,b]=rankEndpoints(L,U,q,right);return canonical(G,a,b,z,P,X)[t]}
 if(test(ZERO,true))return[ZERO,test(ZERO,false)];if(!test(null,true))return[null,false];
 let lo=ZERO,hi=null,A=L.concat(U);let n=1;while(n<A.length)n*=2;let wires=Array.from({length:n},(_,i)=>i<A.length?A[i]:null);
 function comp(a,b,r){return a===null?b===null?0:1:b===null?-1:lc(a,b,r,true)}
 for(let k=2;k<=n;k*=2)for(let j=k>>1;j>0;j>>=1){
  let ev=[];for(let i=0;i<n;i++){let r=i^j;if(r<=i||!wires[i]||!wires[r])continue;let a=wires[i],b=wires[r],d=a[1]-b[1],u=b[0]-a[0];if(!d)continue;if(d<0n){d=-d;u=-u}let q=rat(u,d);if(cmp(q,lo)>0&&cmp(q,hi)<0)ev.push(q)}
  ev.sort(cmp);let l=0,r=ev.length;while(l<r){let m=(l+r)>>1;let q=ev[m];if(test(q,true)){hi=q;r=m}else{lo=q;l=m+1}}
  // If the layer contains ties at several identical roots, hi/lo still enclose no internal root.
  for(let q of ev)must(cmp(q,lo)<=0||cmp(q,hi)>=0,"unresolved layer");
  for(let i=0;i<n;i++){let v=i^j;if(v<=i)continue;let c=comp(wires[i],wires[v],lo);if((i&k)?c<0:c>0)[wires[i],wires[v]]=[wires[v],wires[i]]}
 }
 must(hi!==null,"deterministic finite true bracket");return [hi,test(hi,false)]
}
data.detEndpointOracles=0;data.detCases=0;

for(let bank=0;bank<96;bank++){
 const n=3+bank%4,B=n+1,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(5)<2)),d=G.map(()=>rng(13)-6),z=G.map((_,i)=>i);
 const p=G.map(()=>rng(6)),q=G.map(()=>rng(6)),L=d.map((v,i)=>[BigInt(v),-BigInt(p[i])]),U=d.map((v,i)=>[BigInt(v+(bank<48?0:rng(5))),BigInt(q[i])]);
 strictScalar=!!(bank%2);for(let i=n-1;i>0;i--){let j=rng(i+1);[z[j],z[i]]=[z[i],z[j]]}
 const ps=[[0],...G[0].map(i=>[0,i])];for(let i of G[0])for(let j of G[i])if(j!==0)ps.push([0,i,j]);const cases=[];for(let P of ps)for(let X of [new Set(),new Set([n-1])])for(let t=0;t<n;t++)cases.push({P,X,t,best:null,eq:false});
 for(let code=0;code<n**n;code++){let c=code,ord=Array.from({length:n},()=>{const x=c%n;c=(c-x)/n;return x});data.weakMaps++;if(Math.max(...ord)+1!==new Set(ord).size)continue;
 let [r,eq]=allOrderRadius(ord,L,U);if(r===null)continue;let path=run(G,ord.map((v,i)=>v*B+z[i]),0,B);
 for(let a of cases)if(path.at(-1)===a.t&&a.P.every((v,j)=>path[j]===v)&&!path.slice(a.P.length-1).some(i=>a.X.has(i))){let c=cmp(r,a.best);if(c<0){a.best=r;a.eq=eq}else if(c===0)a.eq||=eq}
 }
 for(let a of cases){let [r,eq]=randomRadius(G,L,U,z,a.P,a.X,a.t);must(cmp(r,a.best)===0&&eq===a.eq,"critical radius "+[bank,repr(r),repr(a.best),eq,a.eq]);let [v,eq2]=dRadius(G,L,U,z,a.P,a.X,a.t);must(cmp(v,a.best)===0&&eq2===a.eq,"deterministic parametric radius");data.detCases++;data.cases++;if(!r)data.infinity++;else if(!r.n)data.zero++;else if(eq)data.attainedPositive++;else data.unattainedPositive++}
 data.bank++
}
console.log(JSON.stringify(data,null,2));