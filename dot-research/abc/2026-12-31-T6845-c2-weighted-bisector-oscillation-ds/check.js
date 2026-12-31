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

const result={banks:[],physicalSigns:0,bisectorChecks:0,exclusiveSignChecks:0,pairRunChecks:0,wordCompressionChecks:0,centerLineChecks:0,sampleBanks:[],sampleMasks:0,deletionChecks:0};
function power(r,p){return sub(r.R2,norm(minus(p,r.c)))}
const signs=a=>a.filter(x=>x!==0),runs=a=>a.reduce((n,x,j)=>n+(j===0||x!==a[j-1]?1:0),0),changes=a=>Math.max(0,runs(a)-1);
function wordFor(H,T){
 const word=[],nonempty=[];
 for(const hh of H){const a=hh.filter(x=>T.has(x));if(a.length){nonempty.push(a);word.push(...a)}}
 const compressed=word.filter((p,i)=>i===0||p!==word[i-1]),
  L=nonempty.reduce((s,a)=>s+a.length-1,0);
 assert(compressed.length>=L&&compressed.length===runs(word),"word compression cost");result.wordCompressionChecks++;
 return {word,compressed,L}
}
function bank(name,P,R,sCap=null){
 const H=[],degrees=Array(P.length).fill(0),co=new Map();
 for(const r of R){const hh=[];for(let i=0;i<P.length;i++){const g=power(r,P[i]);assert(cmp(g,zero)!==0,"strict true signs");if(cmp(g,zero)>0){hh.push(i);degrees[i]++}result.physicalSigns++}
  H.push(hh);assert(hh.length>=2,"rich actual row");
  for(let a=0;a<hh.length;a++)for(let b=a+1;b<hh.length;b++){let k=hh[a]+":"+hh[b];co.set(k,(co.get(k)||0)+1)}
 }
 const lambda=Math.max(...co.values()),pairs=[],all=new Set(P.map((_,i)=>i)),ww=wordFor(H,all);
 for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){
  const ex=[],ss=[];let both=0;
  for(let i=0;i<R.length;i++){
   const r=R[i],D=sub(power(r,P[a]),power(r,P[b])),v=sub(mul(two,dot(r.c,minus(P[a],P[b]))),sub(norm(P[a]),norm(P[b])));
   assert(cmp(D,v)===0,"true sphere bisector cancellation");result.bisectorChecks++;
   ss.push(cmp(v,zero));const A=H[i].includes(a),B=H[i].includes(b);if(A&&B)both++;
   if(A!==B){const expected=A?1:-1;assert(cmp(v,zero)===expected,"exclusive true sign");ex.push(expected);result.exclusiveSignChecks++}
  }
  const alternations=changes(ex),run=rw=>runs(rw.filter(x=>x===a||x===b));
  assert(both<=lambda&&alternations<=changes(signs(ss)),"cohits and sign changes");
  assert(run(ww.compressed)<=run(ww.word)&&run(ww.word)<=runs(ex)+4*both,"pair run accounting");result.pairRunChecks++;
  if(sCap!==null)assert(alternations<=sCap,"trajectory bound");
  pairs.push({a,b,alternations,both});
 }
 const k=Math.min(...H.map(h=>h.length)),K=Math.max(...H.map(h=>h.length));
 const stat={name,N:P.length,M:R.length,minRow:k,maxRow:K,lambda,maxExclusiveAlternations:Math.max(...pairs.map(p=>p.alternations)),wordLength:ww.compressed.length};
 result.banks.push(stat);return {P,R,H,pairs,degrees,lambda,k,K,stat}
}
for(const repeat of [1,2,3])for(const k of [3,4,7]){
 const M=9,N=M*(k-1)+1,P=Array.from({length:N},(_,i)=>[q(i),zero,zero]),R=[];
 for(let i=0;i<M;i++)for(let r=0;r<repeat;r++){
  const c=[q(2*i*(k-1)+k-1,2),zero,zero],rad=add(q(k-1,2),q((i+r)%3+1,8));R.push({c,R2:sq(rad)})
 }
 const B=bank("actual line "+k+" repeat "+repeat,P,R,1);
 assert(B.stat.lambda===repeat,"true repeat codegree");
 if(repeat===1){
  assert((k-1)*B.R.length===P.length-1,"sharp actual line endpoint");
  const bh=R.map(r=>sub(r.R2,norm(r.c)));
  for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)for(let l=j+1;l<M;l++){
   const theta=q(j-i,l-i),mid=add(mul(sub(one,theta),bh[i]),mul(theta,bh[l]));
   assert(cmp(bh[j],mid)>0,"actual strict concavity");result.centerLineChecks++
  }
  for(let p=0;p<P.length;p++){
   const seq=B.H.map(h=>h.includes(p)?1:0).join("").replace(/^0+|0+$/g,"");assert(!seq.includes("0"),"actual contiguous incidences");result.centerLineChecks++
  }
 }
}
// Rational polynomial center path, arbitrary separately chosen strict radii.
{
 const P=Array.from({length:22},(_,i)=>[q((i*11)%19-9,3),q((i*7)%17-8,4),q((i*13)%23-11,5)]),R=[];
 assert(new Set(P.map(label)).size===P.length,"distinct stock");
 for(let j=-12;j<=12;j++){
  const t=q(j,3),c=[t,div(sq(t),q(10)),div(mul(sq(t),t),q(40))],dist=P.map(p=>norm(minus(p,c))).sort(cmp);
  let k=2+(j+12)%4;while(k<dist.length&&cmp(dist[k-1],dist[k])===0)k++;
  if(k===dist.length)continue;R.push({c,R2:div(add(dist[k-1],dist[k]),two)})
 }
 bank("rational cubic trajectory",P,R,3)
}
// Two physical sphere-star groups, their separately expanded balls interleaved.
const P=[],RR=[];
for(let side=0;side<2;side++){
 const a=[q(20*side),zero,zero];P.push(a);
 const ts=[q(-1,4),zero,q(1,4)],C=ts.map(t=>{const den=add(one,sq(t));return [div(sub(one,sq(t)),den),div(mul(two,t),den),zero]});
 for(let c of C){P.push(plus(a,scale(c,two)));RR.push({side,c:plus(a,c),R2:q(1025,1024)})}
}
const R=[];for(let i=0;i<3;i++){R.push(RR[i]);R.push(RR[i+3])}
const B=bank("interleaved true stars",P,R,null);
assert(B.lambda===1&&B.k===2&&B.K===2,"actual star traces");assert(B.pairs.find(p=>p.a===0&&p.b===4).alternations===5,"arbitrary center ordering really oscillates");
for(const U of [Array(P.length).fill(q(1,4)),P.map((_,i)=>q(i%4===0?1:2,16))])for(const s of [0,1,2,3]){
 for(const h of B.H)assert(cmp(sum(h.map(i=>U[i])),q(1,2))<=0,"row sum sampling");
 const bad=B.pairs.filter(p=>p.alternations>s),W=sum(bad.map(p=>mul(mul(U[p.a],U[p.b]),q(Math.min(B.degrees[p.a],B.degrees[p.b]))))),
  E2=sum(B.H.flatMap(h=>h.flatMap((a,j)=>h.slice(j+1).map(b=>mul(U[a],U[b])))));
 let exL=zero,exT=zero,exLoss=zero,exCharge=zero,exWord=zero,probSum=zero;
 for(let mask=0;mask<1<<P.length;mask++){
  const S=new Set(P.map((_,i)=>i).filter(i=>mask>>i&1)),drop=new Set();let charge=0;
  for(const p of bad)if(S.has(p.a)&&S.has(p.b)){const j=B.degrees[p.a]<=B.degrees[p.b]?p.a:p.b;drop.add(j);charge+=B.degrees[j]}
  const T=new Set([...S].filter(i=>!drop.has(i))),L1=wordFor(B.H,S),L2=wordFor(B.H,T),loss=L1.L-L2.L;
  assert(loss<=charge&&bad.every(p=>!T.has(p.a)||!T.has(p.b)),"actual weighted deletion charge");
  for(const p of B.pairs)if(T.has(p.a)&&T.has(p.b)){
   assert(runs(L2.compressed.filter(x=>x===p.a||x===p.b))<=s+4*B.lambda+1,"remaining genuine DS order")
  }
  const prob=U.reduce((a,u,i)=>mul(a,S.has(i)?u:sub(one,u)),one);
  probSum=add(probSum,prob);exL=add(exL,mul(prob,q(L1.L)));exT=add(exT,mul(prob,q(L2.L)));exLoss=add(exLoss,mul(prob,q(loss)));exCharge=add(exCharge,mul(prob,q(charge)));exWord=add(exWord,mul(prob,q(L2.compressed.length)));result.sampleMasks++;result.deletionChecks++;
 }
 assert(cmp(probSum,one)===0&&cmp(exCharge,W)===0&&cmp(exLoss,W)<=0&&cmp(exL,mul(q(1,2),E2))>=0&&cmp(add(W,exWord),mul(q(1,2),E2))>=0,"exact weighted theorem steps");
 result.sampleBanks.push({s,probabilities:U.map(repr),badPairs:bad.length,W:repr(W),pairMass:repr(E2),expectedBefore:repr(exL),expectedAfter:repr(exT),expectedCharge:repr(exCharge),expectedDSWord:repr(exWord)});
}
console.log(JSON.stringify(result,null,2));