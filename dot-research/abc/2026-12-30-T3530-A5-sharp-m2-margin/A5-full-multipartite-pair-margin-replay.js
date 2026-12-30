'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b,dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z);
function stereo(u){let q=dot(u,u),den=add(O,q);return [div(sub(O,q),den),...u.map(x=>div(mul(R(2),x),den))]}
function bank(m,r,s,a){
 let p=s-1,L=Math.ceil(r**(1/p)),den=400*m*p*L,z=[];
 for(let i=0;i<r;i++){let k=i,u=[];for(let j=0;j<p;j++){u.push(R(k%L,den));k=Math.floor(k/L)}z.push(stereo(u))}
 let delta=O,pairs=0;
 for(let g=0;g<r;g++)for(let h=0;h<g;h++){let dp=dot(z[g],z[h]);assert(cmp(dp,Z)>0,'common parameter cap');delta=min(delta,sub(O,dp));pairs++}
 // within exact threshold at t0; lower by small positive amount.
 let t0=div(add(O,mul(R(m-1),a)),R(m)),eps=mul(mul(R(m-1,2*m*m),sub(O,a)),delta),t=sub(t0,eps),gamma=div(mul(sub(O,a),delta),R(2*m));
 const crossOther=(dp)=>sub(t,div(mul(sub(O,t),dp),R(m-1)));
 const internal=crossOther(O);
 assert(eq(sub(a,internal),gamma),'within actual equality margin');
 let projChecks=0,fullChecks=0,minProjected=null;
 for(let g=0;g<r;g++)for(let h=0;h<g;h++){
   let dp=dot(z[g],z[h]),same=add(t,mul(sub(O,t),dp)),other=crossOther(dp);
   assert(cmp(same,add(a,gamma))>=0&&cmp(other,add(a,gamma))>=0,'full actual tensor cross margin');fullChecks+=m*m;
   // actual d_i differences of two groups for label i,j:
   // sqrt(1−t)(z_g−z_h)⊗u_i. Base-span projection keeps z0 direction;
   // projected single label-pair difference has exact squared norm below.
   let norm2=mul(R(2),sub(O,dp)),base=dot(z[g].map((x,i)=>sub(x,z[h][i])),z[0]),res=sub(norm2,sq(base));
   let sep=mul(mul(sub(O,t),R(2*m,m-1)),res);
   assert(cmp(sep,mul(R(8),gamma))>=0,'actual normal pair-map squared separation');
   projChecks++;
   if(!minProjected||cmp(sep,minProjected)<0)minProjected=sep;
 }
 return {m,r,s,d:1+s*(m-1),a:fmt(a),sites:m*r,parameterPairs:pairs,fullChecks,projChecks,gamma:fmt(gamma),minProjected:fmt(minProjected)};
}
let banks=[];
for(let [m,s] of [[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],[3,2],[4,2],[5,3]])for(let r of [5,17,53])for(let a of [R(1,2),R(3,4),R(99,100)])banks.push(bank(m,r,s,a));
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),parameterPairs:banks.reduce((s,x)=>s+x.parameterPairs,0),actualCrossComparisons:banks.reduce((s,x)=>s+x.fullChecks,0),normalSeparationChecks:banks.reduce((s,x)=>s+x.projChecks,0),samples:banks};
console.log(JSON.stringify(out,null,2));