"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}

function words(Q,n){if(!n)return [[]];return words(Q,n-1).flatMap(w=>Array.from({length:Q},(_,j)=>[...w,j]))}
function radix(w,n,R){let u=0n;for(let j=0;j<n;j++)u=u*R+B(w[j]||0);return u}


const result={banks:[],projectiveRescaleChecks:0,shallowExtrapolationChecks:0,exactChartScoreChecks:0,strictTransformedMarginChecks:0,transformedMeanLowerChecks:0};
for(let [Q,d] of [[2,2],[3,2],[2,3],[3,3],[2,4]]){
 let A0=B(4*Q),D0=A0**B(d),BB=4096n*B(Q)*D0**2n,DD=q(D0),all=[];
 for(let j=0;j<=d;j++)for(let x of words(Q,d-j))for(let y of words(Q,j)){
 let U=BB**B(j),V=A0**B(d-j),X=q(radix(x,d,BB)).add(q(U,16n)),T0=D0+radix(y,d,A0),Z=q(U*U).div(q(T0*T0).sub(q(V*V,4n))),H=Z.mul(T0);all.push({j,x,y,X,T0,Z,H,U,V});
 }
 let zero=Array(d).fill(0),first=zero.slice(),second=zero.slice(),right=Array(d).fill(Q-1);first[0]=1;second[1]=1;
 let high=[zero,first,second].map(y=>all.find(r=>r.j===d&&r.y.every((a,i)=>a===y[i]))),lo=[zero,right].map(x=>all.find(r=>r.j===0&&r.x.every((a,i)=>a===x[i]))),Xh=high[0].X,retained=[...new Set([...high,...lo,all[rng(all.length)],all[rng(all.length)]])],N=retained.length,zeta=q(1,A0*A0),min=null;
 let poles=[null,q(0),Xh.neg(),Xh.add(q(1,3)),lo[0].X.add(lo[1].X).div(2).add(q(1,3)),q(1n<<180n)],mixes=[[q(1),q(0),q(0),q(1)],[q(0),q(1),q(1),q(0)],[q(1),q(-1,2),q(1),q(-1,2).add(dyad(60))],[dyad(80),q(1n<<50n),q(-3),q(5)]];
 for(let pole of poles){
  let L=x=>pole===null?q(1):x.sub(pole),J=x=>pole===null?x:q(1),Lh=L(Xh),sh=L(lo[0].X).abs().cmp(L(lo[1].X).abs())>=0?lo[0]:lo[1],Ls=L(sh.X);
  A(retained.every(a=>!L(a.X).eq(0))&&Lh.abs().cmp(Ls.abs().mul(q(3n*BB)))<=0,'all retained projective denominators nonzero and exact shallow-extreme extrapolation bound');result.shallowExtrapolationChecks++;
  let cols=[{S:radix(sh.x,d,BB),T:D0},{S:radix(sh.x,d,BB),T:D0+radix(first,d,A0)}];
  for(let [aa,bb,cc,dd] of mixes){
   let a=aa.div(DD),b=bb,c=cc.div(DD),d0=dd,delta=a.mul(d0).sub(b.mul(c)),P=v(q(13),q(-4),q(1,5)),Q2=v(q(0),q(2,7),q(-3,11)),poly=(R,x)=>R[0].add(R[1].mul(x)).add(R[2].mul(x.pow(2)));
   Q2[0]=poly(Q2,Xh).add(c.mul(high[0].H)).add(d0.mul(high[0].Z)).neg(); // recenter the mixed high height by quadratic shift
   let ordQ=row=>a.mul(row.H).add(b.mul(row.Z)).add(poly(P,row.X)).div(L(row.X).pow(2)),ordH=row=>c.mul(row.H).add(d0.mul(row.Z)).add(poly(Q2,row.X)).div(L(row.X).pow(2)),gamma=null;
   for(let col of cols){let S=q(col.S),T=q(col.T),qcoef=T.mul(2).mul(d0).add(T.pow(2).mul(c)).div(delta),hcoef=T.mul(-2).mul(b).sub(T.pow(2).mul(a)).div(delta),base=v(S.pow(2).mul(-256),S.mul(512),q(-256));
    base=sub(sub(base,scale(P,qcoef)),scale(Q2,hcoef));
    let basePrime=pole===null?base:v(base[2],base[2].mul(2).mul(pole).add(base[1]),poly(base,pole)),normBy=max(q(1),hcoef.abs());
    for(let row of retained){let orig=row.H.mul(T.mul(2)).sub(row.Z.mul(T.pow(2))).sub(row.X.sub(S).pow(2).mul(256)),scaled=orig.div(L(row.X).pow(2)),t=J(row.X).div(L(row.X)),score=poly(basePrime,t).add(qcoef.mul(ordQ(row))).add(hcoef.mul(ordH(row)));
      A(score.eq(scaled)&&score.cmp(0)===orig.cmp(0),'exact parabolic cylinder chart score after Möbius key and ordinate shift/mix');result.exactChartScoreChecks++;let m=score.abs().div(normBy);if(gamma===null||m.cmp(gamma)<0)gamma=m;
    }
    let raw=sh.H.mul(T.mul(2)).sub(sh.Z.mul(T.pow(2))).sub(sh.X.sub(S).pow(2).mul(256));A(raw.cmp(0)>0&&raw.div(Ls.pow(2)).cmp(q(1).div(Ls.pow(2)))<=0,'shallow extreme chosen row retains true hit both separated queries');result.strictTransformedMarginChecks++;
   }
   let mean=retained.reduce((s,r)=>s.add(ordH(r).abs()),q(0)).div(N),ratio=mean.div(gamma),bound=zeta.pow(4).mul(q(BB).pow(2*(d-1))).div(10000*N);A(ratio.cmp(bound)>=0,'exact mean-height budget obstruction persists across this projective transform');result.transformedMeanLowerChecks++;result.projectiveRescaleChecks++;if(min===null||ratio.cmp(min)<0)min=ratio;
  }
 }
 result.banks.push({Q,d,retained:N,poles:poles.length,mixes:mixes.length,minRatio:min.str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
