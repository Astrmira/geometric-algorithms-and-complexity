"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0));
const ceil=a=>a[0]/a[1]+(a[0]%a[1]!==0n?1n:0n);
function lcm(a,b){return a/gcd(a,b)*b}
function pow2(j){return 1n<<BigInt(j)}
function log2(x){assert(x>0n);return BigInt(x.toString(2).length-1)}
let out={allocations:{banks:0,layers:0,empty:0,subthreshold:0,subunit:0,maxUnhitChecks:0,objectiveChecks:0,cauchyCapChecks:0},actualSphereMassBanks:[]};
let seed=299123;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let bank=0;bank<128;bank++){
 let R=BigInt(bank<24?1+rng(4):bank<48?5+rng(60):1+rng(1<<20)),L=1n+log2(R);
 let J=4+rng(12),E=Array.from({length:J},(_,j)=>pow2(j)),c=E.map(x=>x<L?x:L);
 let a=E.map((x,j)=>rng(5)===0?0n:BigInt(1+rng(20)));if(a.every(x=>x===0n))a[0]=1n;
 // p_j=(a_j^2/c_j)/Z, so sqrt(p_j c_j) has a common radical.
 let m=a.map((x,j)=>Q(x*x,c[j])),Z=sum(m),p=m.map(x=>div(x,Z)),A=a.reduce((u,v)=>u+v,0n),S2=div(Q(A*A),Z);
 let den=p.reduce((u,x)=>lcm(u,x[1]),1n),N=den*BigInt(1+rng(3)),nj=p.map(x=>{let y=mul(x,Q(N));assert(y[1]===1n);return y[0]});assert(nj.reduce((u,v)=>u+v,0n)===N);
 // Threshold b=N/R may be fractional or subunit. Allocation still sums exactly.
 let b=Q(N,R),beta=a.map(x=>Q(x,A)),bj=beta.map(x=>mul(x,b)),objective=Q(0),unhit=0n;
 assert(cmp(sum(p),Q(1))===0&&cmp(sum(beta),Q(1))===0&&cmp(sum(bj),b)===0);
 let capTerms=Q(0),J0=0;for(let j=0;j<J;j++){capTerms=add(capTerms,Q(c[j],E[j]));if(E[j]<=L)J0++}
 assert(cmp(capTerms,Q(3n+log2(L)))<=0);out.allocations.cauchyCapChecks++;
 let mean=sum(p.map((x,j)=>mul(x,Q(E[j]))));assert(cmp(S2,mul(mean,capTerms))<=0);
 for(let j=0;j<J;j++){out.allocations.layers++;if(a[j]===0n){assert(nj[j]===0n);out.allocations.empty++;continue}
 let Rj=div(Q(nj[j]),bj[j]);assert(cmp(sq(Rj),mul(Q(R*R),S2))<=0);
 objective=add(objective,mul(Rj,Q(c[j])));
 let k=ceil(bj[j]),u=nj[j]<k?nj[j]:k-1n;assert(cmp(Q(u),bj[j])<0);unhit+=u;
 if(cmp(Q(nj[j]),bj[j])<0)out.allocations.subthreshold++;
 if(cmp(bj[j],Q(1))<0)out.allocations.subunit++;
 out.allocations.maxUnhitChecks++}
 assert(cmp(Q(unhit),b)<0);assert(cmp(objective,mul(Q(R),S2))===0);
 out.allocations.banks++;out.allocations.objectiveChecks++;
}
const B=16n;
for(let L of [2,3,4,6,9,12]){
 // n0 repetitions at the fixed anchor; n_j=B^(L-j), N=L*B^L.
 let N=BigInt(L)*B**BigInt(L),counts=[],p=[],E=[],powers=[],base=Q(1,B**BigInt(L)),gamma=sq(base),mean=Q(0),sumCount=0n;
 for(let j=1;j<=L;j++){
 let t=mul(base,Q(4n**BigInt(j))),den=add(Q(1),sq(t)),x=div(mul(Q(2),t),den),z=div(sub(Q(1),sq(t)),den),h=sub(z,Q(1));
 assert(cmp(add(sq(x),sq(z)),Q(1))===0);
 // Exact max of the ten products of y=(x,0,0,h) is x^2 for these t.
 let v=[x,Q(0),Q(0),h],delta=Q(0);for(let a=0;a<4;a++)for(let b=a;b<4;b++){let q=mul(v[a],v[b]);q[0]=abs(q[0]);if(cmp(q,delta)>0)delta=q}
 assert(cmp(delta,sq(x))===0);
 let ratio=div(delta,gamma),scale=B**BigInt(j),e=4n*scale;assert(cmp(ratio,Q(2n*scale))>0&&cmp(ratio,Q(e))<0);
 let nj=B**BigInt(L-j),pj=Q(nj,N);sumCount+=nj;counts.push(nj);p.push(pj);E.push(e);
 assert(cmp(mul(pj,Q(e)),Q(4,L))===0);
 mean=add(mean,mul(pj,ratio));powers.push({j,t:str(t),rawResidualRatio:str(ratio),dyadicCeiling:e.toString(),labels:nj.toString()})}
 let n0=N-sumCount;assert(n0>0n);
 let p0=Q(n0,N);assert(cmp(add(p0,sum(p)),Q(1))===0);assert(cmp(mean,Q(4))<0);
 // Let R be symbolic 2^rExp, so the base-2 log cap is exactly 1+rExp.
 // No huge finite stock needs materialization. Replicate every displayed label R times.
 let rExp=8n*B**BigInt(L),cap=1n+rExp;
 assert(E.every(e=>e<=cap));assert(cmp(sum(p.map((v,j)=>mul(v,Q(E[j])))),Q(4))===0);
 // Each of the L nonzero layers contributes sqrt(4/L); hence S^2>=4L exactly.
 out.actualSphereMassBanks.push({L,Nbase:N.toString(),anchorLabels:n0.toString(),gamma:str(gamma),rawMeanRatio:str(mean),exponentInRPowerOfTwo:rExp.toString(),nonzeroLayerPaymentSquaredLower:4*L,powers})
}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;