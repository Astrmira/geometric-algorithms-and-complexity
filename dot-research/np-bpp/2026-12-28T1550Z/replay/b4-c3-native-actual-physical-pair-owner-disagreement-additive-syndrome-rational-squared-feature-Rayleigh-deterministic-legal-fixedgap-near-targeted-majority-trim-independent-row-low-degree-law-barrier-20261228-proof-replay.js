// Predeclared synthetic proper cubic row inventories; no raw input.
// Exact owner syndrome moment Gram, rational Rayleigh witness and legal trim.
"use strict";
const mod=x=>((x%3)+3)%3;
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function rat(a,b=1n){if(b<0n){a=-a;b=-b;}if(b===0n)throw Error("den");let g=gcd(a,b);return [a/g,b/g];}
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),str=x=>x[0]+"/"+x[1],lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
function negDirection(A){
 let n=A.length,Q=A.map(r=>r.map(x=>rat(x))),B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>rat(i===j?1n:0n)));
 while(Q.length){
  let j=Q.findIndex((r,i)=>r[i][0]<0n);if(j>=0)return B[j];
  j=Q.findIndex((r,i)=>r[i][0]>0n);
  if(j<0){for(let i=0;i<Q.length;i++)for(let k=i+1;k<Q.length;k++)if(Q[i][k][0])return B[i].map((x,l)=>Q[i][k][0]>0n?sub(x,B[k][l]):add(x,B[k][l]));return null;}
  if(j){[Q[0],Q[j]]=[Q[j],Q[0]];for(const r of Q)[r[0],r[j]]=[r[j],r[0]];[B[0],B[j]]=[B[j],B[0]];}
  const P=Q[0][0],a=Q[0].map(x=>div(x,P));
  B=B.slice(1).map((v,i)=>v.map((x,k)=>sub(x,mul(a[i+1],B[0][k]))));
  Q=Q.slice(1).map((r,i)=>r.slice(1).map((x,k)=>sub(x,mul(a[i+1],Q[0][k+1]))));
 }
 return null;
}
const out=[];
for(const [n,offs] of [[6,[0,1,2]],[6,[0,1,3]],[9,[0,1,5]]]){
 const rows=Array.from({length:n},(_,i)=>offs.map(x=>(x+i)%n).sort((a,b)=>a-b));
 if(new Set(rows.map(r=>r.join(","))).size!==n||rows.some(r=>new Set(r).size!==3))throw Error("proper");
 const owners=Array.from({length:n},(_,v)=>rows.flatMap((r,i)=>r.includes(v)?[i]:[]));
 if(owners.some(a=>a.length!==3))throw Error("cubic");
 const coords=owners.flatMap((a,v)=>[[v,a[0],a[1]],[v,a[0],a[2]],[v,a[1],a[2]]]),d=coords.length,f=1+2*d;
 const c=rows.map((r,i)=>r.map(v=>coords.map(([w,a,b])=>v!==w?0:i===a?1:i===b?2:0)));
 const legal=x=>{let W=x.reduce((a,b)=>a+b,0);let D=rows.reduce((a,r)=>a+(r.reduce((s,i)=>s+x[i],0)%2===0?1:0),0);
  if(W>n/3)throw Error("weight");return {W,D};};
 let exact=0,minD=n;
 for(let b=0;b<(1<<n);b++){let x=Array.from({length:n},(_,i)=>(b>>i)&1);if(x.reduce((a,b)=>a+b,0)>n/3)continue;
  const l=legal(x);minD=Math.min(minD,l.D);if(rows.every(r=>r.reduce((a,i)=>a+x[i],0)===1))exact++;}
 const compatible=(i,s,t,path)=>{
  if(!path)return true;const a=rows[i-1],b=rows[i];return a.filter(v=>b.includes(v)).every(v=>(a[s]===v)===(b[t]===v));
 };
 for(const path of [false,true]){
  const tuples=[],H=Array.from({length:f},()=>Array(f).fill(0n)),G=Array.from({length:f},()=>Array(f).fill(0n));
  let zeros=0,maxDiff=-1,mixmax=0,wtmin=2*n,Dmin=n;
  function rec(i,states,sy){
   if(i===n){
    const selected=states.map((s,j)=>rows[j][s]),bits=owners.map((a,v)=>a.map(j=>Number(selected[j]===v)));
    let M=0;const x=bits.map(v=>{let s=v.reduce((a,b)=>a+b,0);if(s===1||s===2)M++;return s>=2?1:0;});
    const y=x.slice(),potential=z=>rows.reduce((a,r)=>{const j=r.reduce((s,i)=>s+z[i],0);return a+(j===0||j===2?1:j===3?2:0);},0);
    if(potential(y)>M)throw Error("initial owner potential");
    let W=x.reduce((a,b)=>a+b,0);for(let j=0;j<n&&W>n/3;j++)if(x[j]){x[j]=0;W--;}
    const loose=legal(x);
    let Wy=y.reduce((a,b)=>a+b,0),steps=0;
    while(Wy>n/3){const r=rows.find(r=>r.reduce((s,i)=>s+y[i],0)>=2);if(!r)throw Error("overfull");
      const old=potential(y),v=r.find(i=>y[i]);y[v]=0;Wy--;steps++;if(potential(y)>old+1)throw Error("potential");
    }
    const l=legal(y),wt=sy.filter(Boolean).length;
    if(wt!==2*M||loose.D>wt||3*l.D>2*wt||3*steps>M||Wy!==l.W||W!==loose.W)throw Error("majority trim");
    if(wt===0){zeros++;if(l.D!==0)throw Error("exact");}
    maxDiff=Math.max(maxDiff,l.D-wt);mixmax=Math.max(mixmax,M);wtmin=Math.min(wtmin,wt);Dmin=Math.min(Dmin,l.D);
    const ind=[0];for(let j=0;j<d;j++)if(sy[j])ind.push(1+2*j+sy[j]-1);
    for(const a of ind)for(const b of ind){H[a][b]++;G[a][b]+=BigInt(wt);}
    tuples.push({states:states.slice(),wt,D:l.D,Dloose:loose.D,W:l.W,ind});
    return;
   }
   for(let s=0;s<3;s++)if(i===0||compatible(i,states[i-1],s,path))rec(i+1,[...states,s],sy.map((x,j)=>mod(x+c[i][s][j])));
  }rec(0,[],Array(d).fill(0));
  if(zeros!==exact)throw Error("target tuple count");
  // Independent count-message oracle for every queried set of up to 3 syndrome coordinates.
  const cache=new Map();
  function count(J,a){
   const k=J.join(",");
   if(!cache.has(k)){
    const L=3**J.length,enc=v=>v.reduce((a,x,i)=>a+x*3**i,0),dec=v=>J.map((_,i)=>Math.floor(v/3**i)%3);
    const plus=Array.from({length:L},(_,x)=>Array.from({length:L},(_,y)=>{let a=dec(x),b=dec(y);return enc(a.map((v,i)=>mod(v+b[i])));}));
    let D=[];
    for(let i=0;i<n;i++){
     let next=Array.from({length:3},()=>Array(L).fill(0));
     for(let s=0;s<3;s++){
      let shift=enc(J.map(j=>c[i][s][j]));
      if(i===0){next[s][shift]=1;continue;}
      for(let t=0;t<3;t++)if(compatible(i,t,s,path))for(let r=0;r<L;r++)next[s][plus[r][shift]]+=D[t][r];
     }D=next;
    }
    cache.set(k,D.reduce((a,b)=>a.map((x,i)=>x+b[i]),Array(L).fill(0)));
   }
   return BigInt(cache.get(k)[a.reduce((s,x,i)=>s+x*3**i,0)]);
  }
  const feature=j=>j===0?[]:[[Math.floor((j-1)/2),1+(j-1)%2]];
  for(let i=0;i<f;i++)for(let j=i;j<f;j++){
   const m=new Map();let bad=false;
   for(const [k,a] of [...feature(i),...feature(j)]){if(m.has(k)&&m.get(k)!==a)bad=true;m.set(k,a);}
   let x=0n,y=0n;
   if(!bad){const J=[...m.keys()].sort((a,b)=>a-b),A=J.map(k=>m.get(k));x=count(J,A);
    for(let k=0;k<d;k++)if(m.has(k))y+=x;else{
     const Q=[...J,k].sort((a,b)=>a-b);for(let b=1;b<=2;b++)y+=count(Q,Q.map(j=>j===k?b:m.get(j)));
    }
   }
   if(x!==H[i][j]||y!==G[i][j])throw Error("Gram moment mismatch");
  }
  // Exact squared-law conditional expectation (literal tuple weights here).
  function ce(weight){
   let a=tuples.map(t=>[t,weight(t)]);
   const sum=xs=>xs.reduce((p,[t,w])=>[p[0]+BigInt(t.wt)*w,p[1]+w],[0n,0n]);
   let [c,e]=sum(a);if(!e)return null;const initial=rat(c,e);
   for(let i=0;i<n;i++){
    let best=null,bestR=null;
    for(let s=0;s<3;s++){const z=a.filter(([t])=>t.states[i]===s),[v,w]=sum(z);if(w){const r=rat(v,w);if(!best||lt(r,bestR)){best=z;bestR=r;}}}
    if(!best)throw Error("CE empty");a=best;
   }
   if(a.length!==1||lt(initial,rat(BigInt(a[0][0].wt))))throw Error("CE ratio");
   return {mean:str(initial),wt:a[0][0].wt,D:a[0][0].D,arbitraryTrimD:a[0][0].Dloose,W:a[0][0].W};
  }
  const uniform=ce(()=>1n),fixed=ce(t=>BigInt((2*n+1-t.wt)**2));
  if(lt(rat(...uniform.mean.split("/").map(BigInt)),rat(...fixed.mean.split("/").map(BigInt))))throw Error("fixed tilt");
  const Q=G.map((r,i)=>r.map((v,j)=>3n*v-BigInt(n)*H[i][j])),p=negDirection(Q);
  let ray=null;
  if(p){const L=p.reduce((a,b)=>a/gcd(a,b[1])*b[1],1n),pp=p.map(x=>x[0]*(L/x[1]));
   const norm=(A)=>pp.reduce((s,x,i)=>s+x*pp.reduce((t,y,j)=>t+A[i][j]*y,0n),0n);
   if(norm(Q)>=0n||norm(H)<=0n)throw Error("negative cert");
   ray=ce(t=>t.ind.reduce((s,j)=>s+pp[j],0n)**2n);
   if(!lt(rat(...ray.mean.split("/").map(BigInt)),rat(BigInt(n),3n)))throw Error("Rayleigh threshold");
  }
  out.push({n,offsets:offs,model:path?"adjacent_owner_equal_path":"independent_rows",actualExactWords:exact,actualLegalDmin:minD,
   compatibleTuples:tuples.length,zeroSyndromeTuples:zeros,minWt:wtmin,minMajorityTrimD:Dmin,maxDMinusWt:maxDiff,maxMixed:mixmax,
   jointCountTables:cache.size,uniform,fixedDegree1Tilt:fixed,rayleighThreshold:n+"/3",negativeDirection:!!p,rayleighWitness:ray});
 }
}
console.log(JSON.stringify(out,null,2));