/* Convex narrow radial arc: linear total-price obstruction even to optimal Delaunay subset. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),d2=(a,b)=>sq(sub(a,b)),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],or=(a,b,c)=>cr(sub(b,a),sub(c,a)),sign=x=>x<0n?-1:x>0n?1:0;
function incircle(a,b,c,d){let u=sub(a,d),v=sub(b,d),w=sub(c,d);return cr(u,v)*sq(w)-cr(u,w)*sq(v)+cr(v,w)*sq(u)}
function proper(P,a,b,c,d){return sign(or(P[a],P[b],P[c]))*sign(or(P[a],P[b],P[d]))<0&&sign(or(P[c],P[d],P[a]))*sign(or(P[c],P[d],P[b]))<0}
let seed=917;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function run(n,h){let m=n-1,Z=BigInt(m)*(1n<<BigInt(h)),d=Array.from({length:m},(_,i)=>Z*Z+BigInt(i+1)**2n),L=d.reduce((a,b)=>a*b,1n),base=[[0n,0n],...d.map((v,i)=>{let j=BigInt(i+1);return [(Z*Z-j*j)*(L/v),two(Z*j)*(L/v)]})];function two(x){return 2n*x}
let P=null,scale=null;for(let e=8*h+20;e<8*h+100;e+=8){let D=1n<<BigInt(e),J=1n<<20n;for(let attempt=0;attempt<10;attempt++){let Y=base.map((p,i)=>i===0?p:p.map(x=>x*(D+BigInt(i%2?-i:i))*J+BigInt(rnd(2001)-1000))),ok=true,du=new Set();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let s=d2(Y[i],Y[j]);if(du.has(String(s)))ok=false;du.add(String(s));for(let k=j+1;k<n;k++){if(or(Y[i],Y[j],Y[k])<=0n)ok=false;for(let l=k+1;l<n;l++)if(incircle(Y[i],Y[j],Y[k],Y[l])===0n)ok=false}}
for(let i=1;i<n;i++)for(let j=1;j<n;j++)if(i!==j){let k=i+(j>i?1:-1);if(d2(Y[k],Y[j])>=d2(Y[i],Y[j]))ok=false}
for(let i=1;i<n-1;i++)for(let k=1;k<n;k++)if(k!==i&&k!==i+1&&incircle(Y[0],Y[i],Y[i+1],Y[k])>=0n)ok=false;
for(let i=1;i<n;i+=2)for(let k of [i-1,i+1])if(k>0&&k<n&&sq(Y[k])<=sq(Y[i]))ok=false;
if(ok){P=Y;scale=L*D*J;break}}
if(P)break}
assert(P,"perturb fails");let b=Array.from({length:m},(_,i)=>i+1).sort((i,j)=>sq(P[i])<sq(P[j])?-1:1)[0],edges=new Set(),DE=new Set(),empty=[],inc=0,rows=0,plane=0;
function key(a,b){return a<b?a+","+b:b+","+a}let buy=(a,b)=>edges.add(key(a,b));
for(let i=1;i<n-1;i++)buy(i,i+1);for(let i=0;i<n;i++)if(i!==b)buy(b,i);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let ok=true;for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){let q=incircle(P[i],P[j],P[k],P[l]);assert(q!==0n);inc++;if(q>0n)ok=false}
if(ok){assert(i===0&&k===j+1);empty.push([i,j,k]);for(let [a,b] of [[i,j],[i,k],[j,k]])DE.add(key(a,b))}}
assert(empty.length===n-2&&DE.size===2*n-3);let E=[...edges].map(x=>x.split(",").map(Number));
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size===4){assert(!proper(P,a,b,c,d));plane++}}
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){assert(P.some((_,u)=>u!==s&&edges.has(key(s,u))&&d2(P[u],P[t])<d2(P[s],P[t])));rows++}
let forced=[];for(let i=1;i<n;i+=2){let N=P.map((_,u)=>u).filter(u=>u!==i&&DE.has(key(i,u))&&sq(P[u])<sq(P[i]));assert(N.length===1&&N[0]===0);forced.push(i)}
let lower=forced.reduce((s,i)=>s+P[i][0],0n),upper=E.reduce((s,[i,j])=>s+abs(P[i][0]-P[j][0])+abs(P[i][1]-P[j][1]),0n);
assert(forced.length===Math.ceil(m/2)&&lower>0n);return {n,h,scale:String(scale),P:P.map(p=>p.map(String)),b,forced,edges:[...edges],empty,inc,rows,plane,ratioLower:R(lower,upper).map(String)}}
let cases=[];for(let n of [4,5,6,9,13,18])for(let h of [4,16,64])cases.push(run(n,h));
let result={cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3DelaunaySubsetData",result);let sum=k=>cases.reduce((s,r)=>s+r[k],0);text({cases:cases.length,inc:sum("inc"),rows:sum("rows"),plane:sum("plane"),forced:cases.reduce((s,r)=>s+r.forced.length,0),length:JSON.stringify(result).length})}