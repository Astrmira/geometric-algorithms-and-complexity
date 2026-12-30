// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];
function* comb(n,k,a=[],lo=0){if(k===0){yield a;return}for(let i=lo;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const bsg=x=>x>0n?1:x<0n?-1:0;
function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>j!==k)))}return s}
const subI=(p,q)=>p.map((x,i)=>x-q[i]),sqI=p=>p.reduce((s,x)=>s+x*x,0n);
function d4(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>subI(P[i],a)))}
function d5(P,I){let a=P[I[0]];return det(I.slice(1).map(i=>{let z=subI(P[i],a);return [...z,sqI(z)]}))}
const mask=I=>I.slice().sort((a,b)=>a-b).join(',');
function normKey(I){let J=I.slice().sort((a,b)=>a-b),inversions=0;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)if(I[i]>I[j])inversions++;return [mask(J),inversions%2?-1:1]}
function cacheSign(P,k,fn){let d=new Map();for(let I of comb(P.length,k)){let s=bsg(fn(P,I));if(!s)throw Error('general position determinant zero '+I);d.set(mask(I),s)}
return {d,get(I){let [key,m]=normKey(I);return m*d.get(key)}}}

const scale=10n**650n,zero=Z,ee=R(1,10n**10n);
function assert(x,m){if(!x)throw Error(m)}
function gen(spec,salt){
 let h=BigInt(salt),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n};
 let P=[],original=[],groups=[],checks=0;
 for(let {uv,R0,z0,plane} of spec){
  let rad=R(R0),G=[];
  function map(u,v){let rho=add(mul(u,u),mul(v,v)),q=mul(R(4),mul(rad,rad)),dn=add(q,rho);return [div(mul(q,u),dn),div(mul(q,v),dn),div(mul(mul(T,rad),rho),dn)]}
  for(let i=0;i<uv.length;i++){
    let u=R(uv[i][0]),v=R(uv[i][1]),old=plane?[u,v,R(z0)]:map(u,v);if(!plane)old[2]=add(old[2],R(z0));
    let [X,Y,W]=map(add(u,mul(ee,R(rand()))),add(v,mul(ee,R(rand())))),a=R(1,10n**BigInt(35+60*i));
    X=mul(sub(O,a),X);Y=mul(sub(O,a),Y);W=add(mul(sub(O,a),W),mul(a,rad));W=add(W,R(z0));
    let p=[X,Y,W].map(x=>x[0]*scale/x[1]+rand());for(let k=0;k<3;k++){let d=sub(R(p[k],scale),old[k]);if(sg(d)<0)d=neg(d);assert(cmp(d,R(1,10000))<0,'large perturb');checks++}
    G.push(P.length);P.push(p);original.push(old);
  }groups.push(G)
 }
 return {P,groups,checks}
}
function validate(spec,label,salt){
 let {P,groups,checks}=gen(spec,salt),n=P.length,A=cacheSign(P,4,d4),B=cacheSign(P,5,d5),aff=I=>A.get(I),lift=I=>B.get(I),hullTests=0,powerTests=0;
 const L=Array.from({length:n},(_,i)=>i);
 function hull(G){if(G.length<=3)return G.length===3?[G]:[];let fs=[];for(let C of comb(G.length,3)){let J=C.map(k=>G[k]),ss=G.filter(k=>!J.includes(k)).map(k=>aff([...J,k]));hullTests+=ss.length;if(ss.every(s=>s===ss[0]))fs.push(J)}return fs}
 function dt(G){let ts=[];for(let C of comb(G.length,4)){let J=C.map(k=>G[k]),s=aff(J),ok=true;for(let k of G)if(!J.includes(k)){powerTests++;if(lift([...J,k])*s<0){ok=false;break}}if(ok)ts.push(J)}return ts}
 const edges=ts=>{let S=new Set;for(let J of ts)for(let c of comb(J.length,2))S.add(mask(c.map(i=>J[i])));return S},union=(a,b)=>{for(let e of b)a.add(e)};
 let subgroupResults=[],subCatalog=new Map;
 for(let G of groups){
  let g=G.length,sets=0,totalStarTets=0,fullByR=Array.from({length:g-1},()=>new Set),hullByR=Array.from({length:g-1},()=>new Set),setsSmall=0;
  for(let s=2;s<=g;s++)for(let c of comb(g,s)){
   let W=c.map(k=>G[k]),f=hull(W),t=dt(W),hE=s>=3?edges(f):new Set([mask(W)]),dE=s>=4?edges(t):new Set([...comb(s,2)].map(z=>mask(z.map(i=>W[i])))),apex=W[0];
   if(s>=4){let want=f.filter(F=>!F.includes(apex)).map(F=>mask([apex,...F])).sort();assert(JSON.stringify(want)===JSON.stringify(t.map(mask).sort()),'not star');assert(new Set(f.flat()).size===s&&hE.size===3*s-6,'convex');sets++;totalStarTets+=t.length;}else setsSmall++;
   assert(dE.size<=4*s,'dense subgroup');subCatalog.set(mask(W),{hE,dE});
   union(fullByR[g-s],dE);union(hullByR[g-s],hE);
  }
  let results=[];for(let r=0;r<=g-2;r++){
    if(r){union(fullByR[r],fullByR[r-1]);union(hullByR[r],hullByR[r-1])}
    let early=G.slice(0,r+1);assert([...fullByR[r]].every(e=>hullByR[r].has(e)||e.split(',').map(Number).some(i=>early.includes(i))),'shallow hull/early apex');
    assert(fullByR[r].size<=10*(r+1)*g,'density');
    results.push({r,pairUnion:fullByR[r].size,hullUnion:hullByR[r].size});
  }
  subgroupResults.push({g,sets,setsSmall,totalStarTets,results});
 }
 let sampleResults=[],tracePower=0; // actual subsets of two groups with variable cardinality
 for(let k=6;k<=n;k++)for(let seed=0;seed<5;seed++){
  let W=L.slice().sort((a,b)=>((a*97+seed*53)%109)-((b*97+seed*53)%109)).slice(0,k).sort((a,b)=>a-b);
  // deterministic alternative labels: cyclic window so groups may disappear
  if(seed>1)W=Array.from({length:k},(_,i)=>(i+seed*3)%n).sort((a,b)=>a-b);
  if(sampleResults.some(r=>mask(r.W)===mask(W)))continue;
  let facets=new Set,pairs=new Set,triples=new Set,actualTets=dt(W),actualPairs=edges(actualTets);
  for(let c of comb(k,4)){let J=c.map(i=>W[i]),s=aff(J),inside=[];for(let z of W)if(!J.includes(z)){tracePower++;if(lift([...J,z])*s<0)inside.push(z)}
    if(!inside.length)facets.add(mask(J));
    for(let r of [2,3])if(inside.length<=r&&r-inside.length<=4)for(let T of comb(4,r-inside.length))(r===2?pairs:triples).add(mask([...inside,...T.map(i=>J[i])]))
  }
  assert(pairs.size===actualPairs.size&&[...pairs].every(e=>actualPairs.has(e)),'pairs disagree');
  let high=new Set;for(let G of groups){let J=G.filter(i=>W.includes(i));if(J.length>=2){let sub=subCatalog.get(mask(J));assert(sub,'substock catalog missing');for(let e of pairs)if(e.split(',').map(Number).every(v=>J.includes(v))){assert(sub.dE.has(e),'high pair absent subgroup');high.add(e)}}}
  assert(high.size<=4*k,'high bound');
  let m=[0,0,0,0],strong=0,core=new Set,used=new Set;for(let c of comb(k,2)){let R=c.map(i=>W[i]);if(pairs.has(mask(R)))continue;let U=W.filter(i=>!R.includes(i)&&triples.has(mask([...R,i])));assert(U.length<=3,'u>3');m[U.length]++;
   if(U.length===3){strong++;for(let p of R){let J=[...U,p],F=mask(J);assert(facets.has(F)&&!used.has(F),'core tetra');used.add(F);for(let t of comb(4,3))core.add(mask(t.map(i=>J[i])))}}
  }
  for(let e of core){let J=e.split(',').map(Number);assert([...comb(3,2)].some(t=>high.has(mask(t.map(i=>J[i])))),'all-low core')}
  let h=new Set(hull(W).flat()).size;assert(triples.size===(k-2)**2+k-h+m[3]-m[1]-2*m[0]&&strong<=6*high.size,'strong or identity');
  sampleResults.push({W,n:k,h,pairs:pairs.size,b3:triples.size,m,strong,high:high.size,coreTriangles:core.size})
 }
 return {label,salt,n,checks,affine:A.d.size,sphere:B.d.size,hullTests,powerTests,tracePower,subgroupResults,sampleResults,scale:String(scale),P:P.map(p=>p.map(String))}
}
let pent=[[0,0],[2,0],[3,1],[1,3],[-1,1],[1,1],[2,1],[0,2]],grid=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2]];
let outputs=[
 validate([{uv:pent,R0:100000000,z0:0,plane:true},{uv:grid.slice(0,6),R0:3,z0:7,plane:false}], 'plane8-sphere6',9),
 validate([{uv:grid,R0:2,z0:0,plane:false},{uv:pent.slice(0,7),R0:4,z0:8,plane:false}], 'sphere7-sphere7',10)
];console.log(JSON.stringify(outputs,null,2));
