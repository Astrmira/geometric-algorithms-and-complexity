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

const S2=(t,y)=>{let L=t.pow(2).add(y.pow(2));return [t.mul(2),y.mul(2),q(1).sub(L)].map(v=>v.div(q(1).add(L)))};
function spherePoint(t,y,rho,c,s=q(0)){let p=S2(t,y),den=q(1).add(s.pow(2)),ca=q(1).sub(s.pow(2)).div(den),sa=s.mul(2).div(den),R=rho.mul(ca).sub(c.mul(sa)),C=c.mul(ca).add(rho.mul(sa));return {t,y,p,R,C,x:[...scale(p,R),C],L:t.pow(2).add(y.pow(2))}}
function run(dexp,bexp,rexp){
 let d=p2(-dexp),beta=p2(bexp),s=p2(-rexp),rho=s.mul(2).div(q(1).add(s.pow(2))),c=q(1).sub(s.pow(2)).div(q(1).add(s.pow(2))),gamma=rho.mul(beta).mul(d.pow(4));
 let orig=Array.from({length:4},(_,j)=>{let t=d.mul(q(j,3));return spherePoint(t,beta.mul(t.pow(3)),rho,c)}),P=orig.slice();
 for(let j=0;j<4;j++){let z=orig[j],dy=gamma.div(rho).mul(q(j%2?1:-1,20));P.push(spherePoint(z.t,z.y.add(dy),rho,c,gamma.mul(q(j+1,20))))}
 for(let j=1;j<=3;j++){let t=d.mul(q(2*j-1,6)),y=beta.mul(t.pow(3));P.push(spherePoint(t,y,rho,c))}
 assert(P.every(z=>norm2(z.x).eq(1)&&z.R.sign()>0));
 let EV=orig.map(z=>ev(z.x)),V=P.map(z=>ev(z.x)),G=gram(EV),pr=V.map(v=>solve(G,EV.map(a=>dot(a,v)))),res=V.map((v,i)=>sub(v,EV.reduce((a,b,j)=>add(a,scale(b,pr[i][j])),Array(14).fill(q(0))))),er=res.map(t=>q(1).add(l1(t).div(gamma))),W=pr.map((a,i)=>a.map(v=>v.div(er[i])));
 let best=null,basis=[],volumeChecks=0;comb(P.length,4,ix=>{let d=det(ix.map(i=>W[i])).abs();volumeChecks++;if(best===null||d.cmp(best)>0){best=d;basis=ix}});
 assert(basis.join(',')==='0,1,2,3','exact fixed original anchor basis');assert(Qsum(er).div(P.length).cmp(10)<=0,'mean rho-scaled budget');
 let A=basis.map(i=>V[i]),M0=Array.from({length:4},(_,j)=>basis.map(i=>W[i][j])),T=orig.map(z=>[q(1),z.t,z.L,z.t.mul(z.L)]),coef=solve(T,orig.map(z=>z.y)),[A0,B,C,F]=coef,M=max(q(1),...coef.map(x=>x.abs())),Lambda=rho.div(M),diam2=max(...orig.flatMap((a,i)=>orig.slice(i+1).map(b=>norm2(sub(a.x,b.x)))));assert(A0.eq(0)&&M.cmp(64)>0&&Lambda.pow(2).cmp(diam2.mul(16))>0,'genuine divergent coefficient & angular interval');
 let checks={cramer:0,reconstruct:0,radius:0,polynomial:0,normalizedChart:0,chartResidual:0,contraction:0,bisections:0,brackets:0,actualCurve:0,queryMargin:0,score:0,residualCoefficient:0},maxratio=q(0),sur=[];
 const RF=p=>{let [a,b,d]=p;return b.mul(q(1).add(d)).sub(B.mul(a).mul(q(1).add(d))).sub(C.mul(q(1).sub(d.pow(2)))).sub(F.mul(a).mul(q(1).sub(d))).div(4)};
 for(let i=0;i<P.length;i++){let a=solve(M0,W[i]);for(let v of a){assert(v.abs().cmp(1)<=0);checks.cramer++}let w=a.map((v,j)=>v.mul(er[i]).div(er[basis[j]])),dif=sub(V[i],A.reduce((s,v,j)=>add(s,scale(v,w[j])),Array(14).fill(q(0))));assert(l1(dif).cmp(er[i].mul(gamma).mul(5))<=0);checks.reconstruct++;
  let p=P[i],z=p.C.sub(c);assert(z.abs().cmp(er[i].mul(gamma).mul(100))<=0);assert(norm2(sub(p.x,orig[0].x)).cmp(er[i].mul(diam2.add(gamma)).mul(100))<=0);checks.radius++;
  let pp=p.x.slice(0,3).map(v=>v.div(rho));assert(RF(pp).abs().cmp(er[i].mul(gamma).mul(M).div(rho.pow(2)).mul(100))<=0);checks.polynomial++;
  assert(pp.every((v,j)=>v.eq(p.p[j].mul(p.R).div(rho)))&&norm2(p.p).eq(1));assert(norm2(sub(p.x.slice(0,3),scale(p.p,rho))).cmp(er[i].mul(gamma).div(rho).mul(100).pow(2))<=0);checks.normalizedChart++;
  let raw=p.y.sub(B.mul(p.t)).sub(C.add(F.mul(p.t)).mul(p.L));assert(raw.abs().cmp(er[i].mul(gamma).mul(M).div(rho.pow(2)).mul(100))<=0);assert(RF(p.p).eq(raw.div(q(1).add(p.L).pow(2))));checks.chartResidual++;
  let P0=C.add(F.mul(p.t)),BB=B.mul(p.t).add(P0.mul(p.t.pow(2))),R0=q(1).div(M.mul(16)),lo=R0.neg(),hi=R0;
  let fun=y=>y.sub(BB).sub(P0.mul(y.pow(2)));assert(p.y.abs().cmp(R0)<=0&&BB.abs().cmp(R0.div(2))<=0&&P0.abs().mul(R0).mul(2).cmp(q(1,2))<=0&&fun(lo).cmp(0)<=0&&fun(hi).cmp(0)>=0);checks.contraction++;
  let tol=gamma.div(rho.pow(2)).div(256);
  while(hi.sub(lo).cmp(tol)>0){let m=hi.add(lo).div(2);if(fun(m).sign()>0)hi=m;else lo=m;checks.bisections++}assert(fun(lo).cmp(0)<=0&&fun(hi).cmp(0)>=0);checks.brackets++;
  let yy=lo.add(hi).div(2),curve=scale(S2(p.t,yy),rho),R=scale(sub(p.x.slice(0,3),curve),rho.div(M));assert(norm2(R).cmp(er[i].mul(gamma).mul(1000).pow(2))<=0);checks.actualCurve++;maxratio=max(maxratio,norm2(R).div(er[i].mul(gamma).pow(2)));sur.push({curve,R,z});
 }
 let dirs=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[2,-1,1],[-1,2,1]],tests=0;
 for(let d of dirs){let u0=d.map(a=>Lambda.mul(q(a,16))),u=[...u0,q(1,2)],theta2=norm2(u0);assert(norm2(u).cmp(1)<=0&&theta2.cmp(Lambda.pow(2))<=0&&theta2.cmp(diam2)>0,'intermediate physical direction');let sc=P.map(p=>dot(p.x,u)),ss=sc.slice().sort((a,b)=>a.cmp(b));
  for(let k=1;k<P.length;k++)if(ss[k].sub(ss[k-1]).cmp(gamma.mul(2))>=0){let b=ss[k].add(ss[k-1]).div(-2);tests++;
    for(let i=0;i<P.length;i++){let actual=sc[i].add(b),v=scale(u0,M.div(rho)),r=sur[i];assert(actual.abs().cmp(gamma)>=0);checks.queryMargin++;assert(norm2(v).cmp(1)<=0);checks.residualCoefficient++;let mapped=dot(u0,r.curve).add(dot(v,r.R)).add(q(1,2).mul(c.add(r.z))).add(b);assert(mapped.eq(actual));checks.score++}
  }}
 return {dexp,bexp,rexp,points:P.length,basis,volumeChecks,M_floor:M.floor().toString(),rho:rho.str(),minLambdaOverDiameterSquaredFloor:Lambda.pow(2).div(diam2).floor().toString(),meanWeightFloor1e6:Qsum(er).div(P.length).mul(1000000).floor().toString(),maxScaledErrorRatioSquaredFloor1e6:maxratio.mul(1000000).floor().toString(),tests,checks};
}
function gridControls(){
 const D=p2(-10),step=D.div(8),banks=[];
 function S3(z){let L=norm2(z);return [...scale(z,q(2)),q(1).sub(L)].map(v=>v.div(q(1).add(L)))}
 for(let e of [0,2,4,8,22]){let E=p2(e),sqE=p2(e/2),lim=min(q(1),sqE.mul(D).mul(2)),width=lim.div(step),slots=(2n*(width.floor()+1n)+1n)**3n;assert(q(slots).cmp(sqE.add(1).mul(100).pow(3))<=0,'polynomial slot bound');let directions=0,axisChecks=0;
  for(let j=0;j<29;j++){let z=[q((j*13)%17-8,41),q((j*7)%19-9,41),q((j*23)%29-14,41)].map(v=>v.mul(lim));for(let sig of [-1,1]){let u=scale(S3(z),q(sig)),zz=z.map(v=>q(v.div(step).floor()).mul(step)),axis=scale(S3(zz),q(sig));assert(norm2(u).eq(1)&&norm2(axis).eq(1));assert(norm2(u.slice(0,3)).cmp(sqE.mul(D).mul(4).pow(2))<=0);directions++;assert(norm2(sub(u,axis)).cmp(D.pow(2))<=0);assert(q(1).sub(dot(u,axis).pow(2)).cmp(D.pow(2))<=0);axisChecks++}}
  banks.push({E:E.str(),dictionaryUpperSlotCount:slots.toString(),directions,axisChecks})
 }return banks;
}
let banks=[run(20,10,1),run(30,14,8)];console.log(JSON.stringify({banks,gridControls:gridControls(),totals:{points:banks.reduce((s,b)=>s+b.points,0),volumeChecks:banks.reduce((s,b)=>s+b.volumeChecks,0),tests:banks.reduce((s,b)=>s+b.tests,0),...Object.fromEntries(Object.keys(banks[0].checks).map(k=>[k,banks.reduce((s,b)=>s+b.checks[k],0)]))}},null,2));