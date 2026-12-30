/* Sharp n+k-1 total plane/Delaunay length price; general-position two-left-cluster cap family. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],subr=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},rsq=a=>mul(a,a),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),d2=(a,b)=>sq(sub(a,b)),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],or=(a,b,c)=>cr(sub(b,a),sub(c,a));
function incircle(a,b,c,d){let u=sub(a,d),v=sub(b,d),w=sub(c,d);return cr(u,v)*sq(w)-cr(u,w)*sq(v)+cr(v,w)*sq(u)}
function hull(P){let A=P.map((_,i)=>i).sort((i,j)=>P[i][0]<P[j][0]?-1:P[i][0]>P[j][0]?1:P[i][1]<P[j][1]?-1:1);function chain(A){let H=[];for(let i of A){while(H.length>1&&or(P[H[H.length-2]],P[H[H.length-1]],P[i])<=0n)H.pop();H.push(i)}return H.slice(0,-1)}return chain(A).concat(chain(A.slice().reverse()))}
let seed=717;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function run(n,k,h){let b=1n<<BigInt(h),M=b*b,m=n-2,X=Array.from({length:m},(_,i)=>M+BigInt(i)),T=X[k],ED=(M+BigInt(n))**4n,Q=1n<<20n,D=ED*Q,base=[[0n,0n],[b*D,-D],...X.map(x=>[x*D,-((x-T)**2n)*Q])],P=null;
for(let attempt=0;attempt<50;attempt++){let Y=base.map(p=>p.map(x=>x+BigInt(rnd(2001)-1000))),du=new Set(),ok=true;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=d2(Y[i],Y[j]);if(du.has(String(d)))ok=false;du.add(String(d));
for(let l=j+1;l<n;l++){if(or(Y[i],Y[j],Y[l])===0n)ok=false;for(let q=l+1;q<n;q++)if(incircle(Y[i],Y[j],Y[l],Y[q])===0n)ok=false}}
if(ok){P=Y;break}}
assert(P,"general-position perturb");
let H=hull(P),inside=P.map((_,i)=>i).filter(i=>!H.includes(i));assert(H.length===n-k&&inside.length===k&&inside.every((x,i)=>x===i+2),"wrong hull");
let rightTriples=0,rows=0,angles=0,incTests=0,empty=[],cross=0,E=new Set();
for(let i=2;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++){assert(or(P[i],P[j],P[l])<0n&&incircle(P[i],P[j],P[l],P[1])<0n);rightTriples++}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++){
let o=or(P[i],P[j],P[l]),ok=true;for(let d=0;d<n;d++)if(d!==i&&d!==j&&d!==l){let s=incircle(P[i],P[j],P[l],P[d]);assert(s!==0n);incTests++;if((s>0n)===(o>0n))ok=false}
if(ok){assert(i<2&&l>=2);empty.push([i,j,l]);for(let [a,b] of [[i,j],[i,l],[j,l]])E.add(a+","+b)}}
assert(empty.length===n+k-2&&E.size===2*n+k-3);cross=[...E].filter(x=>{let [a,b]=x.split(",").map(Number);return a<2&&b>=2}).length;assert(cross===n+k-1);
let K=R(2,b),lambda2=rsq(div(add(R(1),rsq(K)),subr(R(1),rsq(K)))),upper=0n,inc=P.slice(1).map((p,i)=>sub(p,P[i]));
for(let v of inc){assert(v[0]>0n&&cmp(R(abs(v[1]),v[0]),K)<=0);upper+=v[0]+abs(v[1]);for(let w of inc){let d=dot(v,w);assert(d>0n&&cmp(mul(lambda2,R(d*d)),R(sq(v)*sq(w)))>=0);angles++}}
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let u=s+(t>s?1:-1),v=sub(P[u],P[s]),w=sub(P[t],P[s]);assert(d2(P[u],P[t])<d2(P[s],P[t]));
let A=subr(mul(lambda2,R(dot(v,w))),div(mul(subr(lambda2,R(1)),R(sq(v))),R(2)));assert(cmp(A,R(0))>=0&&cmp(rsq(A),mul(lambda2,R(sq(v)*sq(w))))>=0);rows++}
let lower=0n;for(let e of E){let [i,j]=e.split(",").map(Number);if(i<2&&j>=2)lower+=P[j][0]-P[i][0]}
return {n,k,h,P:P.map(p=>p.map(String)),scale:String(D),hull:H,rightTriples,empty,cross,incTests,rows,angles,ratioLower:R(lower,upper).map(String),lambda2:lambda2.map(String)}}
let cases=[];for(let n of [3,4,6,9,13,18]){let K=[...new Set([0,Math.floor((n-3)/2),n-3])];for(let k of K)for(let h of [8,32,128])cases.push(run(n,k,h))}
let result={cases};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A3AllKDelaunayData",result);let sum=k=>cases.reduce((s,r)=>s+r[k],0);text({cases:cases.length,incTests:sum("incTests"),rightTriples:sum("rightTriples"),rows:sum("rows"),angles:sum("angles"),cross:sum("cross"),length:JSON.stringify(result).length})}