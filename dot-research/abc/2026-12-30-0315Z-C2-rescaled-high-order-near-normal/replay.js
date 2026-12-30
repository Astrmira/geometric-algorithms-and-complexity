"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),X0=v(1,0,0,0,1),x0=v(0,0,0,1),N=v(0,0,0,0,1);
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),U=[E[1],E[2],E[3]],V0=out(X0,X0),DV=v0=>add(out(X0,v0),out(v0,X0)),Ds=U.map(DV),jet=[V0,...Ds];
function pv(X){return sub(X,scale(X0,dot(X,X0).div(2)))}
function comp(M){return E.flatMap(a=>E.map(b=>dot(M,out(pv(a),pv(b)))))}
function proj0(M){return jet.reduce((s,a)=>add(s,scale(a,dot(M,a).div(norm(a)))),Array(25).fill(q(0)))}
function lift(v0){let J=add(out(v0,v0),DV(scale(N,q(-1,2))));return sub(J,proj0(J))}
function sx(u){let d=q(1).add(norm(u).div(4)),h=q(1).div(d);return v(...scale(u,h),h.mul(2).sub(1))}

let J1=lift(U[0]),J3=lift(U[2]),J12=sub(sub(lift(add(U[0],U[1])),lift(U[0])),lift(U[1])),C1=out(U[0],U[0]),C3=out(U[2],U[2]),C12=add(out(U[0],U[1]),out(U[1],U[0]));
// lift(v) assumes |v|²=1; correct polarization radial coefficient by using sphere constraint quadratic lift.
function liftQ(u){let J=add(out(u,u),DV(scale(N,norm(u).mul(q(-1,2)))));return sub(J,proj0(J))}
J12=sub(sub(liftQ(add(U[0],U[1])),liftQ(U[0])),liftQ(U[1]));
A(vecEq(comp(J1),C1)&&vecEq(comp(J3),C3)&&vecEq(comp(J12),C12),'exact physical graph-matched rank-one and cross lifts');
let banks=[],exactLimitGraphChecks=0,limitFirstNonzeroChecks=0,physicalSphereChecks=0,actualCompressedResidualChecks=0,normalGraphErrorChecks=0,featureTaylorChecks=0,actualScoreIdentityChecks=0,strictScoreMarginChecks=0,approximatedScoreSignChecks=0,nonNearNormalContrast=0;
for(let L of [4,8,16,32,64,120,200,400]){
 let s=dyad(L);
 for(let m of [3,4]){
 let C=m===3?C3:C12,J=m===3?J3:J12,W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(J,s))];
 for(let r0 of [q(0),q(1,4),q(-1,7),dyad(40)]){
  let h=v(r0,r0.pow(2),m===3?q(0):r0.pow(3)),Z=v(0,...h,0),F=sub(sub(out(Z,Z),scale(C1,h[1])),scale(C,h[2]));
  A(F[6].eq(0)&&(m===3?F[18].eq(0):F[7].eq(0)),'exact two limiting selected normal rows vanish on graph');exactLimitGraphChecks++;
  A((m===3?F[7]:F[12]).eq(r0.pow(m)),'exact cubic or quartic first surviving residual entry');limitFirstNonzeroChecks++;
 }
 for(let hL of [Math.max(8,L),Math.max(8,2*L),Math.max(8,Math.floor(L/2))]){
 let a=dyad(hL),labels=[];
 for(let k of [-3,-2,-1,0,1,2,3]){
   let t=a.mul(k),eta=a.pow(m),e1=eta.mul(k===0?1:0),e2=eta.mul(k===0?0:k%2),Y0=t.pow(2),Z0=m===3?q(0):t.pow(3),V=v(t,Y0.add(e1),Z0.add(e2)),u=scale(V,s),x=sx(u),X=v(1,...x),P=out(X,X),hh=q(1).add(x[3]).div(2),coef=[hh.pow(2),...x.slice(0,3).map(z=>z.mul(hh))],match=W.reduce((o,b,i)=>add(o,scale(b,coef[i])),Array(25).fill(q(0))),mis=sub(P,match),Y=scale(pv(X),q(1).div(hh.mul(s))),F=sub(sub(out(Y,Y),scale(C1,V[1])),scale(C,V[2]));
   A(norm(x).eq(1),'actual rational sphere label');physicalSphereChecks++;
   A(vecEq(comp(mis),scale(F,hh.pow(2).mul(s.pow(2)))),'actual rescaled physical residual identity');actualCompressedResidualChecks++;
   let F2=norm(F),graphDist=norm(v(e1,e2));A(graphDist.cmp(F2.mul(4))<=0,'actual label to graph controlled by normalized residual');normalGraphErrorChecks++;
   let phi=v(...scale(x.slice(0,3),q(1).div(s)),x[3].sub(1).div(s.pow(2))),poly=m===3?v(t,t.pow(2),0,t.pow(2).mul(q(-1,2))):v(t.sub(s.pow(2).mul(t.pow(3)).div(4)),t.pow(2),t.pow(3),t.pow(2).mul(q(-1,2))),noise=sub(phi,poly);
   A(norm(noise).cmp(F2.mul(1024))<=0,'actual physical feature Taylor remainder bounded by normalized residual');featureTaylorChecks++;
   A(norm(noise).cmp(a.pow(2).div(16384))<0,'small selected Taylor errors relative to label spacing');labels.push({x,phi,poly,noise});
 }
 for(let sg of [-1,1])for(let m0 of [0,2,4,5]){
   let ell=v(q(sg,2),q(1,8),q(1,16),q(1,2)),n=v(s.mul(ell[0]),s.mul(ell[1]),s.mul(ell[2]),ell[3]),vals=labels.map(l=>dot(l.phi,ell)),mid=vals[m0].add(vals[m0+1]).div(2),d=ell[3].add(mid.mul(s.pow(2)));A(norm(n).cmp(1)<=0&&norm(n.slice(0,3)).cmp(s.pow(2))<=0,'actual near-normal physical query coefficient bound');
   for(let i=0;i<labels.length;i++){let l=labels[i],actual=dot(n,l.x).sub(d),normalized=vals[i].sub(mid),approx=dot(l.poly,ell).sub(mid);
    A(actual.eq(normalized.mul(s.pow(2))),'full original physical score equals normalized feature score');actualScoreIdentityChecks++; 
    A(normalized.abs().cmp(a.div(16))>=0&&actual.abs().cmp(s.pow(2).mul(a).div(16))>=0,'both physical and rescaled strict margins verified');strictScoreMarginChecks++;
    A(approx.cmp(0)===normalized.cmp(0)&&approx.abs().cmp(a.div(32))>=0,'bounded polynomial feature preserves positives and negatives');approximatedScoreSignChecks++;
   }
 }
 // Exact tangent-direction contrast: original n_T=(1,0,0) rescales to coefficient 1/s, not bounded.
 A(dot(v(q(1).div(s),0,0,0),labels[0].phi).mul(s.pow(2)).eq(labels[0].x[0]),'unrestricted tangent physical score has unbounded normalized coefficient');nonNearNormalContrast++;
 banks.push({L,m,hL,labels:labels.length});
 }
 }
}
const result={banks,exactLimitGraphChecks,limitFirstNonzeroChecks,physicalSphereChecks,actualCompressedResidualChecks,normalGraphErrorChecks,featureTaylorChecks,actualScoreIdentityChecks,strictScoreMarginChecks,approximatedScoreSignChecks,nonNearNormalContrast};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
