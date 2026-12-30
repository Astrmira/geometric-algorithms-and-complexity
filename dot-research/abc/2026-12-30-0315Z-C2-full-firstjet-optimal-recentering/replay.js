"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y)));
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),basis=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)basis.push(add(out(E[i],E[j]),out(E[j],E[i])));
for(let j=1;j<5;j++)basis.push(add(out(E[0],E[0]),out(E[j],E[j])));
A(rank(basis)===14&&basis.every(a=>sr(a).eq(0)),'exact basis of sphere symmetric restriction hyperplane');
function comp(M,X){let p=E.map(e=>sub(e,scale(X,dot(e,X).div(norm(X)))));return p.flatMap(u=>p.map(v0=>dot(M,out(u,v0))))}
function liftFrame(p){let D=q(1).add(norm(p)),x=v(...scale(p,q(2).div(D)),q(2).div(D).sub(1)),vs=[];
 for(let j=0;j<3;j++){let u=v(...Array.from({length:3},(_,i)=>i===j?1:0));vs.push(v(...sub(u,scale(p,p[j].mul(2).div(D))),p[j].mul(-2).div(D)))}
 return {x,vs};
}

function transpose(M){return M[0].map((_,j)=>M.map(r=>r[j]))}
function inverse(M){
 let n=M.length,R=M.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>q(i===j?1:0))]);
 for(let c=0;c<n;c++){let k=c;while(k<n&&R[k][c].eq(0))k++;A(k<n,'invertible projection');[R[k],R[c]]=[R[c],R[k]];let p=R[c][c];R[c]=R[c].map(z=>z.div(p));for(let i=0;i<n;i++)if(i!==c){let a=R[i][c];R[i]=sub(R[i],scale(R[c],a))}}
 A(R.every((r,i)=>r.slice(0,n).every((z,j)=>z.eq(i===j?1:0))),'exact inverse row-reduction');
 return R.map(r=>r.slice(n));
}
function makejet(p){let {x,vs}=liftFrame(p),X=v(1,...x),V=out(X,X),D=vs.map(u=>add(out(X,v(0,...u)),out(v(0,...u),X)));return {X,x,vs,J:[V,...D]}}
const zero=Array(25).fill(q(0));
function graph(W,B){let M=B.J.map(b=>W.map(w=>dot(b,w).div(4))),C=transpose(inverse(M));let match=C.map(a=>W.reduce((s,b,i)=>add(s,scale(b,a[i])),zero));for(let i=0;i<4;i++)A(B.J.every((b,j)=>dot(b,match[i]).eq(i===j?4:0)),'exact graph matching');return match}
function lift(B,u){let U=v(0,...u),M=add(out(U,U),scale(add(out(B.X,v(0,...B.x)),out(v(0,...B.x),B.X)),q(-1,2)));return sub(M,B.J.reduce((s,b)=>add(s,scale(b,dot(b,M).div(4))),zero))}
const base=makejet(v(0,0,0));let banks=[],orthonormalFrameChecks=0,exactGraphChecks=0,zeroAtNewBaseChecks=0,squareBlockLimits=0,linearBlockLimits=0,oldPositiveScaleChecks=0,smallNewScaleChecks=0,distinctPerturbationChecks=0,graphMismatchChecks=0;
for(let L of [4,8,16,32,64,120,200,400]){
 let s=dyad(L);
 for(let u0 of [v(1,q(1,2),0),v(q(-1,4),q(1,2),q(3,4)),v(q(1,8),q(-3,7),q(1,2))]){
  let nxt=makejet(scale(u0,s.div(2))),Z=v(0,...u0,0),J=[...nxt.J],old=graph(J,base),C=old.map(M=>comp(M,base.X));
  A(norm(nxt.x).eq(1)&&nxt.vs.every((u,i)=>norm(u).eq(1)&&dot(nxt.x,u).eq(0)&&nxt.vs.every((w,j)=>i===j||dot(u,w).eq(0))),'physical orthonormal translated frame');orthonormalFrameChecks++;
  A(rank(J)===4&&J.every(M=>sr(M).eq(0)),'actual translated fulljet graph');exactGraphChecks++;
  let U=base.vs.map(u=>v(0,...u));
  A(norm(add(scale(C[0],q(1).div(s.pow(2))),out(Z,Z))).cmp(s.pow(2).mul(128))<0,'translated normalized constant approaches negative rank-one square');squareBlockLimits++;
  for(let i=0;i<3;i++){
   let expect=add(out(Z,U[i]),out(U[i],Z));
   A(norm(sub(scale(C[i+1],q(1).div(s)),expect)).cmp(s.pow(2).mul(128))<0,'translated derivative block approaches symmetrized cross term');linearBlockLimits++;
  }
  A(norm(C[0]).cmp(s.pow(4).div(1000))>0,'old-base scale positive order s');oldPositiveScaleChecks++;
  let newC=graph(J,nxt).map(M=>comp(M,nxt.X));A(newC.every(C=>norm(C).eq(0)),'exact recentering collapses all blocks');zeroAtNewBaseChecks++;
  function E(M,base,G){let a=base.J.map(b=>dot(M,b).div(4));return sub(M,G.reduce((r,b,i)=>add(r,scale(b,a[i])),zero))}
  let V=nxt.J[0];A(norm(E(V,base,old)).eq(0)&&nxt.J.slice(1).every(M=>norm(E(M,base,old)).eq(0)),'old graph mismatch vanishes at translated frame and all first tangents');graphMismatchChecks+=4;
  let Jpert=[add(J[0],scale(lift(nxt,nxt.vs[0]),s.pow(4))),...J.slice(1)],oldP=graph(Jpert,base),newP=graph(Jpert,nxt);
  A(rank([...Jpert,...J])===5,'perturbation changes actual graph subspace');distinctPerturbationChecks++;
  let CP=oldP.map(M=>comp(M,base.X)),NCP=newP.map(M=>comp(M,nxt.X));
  A(norm(CP[0]).cmp(s.pow(4).div(1000))>0,'perturbed old-base scale still order s');oldPositiveScaleChecks++;
  A(norm(NCP[0]).eq(s.pow(8))&&NCP.slice(1).every(M=>norm(M).eq(0)),'perturbed newly recentered scale is exactly s², linear map zero');smallNewScaleChecks++;
  let err=E(V,base,oldP),errN=E(V,nxt,newP);
  A(vecEq(E(err,nxt,newP),errN),'new mismatch annihilates old graph matched component exactly');graphMismatchChecks++;
 }
 banks.push({L,translations:3});
}
const result={banks,orthonormalFrameChecks,exactGraphChecks,zeroAtNewBaseChecks,squareBlockLimits,linearBlockLimits,oldPositiveScaleChecks,smallNewScaleChecks,distinctPerturbationChecks,graphMismatchChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
