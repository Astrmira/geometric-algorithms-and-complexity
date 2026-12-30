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

const result={banks:[],invertibleMixChecks:0,highFunctionChecks:0,highInterpolationBoundChecks:0,queryCoefficientSeparationChecks:0,coordinateScoreIdentityChecks:0,strictMarginChecks:0,transformedMeanMarginChecks:0};
for(let [Q,L] of [[2,2],[3,2],[2,3],[3,3],[2,4]]){
 let A0=B(4*Q),D0=A0**B(L),BB=4096n*B(Q)*D0**2n,d0=q(D0),rows=[];
 for(let j=0;j<=L;j++)for(let x of words(Q,L-j))for(let y of words(Q,j)){
  let U=BB**B(j),V=A0**B(L-j),X=q(radix(x,L,BB)).add(q(U,16n)),T0=D0+radix(y,L,A0),Z=q(U*U).div(q(T0*T0).sub(q(V*V,4n))),H=Z.mul(T0);rows.push({j,x,y,X,T0,Z,H,U,V});
 }
 let zero=Array(L).fill(0),first=zero.slice(),second=zero.slice();first[0]=1;second[1]=1;
 let high=[zero,first,second].map(y=>rows.find(r=>r.j===L&&r.y.every((z,i)=>z===y[i]))),shallow=rows.find(r=>r.j===0&&r.x.every(z=>z===0)),cols=[{S:0n,T:D0},{S:0n,T:D0+radix(first,L,A0)}],zeta=q(1).div(q(A0*A0));
 A(high.every(z=>z.X.eq(high[0].X))&&high.every((z,i)=>high.every((y,j)=>i===j||q(z.T0-y.T0,D0).abs().cmp(zeta)>=0)),'actual three high rows share key and separated vertical coordinates');
 let retained=[...new Set([shallow,...high,rows[rng(rows.length)],rows[rng(rows.length)],rows[rng(rows.length)]])],N=retained.length;
 let cases=[[q(1),q(0),q(0),q(1)],[q(0),q(1),q(1),q(0)],[q(1),q(-1,2),q(1),q(-1,2).add(dyad(80))],[q(2),q(3),q(-5),q(1)],[q(1n<<120n),q(-3),q(1,7),dyad(80)],[dyad(100),q(4),q(1n<<150n),q(7)]];
 let min=null;
 for(let [aa,bb,cc,dd] of cases)for(let shift of [false,true]){
  let a=aa.div(d0),b=bb,c=cc.div(d0),d=dd,det0=a.mul(d).sub(b.mul(c)),det1=aa.mul(dd).sub(bb.mul(cc));A(det0.cmp(0)!==0&&det1.eq(det0.mul(D0)),'actual invertible ordinate mixing');result.invertibleMixChecks++;
  let px=v(q(7),q(-2),q(3)),qx=v(q(0),shift?q(-5,7):q(0),shift?q(9,11):q(0)),Xh=high[0].X;
  let poly=(P,x)=>P[0].add(P[1].mul(x)).add(P[2].mul(x.pow(2)));
  if(shift)qx[0]=c.mul(high[0].H).add(d.mul(high[0].Z)).add(poly(qx,Xh)).neg();
  let hv=row=>c.mul(row.H).add(d.mul(row.Z)).add(poly(qx,row.X)),qv=row=>a.mul(row.H).add(b.mul(row.Z)).add(poly(px,row.X)),Uh=q(BB**B(L)),eps=q(1,4n*D0**2n),xi=poly(qx,Xh).mul(d0.pow(2)).div(Uh.pow(2)),hm=q(0);
  for(let row of high){let t=q(row.T0).div(D0),formula=Uh.pow(2).div(d0.pow(2)).mul(cc.mul(t).add(dd).div(t.pow(2).sub(eps)).add(xi));A(hv(row).eq(formula),'exact same-horizontal high-row transformed rational function');hm=max(hm,hv(row).abs());result.highFunctionChecks++;}
  A(hm.cmp(Uh.pow(2).div(d0.pow(2)).mul(zeta.pow(3)).mul(max(aa.abs().mul(0).add(cc.abs()),dd.abs())).div(144))>=0,'exact high interpolation lower for arbitrary tested mixing and shifts');result.highInterpolationBoundChecks++;
  let maxD=q(0),gamma=null;
  for(let col of cols){let T=q(col.T),S=q(col.S),cq=T.mul(2).mul(d).add(T.pow(2).mul(c)).div(det0),ch=T.mul(-2).mul(b).sub(T.pow(2).mul(a)).div(det0),exactD=d0.pow(2).mul(T.div(d0)).mul(aa.mul(T.div(d0)).add(bb.mul(2))).div(det1).neg();A(ch.eq(exactD),'exact transformed height coefficient');
   maxD=max(maxD,ch.abs());let normBy=max(q(1),ch.abs()),A1=S.mul(512).sub(cq.mul(px[1])).sub(ch.mul(qx[1])),C1=q(-256).sub(cq.mul(px[2])).sub(ch.mul(qx[2])),k=S.pow(2).mul(256).add(cq.mul(px[0])).add(ch.mul(qx[0]));
   for(let row of retained){let orig=row.H.mul(T.mul(2)).sub(row.Z.mul(T.pow(2))).sub(row.X.sub(S).pow(2).mul(256)),trans=A1.mul(row.X).add(C1.mul(row.X.pow(2))).add(cq.mul(qv(row))).add(ch.mul(hv(row))).sub(k);A(orig.eq(trans)&&orig.cmp(0)!==0,'exact entire parabolic score after affine ordinate mixing and quadratic shifts');result.coordinateScoreIdentityChecks++;let m=orig.abs().div(normBy);if(gamma===null||m.cmp(gamma)<0)gamma=m;}
   let trueP=shallow.H.mul(T.mul(2)).sub(shallow.Z.mul(T.pow(2))).sub(shallow.X.sub(S).pow(2).mul(256));A(trueP.cmp(0)>0&&trueP.cmp(shallow.U**2n)<=0,'both separated columns have true shallow witness with raw score upper');result.strictMarginChecks++;
  }
  let lowerD=d0.pow(2).mul(zeta).mul(max(aa.abs(),bb.abs())).div(det1.abs().mul(2));A(maxD.cmp(lowerD)>=0,'exact separated-query coefficient lower');result.queryCoefficientSeparationChecks++;
  let mean=retained.reduce((s,row)=>s.add(hv(row).abs()),q(0)).div(N),ratio=mean.div(gamma),bound=zeta.pow(4).mul(q(BB).pow(2*L)).div(1000*N);A(ratio.cmp(bound)>=0,'exact transformed common margin and mean height lower');result.transformedMeanMarginChecks++;if(min===null||ratio.cmp(min)<0)min=ratio;
 }
 result.banks.push({Q,L,retained:N,cases:cases.length*2,minRatio:min.str(),lowerPower:BB.toString()});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
