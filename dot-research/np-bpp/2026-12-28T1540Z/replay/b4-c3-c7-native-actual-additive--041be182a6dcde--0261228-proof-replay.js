// Fixed abstract rational approximate-target-isolator controls; no raw.
// Exact BigInt/Bareiss, verify Gram by independent combinatorial formula.
"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function rat(a,b=1n){if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],str=x=>x[0]+"/"+x[1],lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
const dot=(x,y)=>x.reduce((s,a,i)=>add(s,mul(a,y[i])),[0n,1n]);
function solve(A,b){
 const d=b.length,M=A.map((r,i)=>[...r,b[i]]);let prev=1n;
 for(let k=0;k<d-1;k++){const p=M[k][k];if(p===0n)throw Error("nonSPD pivot");
  for(let i=k+1;i<d;i++){for(let j=k+1;j<=d;j++){let t=M[i][j]*p-M[i][k]*M[k][j];if(t%prev)throw Error("Bareiss");M[i][j]=t/prev;}M[i][k]=0n;}prev=p;
 }
 const x=Array.from({length:d},()=>[0n,1n]);
 for(let i=d-1;i>=0;i--){let y=rat(M[i][d]);for(let j=i+1;j<d;j++)y=sub(y,mul(rat(M[i][j]),x[j]));x[i]=div(y,rat(M[i][i]));}
 if(A.some((r,i)=>!eq(dot(r.map(v=>rat(v)),x),rat(b[i]))))throw Error("linear residual");
 return x;
}
function rank(A){
 const B=[];for(const r of A){let v=r.slice();
  for(const w of B){let i=w.findIndex(x=>x!==0n);if(v[i]){let c=v[i],d=w[i];v=v.map((x,j)=>d*x-c*w[j]);let g=v.reduce(gcd,0n);if(g)v=v.map(x=>x/g);}}
  if(v.some(x=>x!==0n)){B.push(v);B.sort((a,b)=>a.findIndex(x=>x!==0n)-b.findIndex(x=>x!==0n));}
 }return B.length;
}
const out=[];
for(const m of [4,8,16]){
 const k=Math.floor(m/2),d=3*m+2,n=d+k+1;
 const u=i=>i,v=i=>m+1+i,w=i=>2*m+2+i;
 const rows=[];for(let i=0;i<=m;i++)rows.push([u(i),v(i)]);
 for(let i=0;i<m;i++)rows.push([w(i),v(i)]);
 for(let i=0;i<m;i++)rows.push([u(i),w(i),v(i+1)]);
 rows.push([u(m)]);
 if(rows.length!==d||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==d)throw Error("rows");
 const A=rows.map(r=>Array.from({length:d},(_,i)=>r.includes(i)?1n:0n));
 if(rank(A)!==d)throw Error("hard rank");
 const extra=[u(m),u(0)];rows.push(extra);
 const den=1n<<BigInt(m),a=Array(d).fill(0n);
 for(let i=0;i<=m;i++){a[u(i)]=1n<<BigInt(i);a[v(i)]=den-a[u(i)];if(i<m)a[w(i)]=a[u(i)];}
 if(rows.some((r,i)=>r.reduce((s,j)=>s+a[j],0n)!==(i===d?den+1n:den)))throw Error("doubling");
 if(rank(rows.map(r=>[1n,...Array.from({length:d},(_,j)=>r.includes(j)?1n:0n)]))!==d+1)throw Error("no exact isolator");
 const G=Array.from({length:n},()=>Array(n).fill(0n)),H=Array.from({length:n},()=>Array(n).fill(0n)),
 M=Array(n).fill(0n);
 M[0]=1n;
 // Brute actual nonzero compatible tuples: one hard row, independent aux bits.
 for(const r of rows)for(let b=0;b<(1<<k);b++){
  const ind=[0,...r.map(j=>1+j)];for(let j=0;j<k;j++)if(b&(1<<j))ind.push(1+d+j);
  const wt=BigInt(ind.length-1);
  for(const i of ind){M[i]++;for(const j of ind){G[i][j]+=wt;H[i][j]++;}}
 }
 // Closed form independent aggregation of degree-two moments, weighted by
 // the number of nonzero coordinates (union of one-coordinate conditions).
 const G2=Array.from({length:n},()=>Array(n).fill(0n)),H2=Array.from({length:n},()=>Array(n).fill(0n)),M2=Array(n).fill(0n);
 M2[0]=1n;
 for(const r of rows){
  const good=i=>i===0||i>d||r.includes(i-1);
  for(let i=0;i<n;i++)if(good(i)){
   const t=i>d?1:0;M2[i]+=1n<<BigInt(k-t);
   for(let j=0;j<n;j++)if(good(j)){
    const t=new Set([i,j].filter(o=>o>d)).size,
      N=1n<<BigInt(k-t);
    H2[i][j]+=N;G2[i][j]+=BigInt(r.length+t)*N+(k>t?BigInt(k-t)*(N/2n):0n);
   }
  }
 }
 if(G.some((r,i)=>r.some((x,j)=>x!==G2[i][j]||H[i][j]!==H2[i][j]))||M.some((x,i)=>x!==M2[i]))throw Error("moment check");
 const e=Array(n).fill(0n);e[0]=1n;
 const z=solve(G,e),p=z.map(x=>div(x,z[0])),opt=div([1n,1n],z[0]),moment=dot(p,M.map(v=>rat(v))),err2=mul(rat(M[0]),opt);
 const objective=p.reduce((s,x,i)=>add(s,mul(x,dot(G[i].map(v=>rat(v)),p))),[0n,1n]);
 if(!eq(objective,opt)||opt[0]<=0n||!eq(p[0],[1n,1n]))throw Error("opt");
 const witness=[rat(1n),...a.map(v=>rat(-v,den)),...Array.from({length:k},()=>rat(0n))];
 const vw=witness.reduce((s,x,i)=>add(s,mul(x,dot(G[i].map(v=>rat(v)),witness))),[0n,1n]),bound=mul(rat(M[0]),vw);
 if(lt(vw,opt))throw Error("witness better");
 const expected=rat(BigInt(k+4)*(1n<<BigInt(k)),2n*den*den);
 if(!eq(vw,expected))throw Error("witness variance");
 const cert=lt(err2,[1n,4n]),wcert=lt(bound,[1n,4n]);
 // Nonnegative squared moment on the actual support, including additive
 // Hamming cost buckets. Exact coefficient floor under variance < 1.
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const L=p.reduce((s,x)=>lcm(s,x[1]),1n),q=p.map(x=>x[0]*(L/x[1]));
 const sq=L*L, buckets=Array(d+k+1).fill(0n);buckets[0]=sq;
 let outside=0n,weighted=0n;
 for(const r of rows)for(let b=0;b<(1<<k);b++){
  let a=q[0],wt=r.length;for(const i of r)a+=q[1+i];
  for(let j=0;j<k;j++)if(b&(1<<j)){a+=q[1+d+j];wt++;}
  const a2=a*a;outside+=a2;weighted+=BigInt(wt)*a2;buckets[wt]+=a2;
 }
 const E=rat(sq+outside,sq),score=sub(E,opt),floorCount=E[0]/E[1],squareCert=lt(opt,[1n,1n]);
 if(!eq(rat(weighted,sq),opt)||!eq(rat(outside,sq),sub(E,[1n,1n])))throw Error("squared moment");
 if(squareCert&&(floorCount!==1n||buckets.some((v,i)=>v/sq!==BigInt(i===0?1:0))))throw Error("square floor");
 if(cert&&!lt(mul(sub(moment,[1n,1n]),sub(moment,[1n,1n])),[1n,4n]))throw Error("count rounding");
 if(m===16&&!wcert)throw Error("strict approximate cert");
 // Unweighted all-support Gram: absent zero mode is an exact-NO control.
 const zh=solve(H,e),enomin=div([1n,1n],zh[0]);
 const targetH=H.map(r=>r.slice());targetH[0][0]++;
 const zt=solve(targetH,e),etarget=div([1n,1n],zt[0]);
 if(!eq(etarget,add(enomin,[1n,1n]))||!lt(enomin,[1n,1n]))throw Error("all Gram");
 out.push({m,k,hardDimension:d,featureRank:n,nonzeroSupport:(rows.length*(1<<k)),totalTuples:String(M[0]),
 noExactDegree1:true,witnessVariance:str(vw),witnessMVariance:str(bound),witnessRounds:wcert,
 optimumVariance:str(opt),optMVariance:str(err2),countMoment:str(moment),roundsExactCount:cert,
 count:cert?1:null,squaredMoment:str(E),squaredFloorCert:squareCert,squaredFloorCount:squareCert?Number(floorCount):null,squaredScore:str(score),squaredCostBuckets:buckets.length,squaredSuccessProbability:str(div([1n,1n],E)),unweightedNoTargetGramMin:str(enomin),unweightedWithTargetGramMin:str(etarget)});
}
console.log(JSON.stringify(out,null,2));