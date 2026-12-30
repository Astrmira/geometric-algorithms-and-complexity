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

const result={banks:[],allExactPowerChecks:0,trueHitMarginChecks:0,weightedMeanChecks:0,markovBadMassChecks:0,adjacentHeightGapChecks:0,goodSingleHeightChecks:0,linearActualHeavyCoverageChecks:0,goodHitWeightChecks:0,selectedRepresentativeBoundChecks:0};
for(let [Q,d] of [[2,2],[3,2],[2,3],[3,3]]){
 let A0=B(4*Q),D0=A0**B(d),B0=4096n*B(Q)*D0**2n,R=[],cols=[];
 for(let j=0;j<=d;j++)for(let x of words(Q,d-j))for(let y of words(Q,j)){let U=B0**B(j),V=A0**B(d-j),X=q(radix(x,d,B0)).add(q(U,16n)),T0=D0+radix(y,d,A0),Z=q(U*U).div(q(T0*T0).sub(q(V*V,4n))),H=Z.mul(T0);R.push({j,x,y,Z,H,X,id:R.length})}
 let all=words(Q,d),gamma=null,ref=R[0].Z;
 for(let x of all)for(let y of all){let S=radix(x,d,B0),T=D0+radix(y,d,A0),hit=[];for(let row of R){let score=row.H.mul(2n*T).sub(row.Z.mul(T*T)).sub(row.X.sub(S).pow(2).mul(256)).div(T*T),expected=row.x.every((v,i)=>v===x[i])&&row.y.every((v,i)=>v===y[i]);A(score.cmp(0)!==0&&(score.cmp(0)>0)===expected,'exact weighted-group base incidence signs');result.allExactPowerChecks++;if(expected){A(score.cmp(row.Z)<=0,'normalized true hit upper margin');result.trueHitMarginChecks++;hit.push(row.id)}let z=score.abs();if(gamma===null||z.cmp(gamma)<0)gamma=z}
  cols.push({hit,x,y});
 }
 let bounds=[];for(let j=0;j<=d;j++){let Z=R.filter(r=>r.j===j).map(r=>r.Z),mn=Z.reduce((a,b)=>a.cmp(b)<=0?a:b),mx=Z.reduce((a,b)=>a.cmp(b)>=0?a:b);bounds.push({mn,mx})}
 for(let j=1;j<=d;j++){A(bounds[j].mn.sub(bounds[j-1].mx).cmp(ref.mul(q(3n*B0*B0,16n)))>=0,'actual adjacent-height gap dominates reference raw true height');result.adjacentHeightGapChecks++}
 for(let dominant=0;dominant<=d;dominant++){
   let G=R.filter(r=>r.j===dominant&&r.y.every(x=>x===0)),mu=G[0].Z;
   A(G.length>0&&G.every(r=>r.Z.eq(mu)),'dominant clone rows at same height exactly share raw ordinate');
   let err=R.reduce((s,row)=>s.add(row.Z.sub(mu).abs()),q(0)),nn=err.div(gamma).mul(2),W=(nn.a+nn.b-1n)/nn.b+1n;if(W<B(d+2))W=B(d+2);
   let ids=new Set(G.map(r=>r.id)),weights=R.map(row=>ids.has(row.id)?W:1n),N=weights.reduce((s,z)=>s+z,0n),r=W,Ratio=q(N,r),K=q(1),mean=R.reduce((s,row,i)=>s.add(row.Z.sub(mu).abs().mul(weights[i])),q(0)).div(N);
   A(mean.cmp(gamma)<=0&&Ratio.cmp(q(B0*B0,32n))<0,'literal uneven-weight mean budget and natural inverse fraction');result.weightedMeanChecks++;
   let cut=gamma.mul(Ratio).mul(2),bad=0n,good=[];for(let [i,row] of R.entries()){if(row.Z.sub(mu).abs().cmp(cut)>0)bad+=weights[i];else good.push(i)}
   A(bad*2n<=r,'exact Markov bad weight bound');result.markovBadMassChecks++;
   A(new Set(good.map(i=>R[i].j)).size<=1,'all good labels occupy one actual height');result.goodSingleHeightChecks++;
   let goodIds=new Set(good),selected=new Set(good.filter(i=>weights[i]*2n>=r)),heavy=0;
   A(q(selected.size).cmp(Ratio.mul(2))<=0,'number of actual representative choices <=2R');result.selectedRepresentativeBoundChecks++;
   for(let c of cols){let hitWeight=c.hit.reduce((a,i)=>a+weights[i],0n);if(hitWeight>=r){heavy++;let gh=c.hit.filter(i=>goodIds.has(i)),s=gh.reduce((a,i)=>a+weights[i],0n);A(gh.length===1&&s*2n>=r,'heavy exact query one good hit row supplies >=r/2 weight');result.goodHitWeightChecks++;A(c.hit.some(i=>selected.has(i)),'linear selected representatives catch every weighted heavy exact query');result.linearActualHeavyCoverageChecks++;}}
   A(heavy>0,'nonvacuous weighted exact table with satisfied mean budget');
   result.banks.push({Q,d,dominant,groups:R.length,baseColumns:cols.length,dominantRows:G.length,cloneBits:bitlen(W),R:Ratio.str(),heavy,selected:selected.size,meanRatio:mean.div(gamma).str()});
 }
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
