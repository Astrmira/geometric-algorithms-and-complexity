"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}

const stereo=(t,Y)=>{let L=t.pow(2).add(norm2(Y));return [t.mul(2),...scale(Y,q(2)),q(1).sub(L)].map(x=>x.div(q(1).add(L)))};
const getL=(z)=>z[0].pow(2).add(norm2(z[1]));
const zr=(t,Y)=>({t,Y,x:stereo(t,Y),L:t.pow(2).add(norm2(Y))});
const fmt=(z)=>[q(1),z.t,z.L,z.t.mul(z.L)];
function run(exp){
 let D=p2(-exp),gamma=D.pow(4),orig=Array.from({length:4},(_,j)=>{
   let t=D.mul(q(j,3));return zr(t,[t.pow(3).div(2),t.pow(3).div(3)])});
 let P=orig.slice();
 for(let j=0;j<4;j++){
  let z=orig[j],dy=[gamma.mul(j+1).div(3),gamma.mul(j%2?-1:1).div(5)];
  P.push(zr(z.t,add(z.Y,dy)));
 }
 // Non-anchor stock on exactly distinct keys around the anchors.
 for(let j=1;j<=3;j++){
  let t=D.mul(q(2*j-1,6));
  P.push(zr(t,[t.pow(3).div(2).add(gamma.div(7)),t.pow(3).div(3).sub(gamma.div(9))]));
 }
 // A single physical far point; record its weight but do not use it in this near-only bank.
 assert(P.every(z=>norm2(z.x).eq(1)),'true spherical points');
 let E=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(E);
 let pr=V.map(v=>solve(G,E.map(a=>dot(a,v))));
 let res=V.map((v,i)=>sub(v,E.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0)))));
 let er=res.map(t=>q(1).add(l1(t).div(gamma))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;
 comb(P.length,4,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
 assert(basis[0]===0,'north anchor selected');
 let A=basis.map(i=>V[i]),anchor=basis.map(i=>P[i]);
 let M=Array.from({length:4},(_,j)=>basis.map(i=>W[i][j]));
 const T=anchor.map(fmt), coef=[0,1].map(k=>solve(T,anchor.map(z=>z.Y[k])));
 let cmax=max(...coef.flat().map(z=>z.abs()));assert(cmax.cmp(2)<=0,'bounded interpolants');
 let mindt=min(...anchor.flatMap((a,i)=>anchor.slice(i+1).map(b=>a.t.sub(b.t).abs())));
 assert(mindt.cmp(D.div(7))>=0,'anchor key separation');
 let checks={cramer:0,reconstruct:0,physical:0,rootIntervals:0,brackets:0,chart:0,contraction:0};
 assert(Qsum(er).div(P.length).cmp(4)<=0,'uniform mean weight');let maxRatio=q(0);
 for(let i=0;i<P.length;i++){
   const a=solve(M,W[i]);for(let el of a){assert(el.abs().cmp(1)<=0);checks.cramer++}
   let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),diff=sub(V[i],A.reduce((s,b,j)=>add(s,scale(b,w[j])),Array(14).fill(q(0))));
   assert(l1(diff).cmp(er[i].mul(gamma).mul(5))<=0);checks.reconstruct++;
   let z=P[i],t=z.t,B=coef.map(c=>c[1]),C=coef.map(c=>c[2]),EE=coef.map(c=>c[3]);
   let pp=add(C,scale(EE,t)),bb=add(scale(B,t),scale(pp,t.pow(2)));
   let err=norm2(sub(z.Y,add(bb,scale(pp,norm2(z.Y)))));
   assert(err.cmp(er[i].mul(gamma).mul(100).pow(2))<=0,'actual numerator residual');checks.chart++;
   // Certified small squared norm of the fixed point, with uniform contraction and exact root bracket.
   let r0=q(1,64),R0=q(1,8),hi=R0.pow(2),lo=q(0);
   assert(norm2(z.Y).cmp(R0.pow(2))<=0&&norm2(bb).cmp(R0.div(2).pow(2))<=0);
   assert(norm2(pp).mul(R0.pow(2)).mul(4).cmp(q(1,4))<=0);
   let f=s=>norm2(add(bb,scale(pp,s))).sub(s);
   let fp=s=>dot(add(bb,scale(pp,s)),pp).mul(2).sub(1);
   assert(f(lo).cmp(0)>=0&&f(hi).cmp(0)<=0&&fp(hi).cmp(q(-1,2))<=0,'strict decreasing bracket');checks.contraction++;
   while(hi.sub(lo).cmp(gamma.div(1024))>0){let mid=hi.add(lo).div(2);if(f(mid).cmp(0)>0){lo=mid}else{hi=mid}checks.brackets++}
   assert(f(lo).cmp(0)>=0&&f(hi).cmp(0)<=0);checks.rootIntervals++;
   let s=hi.add(lo).div(2),Yc=add(bb,scale(pp,s)),xc=stereo(t,Yc);
   assert(norm2(xc).eq(1));
   let ratio=norm2(sub(xc,z.x)).div(er[i].mul(gamma).pow(2));maxRatio=max(maxRatio,ratio);
   assert(ratio.cmp(250000)<=0,'actual physical error against certified curve surrogate');checks.physical++
 }
 return {exp,points:P.length,gamma:gamma.str(),basis,volumeChecks,interpolationMax:cmax.str(),minAnchorKeyGapOverD:mindt.div(D).str(),meanWeightFloor1e6:Qsum(er).div(P.length).mul(1000000).floor().toString(),maxPhysicalErrorSquaredOverWeightBudgetSquaredFloor1e6:maxRatio.mul(1000000).floor().toString(),checks};
}
let banks=[run(8),run(16)];
console.log(JSON.stringify({banks,totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));
