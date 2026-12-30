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
const result={banks:[],denominatorChecks:0,allExactPowerChecks:0,normalizedTrueHitMarginChecks:0,crossHeightRatioChecks:0,affineShiftRescaleChecks:0,restrictedMeanMarginChecks:0};
for(let [Q,d] of [[2,2],[3,2],[2,3],[3,3],[2,4]]){
 let A0=B(4*Q),D0=A0**B(d),B0=4096n*B(Q)*D0**2n,R=[],cols=[];
 for(let j=0;j<=d;j++)for(let x of words(Q,d-j))for(let y of words(Q,j)){
  let U=B0**B(j),V=A0**B(d-j),X=q(radix(x,d,B0)).add(q(U,16n)),T0=D0+radix(y,d,A0),den=q(T0*T0).sub(q(V*V,4n)),Z=q(U*U).div(den),H=Z.mul(T0);
  A(den.cmp(q(3n*D0*D0,4n))>=0&&den.cmp(q(16n*D0*D0,9n))<=0,'actual exact denominator in uniform bound');result.denominatorChecks++;
  R.push({j,x,y,U,V,X,T0,Z,H});
 }
 let all=words(Q,d);for(let x of all)for(let y of all)cols.push({x,y,S:radix(x,d,B0),T:D0+radix(y,d,A0)});
 if(cols.length>300)cols=cols.filter((_,i)=>i%Math.ceil(cols.length/300)===0);
 let minRatio=null,localCount=0;
 for(let col of cols){let hit=[],powers=[];
  for(let row of R){let P=row.H.mul(2n*col.T).sub(row.Z.mul(col.T**2n)).sub(row.X.sub(col.S).pow(2).mul(256)),normP=P.div(col.T**2n),expected=row.x.every((v,i)=>v===col.x[i])&&row.y.every((v,i)=>v===col.y[i]);
   A(P.cmp(0)!==0&&(P.cmp(0)>0)===expected,'exact original product-table prescribed powers and signs');result.allExactPowerChecks++;powers.push(normP);
   if(expected){A(normP.cmp(row.Z)<=0,'every true hit normalized margin at most raw Z');result.normalizedTrueHitMarginChecks++;hit.push({row,normP,idx:powers.length-1});}
  }
  A(hit.length===d+1,'exact one hit per prescribed level');
  for(let [a,b] of comb(hit.length,2)){let lo=hit[a],hi=hit[b],jump=hi.row.j-lo.row.j,bound=q(27n,64n).mul(q(B0).pow(2*jump)),ratio=hi.row.Z.div(lo.row.Z);A(ratio.cmp(bound)>=0,'actual raw height ratio exponential in distinct retained heights');result.crossHeightRatioChecks++;
   // Row restriction includes two exact hits plus arbitrary labels; margin no larger than chosen low hit.
   let I=new Set([lo.idx,hi.idx,rng(R.length),rng(R.length)]),N=I.size,gamma=lo.normP;for(let i of I)if(powers[i].abs().cmp(gamma)<0)gamma=powers[i].abs();
   A(gamma.cmp(0)>0,'strict restricted abstract margin');
   for(let [alpha,mu] of [[q(1),q(0)],[q(-3,7),lo.row.Z],[q(2),scale([lo.row.Z.add(hi.row.Z)],q(1,2))[0]]]){
    let shift=alpha.mul(mu).neg(),mean=[...I].reduce((s,i)=>s.add(alpha.mul(R[i].Z).add(shift).abs()),q(0)).div(N),margin=gamma.mul(alpha.abs()),ratio2=mean.div(margin),rhs=bound.sub(1).div(N);
    A(mean.mul(N).cmp(alpha.abs().mul(hi.row.Z.sub(lo.row.Z)))>=0,'actual affine height shift and scale pair lower');result.affineShiftRescaleChecks++;
    A(ratio2.cmp(rhs)>=0,'actual restricted mean-height/common strict margin ratio lower');result.restrictedMeanMarginChecks++;localCount++;
    if(minRatio===null||ratio2.cmp(minRatio)<0)minRatio=ratio2;
   }
  }
 }
 result.banks.push({Q,d,rows:R.length,columns:cols.length,originalColumns:all.length**2,checks:localCount,B0:String(B0),minRestrictedMeanMarginRatio:minRatio.str()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
