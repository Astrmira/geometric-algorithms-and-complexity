
const assert=(x,m='assert')=>{if(!x)throw Error(m)};
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const Z=F(0),O=F(1),neg=a=>[-a[0],a[1]],add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]>0n?1:a[0]<0n?-1:0,lt=(a,b)=>sgn(sub(a,b))<0,half=a=>div(a,F(2)),sq=a=>mul(a,a),cube=a=>mul(a,sq(a)),sum=a=>a.reduce(add,Z),prod=a=>a.reduce(mul,O);
function detInt(M){let a=M.map(r=>r.slice()),n=a.length,p=1n,s=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&a[r][k]===0n)r++;if(r===n)return 0n;if(r!==k){[a[r],a[k]]=[a[k],a[r]];s=-s}let q=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let x=a[i][j]*q-a[i][k]*a[k][j];assert(x%p===0n,'bareiss');a[i][j]=x/p}a[i][k]=0n}p=q}return s*a[n-1][n-1]}
function rowInt(a){let d=1n;for(const x of a)d=d/gcd(d,x[1])*x[1];return a.map(x=>x[0]*(d/x[1]))}
function ds(M){let x=detInt(M.map(rowInt));return x>0n?1:x<0n?-1:0}
function moment(t){return [t,sq(t),cube(t),sq(sq(t))]}
function subV(a,b){return a.map((x,i)=>sub(x,b[i]))}
function plusV(a,b){return a.map((x,i)=>add(x,b[i]))}
function timesV(a,s){return a.map(x=>mul(x,s))}
function slopes(P){let S=[];for(let i=1;i<P.length;i++){assert(lt(P[i-1][0],P[i][0]),'x order');S.push(div(sub(P[i][1],P[i-1][1]),sub(P[i][0],P[i-1][0])))}for(let i=1;i<S.length;i++)assert(lt(S[i-1],S[i]),'chain');return S}
function thetas(P){let s=slopes(P);if(!s.length)return {s,theta:[Z]};return {s,theta:[sub(s[0],O),...s.slice(1).map((x,i)=>half(add(x,s[i]))),add(s[s.length-1],O)]}}

function combos(n,k,fn,p=[],i=0){if(p.length===k){fn(p);return}for(let j=i;j<=n-(k-p.length);j++)combos(n,k,fn,p.concat([j]),j+1)}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function normal(P,f){let D=f.slice(1).map(i=>P[i].map((x,j)=>x-P[f[0]][j]));let a=D[0].map((_,j)=>(j%2?-1n:1n)*detInt(D.map(v=>v.filter((_,k)=>k!==j))));if(a.every(x=>x===0n))return null;let signs=new Set();for(let i=0;i<P.length;i++)if(!f.includes(i)){let x=dot(a,P[i].map((x,j)=>x-P[f[0]][j]));if(x===0n)return null;signs.add(x>0n?1:-1)}if(signs.size!==1)return null;if(signs.has(1))a=a.map(x=>-x);return a}
function fac(P){let F=[];combos(P.length,4,f=>{let a=normal(P,f);if(a)F.push({f,a})});return F}
function ring(F,u,v){let A=F.filter(q=>q.f.includes(u)&&q.f.includes(v));if(A.length===0)return [];let G=A.map((q,i)=>A.map((r,j)=>q.f.filter(x=>r.f.includes(x)).length===3?j:-1).filter(j=>j>=0));assert(G.every(g=>g.length===2),'edge ring');let W=[0],prev=0,at=G[0][0];while(at!==0){assert(!W.includes(at),'short ring');W.push(at);let nx=G[at].find(x=>x!==prev);prev=at;at=nx}assert(W.length===A.length);return W.map(i=>A[i].a)}
let state=101;function rand(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n}
function ports(k,A){for(let tries=0;tries<2000;tries++){let D=Array.from({length:k},()=>Array.from({length:4},()=>BigInt(rand(200001)-100000)));if(A.every(a=>new Set(D.map(d=>dot(a,d).toString())).size===k))return D}throw Error('port ties')}
function winners(D,A){return A.map(a=>{let vals=D.map(d=>dot(a,d));return vals.reduce((i,x,j)=>x>vals[i]?j:i,0)})}
function circRuns(a){if(a.length===0)return 0;let r=a.reduce((s,x,i)=>s+(x!==a[(i+a.length-1)%a.length]),0);return r||1}
function testStock(P){let F=fac(P),edge=0,total=0,two=0,maxPairs=0,maxRing=0,examples=[];combos(P.length,2,([u,v])=>{let N=ring(F,u,v);if(N.length===0)return;edge++;maxRing=Math.max(maxRing,N.length);for(let k=1;k<=7;k++)for(let l=1;l<=7;l++){let a=winners(ports(k,N),N),b=winners(ports(l,N),N);for(let [w,h] of [[a,k],[b,l]]){for(let i=0;i<h;i++)for(let j=i+1;j<h;j++){let x=w.filter(q=>q===i||q===j);assert(circRuns(x)<=2,'ABAB');two++}assert(circRuns(w)<=Math.max(1,2*h-2),'DS2')}
let z=new Set(a.map((x,i)=>x+','+b[i])).size;assert(z<=Math.max(1,2*(k-1)+2*(l-1)),'pairs');total++;maxPairs=Math.max(maxPairs,z);if(z>=7&&examples.length<1)examples.push({u,v,k,l,a,b})}});return {n:P.length,facets:F.length,edge,tests:total,pairAlternationTests:two,maxPairs,maxRing,examples}}
function generic(P){let zero=0;combos(P.length,5,f=>{if(detInt(f.map(i=>[1n,...P[i]]))===0n)zero++});return zero===0}
function main(){let arr=[];for(let n of [8,12,18,24])arr.push(Array.from({length:n},(_,j)=>{let x=BigInt(j+1);return [x,x*x,x*x*x,x*x*x*x]}));
for(let n of [9,13,17]){let P;do{P=Array.from({length:n},(_,j)=>{let x=BigInt(j+1);return [x,BigInt(rand(10001)-5000),BigInt(rand(10001)-5000),x*x]})}while(!generic(P));arr.push(P)}return arr.map(testStock)}

function integerBank(P){let d=1n;for(let p of P)for(let x of p)d=d/gcd(d,x[1])*x[1];return P.map(p=>p.map(x=>x[0]*(d/x[1])))}
function sharp(m){let X=[],U=[];for(let j=0;j<m;j++){let t=F(2*j-m+1,m+1),q=add(O,sq(t)),x=div(mul(F(2),t),q),y=div(sub(O,sq(t)),q);X.push(x);U.push([x,y])}
let Q=U.concat(U.slice().reverse().map(([x,y])=>[x,neg(y)])),P=[];
for(let j=0;j<Q.length;j++){let a=Q[j],b=Q[(j+1)%Q.length],d=sub(mul(a[0],b[1]),mul(a[1],b[0])),x=div(sub(b[1],a[1]),d),y=div(sub(a[0],b[0]),d);
for(let k=0;k<Q.length;k++){let v=add(mul(x,Q[k][0]),mul(y,Q[k][1]));assert(k===j||k===(j+1)%Q.length?sgn(sub(v,O))===0:lt(v,O),'polar edge')}
P.push([x,y,Z,Z])}
let u=P.length,v=u+1;P.push([Z,Z,O,Z],[Z,Z,Z,O],[Z,Z,neg(O),Z],[Z,Z,Z,neg(O)]);
let A=ring(fac(integerBank(P)),u,v),D1=[[0n,1n,0n,0n],[0n,-1n,0n,0n]],D2=integerBank(X.map(x=>[mul(F(2),x),Z,neg(sq(x)),Z]));
let a=winners(D1,A),b=winners(D2,A),z=new Set(a.map((x,i)=>x+','+b[i])).size;assert(A.length===2*m&&z===2*m,'sharp K2m');return {m,n:P.length,ring:A.length,distinct:z,a,b}
}
function run(){return {controls:main(),sharp:[2,3,5,8,12].map(sharp)}}

console.log(JSON.stringify(run(),null,2));
