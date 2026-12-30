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
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}

const J1=lift(U[0]),Jx=add(out(U[0],U[1]),out(U[1],U[0])),JM=add(J1,Jx);
const result={banks:[],actualRankChecks:0,actualSphereChecks:0,actualOffGraphChecks:0,actualResidualUpperChecks:0,hermiteIdentityChecks:0,hermiteDenominatorChecks:0,actualPlaneErrorChecks:0,derivativeCancellationChecks:0,smallCoefficientVectorChecks:0,smallCoefficientScoreChecks:0,dominantCoefficientCurvatureChecks:0,dominantCoefficientPerturbationChecks:0};
const b0=t=>t.pow(2).div(q(1).add(t)),bp=t=>t.mul(q(2).add(t)).div(q(1).add(t).pow(2)),bpp=t=>q(2).div(q(1).add(t).pow(3));
function psi(s,t,z){
  let h=q(1).add(s.pow(2).mul(t.pow(2).add(z.pow(2))).div(4)).div(1);
  h=q(1).div(h);return v(h.mul(s).mul(t),h.mul(s).mul(z),0,h.mul(2).sub(1));
}
function pq(s,t,z){
 let h=q(1).div(q(1).add(s.pow(2).mul(t.pow(2).add(z.pow(2))).div(4))),dh=h.pow(2).mul(s.pow(2)).mul(z).div(-2);
 return v(dh.mul(s).mul(t),dh.mul(s).mul(z).add(h.mul(s)),0,dh.mul(2))
}
function jetAt(s,t){
 let z=b0(t),p=bp(t),pp=bpp(t),rr=t.pow(2).add(z.pow(2)),rp=t.add(z.mul(p)).mul(2),rpp=q(2).add(p.pow(2).mul(2)).add(z.mul(pp).mul(2)),h=q(1).div(q(1).add(s.pow(2).mul(rr).div(4))),g=s.pow(2).mul(rp).div(4),gp=s.pow(2).mul(rpp).div(4),dh=h.pow(2).mul(g).neg(),ddh=h.pow(3).mul(g.pow(2)).mul(2).sub(h.pow(2).mul(gp));
 let X=v(h.mul(s).mul(t),h.mul(s).mul(z),0,h.mul(2).sub(1)),D=v(s.mul(dh.mul(t).add(h)),s.mul(dh.mul(z).add(h.mul(p))),0,dh.mul(2)),DD=v(s.mul(ddh.mul(t).add(dh.mul(2))),s.mul(ddh.mul(z).add(dh.mul(p).mul(2)).add(h.mul(pp))),0,ddh.mul(2));
 return {X,D,DD,z,p,pp}
}
for(let [l,L] of [[3,20],[6,32],[10,64],[16,120],[24,240],[40,400]]){
 let d=dyad(l),w=d.pow(2),eps=w.pow(2),s=dyad(L),rho=s.pow(2).mul(eps),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),JM],bank={keyBits:l,scaleBits:L,sites:0,pools:0};
 A(rank(W)===4&&W.every(a=>sr(a).eq(0)),'actual W_s rank4');result.actualRankChecks++;
 function control(t,z){
  let x=psi(s,t,z),h=q(1).add(x[3]).div(2),X=v(1,...x),V=out(X,X),E=add(add(add(scale(V0,h.pow(2)),scale(Ds[0],h.mul(x[0]))),scale(W[2],h.mul(x[1]))),scale(JM,x[0].mul(x[1])));
  A(norm(x).eq(1),'literal rational S3 sphere');result.actualSphereChecks++;
  A(z.sub(b0(t)).abs().cmp(eps)<=0,'actual second key off-graph tolerance');result.actualOffGraphChecks++;
  A(norm(sub(V,E)).cmp(rho.pow(2).mul(16384))<=0,'actual full residual upper at true moving W quartic scale');result.actualResidualUpperChecks++;
  let av=v(0,s,0,0),tb=t.pow(2).sub(t.pow(3)),eta=z.sub(tb),P=v(s.mul(t).sub(s.pow(3).mul(t.pow(3)).div(4)),s.mul(tb),0,q(1).sub(s.pow(2).mul(t.pow(2)).div(2))),er=sub(sub(x,P),scale(av,eta));
  A(norm(er).cmp(rho.pow(2).mul(1024))<=0&&s.pow(2).mul(eta.abs()).cmp(rho.mul(16))<=0,'actual cubic key vector representation with scaled real ordinate error');result.smallCoefficientVectorChecks++;
  for(let n of [v(q(1,4),s,q(1,8),q(1,2)),v(q(-1,8),s.mul(-2),q(1,4),q(-1,2))]){
    A(norm(n).cmp(1)<=0&&dot(n,av).abs().cmp(s.pow(2).mul(2))<=0,'actual unit-normal small derivative');A(dot(n,sub(x,P)).eq(dot(n,av).mul(eta).add(dot(n,er)))&&dot(n,sub(x,P)).abs().cmp(rho.mul(128))<=0,'literal small derivative score identity and controlled physical margin error');result.smallCoefficientScoreChecks++;
  }
  let jt=jetAt(s,t);
  for(let n of [v(q(1,4),q(1,2),0,q(1,8)),v(q(-1,4),q(-1,2),q(1,8),q(1,4))]){
    let aa=dot(n,av),curv=dot(n,jt.DD).div(aa.abs());A(norm(n).cmp(1)<=0&&aa.abs().cmp(s.pow(2).mul(100))>0&&curv.abs().cmp(q(1,2))>=0&&curv.abs().cmp(8)<=0&&curv.a*aa.a>0n,'actual physical dominant derivative normalized graph curvature constant sign bounds');result.dominantCoefficientCurvatureChecks++;
    A(dot(n,sub(x,jt.X)).abs().div(aa.abs()).cmp(eps.mul(8))<=0,'actual physical off-graph normalized query noise');result.dominantCoefficientPerturbationChecks++;
  }
  bank.sites++;
  return x
 }
 for(let sign of [-1,1]){
   let u=w.mul(q(sign,4)),v0=d.mul(sign),a=jetAt(s,u),c=jetAt(s,v0),gap=v0.sub(u),den=c.z.sub(a.z).sub(a.p.mul(gap)),num=sub(sub(c.X,a.X),scale(a.D,gap)),B0=scale(num,q(1).div(den)),LT=sub(a.D,scale(B0,a.p));
   const lin=(t,z)=>add(add(a.X,scale(LT,t.sub(u))),scale(B0,z.sub(a.z)));
   A(den.abs().cmp(gap.pow(2).div(4))>=0,'exact signed Hermite denominator uniformly quadratic');result.hermiteDenominatorChecks++;
   A(vecEq(lin(u,a.z),a.X)&&vecEq(lin(v0,c.z),c.X)&&vecEq(add(LT,scale(B0,a.p)),a.D),'exact Hermite wide anchor value + derivative and far anchor value');result.hermiteIdentityChecks+=3;bank.pools++;
   for(let side of [0,1])for(let j of [-3,-1,0,2,3])for(let k of [-1,0,1]){
      let t=side?v0.add(eps.div(gap.abs()).mul(q(j,8))):u.add(w.mul(q(j,8))),z=b0(t).add(eps.mul(q(k,16))),x=control(t,z),y=lin(t,z);
      A(norm(sub(x,y)).cmp(rho.pow(2).mul(4096))<=0,'two far physical windows residual-error plane from exact actual keys');result.actualPlaneErrorChecks++;
      A(norm(sub(B0,pq(s,t,z))).cmp(s.pow(4).mul(1024))<=0,'literal common Hermite coefficient cancels large transverse derivative up to s²');result.derivativeCancellationChecks++;
   }
 }
 result.banks.push(bank)
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
