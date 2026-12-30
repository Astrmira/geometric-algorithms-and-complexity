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
const u3=[v(1,0,0),v(0,1,0),v(0,0,1)];
function pv(X){return sub(X,scale(X0,dot(X,X0).div(norm(X0))))}
function comp(M){return E.flatMap(a=>E.map(b=>dot(M,out(pv(a),pv(b)))))}
function proj0(M){return jet.reduce((s,a)=>add(s,scale(a,dot(M,a).div(norm(a)))),Array(25).fill(q(0)))}
function lift(v0){let J=add(out(v0,v0),DV(scale(N,q(-1,2))));return sub(J,proj0(J))}
function sx(u){let h=q(1).div(q(1).add(norm(u).div(4)));return v(...scale(u,h),h.mul(2).sub(1))}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
let rootChecks=0,derivativeRankChecks=0,secondJetTransverseChecks=0;
for(let mode of [0,1]){
 let inds=mode===0?[0,1,2]:[1,2],sol=[v(0,0,0),...inds.map(i=>u3[i])];
 for(let Z of sol){
  let B0=inds.reduce((s,i)=>add(s,scale(out(u3[i],u3[i]),Z[i])),Array(9).fill(q(0)));A(vecEq(out(Z,Z),B0),'actual normalized affine matrix solution');rootChecks++;
  let D=u3.map((w,j)=>sub(add(out(Z,w),out(w,Z)),inds.includes(j)?out(w,w):Array(9).fill(q(0)))),r=rank(D),at0=norm(Z).eq(0);
  A(r===(mode===1&&at0?2:3),'exact normalized residual derivative rank at actual solutions');derivativeRankChecks++;
  if(mode===1&&at0){A(norm(D[0]).eq(0)&&rank([...D,scale(out(u3[0],u3[0]),q(2))])===3,'rank2 zero noncanceling second kernel jet');secondJetTransverseChecks++}
 }
}
const J=U.map(lift),C=U.map(u=>out(u,u));
let normalizedBanks=[],actualSphereChecks=0,actualNormalizedIdentityChecks=0,pointwiseAnchorBoundChecks=0,splitAnchorChecks=0,positiveMinimumChecks=0,regularRootChecks=0,upperResidualChecks=0;
for(let L of [4,8,16,32,64,120,200,400]){
 let sigma=dyad(L);
 for(let kind of [0,1,2,3]){
  let a=dyad(Math.max(2,L)),eta=kind===2?a.pow(2):kind===3?a.pow(2).neg():q(0),inds=kind===0?[0,1,2]:[1,2];
  let C0=scale(C[0],sigma.pow(2).mul(eta)),Ci=C.map((z,i)=>inds.includes(i)?scale(z,sigma):Array(25).fill(q(0))),W=[add(V0,scale(J[0],sigma.pow(2).mul(eta))),...Ds.map((d,i)=>inds.includes(i)?add(d,scale(J[i],sigma)):d)];A(rank(W)===4,'actual graph complement rank4');
  let roots=kind===0?[v(0,0,0),...u3]:kind===2?[v(a,0,0),v(a.neg(),0,0),u3[1],u3[2]]:[v(0,0,0),u3[1],u3[2]],checks=0;
  for(let v0 of roots)for(let jj of [0,1,8,32]){
   let d=sigma.mul(dyad(jj)),h=v(d,d.div(3),d.div(5)),vn=add(v0,h),u=scale(vn,sigma),x=sx(u),X=v(1,...x),V=out(X,X),H=q(1).add(x[3]).div(2),co=[H.pow(2),...x.slice(0,3).map(z=>z.mul(H))],G=W.reduce((r,a,i)=>add(r,scale(a,co[i])),Array(25).fill(q(0))),Y=scale(pv(X),q(1).div(H)),def=sub(sub(out(Y,Y),C0),Ci.reduce((s,a,i)=>add(s,scale(a,u[i])),Array(25).fill(q(0)))),Dn=scale(def,q(1).div(sigma.pow(2)));
   A(norm(x).eq(1),'actual rational physical sphere site from normalized root neighborhood');actualSphereChecks++;
   A(vecEq(comp(sub(V,G)),scale(def,H.pow(2))),'actual moving W compressed matrix identity');
   let Ybar=scale(Y,q(1).div(sigma)),expected=sub(sub(out(Ybar,Ybar),scale(C[0],eta)),inds.reduce((s,i)=>add(s,scale(C[i],vn[i])),Array(25).fill(q(0))));
   A(vecEq(expected,Dn),'normalized matrix algebra exactly after scaling nonzero sigma');actualNormalizedIdentityChecks++;
   let vref=v0;
   // For split case, assign to correct near-axis anchor by sign if a perturbation crosses zero.
   if(kind===2&&v0[1].eq(0)&&v0[2].eq(0)){vref=v(vn[0].cmp(0)>=0?a:a.neg(),0,0);splitAnchorChecks++;}
   else if(kind===3&&norm(v0).eq(0))positiveMinimumChecks++;
   else regularRootChecks++;
   let xref=sx(scale(vref,sigma)),D2=norm(def);
   A(d2(x,xref).pow(2).cmp(D2.mul(512))<=0,'actual squared physical distance from moving anchor controlled by actual compressed residual norm');pointwiseAnchorBoundChecks++;
   A(norm(sub(V,G)).cmp(sigma.pow(4).mul(128))<=0,'actual approximate sphere eval residual small absolute rescaled regime');upperResidualChecks++;checks++;
  }
  normalizedBanks.push({L,kind,checks});
 }
}
const result={rootChecks,derivativeRankChecks,secondJetTransverseChecks,normalizedBanks,actualSphereChecks,actualNormalizedIdentityChecks,pointwiseAnchorBoundChecks,splitAnchorChecks,positiveMinimumChecks,regularRootChecks,upperResidualChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
