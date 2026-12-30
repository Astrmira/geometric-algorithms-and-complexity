"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],actualOriginalBallPowers:0,actualPairOverlapChecks:0,robustDeletionChoices:0,tetraFacetClearanceChecks:0,coreDiameterChecks:0,coreStrictSeparations:0,queryWinnerChecks:0,wspdPairs:0,wspdPairCoverageChecks:0,wspdAssignedPackingChecks:0,thinDeletionCertificates:0,thinCoreNonemptyChecks:0,hellyMultiHullCertificate:0,localFatHiddenByOutlier:0};
const zero=q(0),one=q(1),z0=v(0,0,0),e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),verts=[v(1,1,1),v(1,-1,-1),v(-1,1,-1),v(-1,-1,1)],min=(a,b)=>a.cmp(b)<=0?a:b;
const power=(x,B)=>B.R2.sub(norm(sub(x,B.c)));
function Cmb(I,r){let A0=[];function f(k,J){if(J.length===r){A0.push(J.slice());return}for(let j=k;j<=I.length-(r-J.length);j++){J.push(I[j]);f(j+1,J);J.pop()}}f(0,[]);return A0}
function fatCluster(P,c,L,t){
 let blocks=[],ids=[];
 for(let a of verts){let I=[];for(let j=0;j<=t;j++){let x=add(c,scale(add(a,scale(e0,q(j,100))),L));A(P.every(z=>!vecEq(z,x)),"distinct robust cluster label");I.push(P.length);ids.push(P.length);P.push(x)}blocks.push(I)}
 let rad=L.div(3),r2=rad.pow(2);
 for(let m=0;m<=t;m++)for(let U of Cmb(ids,m)){
  let J=blocks.map(I=>I.find(i=>!U.includes(i)));A(J.every(i=>i!==undefined),"actual deletion leaves tetra corner witness");let Q=J.map(i=>P[i]);
  for(let j=0;j<4;j++){let I=range(4).filter(i=>i!==j),a=Q[I[0]],n=cross(sub(Q[I[1]],a),sub(Q[I[2]],a)),inside=dot(sub(Q[j],a),n),proj=dot(sub(c,a),n);A(inside.cmp(0)!==0&&inside.cmp(0)===proj.cmp(0)&&proj.pow(2).cmp(r2.mul(norm(n)))>=0,"literal inscribed core ball lies inside each retained tetra facet");result.tetraFacetClearanceChecks++}
  result.robustDeletionChoices++;
 }
 let diam2=zero,pair=null;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){let d=d2(P[ids[i]],P[ids[j]]);if(d.cmp(diam2)>0){diam2=d;pair=[ids[i],ids[j]]}}
 A(r2.cmp(diam2.div(400))>=0,"true rho=1/20 relative core ball");result.coreDiameterChecks++;
 return {c,L,ids,blocks,rad,diam2,pair}
}
function WSPD(P){
 let pair=[],covered=new Map();
 function diam(I){let a=zero;for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)a=max(a,d2(P[I[i]],P[I[j]]));return a}
 function mk(I){let v0={I,diam2:diam(I),C:[]};if(I.length<=1)return v0;
  let bounds=range(3).map(j=>{let V=I.map(i=>P[i][j]);return [V.reduce(min),V.reduce(max)]}),axis=range(3).reduce((a,b)=>bounds[a][1].sub(bounds[a][0]).cmp(bounds[b][1].sub(bounds[b][0]))>=0?a:b),mid=bounds[axis][0].add(bounds[axis][1]).div(2),A0=I.filter(i=>P[i][axis].cmp(mid)<=0),B0=I.filter(i=>P[i][axis].cmp(mid)>0);A(A0.length>0&&B0.length>0,"nonempty fair split");v0.C=[mk(A0),mk(B0)];return v0
 }
 function rec(A0,B0){
  let D=null;for(let i of A0.I)for(let j of B0.I){let x=d2(P[i],P[j]);D=D===null?x:min(D,x)}
  if(max(A0.diam2,B0.diam2).mul(16).cmp(D)<=0){let idx=pair.length;pair.push({A:A0.I,B:B0.I,D});for(let i of A0.I)for(let j of B0.I){let k=[i,j].sort((a,b)=>a-b).join(",");A(!covered.has(k),"unique WSPD stock pair coverage");covered.set(k,idx);result.wspdPairCoverageChecks++;A(d2(P[i],P[j]).cmp(D.mul(q(9,4)))<=0,"same pair distance factor <=3/2")}return}
  if(A0.diam2.cmp(B0.diam2)>=0&&A0.C.length)for(let a of A0.C)rec(a,B0);else{A(B0.C.length>0,"must split nontrivial pair");for(let b of B0.C)rec(A0,b)}
 }
 function walk(T){if(T.C.length){rec(T.C[0],T.C[1]);for(let c of T.C)walk(c)}}
 walk(mk(range(P.length)));A(covered.size===P.length*(P.length-1)/2,"literal all stock pairs WSPD covered");result.wspdPairs+=pair.length;return {pair,covered}
}
function verify(P,C,B,t){
 let traces=[];
 for(let j=0;j<B.length;j++){
  let I=range(P.length).filter(i=>{let f=power(P[i],B[j]);A(!f.eq(0),"actual strict original ball power");result.actualOriginalBallPowers++;return f.cmp(0)>0});A(I.join(",")===B[j].I.slice().sort((a,b)=>a-b).join(","),"literal exact intended original trace");traces.push(new Set(I));
  for(let i of C[j].ids)A(traces[j].has(i),"local selected witness subset of original trace");
  for(let k=0;k<j;k++){let common=I.filter(i=>traces[k].has(i));A(common.length<=t,"actual pairwise original overlap");result.actualPairOverlapChecks++;
   A(d2(C[j].c,C[k].c).cmp(C[j].rad.add(C[k].rad).pow(2))>0,"actual robust core balls disjoint");result.coreStrictSeparations++;
  }
  for(let k=0;k<B.length;k++)if(k!==j){A(power(C[j].c,B[j]).cmp(0)>0&&power(C[j].c,B[j]).cmp(power(C[j].c,B[k]))>0,"literal original query power winner at robust core");result.queryWinnerChecks++}
 }
 let {pair,covered}=WSPD(P),groups=new Map();
 for(let c of C){let key0=c.pair.slice().sort((a,b)=>a-b).join(","),idx=covered.get(key0),D=pair[idx],rep=P[D.A[0]],sq=d2(c.c,rep);
  A(c.diam2.cmp(D.D)>=0&&c.diam2.cmp(D.D.mul(q(9,4)))<=0&&sq.cmp(D.D.mul(4))<=0&&c.rad.pow(2).cmp(D.D.div(400))>=0,"actual assigned core relative diameter and bounded WSPD group center");
  if(!groups.has(idx))groups.set(idx,[]);groups.get(idx).push(c);result.wspdAssignedPackingChecks++;
 }
 A([...groups.values()].every(G=>G.length<=60**3),"literal WSPD group count packing scale");
 return {sites:P.length,traces:B.length,t,wspd:pair.length,groups:groups.size}
}
for(let t of [1,2]){
 let P=[],C=[],B=[],L0=q(0),at=q(0);for(let L of [q(1),dyad(60),q(1n<<60n),dyad(120),q(1n<<120n)]){
  at=at.add(L.add(L0).mul(20));let c=v(at,0,0),F=fatCluster(P,c,L,t);C.push(F);B.push({c,R2:L.pow(2).mul(9),I:F.ids});L0=L
 }
 result.banks.push({kind:"separated variable-scale actual",...verify(P,C,B,t)});
}
{
 let P=[],C=[fatCluster(P,v(-5,0,0),q(1),1),fatCluster(P,v(5,0,0),q(1),1)],shared=P.length;P.push(z0);let B=C.map(F=>({c:F.c,R2:q(26),I:F.ids.concat(shared)}));result.banks.push({kind:"actual one-label overlap local witnesses",...verify(P,C,B,1)})
}
// True original trace whose only outlier makes overall diameter huge, but has a fat local robust subset.
{
 let P=[],F=fatCluster(P,z0,q(1),1),out=P.length;P.push(v(1000000,0,0));let B={c:v(500000,0,0),R2:q(500010).pow(2)};
 A(P.every(x=>power(x,B).cmp(0)>0),"literal full original ball containing fat subset plus far outlier");
 let D=d2(P[0],P[out]);A(D.cmp(F.diam2.mul(1000000))>0,"local fat witness relative diameter hidden by huge parent trace diameter");
 result.localFatHiddenByOutlier++;
}
// Thin robust hull via actual deletion certificates; all but the two outliers lie in an exact plane.
{
 let P=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)P.push(v(i,j,0));let p=P.findIndex(x=>vecEq(x,z0));let up=P.length;P.push(v(0,0,1));let down=P.length;P.push(v(0,0,-1));let B={c:z0,R2:q(4)};
 A(P.every(x=>power(x,B).cmp(0)>0),"true complete thin-core trace");
 let pair=[];for(let i=0;i<9;i++)if(i!==p){let j=P.findIndex((x,j)=>j<9&&vecEq(x,scale(P[i],q(-1))));if(i<j)pair.push([i,j]);}
 for(let i=0;i<P.length;i++){A(pair.some(I=>I.every(j=>j!==i)),"literal robust center survives any one deletion");result.thinCoreNonemptyChecks++}
 A(P.filter((_,i)=>i!==up).every(x=>x[2].cmp(0)<=0)&&P.filter((_,i)=>i!==down).every(x=>x[2].cmp(0)>=0),"actual two Helly side certificates width zero");result.thinDeletionCertificates+=2;
}
// Genuine multi-hull support certificate: square plus center; every one-deletion hull still has max x=1,
// but two such hulls force x<=0. Opposite two force x>=0, and center survives every deletion.
{
 let P=[v(1,1,0),v(1,-1,0),v(-1,-1,0),v(-1,1,0),z0];
 for(let U=0;U<5;U++){let Q=P.filter((_,i)=>i!==U);A(Q.some(x=>x[0].eq(1))&&Q.some(x=>x[0].eq(-1)),"no one deletion gives x support zero");
  A(Q.some((x,i)=>Q.some((y,j)=>i!==j&&vecEq(x,scale(y,q(-1))))),"actual robust center after every deletion")}
 A(P.filter((_,i)=>i!==0).every(x=>x[0].add(x[1]).cmp(0)<=0)&&P.filter((_,i)=>i!==1).every(x=>x[0].sub(x[1]).cmp(0)<=0),"two deletion hulls jointly force x<=0");
 A(P.filter((_,i)=>i!==2).every(x=>x[0].add(x[1]).cmp(0)>=0)&&P.filter((_,i)=>i!==3).every(x=>x[0].sub(x[1]).cmp(0)>=0),"two other deletion hulls jointly force x>=0");result.hellyMultiHullCertificate++;
}
text(JSON.stringify(result,null,2));
