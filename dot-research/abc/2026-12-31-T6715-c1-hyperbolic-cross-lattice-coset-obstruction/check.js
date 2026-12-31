// C1 exact true circular cone radial pivot localization.
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a||1n}
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
const sq=a=>mul(a,a), zero=q(0), one=q(1);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero);
const dir=t=>{let D=add(one,sq(t));return [mul(q(3,5),div(sub(one,sq(t)),D)),mul(q(6,5),div(t,D)),q(4,5)]};
const fmt=a=>a.map(String).join("/");
const mkBall=(c,C)=>{let S=sub(dot(c,c),C);assert(cmp(S,zero)>0,"real radius");return {c,C,S}};
let seed=84752399n;
const rng=m=>{seed=(1664525n*seed+1013904223n)&((1n<<32n)-1n);return Number(seed%BigInt(m))};

const neg=a=>q(-a[0],a[1]),abs=a=>a[0]<0n?neg(a):a;
function fd(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}
const floor=a=>fd(a[0],a[1]), frac=a=>sub(a,q(floor(a)));
const norm=a=>{let r=frac(a);return cmp(r,q(1,2))<=0?r:sub(one,r)};
const prodAbs=(a,b)=>mul(abs(a),abs(b));
function conv(alpha){
 let x=frac(alpha),v=x[0],w=x[1];
 // [0;a1,...] and include initial denominator 1.
 let qs=[1n],p0=0n,p1=1n,q0=1n,q1=0n;
 // generic Euclid CF from frac ratio; first coefficient 0.
 let qq0=1n,qq1=0n;
 while(w){
   let z=v/w;[qq0,qq1]=[qq1,z*qq1+qq0];
   if(qq1>0n&&qq1!==qs.at(-1))qs.push(qq1);
   [v,w]=[w,v%w];
 }
 if(qs.at(-1)!==x[1])qs.push(x[1]);
 qs=qs.filter((x,i)=>i===0||x>qs[i-1]);
 for(let i=0;i+2<qs.length;i++)assert(qs[i+2]>=2n*qs[i],"two-step CF growth");
 return qs
}
function chooseGamma(gs){
 gs=gs.map(frac).sort(cmp);
 let best=null,gamma=null;
 for(let j=0;j<gs.length;j++){
   let x=gs[j],y=j+1<gs.length?gs[j+1]:add(gs[0],one),d=sub(y,x);
   if(!best||cmp(d,best)>0){best=d;gamma=frac(add(x,div(d,q(2))))}
 }
 for(let g of gs)assert(cmp(norm(sub(g,gamma)),q(1,2*gs.length))>=0,"largest gap shift");
 return gamma
}
function chooseBeta(qs,bs,delta){
 let D=1n<<40n;
 for(let t=0;t<10000;t++){
   let beta=q(BigInt(rng(1<<20))*(1n<<20n)+BigInt(rng(1<<20)),D);
   if(qs.every(qn=>bs.every(b=>cmp(norm(mul(q(qn),sub(beta,b))),delta)>=0)))return beta;
 }
 throw Error("candidate phase witness");
}
// Full infinite minimum for rational skew lattice: reduce n modulo denominator of alpha.
function minProduct(alpha,bs,gs,beta,gamma){
 let B=frac(alpha)[1],best=null,witness=null;
 assert(B<=20000n,"replay denominator cap");
 let checks=0;
 for(let l=0;l<bs.length;l++)for(let r=0n;r<B;r++){
   let dx=norm(sub(add(mul(q(r),alpha),bs[l]),beta));
   let z=div(sub(sub(gamma,gs[l]),q(r)),q(B)),m=floor(z);
   for(let k of [m,m+1n]){
     let n=r+k*B,dy=abs(sub(add(q(n),gs[l]),gamma)),p=mul(dx,dy);
     checks++;if(!best||cmp(p,best)<0){best=p;witness=[l,String(n),fmt(dx),fmt(dy)]}
   }
 }
 return {best,witness,checks};
}
const stats={banks:0,cosets:0,denominators:0,phaseChecks:0,globalResidueChecks:0,allIntegerCFChecks:0,rationalCrossSigns:0,banksByS:{},leastObservedNormalizedProduct:null,exampleWitnesses:[]};
for(let s of [1,2,3,4,8,16]){
 let delta=q(1,(1n<<20n)*BigInt(s*s)),bound=q(1,(1n<<45n)*BigInt(s)**5n);
 stats.banksByS[s]=0;
 for(let i=0;i<25;i++){
   let alpha=i===0?q(0):i===1?q(999,1000):i===2?q(377,610):q(rng(1800)-900,rng(1920)+1);
   let bs=[],gs=[];
   for(let l=0;l<s;l++){bs.push(q(rng(1009),1009));gs.push(q(rng(1031),1031))}
   let qs=conv(alpha),beta=chooseBeta(qs,bs,delta),gamma=chooseGamma(gs);
   stats.banks++;stats.cosets+=s;stats.denominators+=qs.length;stats.banksByS[s]++;
   for(let qn of qs)for(let b of bs){assert(cmp(norm(mul(q(qn),sub(beta,b))),delta)>=0,"finite phase certificate");stats.phaseChecks++}
   const {best,witness,checks}=minProduct(alpha,bs,gs,beta,gamma);
   stats.globalResidueChecks+=checks;assert(cmp(best,bound)>=0,"all-integer product lower certificate");
   if(stats.leastObservedNormalizedProduct===null||cmp(best,stats.leastObservedNormalizedProduct)<0)stats.leastObservedNormalizedProduct=best;
   // Independent direct CF-based inequality at large positive and negative integers.
   for(let l=0;l<s;l++)for(let n of [-1000000000,-1001,-17,-1,0,1,17,1001,1000000000]){
     let v=mul(q(1+Math.abs(n)),norm(sub(add(mul(q(n),alpha),bs[l]),beta)));
     assert(cmp(v,div(sq(delta),q(8)))>=0,"uniform inhomogeneous product");stats.allIntegerCFChecks++;
   }
   if(i===2)stats.exampleWitnesses.push({s,alpha:fmt(alpha),beta:fmt(beta),gamma:fmt(gamma),minimum:fmt(best),integerWitness:witness,provedBound:fmt(bound)})
 }
}
// Exact rational hyperbolic-cross sign conversion, including equalities.
for(let i=0;i<10000;i++){
 let x=q(rng(100)-50,7),y=q(rng(100)-50,9),u=q(rng(21)-10,11),v=q(rng(21)-10,13);
 let a=add(one,abs(sub(x,u))),b=add(one,abs(sub(y,v))),c=q(rng(30)+1,3),d=q(rng(30)+1,5);
 let score=sub(add(div(a,add(a,c)),div(b,add(b,d))),one),prod=sub(mul(a,b),mul(c,d));
 assert(cmp(score,zero)===cmp(prod,zero),"true rational hyperbolic cross");
 stats.rationalCrossSigns++;
}
stats.leastObservedNormalizedProduct=fmt(stats.leastObservedNormalizedProduct);
console.log(JSON.stringify(stats,null,2));
