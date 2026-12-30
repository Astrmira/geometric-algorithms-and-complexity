'use strict';
// Independent fixed-shell circular geometry arithmetic replay.
// Usage: node A4-fixed-hyperbolic-circle-replay.js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const assert=(x,m)=>{if(!x)throw Error(m)};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0};
const out=a=>a[0]+'/'+a[1];
const floor=(a,b)=>Math.floor(a/b);
const ceil=(a,b)=>Math.ceil(a/b);
function atanBounds(inv,N) {
 const x=Q(1n,BigInt(inv)), xx=mul(x,x);let p=x,s=Q(0);
 for(let i=0;i<N;i++){let z=div(p,Q(2*i+1));s=add(s,i%2?neg(z):z);p=mul(p,xx)}
 const n=add(s,(N%2?neg: x=>x)(div(p,Q(2*N+1))));
 return cmp(s,n)<0?[s,n]:[n,s];
}
// Machin identity  pi = 16 atan(1/5) - 4 atan(1/239).
const [a,b]=atanBounds(5,32),[c,d]=atanBounds(239,12);
const piLo=sub(mul(Q(16),a),mul(Q(4),d)), piHi=sub(mul(Q(16),b),mul(Q(4),c));
assert(cmp(piLo,Q(314159265358979323846n,10n**20n))>0&&cmp(piHi,Q(314159265358979323847n,10n**20n))<0,'Machin certificate');
function cosPointBounds(x) {
 // Input 0<x<pi/3. Alternating terms decrease from first.
 let xx=mul(x,x),p=Q(1),s=p;
 for(let i=1;i<=12;i++){p=div(mul(p,xx),Q(2*i*(2*i-1)));s=add(s,i%2?neg(p):p)}
 let t=div(mul(p,xx),Q(26*25));return[sub(s,t),s];
}
function cosBounds(num,den) {
 let x=mul(Q(314159265358979323846n,10n**20n),Q(num,den)),y=mul(Q(314159265358979323847n,10n**20n),Q(num,den));
 return [cosPointBounds(y)[0],cosPointBounds(x)[1]];
}
function realStock(k,j, fixed = null) {
 const QQ=(k+1)*j,q=QQ%2?QQ:QQ-1,m=k*q+1,h=(q-1)/2;
 const aa=k*j+1,bb=j;
 let [cl,ch]=cosBounds(bb,aa);
 assert(cmp(cl,Q(1,2))>0&&cmp(ch,Q(1))<0,'real hyperbolic radius exists');
 // Rational direction points. Floating point only proposes integer half-angle parameters.
 const scale=2**25, U=[], halfAngleInts=[];
 for(let i=0;i<m;i++){
   let p=BigInt(fixed?fixed[i][0]:Math.round(scale*Math.cos(Math.PI*i/m))),u=BigInt(fixed?fixed[i][1]:Math.round(scale*Math.sin(Math.PI*i/m)));
   halfAngleInts.push([Number(p),Number(u)]);let z=[p*p-u*u,2n*p*u,p*p+u*u];assert(z[0]*z[0]+z[1]*z[1]===z[2]*z[2],'unit direction');U.push(z)
 }
 let trueCount=0,falseCount=0,degs=Array(m).fill(0);
 for(let i=0;i<m;i++)for(let l=0;l<m;l++){
   let u=U[i],v=U[l],dp=[u[0]*v[0]+u[1]*v[1],u[2]*v[2]];
   let step=Math.min(Math.abs(i-l),m-Math.abs(i-l));
   // Analytic regular-polygon angle comparison, independent of rational proposal.
   let expected=2*aa*step<bb*m;
   let actual=cmp(dp,ch)>0;
   if(!actual)assert(cmp(dp,cl)<0,'interval must certify strict false');
   assert(actual===expected,'actual rational circle table');
   if(actual){trueCount++;degs[i]++}
   else{falseCount++}
 }
 assert(degs.every(x=>x===q),'uniform primal and dual');
 let cover=Array(m).fill(false),sel=[];
 for(let a=0;a<=k;a++){let s=(h+a*q)%m;sel.push(s);for(let i=0;i<m;i++)if(Math.min(Math.abs(i-s),m-Math.abs(i-s))<=h)cover[i]=true}
 assert(cover.every(Boolean)&&k*q<m&&sel.length===k+1,'integer cardinality witness/count lower');
 return {k,j,m,q,thresholdPiMultiple:bb+'/'+aa,W:m+'/'+q,K:k+1,gap:(k+1)*q+'/'+m,trueCount,falseCount,intervalSignsAllStrict:true,selected:sel};
}
function arithmetic(k,j) {
 const QQ=(k+1)*j,qstar=QQ%2?QQ:QQ-1,ms=k*qstar+1,ks=k+1;
 const a=k*j+1,b=j;
 // q > bound gives W in (k,k+1) and W > W0 by span lemma.
 const B=floor(a*qstar,qstar-j);
 assert(B>=qstar,'finite cutoff');
 let inspected=0,beating=0,equal=0,excluded=[];
 for(let q=1;q<=B;q++)for(let m=floor(a*(q-1),b)+1;m<=floor(a*(q+1),b);m++){
  if(m<q||gcd(m,q)!==1)continue;
  let K=ceil(m,q);inspected++;
  let dif=K*q*ms-ks*qstar*m;
  if(dif===0)equal++;
  if(dif>0){beating++;
   assert(QQ%2===0&&q===QQ&&m===k*q+1,'unique arithmetical exception');
   assert(m%2===1&&gcd(m,q)===1&&q+j*k*(q-1)===j*m,'even obstruction winding arithmetic');
   // last identity directly verifies (circumference)*j = 2 + 2jk.
   assert(2*a*j===b*(2+2*j*k),'circumference exact equality');
   excluded.push([m,q]);
  }
 }
 assert(beating===(QQ%2?0:1),'candidate list');
 return {k,j,qstar,cutoff:B,inspected,equal,excluded}
}
let ar=[],stocks=[];
for(let k=3;k<=32;k++)for(let j=2;j<=32;j++)ar.push(arithmetic(k,j));
// Both parity branches; also exact physical rational directions on each fixed shell.
const fixedBank=typeof process!=='undefined'&&process.argv[2]?process.argv.slice(2).flatMap(x=>JSON.parse(require('fs').readFileSync(x,'utf8'))):null;
for(let k=3;k<=8;k++)for(let j=2;j<=6;j++){let fixed=fixedBank?.find(z=>z.k===k&&z.j===j)?.halfAngleInts??null;if(fixedBank)assert(fixed!==null,'fixed witness present');stocks.push(realStock(k,j,fixed))}
let ans={arithmeticBanks:ar.length,candidates:ar.reduce((s,x)=>s+x.inspected,0),evenExcluded:ar.reduce((s,x)=>s+x.excluded.length,0),oddCases:ar.filter(x=>x.excluded.length===0).length,equalCandidates:ar.reduce((s,x)=>s+x.equal,0),physicalBanks:stocks.length,physicalSites:stocks.reduce((s,x)=>s+x.m,0),actualPairs:stocks.reduce((s,x)=>s+x.trueCount+x.falseCount,0),true:stocks.reduce((s,x)=>s+x.trueCount,0),false:stocks.reduce((s,x)=>s+x.falseCount,0),samples:stocks,arithmeticExamples:[ar[0],ar[1],ar[30],ar[ar.length-1]]};
console.log(JSON.stringify(ans,null,2));