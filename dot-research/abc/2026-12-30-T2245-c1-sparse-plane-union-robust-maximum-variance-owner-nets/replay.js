"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={sites:0,candidatePlanes:0,queryPowers:0,actualQueriesP0:0,validPlaneBanks:0,closedBoundaryPowers:0,convexSupports:0,bankDeletionPatterns:0,finiteMinVarianceChecks:0,robustWitnessChecks:0,insideMaxVarianceChecks:0,insideOtherBankBounds:0,exteriorExclusiveChecks:0,ownerCounts:[],allLineDeletionMasks:0,allLineDeletionPairsSurvive:0,gridLinePatterns:0,gridDeletionChecks:0,gridDepth:0,gridMaxOnLine:0,negativeControl:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),p0=v(0,0,0),one=q(1),zero=q(0);
const P=[p0],planes=[],rings=[];
function insPlane(n,d){
 let old=planes.findIndex(T=>norm(cross(T.n,n)).eq(0)&&T.n.some((x,i)=>!x.eq(0)&&d.mul(x).eq(T.d.mul(n[i]))));
 if(old>=0)return old;
 let I=range(P.length).filter(i=>dot(P[i],n).eq(d));planes.push({n,d,I});return planes.length-1;
}
for(let [R,U,V,N] of [[q(1),e0,e1,e2],[q(2),e0,e2,e1],[q(4),e1,e2,e0]]){
 let pairs=[],dirs=[];
 for(let j=1;j<=7;j++){let t=q(j,17),D=one.add(t.pow(2)),u=add(scale(U,one.sub(t.pow(2)).div(D)),scale(V,t.mul(2).div(D)));dirs.push(u);
  let I=[];for(let sg of [-1,1]){let x=scale(u,R.mul(sg));A(P.every(y=>!vecEq(y,x)),"distinct circle labels away from intersection axes");I.push(P.length);P.push(x);A(norm(x).eq(R.pow(2))&&dot(x,N).eq(0),"literal planar antipodal circle stock")}
  pairs.push(I);
 }
 rings.push({R,U,V,N,pairs,dirs});
}
for(let G of rings)G.H=insPlane(G.N,zero);
for(let G of rings)for(let u of G.dirs.slice(0,2))insPlane(cross(u,G.N),zero);
insPlane(e0,q(1,2));insPlane(e0,P[1][0]);insPlane(e1,P[2][1]);
result.sites=P.length;result.candidatePlanes=planes.length;
function Cmb(I,r){let A=[];function f(k,X){if(X.length===r){A.push(X.slice());return}for(let j=k;j<=I.length-(r-X.length);j++){X.push(I[j]);f(j+1,X);X.pop()}}f(0,[]);return A}
function witness(I){
 let V=I.map(i=>P[i]),L=null;
 if(I.length===2){let [a,b]=V;if(!norm(cross(a,b)).eq(0)||dot(a,b).cmp(0)>=0)return;let j=a.findIndex((x,j)=>!x.eq(b[j]));let t=b[j].neg().div(a[j].sub(b[j]));L=[t,one.sub(t)]}
 else {let [a,b,c]=V,n=cross(sub(b,a),sub(c,a)),d=norm(n);if(d.eq(0)||!dot(n,a).eq(0))return;L=[dot(cross(b,c),n).div(d),dot(cross(c,a),n).div(d),dot(cross(a,b),n).div(d)]}
 if(L.some(q=>q.cmp(0)<=0))return;
 A(L.reduce((a,b)=>a.add(b),zero).eq(1)&&norm(V.reduce((a,b,j)=>add(a,scale(b,L[j])),p0)).eq(0),"literal convex witness");
 let v=L.reduce((a,b,j)=>a.add(b.mul(norm(V[j]))),zero);result.convexSupports++;return {I,L,v}
}
const W=planes.map(H=>[...Cmb(H.I.filter(i=>i!==0),2),...Cmb(H.I.filter(i=>i!==0),3)].map(witness).filter(Boolean).sort((a,b)=>a.v.cmp(b.v)));
function power(x,B){return B.type==="aff"?dot(x,B.n).sub(B.b):B.R2.sub(norm(sub(x,B.c)))}
function hit(f,B){return B.type==="out"?B.closed?f.cmp(0)<=0:f.cmp(0)<0:B.closed?f.cmp(0)>=0:f.cmp(0)>0}
let queryList=[];
for(let R2 of [q(1,4),q(1),q(3,2),q(4),q(5),q(16),q(20)])for(let closed of [false,true])queryList.push({type:"in",c:p0,R2,closed});
for(let c of [v(2,0,0),v(0,3,0),v(0,0,5),v(100,100,100)])for(let R2 of [q(1,8),q(1),q(7,2),q(8),q(24)])for(let closed of [false,true])if(R2.cmp(norm(c))<=0)queryList.push({type:"out",c,R2,closed});
for(let n of [e0,e1,e2,v(1,1,1)])for(let b of [q(-100),q(-2),q(-1,2),zero])for(let closed of [false,true])queryList.push({type:"aff",n,b,closed});
let T=[];
for(let B of queryList){let f=P.map(x=>power(x,B)),I=range(P.length).filter(i=>hit(f[i],B));result.queryPowers+=P.length;if(B.closed)result.closedBoundaryPowers+=f.filter(v=>v.eq(0)).length;if(!I.includes(0))continue;result.actualQueriesP0++;T.push({B,f,I,H:new Set(I)})}
const all=range(planes.length),pPlanes=all.filter(j=>planes[j].I.includes(0));
for(let s=1;s<=3;s++){
 let BB=[...range(s).flatMap(j=>Cmb(all,j+1))].map(J=>({J,I:new Set(J.flatMap(j=>planes[j].I))})).filter(G=>G.I.has(0));
 for(let type of ["in","out","aff"]){
  let Z=T.filter(t=>t.B.type===type).map(t=>({...t,banks:BB.filter(G=>t.I.every(i=>G.I.has(i)))})).filter(t=>t.banks.length);
  result.validPlaneBanks+=Z.reduce((a,t)=>a+t.banks.length,0);
  let data=new Map();
  for(let j of pPlanes){
   let D=new Map(),valid=true,VM=zero;
   for(let t of Z)for(let bank of t.banks)if(!bank.J.includes(j)){
    let A0=planes[j].I.filter(i=>bank.I.has(i));A(A0.includes(0),"bank deleting p itself");let ky=A0.join(",");if(D.has(ky))continue;let set=new Set(A0),w=W[j].find(w=>w.I.every(i=>!set.has(i)));
    result.bankDeletionPatterns++;
    if(!w){valid=false;D.set(ky,{set,w:null});continue}
    A(w.I.every(i=>!bank.I.has(i)),"literal off-bank minimizing convex witness");
    // Exact minimality separately check every feasible convex witness.
    A(W[j].filter(z=>z.I.every(i=>!set.has(i))).every(z=>z.v.cmp(w.v)>=0),"minimum variance of whole allowed stock");
    VM=max(VM,w.v);D.set(ky,{set,w});result.finiteMinVarianceChecks++;
   }
   data.set(j,{D,valid,VM});
   if(j<3&&valid&&D.size>0)A(VM.eq(rings[j].R.pow(2)),"circle-only global minimum variance = radius squared");
  }
  let E=new Map();
  for(let t of Z)for(let bank of t.banks)for(let j of bank.J)if(pPlanes.includes(j)){
   let {D,valid,VM}=data.get(j);if(!valid)continue;let flag=true;
   for(let z of D.values()){
    let w=W[j].find(w=>w.I.every(i=>!z.set.has(i)&&t.H.has(i)));
    if(!w){flag=false;break}
    let avg=w.L.reduce((a,b,k)=>a.add(b.mul(t.f[w.I[k]])),zero);
    if(type!=="aff")A(avg.eq(t.f[0].sub(w.v)),"literal actual variance identity");else A(avg.eq(t.f[0]),"literal affine witness identity");
    A(w.v.cmp(z.w.v)>=0,"own actual witness variance >= global minimum");result.robustWitnessChecks++;
   }
   if(!flag)continue;
   E.set(j,{t,bank,VM});
   if(type==="in"){A(t.B.closed?t.f[0].cmp(VM)>=0:t.f[0].cmp(VM)>0,"own actual power beyond max variance");result.insideMaxVarianceChecks++}
  }
  if(type==="in"){
   for(let [j,F] of E)for(let t of Z)for(let bank of t.banks)if(!bank.J.includes(j)){
    let ky=planes[j].I.filter(i=>bank.I.has(i)).join(","),z=data.get(j).D.get(ky);
    A(z&&z.w&&z.w.I.every(i=>!t.H.has(i)&&!bank.I.has(i)),"actual opposing bank global min witness is entirely missed");
    let avg=z.w.L.reduce((a,b,k)=>a.add(b.mul(t.f[z.w.I[k]])),zero);A(avg.eq(t.f[0].sub(z.w.v))&&z.w.v.cmp(F.VM)<=0&&(t.B.closed?t.f[0].cmp(z.w.v)<0:t.f[0].cmp(z.w.v)<=0),"actual opposing min variance power upper bound");
    result.insideOtherBankBounds++;
   }
   if(E.size){let M=[...E.values()].reduce((a,b)=>a.VM.cmp(b.VM)>=0?a:b);A([...E.keys()].every(j=>M.bank.J.includes(j)),"actual max-V plane witness bank contains all eligibles")}
  }else for(let t of Z)for(let bank of t.banks){A([...E.keys()].every(j=>bank.J.includes(j)),"convex missed exterior/affine bank contains all eligible planes");result.exteriorExclusiveChecks++}
  A(E.size<=s,"plane owner count");
  if(type==="in"){A(E.size===s&&Array.from({length:s},(_,j)=>j).every(j=>E.has(j)),"sharp successive radius plane-owner positive bank")}
  if(type!=="in"&&s===3)A(E.size===3,"true exterior/affine robust three-plane full trace");
  result.ownerCounts.push({s,type,eligible:E.size,queries:Z.length,planeKeys:[...E.keys()]});
 }
 // Arbitrary s-line deletion on one circle removes at most 2s labels.
 for(let R of rings){let I=R.pairs.flat();for(let n=0;n<=2*s;n++)for(let D of Cmb(I,n)){
   A(R.pairs.some(pair=>pair.every(i=>!D.includes(i))),"antipodal pair survives every 2s label deletion");result.allLineDeletionMasks++;result.allLineDeletionPairsSurvive++;
 }}
}
// Independent grid all-line-deletion sufficient depth and near-convex-boundary negative.
let G=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(x||y)G.push(v(x,y,0));
let Gpairs=[];for(let i=0;i<G.length;i++){let j=G.findIndex(x=>vecEq(x,scale(G[i],q(-1))));A(j>=0,"grid antipodal label");if(i<j)Gpairs.push([i,j])}
let masks=new Map();for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let u=sub(G[j],G[i]),I=range(G.length).filter(k=>norm(cross(sub(G[k],G[i]),u)).eq(0));masks.set(I.join(","),I)}for(let i=0;i<G.length;i++)masks.set(String(i),[i]);masks.set("",[]);
let L=[...masks.values()],b=Math.max(...L.map(x=>x.length)),dep=G.filter(x=>dot(x,v(1,5,0)).cmp(0)>=0).length;
A(b===5&&dep===12&&Gpairs.length===12&&dep>2*b,"exact depth sufficient after two line deletions");
result.gridDepth=dep;result.gridMaxOnLine=b;result.gridLinePatterns=L.length;
for(let A0 of L)for(let B0 of L){let D=new Set([...A0,...B0]);A(Gpairs.some(I=>I.every(i=>!D.has(i))),"explicit convex opposite pair after every two-line deletion");result.gridDeletionChecks++}
let tri=[v(-1,0,0),v(1,1,0),v(1,-1,0)],left=tri.filter(x=>!x[1].eq(0));A(left.every(x=>x[0].cmp(0)>0),"triangle center loses convex witness when deleting x-axis");result.negativeControl++;
text(JSON.stringify(result,null,2));
