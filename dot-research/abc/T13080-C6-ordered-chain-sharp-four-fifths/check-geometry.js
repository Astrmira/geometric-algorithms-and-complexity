
// Exact spherical rank-one cluster / upper-chain product construction.
// Rational field, integer orientation determinants. No packages.
function assert(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=Q(0),I=Q(1),add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),sgn=x=>x[0]<0n?-1:x[0]>0n?1:0
const vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,x)=>a.map(v=>mul(v,x)),dot=(a,b)=>a.reduce((s,v,i)=>add(s,mul(v,b[i])),Z)
function detQ(A){if(A.length===1)return A[0][0];let z=Z;for(let j=0;j<A.length;j++){let v=mul(A[0][j],detQ(A.slice(1).map(r=>r.filter((_,i)=>j!==i))));z=add(z,j%2?neg(v):v)}return z}
function normal(A){return [0,1,2,3].map(j=>{let q=detQ(A.map(r=>r.filter((_,k)=>j!==k)));return j%2?neg(q):q})}
function intRow(a){let d=a.reduce((p,x)=>p/gcd(p,x[1])*x[1],1n);return [d,...a.map(x=>x[0]*(d/x[1]))]}
function det(A){A=A.map(r=>r.slice());let n=A.length,s=1n,p=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s}let q=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let v=A[i][j]*q-A[i][k]*A[k][j];assert(v%p===0n,"Bareiss");A[i][j]=v/p}A[i][k]=0n}p=q}return s*A[n-1][n-1]}
function macro(t){let tt=mul(t,t),den=add(I,tt),c=div(sub(I,tt),den),s=div(mul(Q(2),t),den),cc=sub(mul(c,c),mul(s,s)),ss=mul(Q(2),mul(s,c));return {u:[c,s,cc,ss],v:[neg(s),c,mul(Q(-2),ss),mul(Q(2),cc)]}}
let seed=265578;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function tang(u){let r=Array.from({length:4},()=>Q(R(31)-15));return vsub(r,scale(u,div(dot(r,u),Q(2))))}
function expand(m,b,wTan,eps){let t=Q(b),a=vadd(scale(m.v,mul(Q(1,2),mul(eps,t))),scale(wTan,mul(Q(1,2),mul(eps,eps)))),aa=dot(a,a);return scale(vadd(scale(m.u,sub(Q(2),aa)),scale(a,Q(4))),div(I,add(Q(2),aa)))}
function chain(Zv){const edges=[];let triples=0;for(let a=0;a<Zv.length-1;a++)for(let b=a+1;b<Zv.length;b++){let ok=true;for(let c=0;c<Zv.length;c++)if(c!==a&&c!==b){const v=sub(mul(Q(b-a),sub(Zv[c],Zv[a])),mul(Q(c-a),sub(Zv[b],Zv[a]))),s=sgn(v);if(!s)return null;triples++;if(s>0)ok=false}if(ok)edges.push([a,b])}return {edges,triples}}
let counts={banks:0,macroPairs:0,rankChecks:0,strictMacroSigns:0,projectedStrictTriples:0,chainEdges:0,stockSizes:0,scales:0,facetCandidates:0,actualMixedFacets:0,predictedMixedFacets:0,detChecks:0,allSphereSigns:0,interiorOnlyCandidateChecks:0,interiorOnlyMixedFacets:0,interiorOnlyNon22Mixed:0,interiorOnlyInternalFacets:0,interiorOnlyDetChecks:0},banks=[]
const ts=[Q(-4),Q(-2),Q(-1),Q(-1,3),Q(0),Q(1,2),Q(2),Q(5)]
for(let M=5;M<=8;M++)for(let k=2;k<=(M<=6?7:5);k++){
 const ms=ts.slice(0,M).map(macro),N=M*k;for(const m of ms){assert(sgn(sub(dot(m.u,m.u),Q(2)))===0,"sph");assert(sgn(dot(m.u,m.v))===0,"tang")}
 const pairs=[];for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
   let n=normal([vsub(ms[i].u,ms[j].u),ms[i].v,ms[j].v]);assert(n.some(x=>sgn(x)),"rank3");counts.rankChecks++;
   const signs=ms.filter((_,l)=>l!==i&&l!==j).map(m=>sgn(dot(n,vsub(ms[i].u,m.u))));assert(signs.every(s=>s===signs[0]&&s!==0),"strict macro support");if(signs[0]<0)n=scale(n,Q(-1));counts.strictMacroSigns+=signs.length;counts.macroPairs++;pairs.push({i,j,n})
 }
 let W,chains,retries=0;
 for(;;){assert(retries++<100,"GP");W=ms.map(m=>Array.from({length:k},()=>tang(m.u)));chains=[];let good=true;
  for(const {i,j,n} of pairs){const f=(l)=>W[l].map((w,b)=>dot(n,vsub(w,scale(ms[l].u,div(mul(Q((b+1)**2),dot(ms[l].v,ms[l].v)),Q(4))))));let a=chain(f(i)),b=chain(f(j));if(!a||!b){good=false;break}chains.push([a,b])}if(good)break
 }
 for(const C of chains)for(const c of C){counts.chainEdges+=c.edges.length;counts.projectedStrictTriples+=c.triples}
 let goodScales=[],pred=new Set();for(let z=0;z<pairs.length;z++){let {i,j}=pairs[z],[X,Y]=chains[z];for(const a of X.edges)for(const b of Y.edges)pred.add([i*k+a[0],i*k+a[1],j*k+b[0],j*k+b[1]].join(":"))}
 // run two explicit sufficiently small scales; if theorem's asymptotic window starts later, find first successful then repeat smaller.
 let beg=3;for(let round=0;round<2;round++){
 let accepted=false;for(let e=beg;e<=16;e+=1){let eps=Q(1,10n**BigInt(e)),P=ms.flatMap((m,i)=>W[i].map((w,b)=>expand(m,b+1,w,eps))),H=P.map(intRow),out=new Set(),tests=0,candidates=0;
 for(const p of P)assert(sgn(sub(dot(p,p),Q(2)))===0,"actual sphere");
 for(const {i,j} of pairs)for(let a=0;a<k-1;a++)for(let b=a+1;b<k;b++)for(let c=0;c<k-1;c++)for(let d=c+1;d<k;d++){const X=[i*k+a,i*k+b,j*k+c,j*k+d],V=X.map(x=>H[x]);let S=0,ok=true;candidates++;
 for(let h=0;h<N;h++)if(!X.includes(h)){let s=det([...V,H[h]]);tests++;if(!s){ok=false;break}let t=s>0n?1:-1;if(S&&S!==t){ok=false;break}S=t}if(ok)out.add(X.join(":"))}
 let ok=out.size===pred.size&&Array.from(out).every(x=>pred.has(x));if(ok){
 let inside=[];for(let i=0;i<M;i++)for(let b=1;b<k-1;b++)inside.push(i*k+b);
 let inner={candidates:0,mixed:0,non22:0,internal:0,detChecks:0}
 for(let a=0;a<inside.length-3;a++)for(let b=a+1;b<inside.length-2;b++)for(let c=b+1;c<inside.length-1;c++)for(let d=c+1;d<inside.length;d++){
  const X=[inside[a],inside[b],inside[c],inside[d]],V=X.map(x=>H[x]);let S=0,hit=true;inner.candidates++;
  for(let h=0;h<N;h++)if(!X.includes(h)){let z=det([...V,H[h]]);inner.detChecks++;if(!z){hit=false;break}let s=z>0n?1:-1;if(S&&S!==s){hit=false;break}S=s}
  if(hit){const m=new Map();for(const x of X){let i=Math.floor(x/k);m.set(i,(m.get(i)||0)+1)}
   if(m.size===1)inner.internal++;else {inner.mixed++;if(m.size!==2||Array.from(m.values()).some(x=>x!==2))inner.non22++;else assert(out.has(X.join(":")),"interior 22 in prior")}}
 }
 assert(inner.non22===0,"unexpected interior mixed non22");
 counts.interiorOnlyCandidateChecks+=inner.candidates;counts.interiorOnlyMixedFacets+=inner.mixed;counts.interiorOnlyNon22Mixed+=inner.non22;counts.interiorOnlyInternalFacets+=inner.internal;counts.interiorOnlyDetChecks+=inner.detChecks;
 goodScales.push({e,predicted:pred.size,actual:out.size,candidates,tests,inner});counts.scales++;counts.facetCandidates+=candidates;counts.detChecks+=tests;counts.actualMixedFacets+=out.size;counts.predictedMixedFacets+=pred.size;counts.allSphereSigns+=N;beg=e+2;accepted=true;break}
 }assert(accepted,"asymptotic mismatch")
 }
 counts.banks++;counts.stockSizes+=N;banks.push({M,k,retries,scales:goodScales})
}
console.log(JSON.stringify({counts,banks},null,2))
