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

const res={cellBanks:[],radialBanks:[],sampleSubsets:0,cellLinearBounds:0,potentialCells:0,appearanceForwardChecks:0,appearanceReverseCounts:0,conflictDisjointChecks:0,exactProbabilityRatioChecks:0,allHemisphereRays:0,strictHemisphereSigns:0,physicalReverseQueries:0,physicalReversePowers:0,trueBallRayChecks:0,trueBallDetSigns:0,allTrueBallMasks:0,abstractContainedChecks:0,forwardHammingChecks:0};
function planarBank(n,mode){
 for(let at=0;at<30;at++){let P=Array.from({length:n},(_,i)=>mode===0?v(rng(401)-200,rng(401)-200):v(i+1,(i+1)*(i+1)));if(mode===1)for(let i=n-1;i>0;i--){let j=rng(i+1);[P[i],P[j]]=[P[j],P[i]]}
  if(P.some((a,i)=>P.some((b,j)=>i!==j&&a[0].eq(b[0]))))continue;let ok=true;for(let ix of comb(n,3)){let a=P[ix[0]],b=P[ix[1]],c=P[ix[2]];if(b[0].sub(a[0]).mul(c[1].sub(a[1])).eq(b[1].sub(a[1]).mul(c[0].sub(a[0])))){ok=false;break}}if(ok)return P;
 }throw Error('generic planar bank unavailable')
}
function hemispheres(D){
 let n=D.length,H=new Map(),FULL=(1<<n)-1;
 for(let [i,j] of comb(n,2)){let c=cross(D[i],D[j]);A(!norm(c).eq(0),'generic hemisphere ray');let aa=norm(D[i]),bb=dot(D[i],D[j]),cc=norm(D[j]),dd=aa.mul(cc).sub(bb.pow(2));A(dd.cmp(0)>0,'positive Gram determinant');
   for(let sg of [-1,1])for(let si of [-1,1])for(let sj of [-1,1]){let ray=scale(c,q(sg)),w=add(scale(D[i],cc.mul(si).sub(bb.mul(sj)).div(dd)),scale(D[j],aa.mul(sj).sub(bb.mul(si)).div(dd))),g=add(ray,scale(w,dyad(24))),mask=0;A(dot(w,D[i]).eq(si)&&dot(w,D[j]).eq(sj),'exact two boundary direction perturbation');
    for(let k=0;k<n;k++){let x=dot(g,D[k]),base=dot(ray,D[k]);A(x.cmp(0)!==0&&(k===i?x.cmp(0)===si:k===j?x.cmp(0)===sj:x.cmp(0)===base.cmp(0)),'strict hemisphere ray side perturbation exact');res.strictHemisphereSigns++;if(x.cmp(0)<0)mask|=1<<k}
    if(!H.has(mask))H.set(mask,g);res.allHemisphereRays++;
   }
 }
 A(H.size===n*(n-1)+2,'complete generic origin hemisphere traces');return H
}

const result={badMaskCertificates:0,supportingFacetChecks:0,positiveInteriorChecks:0,exactCombBankChecks:0,strictReverseDimension4Queries:0,strictReverseDimension4Powers:0,anchoredOrthantTraceChecks:0,orderedRayLinearNetChecks:0,banks:[]};
for(let [n,mode] of [[7,0],[8,1],[9,0],[10,1]]){
 let P=planarBank(n,mode),D=P.map(a=>v(...a,1)),H=hemispheres(D),ordered=new Set([0]),M=q(1);
 for(let d of D)M=max(M,d.reduce((s,x)=>s.add(x.abs()),q(0)));let C0=M.add(M.pow(3)),lambda=dyad(128),fac=0,bad=0,min=null;
 for(let mask of H.keys())for(let a=0;a<n;a++)for(let b=a;b<n;b++)ordered.add(mask&(((1<<(b-a+1))-1)<<a));
 for(let Hmask=1;Hmask<(1<<n);Hmask++)if(!ordered.has(Hmask)){
  let a=0,b=n-1;while(!(Hmask&(1<<a)))a++;while(!(Hmask&(1<<b)))b--;
  let Z=D.slice(a,b+1).map((d,i)=>scale(d,q(Hmask&(1<<(a+i))?1:-1))),cnt=0;
  for(let ix of comb(Z.length,3)){let [A0,B0,C]=ix.map(i=>Z[i]),normal=cross(sub(B0,A0),sub(C,A0)),v0=dot(normal,A0);A(norm(normal).cmp(0)>0,'signed triple affinely independent');let signs=Z.map(z=>dot(normal,z).sub(v0).cmp(0));let facet=signs.every(s=>s<=0)||signs.every(s=>s>=0);if(!facet)continue;cnt++;fac++;result.supportingFacetChecks++;
   A(signs.some(s=>s!==0)&&(signs.every(s=>s<=0)?v0.cmp(0)>0:v0.cmp(0)<0),'zero strictly on correct interior side of every supporting facet');result.positiveInteriorChecks++;
   let dist2=v0.pow(2).div(norm(normal));if(min===null||dist2.cmp(min)<0)min=dist2;A(dist2.cmp(lambda.mul(C0).pow(2))>0,'exact support distance dominates actual endpoint perturbation bound');
  }
  A(cnt>=4,'nonrepresentable sign mask has full-dimensional signed hull facets');bad++;result.badMaskCertificates++;
 }
 result.exactCombBankChecks++;result.banks.push({n,mode,ordered:ordered.size,badMasks:bad,facets:fac,minDistanceSquared:min&&min.str(),lambdaBits:128});
}
// 4D positive rank boxes -> ordered 3D halfspaces -> actual radial 4D balls; preserve all labels including ties.
let coords=[[0,2,1,1],[1,0,3,2],[2,1,0,3],[0,3,2,0],[3,2,3,1],[1,1,2,2],[2,0,1,0],[3,3,0,3],[1,2,0,0],[2,3,3,2]].sort((a,b)=>a[0]-b[0]),n=coords.length,base=q(8),D=coords.map(a=>v(base.pow(a[1]),base.pow(a[2]),base.pow(a[3]),1)),s=dyad(32),P=D.map((x,i)=>scale(x,s.pow(2*(i+1))));
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++){
 let g=v(q(1).div(base.pow(b)),q(1).div(base.pow(c)),q(1).div(base.pow(d)),q(-7,2)),z=coords.filter(x=>x[0]<=a).length;if(!z)continue;let B0=scale(g,s),D0=s.pow(2*(1+z)),R2=norm(B0).div(4).sub(D0);A(R2.cmp(0)>0,'actual R4 reverse ball radius positive');result.strictReverseDimension4Queries++;
 for(let i=0;i<n;i++){let expected=coords[i][0]<=a&&coords[i][1]<=b&&coords[i][2]<=c&&coords[i][3]<=d;A((i<z&&dot(g,D[i]).cmp(0)<0)===expected,'strict exponential halfspace exactly encodes three upper coordinates and ordered prefix');result.anchoredOrthantTraceChecks++;
  let power=norm(P[i]).add(dot(B0,P[i])).add(D0);A(power.cmp(0)!==0&&(power.cmp(0)<0)===expected,'actual radial R4 ball realizes anchored box label trace');result.strictReverseDimension4Powers++;
 }
}
// Exact ordered scalar ray net from complete blocks.
for(let N of [12,19,28]){let ys=Array.from({length:N},()=>rng(31)-15);for(let r=1;r<=N;r++){let block=Math.max(1,Math.floor(r/4)),net=0n;if(r<4)net=(1n<<B(N))-1n;else for(let i=0;i<N;i+=block){let m=i,M=i;for(let j=i;j<Math.min(N,i+block);j++){if(ys[j]<ys[m])m=j;if(ys[j]>ys[M])M=j}net|=(1n<<B(m))|(1n<<B(M))}
 for(let a=0;a<N;a++)for(let b=a;b<N;b++)for(let y=-16;y<=16;y++)for(let sg of [-1,1]){let h=0,hit=false;for(let i=a;i<=b;i++)if(sg*(ys[i]-y)>0){h++;if(net&(1n<<B(i)))hit=true}if(h>=r){A(hit,'ordered scalar ray block extrema net hits every heavy range');result.orderedRayLinearNetChecks++}}
}}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
