"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};

const result={starBanks:[],cubeBank:{},lineBanks:[],physicalPowers:0,supportRecoveryChecks:0,finiteIntersectionChecks:0,tupleConflictChecks:0,lineCapChecks:0};
const cross=(u,v)=>[sub(mul(u[1],v[2]),mul(u[2],v[1])),sub(mul(u[2],v[0]),mul(u[0],v[2])),sub(mul(u[0],v[1]),mul(u[1],v[0]))],
 nz=v=>v.some(x=>cmp(x,zero)!==0), det3=(a,b,c)=>dot(a,cross(b,c));
function solve(A,b){
 let S=A.map((r,i)=>[...r,b[i]]),n=b.length;
 for(let col=0;col<n;col++){
  let k=S.findIndex((r,j)=>j>=col&&cmp(r[col],zero)!==0);if(k<0)return null;
  [S[k],S[col]]=[S[col],S[k]];const p=S[col][col];S[col]=S[col].map(x=>div(x,p));
  for(let i=0;i<n;i++)if(i!==col){const f=S[i][col];S[i]=S[i].map((x,j)=>sub(x,mul(f,S[col][j])))}
 } return S.map(r=>r[n])
}
function sphere4(pts){
 const p=pts[0],A=pts.slice(1).map(q=>scale(minus(q,p),two)),b=pts.slice(1).map(q=>sub(norm(q),norm(p))),
 c=solve(A,b);return c?{c,R2:norm(minus(p,c))}:null
}
function power(r,p){return sub(r.R2,norm(minus(p,r.c)))}
function circ3(pts){const p=pts[0],v=minus(pts[1],p),w=minus(pts[2],p),n=cross(v,w),A=[scale(v,two),scale(w,two),n],b=[sub(norm(pts[1]),norm(p)),sub(norm(pts[2]),norm(p)),dot(n,p)],c=solve(A,b);return c?{c,n,R2:norm(minus(p,c))}:null}
const zero3=[zero,zero,zero];
function star(M,zheight,circle){
 const apex=[q(5,7),q(-3,11),q(2,13)],centers=[],rows=[],stock=[apex],owner=[-1];
 for(let i=0;i<M;i++){
  const t=q(2*i-(M-1),8*M),den=add(one,sq(t)),cx=div(sub(one,sq(t)),den),cy=div(mul(two,t),den);
  centers.push([cx,cy,q(zheight)])
 }
 let gap=one;for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)gap=min(gap,sub(norm(centers[i]),dot(centers[i],centers[j])));
 const eps=div(gap,q(256));
 for(let i=0;i<M;i++){
  const c=centers[i],R=norm(c),e=[neg(c[1]),c[0],zero],v=cross(c,e),priv=[];
  for(const [s,t] of (circle?[[0,0],[1,0],[-1,0],[2,0],[-2,0]]:[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1]])){
   const d=plus(c,plus(scale(e,mul(q(s),eps)),scale(v,mul(q(t),eps)))),
       p=scale(d,div(mul(two,dot(c,d)),norm(d)));
   assert(cmp(norm(p),mul(two,dot(c,p)))===0,"true sphere point");
   const global=plus(apex,p);priv.push(global);stock.push(global);owner.push(i)
  }
  const r={c:plus(apex,c),R2:R,priv};
  if(circle){
   const cc=circ3(priv.slice(0,3));assert(cc&&label(cc.c)===label(r.c)&&cmp(cc.R2,R)===0,"recover circle from private tuple");
   for(const p of priv)assert(cmp(dot(cc.n,minus(p,cc.c)),zero)===0,"circle plane");
  }else{
   const ss=sphere4(priv.slice(0,4));assert(ss&&label(ss.c)===label(r.c)&&cmp(ss.R2,R)===0,"recover sphere from private tuple")
  } result.supportRecoveryChecks++;rows.push(r)
 }
 assert(new Set(stock.map(label)).size===stock.length,"distinct physical contacts");
 for(let i=0;i<M;i++)for(let k=0;k<stock.length;k++){
  const pw=power(rows[i],stock[k]),expected=k===0||owner[k]===i;
  assert(cmp(pw,zero)===(expected?0:-1),"exact empty physical sphere");result.physicalPowers++;
 }
 // All center triples distinct and noncollinear since they lie on one horizontal circle.
 for(let a=0;a<M;a++)for(let b=a+1;b<M;b++)for(let c=b+1;c<M;c++){
  assert(nz(cross(minus(centers[b],centers[a]),minus(centers[c],centers[a]))),"center line cap");result.lineCapChecks++
 }
 if(!circle){
  // Three reconstructed supports, two independent radical planes x=y=0 in translated chart.
  const C0=centers[0],C1=centers[1],C2=centers[2],w=cross(minus(C1,C0),minus(C2,C0));
  assert(nz(w)&&cmp(w[0],zero)===0&&cmp(w[1],zero)===0,"two independent radical planes");
  for(const zz of [0,2*zheight]){
   const p=plus(apex,[zero,zero,q(zz)]);for(const r of rows.slice(0,3))assert(cmp(power(r,p),zero)===0,"one of at most two exact candidate positions")
  } if(zheight)assert(!stock.some(p=>label(p)===label(plus(apex,[zero,zero,q(2*zheight)]))),"second candidate not stock");
  result.finiteIntersectionChecks++;
 }else{
  const C0=centers[0],C1=centers[1];assert(nz(minus(C0,C1)),"distinct circles");
  // In their common xy plane, subtraction gives one nonzero line and one circle => at most two.
  assert(cmp(sub(C0[2],C1[2]),zero)===0,"common circle plane");
  for(const r of rows.slice(0,2))assert(cmp(power(r,apex),zero)===0,"actual common point");
  result.finiteIntersectionChecks++
 }
 result.starBanks.push({M,N:stock.length,contactsPerRow:circle?6:7,pairCodegree:1,support:circle?"circle":"sphere",possibleRootPositions:circle?2:zheight?2:1,centerHeight:zheight});
}
for(const M of [3,8,16,32]){star(M,0,false);star(M,1,false)}for(const M of [3,9,17])star(M,0,true);
// Cubic lattice: all 8 vertices of each cube on its exact empty sphere.
const stock=[];for(let x=0;x<5;x++)for(let y=0;y<5;y++)for(let z=0;z<5;z++)stock.push([q(x),q(y),q(z)]);
const rows=[];
const occ=Array.from({length:stock.length},()=>[]),pairs=new Map();
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){
 const r={c:[q(2*x+1,2),q(2*y+1,2),q(2*z+1,2)],R2:q(3,4),hits:[]},i=rows.length;
 for(let j=0;j<stock.length;j++){const a=power(r,stock[j]);assert(cmp(a,zero)<=0,"cube empty");result.physicalPowers++;if(cmp(a,zero)===0){r.hits.push(j);occ[j].push(i)}}
 assert(r.hits.length===8,"cube contacts");rows.push(r);
 for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){const k=r.hits[a]+":"+r.hits[b];pairs.set(k,(pairs.get(k)||0)+1)}
}
const lambda=Math.max(...pairs.values());assert(lambda===4,"bounded cube codegree");
function choose4(ids){
 for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)for(let c=b+1;c<ids.length;c++)for(let d=c+1;d<ids.length;d++){
  const v=[ids[a],ids[b],ids[c],ids[d]],p=stock[v[0]];
  if(cmp(det3(...v.slice(1).map(j=>minus(stock[j],p))),zero)!==0)return v
 } return null
}
for(let p=0;p<stock.length;p++){
 const J=occ[p],tuples=J.map(i=>choose4(rows[i].hits.filter(j=>j!==p)));assert(tuples.every(Boolean),"every cube deleting p remains full");
 for(let a=0;a<tuples.length;a++){const t=tuples[a],s=sphere4(t.map(j=>stock[j]));assert(s&&label(s.c)===label(rows[J[a]].c),"exact cube support from others");result.supportRecoveryChecks++;
  let degree=0;for(let b=0;b<tuples.length;b++)if(a!==b&&t.some(j=>tuples[b].includes(j)))degree++;
  assert(degree<=4*(lambda-1),"true tuple conflict cap");result.tupleConflictChecks++;
 }
 for(let a=0;a<J.length;a++)for(let b=a+1;b<J.length;b++){
  const A=rows[J[a]].c,B=rows[J[b]].c,v=minus(B,A),cnt=J.filter(i=>!nz(cross(v,minus(rows[i].c,A)))).length;
  assert(cnt<=2*lambda,"actual center line");result.lineCapChecks++;
 }
}
// Deterministic seed subset and actual recovery from its known cube supports.
let seed=0x12345678;
const seeded=stock.map(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%10<7});
const known=rows.map(r=>choose4(r.hits.filter(j=>seeded[j]))),knownCount=known.filter(Boolean).length;
let recovered=0;
for(let p=0;p<stock.length;p++)if(!seeded[p]){
 const J=occ[p].filter(i=>known[i]);let good=false;
 for(let a=0;a<J.length&&!good;a++)for(let b=a+1;b<J.length&&!good;b++)for(let c=b+1;c<J.length&&!good;c++){
  const A=rows[J[a]].c,B=rows[J[b]].c,C=rows[J[c]].c;
  if(nz(cross(minus(B,A),minus(C,A)))){assert([J[a],J[b],J[c]].every(i=>cmp(power(rows[i],stock[p]),zero)===0),"finite true recovered intersection");good=true;recovered++;result.finiteIntersectionChecks++}
 }
}
result.cubeBank={N:stock.length,M:rows.length,pairCodegree:lambda,seedCount:seeded.filter(Boolean).length,knownSpheres:knownCount,recoveredNonseed:recovered};
// Common line: all middle contacts force common extreme contacts. Repetitions count.
for(const ts of [[-2,0,3],[-4,-4,1,1,7,7],[-3,-3,4,4]]){
 const P=[[zero,zero,zero],[zero,q(2),zero],[zero,one,one],[zero,one,q(-1)],[zero,q(-1),zero]],R=ts.map(t=>{const c=[q(t),one,zero];return {c,R2:norm(c)}});
 for(const r of R)for(let j=0;j<P.length;j++){assert(cmp(power(r,P[j]),zero)===(j<4?0:-1),"common-circle exact empty");result.physicalPowers++}
 const lambda=ts.length;assert(R.every(r=>cmp(power(r,P[0]),zero)===0&&cmp(power(r,P[1]),zero)===0),"all share actual pair");
 result.lineBanks.push({indexedRows:ts.length,distinctCenters:new Set(ts).size,pairCodegree:lambda});
}
// Nonempty countercontrol: middle has q contact, one extreme includes q strictly.
const P=[one,one,zero],powers=[-1,0,1].map(t=>{const c=[q(t),one,zero];return power({c,R2:norm(c)},P)});
assert(cmp(powers[0],zero)<0&&cmp(powers[1],zero)===0&&cmp(powers[2],zero)>0,"emptiness necessary");result.physicalPowers+=3;
console.log(JSON.stringify(result,null,2));