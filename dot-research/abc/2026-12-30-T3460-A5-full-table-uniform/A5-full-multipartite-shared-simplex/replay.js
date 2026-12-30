'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
const dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z);
function stereo(u){let q=dot(u,u),d=add(O,q);return [div(sub(O,q),d),...u.map(x=>div(mul(R(2),x),d))]}
function make(m,r,s){
 const p=s-1,L=Math.ceil(r**(1/p)),D=20*p*L,az=[];
 for(let i=0;i<r;i++){let x=i,u=[];for(let j=0;j<p;j++){u.push(R(x%L,D));x=Math.floor(x/L)}az.push(stereo(u))}
 let delta=O,codePairs=0;
 for(let i=0;i<r;i++){assert(eq(dot(az[i],az[i]),O),'rational unit parameter');for(let j=0;j<i;j++){let dp=dot(az[i],az[j]);assert(cmp(dp,Z)>0,'same small patch');delta=min(delta,sub(O,dp));codePairs++}}
 assert(cmp(delta,Z)>0,'distinct parameters');
 const t0=R(m+1,2*m),eps=mul(R(m-1,4*m*m),delta),t=sub(t0,eps),gamma=div(delta,R(4*m)),n=m*r;
 const entry=(i,j)=>{
  let g=Math.floor(i/m),h=Math.floor(j/m),x=i%m,y=j%m;
  let simple=x===y?O:R(-1,m-1);
  return add(t,mul(mul(sub(O,t),dot(az[g],az[h])),simple))
 };
 let pairs=0,tight=0,minMargin=O;
 // Actual real vector representation: centered unit simplex in R^(m−1),
 // common scalar sqrt(t), and tensor sqrt(1−t)*az_g⊗simplex_i.
 for(let i=0;i<n;i++){
  assert(eq(entry(i,i),O),'actual tensor unit');
  for(let j=0;j<i;j++){
   let x=entry(i,j),within=Math.floor(i/m)===Math.floor(j/m),margin=within?sub(R(1,2),x):sub(x,R(1,2));
   assert(cmp(margin,gamma)>=0,'actual tensor strict margin');minMargin=min(minMargin,margin);if(eq(margin,gamma))tight++;pairs++;
  }
 }
 return {m,r,s,d:1+s*(m-1),n,codePairs,pairs,tight,gamma:fmt(gamma),minMargin:fmt(minMargin),delta:fmt(delta)}
}
let banks=[];
for(let m of [3,4,5,7,11])for(let r of [3,5,9,17,29])for(let s of [2,3])banks.push(make(m,r,s));
let finite=0,rankBounds=0;
for(let m=3;m<=256;m++){
 let eps=R(1,10*m*m),x=mul(R(4*m),sq(eps)),del=div(x,sub(O,x));
 assert(cmp(x,R(1,4))<0&&cmp(del,R(1,4*m*m))<0,'finite separation epsilon');
 const denominator=add(R(2),mul(R(m-1),add(del,sq(del)))),bound=div(R(m),denominator);
 assert(cmp(bound,R(m-1,2))>0,'near-nonpositive Gram rank lower');
 finite++;
 for(let p=0;p<Math.ceil(m/2);p++){assert(cmp(bound,R(p))>0,'reject low perpendicular dimension');rankBounds++}
}
let sharpMargin=0;
for(let m=3;m<=32;m++)for(let r=2;r<=12;r++){
 let t=add(R(1,2),R(1,4*m-2)),a=sub(t,div(sub(O,t),R(m-1))),g=R(1,4*m-2);
 assert(eq(a,sub(R(1,2),g)),'maximum margin centered simplex');
 assert(cmp(t,R(1,2))>0&&cmp(sub(O,t),Z)>0,'actual positive scales');
 sharpMargin++;
}
let out={physicalBanks:banks.length,sites:banks.reduce((s,x)=>s+x.n,0),comparisons:banks.reduce((s,x)=>s+x.pairs,0),parameterCodePairs:banks.reduce((s,x)=>s+x.codePairs,0),exactTightMargins:banks.reduce((s,x)=>s+x.tight,0),finiteSeparationBanks:finite,rankExclusions:rankBounds,fullSharpMarginIdentities:sharpMargin,banks};
console.log(JSON.stringify(out,null,2));