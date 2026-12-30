"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const X0=v(1,0,0,0,1),e1=v(0,1,0,0,0),e2=v(0,0,1,0,0),e3=v(0,0,0,1,0),N=v(0,0,0,0,1);
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),DV=w=>add(outer(X0,w),outer(w,X0)),V0=outer(X0,X0),D1=DV(e1),D2=DV(e2),D3=DV(e3),J2=sub(scale(outer(e1,e1),q(4)),scale(DV(N),q(2)));
const sphereRel=v(-1,0,0,0,0);function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
function PV(M){let r=M.slice(),T=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){let Pi=v(0,0,0,0,0);Pi[i]=q(1);Pi=sub(Pi,scale(X0,dot(Pi,X0).div(2)));let Pj=v(0,0,0,0,0);Pj[j]=q(1);Pj=sub(Pj,scale(X0,dot(Pj,X0).div(2)));T.push(dot(M,outer(Pi,Pj)))}return T}
function lift(p){let den=q(1).add(norm(p));return v(...scale(p,q(2).div(den)),q(2).div(den).sub(1))}
let rankChecks=0,blockChecks=0,exactZeroSetControls=0;
for(let B0 of [[V0,D1,D2,J2],[V0,D1,D2,D3]]){A(rank(B0)===4&&B0.every(M=>sr(M).eq(0)),'actual rank4 subspace in exact sphere restriction hyperplane');rankChecks++}
A(rank([V0,D1,D2,J2,D3])===5,'missing tangent is not in degenerate fixed W');rankChecks++;
A(norm(PV(V0)).eq(0)&&norm(PV(D1)).eq(0)&&norm(PV(D2)).eq(0)&&norm(PV(D3)).eq(0),'base and all tangent jet matrices compress to zero');blockChecks+=4;
A(vecEq(PV(J2),scale(outer(e1,e1),q(4))),'exceptional compressed W rank-one exact generator');blockChecks++;
let degeneracyBanks=[],degenerateResidualUpperChecks=0,degenerateResidualLowerChecks=0,degenerateParabolicChecks=0,degenerateDistanceRatioChecks=0;
for(let L of [2,4,8,16,32,64,120,200,400]){
 let t=dyad(L),ss=lift(v(t,t.pow(2),0)),X=v(1,...ss),V=outer(X,X),h=sub(X,X0);
 A(norm(ss).eq(1)&&sr(V).eq(0),'true rational sphere point and evaluation');
 let Vh=add(add(V0,scale(D1,t.mul(2))),add(scale(D2,t.pow(2).mul(2)),scale(J2,t.pow(2)))),err=sub(V,Vh),D0=norm(err);
 A(D0.cmp(t.pow(6).mul(1024))<=0,'explicit W linear combination has squared residual O(t^6)');degenerateResidualUpperChecks++;
 let ab=ss[0].mul(ss[1]),block=PV(V);A(block[1*5+2].eq(ab)&&ab.abs().cmp(t.pow(3).mul(2))>=0,'compressed tangent cross entry omitted by all W vectors gives cubic norm lower bound');degenerateResidualLowerChecks++;
 A(norm(h).cmp(t.pow(2))>=0&&norm(h).cmp(t.pow(2).mul(8))<=0,'actual chord distance squared order t^2');degenerateDistanceRatioChecks++;
 A(ss[1].pow(2).cmp(t.pow(3).mul(8))<=0&&ss[0].mul(ss[1]).abs().cmp(t.pow(3).mul(8))<=0&&ss[0].pow(3).abs().cmp(t.pow(3).mul(8))<=0,'actual parabolic key/transverse inequalities');degenerateParabolicChecks++;
 degeneracyBanks.push({L,residualSquaredUpper:D0.str(),cubicCross:ab.str(),distanceSquared:norm(h).str()});
}
let regularBanks=[],regularResidualUpperChecks=0,regularResidualLowerChecks=0,regularTangentBlockChecks=0;
for(let L of [2,4,8,16,32,64,120,200]){
 let t=dyad(L),ss=lift(v(t,t.mul(q(2,3)),t.mul(q(-1,4)))),X=v(1,...ss),V=outer(X,X),Vh=add(V0,add(scale(D1,ss[0]),add(scale(D2,ss[1]),scale(D3,ss[2])))),err=sub(V,Vh),h=sub(X,X0),pX=sub(X,scale(X0,dot(X,X0).div(2))),block=PV(V);
 A(norm(err).cmp(norm(h).pow(2).mul(16))<=0,'explicit nondegenerate complete first jet approximation residual norm O(distance squared)');regularResidualUpperChecks++;
 A(vecEq(block,outer(pX,pX))&&norm(block).eq(norm(pX).pow(2)),'exact compressed actual eval rank-one with block norm squared');regularTangentBlockChecks++;
 A(norm(pX).cmp(norm(h).div(4))>=0,'compressed block provides uniform quadratic-residual lower in local distance');regularResidualLowerChecks++;
 regularBanks.push({L,dist2:norm(h).str(),blockNorm: norm(pX).str()});
}
let isolationBanks=[],factorChecks=0,isolatingProductChecks=0,independenceChecks=0,actualSpherePoints=0;
let sd=2632;const rng=n=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return (sd>>>7)%n};
for(let trial=0;trial<20;trial++){
 let pts=[];while(pts.length<5){let p=lift(v(q(rng(21)-10,11),q(rng(21)-10,11),q(rng(21)-10,11)));if(!pts.some(x=>vecEq(x,p)))pts.push(p)}
 A(pts.every(p=>norm(p).eq(1)),'actual distinct S3 sample');actualSpherePoints+=pts.length;
 A(rank(pts.map(p=>outer(v(1,...p),v(1,...p))))===5,'independent actual five sphere evaluation rows');independenceChecks++;
 for(let j=0;j<5;j++){let target=pts[j],rest=pts.filter((_,i)=>i!==j),f=[];
  for(let k=0;k<2;k++){let a=rest[2*k],b=rest[2*k+1],u=sub(b,a),r0=sub(target,a),n=sub(r0,scale(u,dot(r0,u).div(norm(u))));
   A(norm(n).cmp(0)>0&&dot(n,sub(a,a)).eq(0)&&dot(n,sub(b,a)).eq(0)&&dot(n,sub(target,a)).eq(norm(n)),'exact affine isolating factor vanishes on its pair but nonzero at target');factorChecks++;
   f.push(x=>dot(n,sub(x,a)));
  }
  for(let i=0;i<5;i++){let z=f[0](pts[i]).mul(f[1](pts[i]));A(z.eq(0)===(i!==j),'exact quadratic product isolates target among five actual sphere points');isolatingProductChecks++;}
 }
 isolationBanks.push({trial,points:pts.length});
}
const result={rankChecks,blockChecks,degeneracyBanks,degenerateResidualUpperChecks,degenerateResidualLowerChecks,degenerateParabolicChecks,degenerateDistanceRatioChecks,regularBanks,regularResidualUpperChecks,regularResidualLowerChecks,regularTangentBlockChecks,isolationBanks,factorChecks,isolatingProductChecks,independenceChecks,actualSpherePoints};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
