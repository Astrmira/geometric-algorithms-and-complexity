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
function cellsFor(P,mask){
 const n=P.length,line=(i,a)=>P[i][1].sub(P[i][0].mul(a)),crossAt=(i,j)=>P[j][1].sub(P[i][1]).div(P[j][0].sub(P[i][0]));
 function domains(A0){if(!A0.length)return [{i:-1,L:-1,R:-1}];let out=[];for(let i of A0){let Lo=null,Hi=null,L=-1,R=-1;for(let j of A0)if(i!==j){let x=crossAt(i,j);if(P[j][0].cmp(P[i][0])>0){if(Hi===null||x.cmp(Hi)<0){Hi=x;R=j}}else if(Lo===null||x.cmp(Lo)>0){Lo=x;L=j}}
 if(Lo===null||Hi===null||Lo.cmp(Hi)<0)out.push({i,L,R});
 }return out}
 let active=[],open=new Map([[-1,{i:-1,L:-1,R:-1,u0:-1}]]),done=[];
 for(let j=0;j<n;j++)if(mask&(1<<j)){active.push(j);let dd=domains(active),next=new Map(dd.map(a=>[a.i,a])),updated=new Map();for(let [i,o] of open){let a=next.get(i);if(a&&a.L===o.L&&a.R===o.R)updated.set(i,o);else done.push({...o,u1:j})}
 for(let a of dd)if(!updated.has(a.i))updated.set(a.i,{...a,u0:j});open=updated;
 }
 for(let o of open.values())done.push({...o,u1:n});
 return done;
}
function cellKey(c){return [c.i,c.L,c.R,c.u0,c.u1].join(',')}
function definingAndConflicts(P,c){
 let n=P.length,D=0,K=0;for(let i of [c.i,c.L,c.R,c.u0,c.u1])if(i>=0&&i<n)D|=1<<i;
 const value=(i,a)=>P[i][1].sub(P[i][0].mul(a)),intersect=(i,j)=>P[j][1].sub(P[i][1]).div(P[j][0].sub(P[i][0]));
 let L=c.L<0?null:intersect(c.i,c.L),R=c.R<0?null:intersect(c.i,c.R);
 for(let j=0;j<c.u1;j++){
  let hit;if(c.i<0)hit=true;
  else {let slope=P[c.i][0].sub(P[j][0]);hit=(L===null?slope.cmp(0)>0:value(j,L).cmp(value(c.i,L))<0)||(R===null?slope.cmp(0)<0:value(j,R).cmp(value(c.i,R))<0);}
  if(hit)K|=1<<j;
 }
 return {D,K}
}
for(let [n,mode] of [[8,0],[9,1],[10,0]]){
 let P=planarBank(n,mode);
 for(let orientation=0;orientation<4;orientation++){
  let Qp=P.map(p=>orientation&1?v(p[0],p[1].neg()):p);if(orientation&2)Qp=Qp.slice().reverse();
  let map=new Map(),maxCells=0;
  for(let mask=0;mask<(1<<n);mask++){let C=cellsFor(Qp,mask);A(C.length<=3*bitCount(mask)+1,'canonical swept envelope complement has linear cell count');res.cellLinearBounds++;res.sampleSubsets++;maxCells=Math.max(maxCells,C.length);
   for(let c of C){let key=cellKey(c);if(!map.has(key))map.set(key,{c,masks:new Set()});A(!map.get(key).masks.has(mask),'one cell appears at most once per sample');map.get(key).masks.add(mask)}
  }
  for(let {c,masks} of map.values()){let {D,K}=definingAndConflicts(Qp,c);A((D&K)===0,'defining labels disjoint from open cell conflicts');res.conflictDisjointChecks++;
   let predicted=1<<(n-bitCount(D)-bitCount(K));for(let mask of masks){A((D&mask)===D&&(K&mask)===0,'every observed cell appearance has defining inclusion and conflict exclusion');res.appearanceForwardChecks++}
   A(masks.size===predicted,'exact exhaustive count proves sufficient defining/conflict condition');res.appearanceReverseCounts++;
   let d=bitCount(D),k=bitCount(K);A(q(6,7).pow(k).cmp(q(7,8).pow(k))<=0&&q(1,4).pow(d).mul(q(3,4).pow(k)).div(q(1,8).pow(d).mul(q(7,8).pow(k))).eq(q(2).pow(d).mul(q(6,7).pow(k))),'exact Bernoulli appearance probability ratio at p and p/2');res.exactProbabilityRatioChecks++;
  }
  res.potentialCells+=map.size;res.cellBanks.push({n,mode,orientation,samples:1<<n,uniqueCells:map.size,maxCells});
 }
}
function hemispheres(D){
 let n=D.length,H=new Map(),FULL=(1<<n)-1;
 for(let [i,j] of comb(n,2)){let c=cross(D[i],D[j]);A(!norm(c).eq(0),'generic hemisphere ray');let aa=norm(D[i]),bb=dot(D[i],D[j]),cc=norm(D[j]),dd=aa.mul(cc).sub(bb.pow(2));A(dd.cmp(0)>0,'positive Gram determinant');
   for(let sg of [-1,1])for(let si of [-1,1])for(let sj of [-1,1]){let ray=scale(c,q(sg)),w=add(scale(D[i],cc.mul(si).sub(bb.mul(sj)).div(dd)),scale(D[j],aa.mul(sj).sub(bb.mul(si)).div(dd))),g=add(ray,scale(w,dyad(80))),mask=0;A(dot(w,D[i]).eq(si)&&dot(w,D[j]).eq(sj),'exact two boundary direction perturbation');
    for(let k=0;k<n;k++){let x=dot(g,D[k]),base=dot(ray,D[k]);A(x.cmp(0)!==0&&(k===i?x.cmp(0)===si:k===j?x.cmp(0)===sj:x.cmp(0)===base.cmp(0)),'strict hemisphere ray side perturbation exact');res.strictHemisphereSigns++;if(x.cmp(0)<0)mask|=1<<k}
    if(!H.has(mask))H.set(mask,g);res.allHemisphereRays++;
   }
 }
 A(H.size===n*(n-1)+2,'complete generic origin hemisphere traces');return H
}
for(let [n,mode,L] of [[9,0,160],[10,1,160]]){
 let P=planarBank(n,mode),D=P.map(a=>v(...a,1)),s=dyad(L),stock=[v(0,0,0),...D.map((d,i)=>scale(d,s.pow(2*(i+1))))],N=n+1;
 A(generic(stock),'actual radial comb lifted/spatial arrangement generic');
 let H=hemispheres(D),abstract=new Set();
 for(let [mask,g] of H)for(let a=1;a<=n;a++)for(let z=a;z<=n;z++){
  let I=((1<<(z-a+1))-1)<<(a-1),expected=I&mask,B0=scale(g,s.pow(2*a-1)),D0=s.pow(2*(a+z)),rr=norm(B0).div(4).sub(D0);A(rr.cmp(0)>0,'actual reverse witness radius squared positive');
  let cm=scale(B0,q(-1,2)),trace=0;for(let i=0;i<N;i++){let pw=d2(stock[i],cm).sub(rr),ex=dot(stock[i],B0).add(norm(stock[i])).add(D0);A(pw.eq(ex)&&pw.cmp(0)!==0&&(pw.cmp(0)<0)===(i>0&&!!(expected&(1<<(i-1)))),'exact true physical ball realizes prescribed strict interval-hemisphere and misses anchor');res.physicalReversePowers++;if(pw.cmp(0)<0)trace|=1<<i;}
  A(trace===(expected<<1),'literal physical reverse trace');abstract.add(expected);res.physicalReverseQueries++;
 }
 abstract.add(0);let {U}=rows(stock);U.push([0n,0n,0n,0n,1n]);let traces=new Set();
 for(let ix of comb(N+1,4)){let W=ix.map(i=>U[i]),ray=[];for(let k=0;k<5;k++)ray.push((k%2?-1n:1n)*det(W.map(v=>v.filter((_,j)=>j!==k))));A(ray.some(x=>x!==0n),'true ball arrangement ray');res.trueBallRayChecks++;let pos=0;for(let j=0;j<N+1;j++){let f=U[j].reduce((a,x,k)=>a+x*ray[k],0n);A((f===0n)===ix.includes(j),'actual radial comb exact arrangement determinant signs');res.trueBallDetSigns++;if(f>0n)pos|=1<<j}
 let free=ix.reduce((m,j)=>m|1<<j,0),known=((1<<(N+1))-1)^free;for(let sg=0;sg<2;sg++){let start=sg?known^pos:pos;for(let m=0;m<16;m++){let f=start;for(let k=0;k<4;k++)if(m&(1<<k))f|=1<<ix[k];if((f&(1<<N))===0)traces.add(f)}}
 }
 function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x}A(traces.size===Array.from({length:5},(_,k)=>choose(N,k)).reduce((s,x)=>s+x,0),'complete physical radial comb true-ball bank');res.allTrueBallMasks+=traces.size;
 for(let m of abstract){A(traces.has(m<<1),'every ordered hemisphere interval trace in complete actual ball bank');res.abstractContainedChecks++}
 let maxErr=0,errHist=[0,0,0,0,0];for(let m of traces)if((m&1)===0){let min=99;for(let a of abstract)min=Math.min(min,bitCount((m>>1)^a));A(min<=4,'every true radial ball missing anchor within 4 labels of abstract ordered range');maxErr=Math.max(maxErr,min);errHist[min]++;res.forwardHammingChecks++}
 // Exact optimum profiles for actual/abstract trace banks, independent of constructive witness comparison.
 function tau(n,T){let F=new Uint8Array(1<<n);for(let m of T)F[m]=bitCount(m);for(let i=0;i<n;i++)for(let m=0;m<F.length;m++)if(m&(1<<i))F[m]=Math.max(F[m],F[m^(1<<i)]);let out=[];for(let r=1;r<=n;r++){let omit=0;for(let m=0;m<F.length;m++)if(F[m]<r)omit=Math.max(omit,bitCount(m));out.push(n-omit)}return out}
 res.radialBanks.push({n,mode,sBits:L,hemisphereTraces:H.size,abstractTraces:abstract.size,trueBallTraces:traces.size,maxForwardHamming:maxErr,errorHistogram:errHist,abstractTau:tau(n,abstract),physicalTau:tau(N,traces)});
}
if(typeof console!=="undefined")console.log(JSON.stringify(res,null,2));else text(JSON.stringify(res,null,2));
