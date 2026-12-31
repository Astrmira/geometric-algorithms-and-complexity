"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);

const sumQ=a=>a.reduce((s,x)=>add(s,x),zero),dotQ=(a,b)=>sumQ(a.map((x,i)=>mul(x,b[i]))),normQ=a=>dotQ(a,a),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
let R=[];for(let x=-2n;x<=2n;x++)for(let y of [-3n,1n,4n])for(let z of [-1n,2n])R.push([x,y,z].map(Q0=>Q(Q0)));
let F=[];for(let a of [-4n,0n,3n])for(let b of [-1n,2n])for(let c of [1n,5n])F.push([Q(a),Q(b),Q(c),Q(2n-a),Q(-3n+b)]);
// replace any zero scores for strict control by common query tiny d offset
let st={actualRows:R.length,actualQueries:F.length,nonzeroOriginalScores:0,actualInfinityPositive:0,actualRadiusPositive:0,powerExact:0,strictSigns:0,bitScales:0};
for(let bits of [12,24,60]){let lam=Q(1n,1n<<BigInt(bits)),eps=sq(lam);st.bitScales++;
 for(let r of R){let [x,y,z]=r,w=[x,sub(mul(lam,y),one),mul(lam,z)],H=normQ(w),V=mul(lam,H),p=w.map(z=>div(z,V));ok(cmp(H,Q(1n,4n))>=0,"positive actual row affine denominator");
 for(let f of F){let [a,b,c,d,e]=f,U=add(c,mul(lam,add(a,e))),L=[b,add(div(c,lam),mul(two,a)),div(d,lam)],K=div(a,lam);
 ok(cmp(U,zero)>0,"strict actual query infinity");st.actualInfinityPositive++;let center=L.map(z=>neg(div(z,mul(two,U)))),r2=sub(normQ(center),div(K,U));ok(cmp(r2,zero)>0,"positive actual ordinary sphere radius");st.actualRadiusPositive++;
 let E=sumQ([mul(a,sq(x)),mul(b,x),mul(c,y),mul(d,z),e]),Ep=add(E,mul(a,mul(eps,add(sq(y),sq(z))))),F0=sub(r2,normQ(vsub(p,center)));
 ok(cmp(Ep,neg(mul(F0,mul(U,V))))===0,"direct actual sphere power equals perturbed parabolic score");st.powerExact++;
 if(cmp(E,zero)!==0){st.nonzeroOriginalScores++;ok(cmp(Ep,zero)===cmp(E,zero)&&(cmp(F0,zero)>0)===(cmp(E,zero)<0),"strict score exact true sign");st.strictSigns++}
 }}
}
console.log({complete:true,physical:st});
