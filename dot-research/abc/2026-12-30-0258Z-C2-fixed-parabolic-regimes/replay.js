"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const X0=v(1,0,0,0,1),e1=v(0,1,0,0,0),e2=v(0,0,1,0,0),N=v(0,0,0,0,1),x0=v(0,0,0,1),parabolicA=v(0,0,0,q(-1,2));
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),DV=w=>add(outer(X0,w),outer(w,X0)),V0=outer(X0,X0),D1=DV(e1),D2=DV(e2),J2=sub(scale(outer(e1,e1),q(4)),scale(DV(N),q(2)));
function lift(p){let D=q(1).add(norm(p));return v(...scale(p,q(2).div(D)),q(2).div(D).sub(1))}
function floor(x){let z=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)z--;return z}
let banks=[],actualSphereSites=0,compressedRankOneChecks=0,parabolicUpperChecks=0,smallBInnerChecks=0,smallBOuterChecks=0,smallBScoreChecks=0,smallCVectorChecks=0,smallCScoreChecks=0,smallCProjectionSigns=0,smallCQueries=0;
for(let L of [3,8,16,32,64,120,200])for(let [pt,pq] of [[1,2],[2,3],[2,4],[3,2],[3,3]]){
 let sig=dyad(2*L),rawExponent=Math.min(3*pt,pt+pq,2*pq),m=3*Math.floor(rawExponent/3),gamma=sig.pow(m),root3=sig.pow(m/3),sqrtG=dyad(L*m),D0=sig.pow(rawExponent),stock=[];
 A(root3.pow(3).eq(gamma)&&sqrtG.pow(2).eq(gamma)&&D0.cmp(gamma)<=0,'exact rational margin and root scales');
 for(let i of [-1,0,1])for(let j of [-1,0,1]){
  let x=lift(v(sig.pow(pt).mul(i),sig.pow(pq).mul(j),0)),X=v(1,...x),T=x[0],Q=x[1],P=add(add(x0,v(T,Q,0,0)),scale(parabolicA,T.pow(2))),E=sub(x,P),Vm=outer(X,X);
  A(norm(x).eq(1),'actual S3 site');actualSphereSites++;
  A(T.pow(3).abs().cmp(D0.mul(8))<=0&&T.mul(Q).abs().cmp(D0.mul(4))<=0&&Q.pow(2).cmp(D0.mul(4))<=0,'literal parabolic branch product scales');compressedRankOneChecks++;
  let Vhat=add(add(V0,scale(D1,T)),add(scale(D2,Q),scale(J2,T.pow(2).div(4)))),err=sub(Vm,Vhat);
  A(norm(err).cmp(D0.pow(2).mul(1024))<=0&&norm(E).cmp(D0.pow(2).mul(256))<=0,'actual fixed W residual upper and degree2 surface approximation error');parabolicUpperChecks++;
  let b=sqrtG.div(4),n=v(q(1,4),b,0,q(1,4)),a=n[0],c=dot(n,parabolicA),score=dot(n,x),actual=dot(n,x0).add(a.mul(T)).add(b.mul(Q)).add(c.mul(T.pow(2))).add(dot(n,E));A(score.eq(actual),'actual original affine score exact parabolic decomposition');
  if(T.abs().cmp(sqrtG)<=0){A(d2(x,x0).cmp(gamma.mul(128))<=0,'small-b inner key: radius squared O(gamma)');smallBInnerChecks++}
  else {A(sqrtG.mul(Q).abs().cmp(T.mul(Q).abs())<=0&&sqrtG.mul(Q).abs().cmp(D0.mul(4))<=0,'small-b outer key: second tangent coordinate absorbed as true first-order vector noise');smallBOuterChecks++;
    A(score.eq(dot(n,x0).add(a.mul(T)).add(c.mul(T.pow(2))).add(dot(v(b.div(sqrtG),...n),v(sqrtG.mul(Q),...E)))),'actual outer small-b quadratic key plus vector noise score');smallBScoreChecks++;
  }
  let cn=root3.div(4),nC=v(q(1,4),q(1,4),0,cn.mul(-2)),bvec=v(cn.div(root3),...nC),evec=v(root3.mul(T.pow(2)),...E),sc=dot(nC,x),base=dot(nC,x0).add(nC[0].mul(T)).add(nC[1].mul(Q)),eq=base.add(dot(bvec,evec));
  A(sc.eq(eq),'small-c true two-coordinate base plus vector error score');smallCScoreChecks++;
  A(evec[0].cmp(gamma.mul(4))<=0&&norm(evec).cmp(gamma.pow(2).mul(512))<=0,'actual small-c scaled nonlinear term and fixed W deviation are O(gamma) vector noise');smallCVectorChecks++;
  let step=q(1,4096),bRounded=bvec.map(z=>step.mul(q(floor(z.div(step))))); // floor, exact and sufficiently fine
  let projected=base.add(dot(bRounded,evec)),error=projected.sub(sc);A(error.abs().cmp(gamma.div(4))<=0,'actual 2D plus one projected error direction score change bounded');stock.push({sc,projected});
 }
 let scores=stock.map(a=>a.sc).sort((a,b)=>a.cmp(b)),Qn=0;for(let k of [1,2,4,6,8]){let lo=scores[stock.length-k-1],hi=scores[stock.length-k];if(hi.sub(lo).cmp(gamma.mul(2))<0)continue;let z=lo.add(hi).div(2),H=0;
  for(let a of stock){let s=a.sc.sub(z),t=a.projected.sub(z);A(s.abs().cmp(gamma)>=0&&s.cmp(0)===t.cmp(0),'actual separated affine scores preserved by small-c 3D projection');smallCProjectionSigns++;if(s.cmp(0)>0)H++;}A(H===k,'actual exact separated threshold');smallCQueries++;Qn++;
 }
 banks.push({L,pt,pq,N:stock.length,smallCQueries:Qn});
}
const result={banks,actualSphereSites,compressedRankOneChecks,parabolicUpperChecks,smallBInnerChecks,smallBOuterChecks,smallBScoreChecks,smallCVectorChecks,smallCScoreChecks,smallCProjectionSigns,smallCQueries};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
