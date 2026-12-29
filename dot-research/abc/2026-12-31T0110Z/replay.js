function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){return a.reduce((s,i)=>s|(1<<i),0)}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero');let d=gcd(a,b);return[a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}
function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-a[1]*b[0];return z<0n?-1:z>0n?1:0}
function parse(x){let a=x.split('/').map(BigInt);return f(a[0],a[1])}
function absf(a){return[abs(a[0]),a[1]]}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}
function run(o){
let n=o.n,A=o.rays.map(a=>a.map(BigInt)),V=o.directions.map(a=>a.map(BigInt)),Q=A.flatMap((r,i)=>r.map(t=>V[i].map(x=>x*t))),B=Q.flat().map(abs).reduce((a,b)=>a>b?a:b),M=3n*B*B+1n,D=2n*(6n*B+6n)*720n*M**6n,E=10n*BigInt(n)**3n*D,stats={products:0,oldBalls:0,oldSigns:0,affine:0,lifted:0,power:0,contactZero:0,strictWitness:0,strictMembership:0,helly:0},prod=new Set,old=new Set,minMargin=null;
for(let r of A){if(r.length<2)throw Error('short ray');let p=new Set;for(let J of comb(r.length,2))p.add(String(r[J[0]]*r[J[1]]));for(let x of p){if(prod.has(x))throw Error('cross product tie');prod.add(x);stats.products++}}
for(let w of o.witnesses){let T=mask(w.T),c=w.center.map(parse),beta=mul(f(3),parse(w.beta)),coef=[f(1),...c.map(x=>mul(f(-2),x)),beta].map(absf),bound=coef.reduce((a,b)=>cmp(a,b)>0?a:b);old.add(T);stats.oldBalls++;
for(let i=0;i<n;i++){let q=add(f(Q[i].reduce((s,x)=>s+x*x,0n)),add(c.reduce((s,x,j)=>add(s,mul(f(-2n*Q[i][j]),x)),f(0)),beta));if(!cmp(q,f(0))||((cmp(q,f(0))<0)!==Boolean(T&(1<<i))))throw Error('old strict ball');let m=div(absf(q),bound);if(cmp(m,f(1n,720n*M**6n))<0)throw Error('old margin below robust box');if(!minMargin||cmp(m,minMargin)<0)minMargin=m;stats.oldSigns++}}
let P=Q.map((q,i)=>q.map((x,j)=>E*x+BigInt(i+1)**BigInt(j+1))),U=P.map(p=>[1n,...p]),nn=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),L=U.map((r,i)=>[...r,nn[i]]),aff=new Map,actual=new Set,forbidden=new Set, full=(1<<n)-1;
function solve(T,rhs){let M=T.map(i=>U[i]),d=det(M),h=Array.from({length:4},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));return{d,h}}
function dot(a,b){return a.reduce((s,x,j)=>s+x*b[j],0n)}
for(let T of comb(n,4)){let a=solve(T,T.map(i=>-nn[i]));if(!a.d)throw Error('physical affine degeneracy');stats.affine++;aff.set(mask(T),a.d);let sg=a.d>0n?1n:-1n,q=U.map((r,i)=>sg*(a.d*nn[i]+dot(a.h,r))),in0=[];
for(let i=0;i<n;i++){if(T.includes(i)){if(q[i])throw Error('contact');stats.contactZero++}else{if(!q[i])throw Error('cosphere');stats.power++;if(q[i]<0n)in0.push(i)}}
if(in0.length<=3)for(let J of comb(4,3-in0.length)){let z=mask([...in0,...J.map(i=>T[i])]);if(actual.has(z))continue;actual.add(z);let a=solve(T,T.map(i=>z&(1<<i)?-1n:1n)),sg=a.d>0n?1n:-1n,h=U.map(r=>sg*dot(a.h,r)),k=1n;for(let i=0;i<n;i++)if(q[i]){let a=abs(h[i])/abs(q[i])+1n;if(a>k)k=a}
for(let i=0;i<n;i++){let v=k*q[i]+h[i];if(!v||((v<0n)!==Boolean(z&(1<<i))))throw Error('new strict witness');stats.strictMembership++}stats.strictWitness++}}
for(let K of comb(n,5)){let z=mask(K),d=det(K.map(i=>L[i]));if(!d)throw Error('lift GP');stats.lifted++;let F=0;for(let j=0;j<5;j++){let q=aff.get(z^(1<<K[j]))*(j%2?-1n:1n);if((q>0n)===(d>0n))F|=1<<K[j]}let k=pc(F);if(k<2||k>4)throw Error('physical local forbidden');if(k>3)continue;let o=bits(full^z);for(let J of comb(o.length,3-k))forbidden.add(F|mask(J.map(j=>o[j])))}
for(let T of comb(n,3)){let z=mask(T);if(forbidden.has(z)===actual.has(z)||old.has(z)!==actual.has(z))throw Error('catalogue comparison');stats.helly++}
return {n,B:String(B),M:String(M),D:String(D),E:String(E),coordinateMaxBits:P.flat().map(abs).reduce((a,b)=>a>b?a:b).toString(2).length,minNormalizedOldMargin:minMargin.map(String),old:old.size,new:actual.size,stats,traceMasks:[...actual].sort((a,b)=>a-b)}
}
let files=process.argv.slice(2);if(!files.length)files=['input16.json','input22a.json','input22b.json'];let raw=files.map(p=>JSON.parse(require('fs').readFileSync(p,'utf8'))),I=[];for(let o of raw){let q=I.find(a=>a.n===o.n);if(q)q.witnesses.push(...o.witnesses);else I.push(o)}console.log(JSON.stringify(I.map(run),null,2));
