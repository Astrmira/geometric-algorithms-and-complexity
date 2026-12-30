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
let Jv=lift(U[0]),Jw=lift(U[1]),Cv=out(U[0],U[0]),Cw=out(U[1],U[1]),basisChecks=0;
A(jet.every((a,i)=>norm(a).eq(4)&&jet.every((b,j)=>i===j||dot(a,b).eq(0))),'orthogonal full firstjet basis each squared norm four');basisChecks++;
A(vecEq(comp(Jv),Cv)&&vecEq(comp(Jw),Cw)&&norm(proj0(Jv)).eq(0)&&norm(proj0(Jw)).eq(0),'exact normalized constant and linear block lifts');basisChecks++;
let banks=[],actualSphereChecks=0,firstjetProjectionChecks=0,exactCompressedIdentityChecks=0,constantDominanceChecks=0,lowResidualControls=0,highResidualControls=0,sameGroupDifferenceChecks=0,lowAnchorSquaredChecks=0,highAnchorSquaredChecks=0,linearDominantControls=0;
for(let L of [8,16,32,64,120,200,400]){
 let s=dyad(L),kappa=q(1,1024),C0=scale(Cv,s.pow(2)),C2=scale(Cw,s.mul(kappa)),W=[add(V0,scale(Jv,s.pow(2))),Ds[0],add(Ds[1],scale(Jw,s.mul(kappa))),Ds[2]];
 A(norm(C0).eq(s.pow(4))&&norm(C2).eq(s.pow(2).mul(kappa.pow(2))),'exact constant block scale and dominated linear map operator norm');constantDominanceChecks++;
 let low=[],high=[];
 function evaluate(u){
  let x=sx(u),X=v(1,...x),V=out(X,X),h=q(1).add(x[3]).div(2),t=x.slice(0,3),coef=[h.pow(2),...t.map(z=>z.mul(h))],proj=jet.reduce((r,a,i)=>add(r,scale(a,coef[i])),Array(25).fill(q(0))),w=W.reduce((r,a,i)=>add(r,scale(a,coef[i])),Array(25).fill(q(0))),M=sub(V,w),Y=scale(pv(X),q(1).div(h)),def=sub(sub(out(Y,Y),C0),scale(C2,u[1]));
  A(norm(x).eq(1)&&norm(Y).eq(norm(u).add(norm(u).pow(2).div(8))),'actual sphere point and exact stereographic Y block');actualSphereChecks++;
  A(vecEq(proj,proj0(V))&&t.every((z,i)=>z.div(h).eq(u[i])),'exact coefficients h²,h*t in graph-matched firstjet eval');firstjetProjectionChecks++;
  A(vecEq(comp(M),scale(def,h.pow(2))),'exact compressed residual matrix identity with actual graph-matched coefficients');exactCompressedIdentityChecks++;
  return {u,x,Y,def,D2:norm(def),M2:norm(M)};
 }
 for(let sg of [-1,1])for(let j of [-2,-1,0,1,2])for(let k of [-1,0,1]){
   let z=evaluate(v(s.mul(sg).add(s.pow(2).mul(j)),s.pow(2).mul(k),s.pow(2).mul(q(j-k,2))));A(z.D2.cmp(s.pow(6).mul(128))<=0&&z.D2.cmp(s.pow(6).div(8))>=0,'actual small-residual opposite cloud has order s³ compressed defect');low.push({sg,...z});lowResidualControls++;
 }
 for(let u of [v(0,0,0),v(0,s.mul(2),0),v(s,s.div(2),0),v(s.mul(-2),0,0),v(q(1,4),0,0)]){
  let z=evaluate(u);A(z.D2.cmp(s.pow(4).div(16))>=0,'actual high residual branch');A(d2(z.x,x0).pow(2).cmp(z.D2.mul(64))<=0,'actual squared physical distance to base bounded by compressed residual norm');high.push(z);highResidualControls++;highAnchorSquaredChecks++;
 }
 for(let i=0;i<low.length;i++){let a=low[i],anchor=low.find(x=>x.sg===a.sg&&x.u[0].eq(s.mul(a.sg))&&x.u[1].eq(0)&&x.u[2].eq(0));A(anchor!==undefined,'actual same-sign anchor label present');
   A(d2(a.x,anchor.x).pow(2).cmp(a.D2.mul(64))<=0,'actual physical squared distance to same-sign anchor charged to individual residual');lowAnchorSquaredChecks++;
   for(let j=0;j<i;j++){let b=low[j];if(b.sg!==a.sg)continue;A(dot(a.Y,b.Y).cmp(0)>0,'same-cloud actual vectors have positive cosine');
    A(norm(sub(out(a.Y,a.Y),out(b.Y,b.Y))).cmp(s.pow(2).mul(d2(a.Y,b.Y)).div(4))>=0,'exact rank-one same sign lower Lipschitz inequality');
    A(d2(a.u,b.u).mul(s.pow(2)).cmp(a.D2.add(b.D2).mul(64))<=0,'difference absorbed by small linear block, residual norm controls same-sign separation');sameGroupDifferenceChecks++;
   }
 }
 // Explicit linear-dominant graph, C0=0 and C1=s vv^T; after u=s v scaling its tangent equation is vv^T = v_1 e1 e1^T.
 let Wlin=[V0,add(Ds[0],scale(Jv,s)),Ds[1],Ds[2]],u=v(s,0,0),x=sx(u),X=v(1,...x),V=out(X,X),h=q(1).add(x[3]).div(2),coef=[h.pow(2),...x.slice(0,3).map(z=>z.mul(h))],w=Wlin.reduce((r,a,i)=>add(r,scale(a,coef[i])),Array(25).fill(q(0))),Y=scale(pv(X),q(1).div(h)),Dlin=sub(out(Y,Y),scale(Cv,s.pow(2)));
 A(vecEq(comp(sub(V,w)),scale(Dlin,h.pow(2)))&&vecEq(add(comp(Wlin[1]),scale(Cv,s.neg())),Array(25).fill(q(0))),'actual distinct linear-dominant moving system compressed identity');linearDominantControls++;
 banks.push({L,low:low.length,high:high.length});
}
let affineMatrixSolutionChecks=0,affineInterpolationChecks=0,translatedFirstjetChecks=0;
let sol=[v(0,0,0),v(1,0,0),v(0,1,0),v(0,0,1)];
for(let u of sol){let A0=[u[0],q(0),q(0),q(0),u[1],q(0),q(0),q(0),u[2]];A(vecEq(out(u,u),A0),'actual finite affine rank-one matrix equation has these four solutions');affineMatrixSolutionChecks++;
 let fs=[q(1).sub(u.reduce((s,z)=>s.add(z),q(0))),...u];for(let j=0;j<4;j++)A(fs[j].eq(j===sol.indexOf(u)?1:0),'affine functions interpolate all four exact solutions');affineInterpolationChecks+=4;}
let V=v(q(1,2),q(-1,5),q(1,3));
for(let u of [...sol,V,v(q(1,8),q(2,7),q(3,5))]){let A0=scale(out(V,V),q(-1)),L=add(out(V,u),out(u,V));A(vecEq(sub(sub(out(u,u),A0),L),out(sub(u,V),sub(u,V))),'exact translated full firstjet affine matrix equation normal form');translatedFirstjetChecks++}
const result={basisChecks,banks,actualSphereChecks,firstjetProjectionChecks,exactCompressedIdentityChecks,constantDominanceChecks,lowResidualControls,highResidualControls,sameGroupDifferenceChecks,lowAnchorSquaredChecks,highAnchorSquaredChecks,linearDominantControls,affineMatrixSolutionChecks,affineInterpolationChecks,translatedFirstjetChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
