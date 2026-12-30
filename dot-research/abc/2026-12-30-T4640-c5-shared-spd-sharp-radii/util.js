
'use strict';
const assert=(q,m)=>{if(!q)throw Error(m);};
function* C(n,k,s=0,a=[]){if(!k){yield a;return;}for(let i=s;i<=n-k;i++)yield*C(n,k-1,i+1,a.concat(i));}
const mask=a=>a.reduce((s,i)=>s|1<<i,0), pc=a=>{let z=0;while(a){a&=a-1;z++;}return z;};
const abs=a=>a<0n?-a:a,sg=a=>a<0n?-1:a>0n?1:0;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n,'nonzero denominator');if(d<0n){d=-d;n=-n;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
const sc=(a,b)=>mul(a,Q(b)), F=(t,w)=>sub(sc(w,t),Q(t*t)), mid=(a,b)=>a&&b?div(add(a,b),Q(2)):a?add(a,Q(1)):b?sub(b,Q(1)):Q(0);
function sum(xs){return xs.reduce(add,Q(0));}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),vsub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function primitiveRow(r){let g=r.reduce((z,x)=>gcd(z,x),0n);return g?r.map(x=>x/g):r;}
