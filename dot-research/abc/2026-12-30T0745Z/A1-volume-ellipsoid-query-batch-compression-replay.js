'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);
function contacts(r){
 let aa=Q(1),t=Z,delta=Q(1,100);
 if(r>1){let K=100*r,k=1;while(2*k*k<=K*K)k++;aa=Q(k,K);t=sub(ONE,div(ONE,mul(Q(2),sq(aa))));delta=div(t,Q(100*r*r));
  assert(cmp(t,Z)>0&&cmp(t,Q(1,10*r))<0,'t bound');}
 let E=ident(r),v=E.map(x=>x.slice()),pairs=[];
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){pairs.push([i,j]);v.push(scale(plus(E[i],E[j]),aa));}
 return {r,aa,t,delta,E,v,pairs};
}
function controls(r){
 const {aa,t,delta,E,v,pairs}=contacts(r),p=v.length,
 high=add(ONE,delta),ALL=(1n<<BigInt(p))-1n;
 let masks=[];
 if(p<=10){for(let m=0n;m<=ALL;m++)masks.push(m);}
 else{const S=new Set([0n,ALL]);for(let i=0;i<p;i++){S.add(1n<<BigInt(i));S.add(ALL^(1n<<BigInt(i)));}
 let s=123456789n;for(let j=0;j<24;j++){s=(s*2862933555777941757n+3037000493n)&ALL;S.add(s);}
 masks=Array.from(S);}
 let corner=0,rank=0,contactEq=0,dualPos=0,metricChecks=0,missing=0;
 for(let mask of masks){
  const c=v.map((_,i)=>mask&(1n<<BigInt(i))?ONE:high);
  let A=E.map((row,i)=>row.map((_,j)=>i===j?c[i]:Z));
  for(let i=0;i<pairs.length;i++){let [u,w]=pairs[i];A[u][w]=A[w][u]=sub(div(c[r+i],mul(Q(2),sq(aa))),mul(HALF,add(c[u],c[w])));}
  assert(psdRank(A)===r,'SPD');rank++;
  assert(psdRank(E.map((row,i)=>row.map((x,j)=>sub(mul(Q(2),x),A[i][j]))))===r,'operator upper');rank++;
  const S=solve(A,E);
  for(let i=0;i<r;i++)for(let j=0;j<r;j++){let v0=A[i].reduce((s,x,k)=>add(s,mul(x,S[k][j])),Z);assert(eq(v0,E[i][j]),'inverse');metricChecks++;}
  let residue=S.map((row,i)=>row[i]);
  for(let [i,j] of pairs){const l=div(S[i][j],sq(aa));assert(cmp(l,Z)>0,'pair positive');dualPos++;
   residue[i]=sub(residue[i],mul(l,sq(aa)));residue[j]=sub(residue[j],mul(l,sq(aa)));}
  for(let l of residue){assert(cmp(l,Z)>0,'diag positive');dualPos++;}
  for(let i=0;i<p;i++){const val=dot(v[i],A.map(row=>dot(v[i],row)));
   assert(eq(val,c[i]),'contact coordinate identity');const present=!!(mask&(1n<<BigInt(i)));
   assert((cmp(val,ONE)<=0)===present,'missing contact violates exactly');if(!present)missing++;contactEq++;}
  corner++;
 }
 // Actual complete Euclidean navigation graph. Check exact winner-vs-all affine
 // comparisons from each contact query and safe query. Repeated states impose
 // the same constraints; no loser-vs-loser comparisons are used by the policy.
 let sites=[E[0].map(()=>Z)],queries=[sites[0]],centers=[];
 for(let j=0;j<p;j++){
  let c=scale(E[0],Q(100*(j+1))),w=v[j];centers.push(c);
  sites.push(plus(c,scale(w,HALF)),minus(c,scale(w,HALF)));
  queries.push(plus(c,scale(w,div(ONE,dot(w,w)))));
 }
 let geometricPairs=0,extraSlack=0,literalWinner=0;
 for(let j=0;j<queries.length;j++){
  const q=queries[j],w=j===0||j===1?j:2*j-1;
  const d=sites.map(x=>dot(minus(q,x),minus(q,x)));
  for(let k=0;k<sites.length;k++)if(k!==w){
   const g=sub(d[k],d[w]);assert(cmp(g,Z)>0,'literal unique winner');literalWinner++;
   const n=scale(minus(sites[w],sites[k]),div(Q(2),g));
   if(j>0&&k===w+1){assert(n.every((x,i)=>eq(x,v[j-1][i])),'literal pair normal');geometricPairs++;}
   else{assert(cmp(dot(n,n),HALF)<0,'all other normals slack from norm(Q)<2');extraSlack++;}
  }
 }
 return {r,p,aa:aa.join('/'),t:t.join('/'),delta:delta.join('/'),corner,rank,contactEq,dualPos,metricChecks,missing,geometricPairs,extraSlack,literalWinner};
}
function riskControl(){
 const p=3,results=[];
 for(let N=2;N<=8;N++){
  // Exact integer probability mass: every contact has mass 1/(N+1);
  // the safe type has mass (N+1-p)/(N+1).
  let numerator=0n,seq=0,looChecks=0,weightTotal=0n;
  function rec(k,mask,weight){
   if(k===N){
    let unseen=0;
    for(let i=0;i<p;i++)if(!(mask&(1<<i)))unseen++;
    numerator+=weight*BigInt(unseen);weightTotal+=weight;seq++;return;
   }
   for(let i=0;i<=p;i++){let w=i===p?N+1-p:1;if(w>0)rec(k+1,i===p?mask:mask|(1<<i),weight*BigInt(w));}
  }
  rec(0,0,1n);
  let risk=Q(numerator,BigInt(N+1)**BigInt(N+1)),closed=Q(BigInt(p)*BigInt(N)**BigInt(N),BigInt(N+1)**BigInt(N+1));
  assert(eq(risk,closed),'exact risk');assert(weightTotal===BigInt(N+1)**BigInt(N),'mass');
  // Enumerate all N+1 sequences, including zero-mass patterns, and independently
  // count which omitted singleton type would violate the reduced fit.
  const counts=Array(p+1).fill(0);
  function loo(k){if(k===N+1){let bad=counts.slice(0,p).filter(x=>x===1).length;
    assert(bad<=p,'leave-one-out support bound');looChecks++;return;}
    for(let i=0;i<=p;i++){counts[i]++;loo(k+1);counts[i]--;}}
  loo(0);
  results.push({N,seq,looChecks,risk:risk.join('/'),closed:closed.join('/')});
 }
 return results;
}
function run(){const dims=[1,2,3,4,5,6,7,8,9,10,12],cases=dims.map(controls),risk=riskControl();
 const sum=(a,k)=>a.reduce((s,x)=>s+(x[k]||0),0);
 return {cases,risk,stats:{dims,corners:sum(cases,'corner'),rankChecks:sum(cases,'rank'),contacts:sum(cases,'contactEq'),positiveKKT:sum(cases,'dualPos'),inverseChecks:sum(cases,'metricChecks'),missing:sum(cases,'missing'),literalWinners:sum(cases,'literalWinner'),physicalContactNormals:sum(cases,'geometricPairs'),physicalExtraConstraints:sum(cases,'extraSlack'),riskSequences:sum(risk,'seq'),looSequences:sum(risk,'looChecks')}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
