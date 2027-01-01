
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}

function facetCatalog(H,d){let n=H.length,all=range(n),B=comb(all,d+1),C=new Map(),ct=0;for(let I of B){let s=sign(det(I.map(i=>H[i])));ck(s!==0,"not GP");C.set(key(I),s);ct++}let F=[],tests=0;for(let I of comb(all,d)){let sg=0,good=true;for(let j of all)if(!I.includes(j)){let J=I.concat(j).sort((a,b)=>a-b),z=C.get(key(J))*parity(I.filter(x=>x>j).length);tests++;if(sg&&sg!==z)good=false;else sg=z}if(good)F.push(I)}return {F,ct,tests}}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function neg(a){return a.map(x=>-x)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function norm(a){let g=a.reduce((s,x)=>gcd(s,x),0n);return a.map(x=>x/g)}
function perp(r){return [r[1],-r[0]]}
function det2(a,b){return a[0]*b[1]-a[1]*b[0]}
function lin(W,c){return W[0].map((x,i)=>c[0]*x+c[1]*W[1][i])}

function normal(H,K){return range(5).map(j=>(j%2?-1n:1n)*det(K.map(i=>H[i].filter((_,l)=>l!==j))))}
function edgeCount(F){let E=new Set;for(let K of F)for(let e of comb(K,2))E.add(key(e));return E.size}
let seed=918237;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function diagGrid(m){for(let attempt=0;;attempt++){ck(attempt<1000);let X=[],D=BigInt(m*10000);for(let i=0;i<m;i++)for(let j=0;j<m;j++)X.push([BigInt(i*10000+5000+(rnd()%1001)-500),BigInt(j*10000+5000+(rnd()%1001)-500)]);let H=X.map(([x,y])=>[D*D,D*x,D*y,x*x,y*y]);try{let F=facetCatalog(H,4),edges=edgeCount(F.F),checks=0,interior=0;for(let [x,y] of X)if(x*BigInt(m)>=2n*D&&(D-x)*BigInt(m)>=2n*D&&y*BigInt(m)>=2n*D&&(D-y)*BigInt(m)>=2n*D)interior++;for(let K of F.F){let n=normal(H,K).slice(1),nn=dot(n,n);for(let i of K){let [x,y]=X[i];if(x*BigInt(m)<2n*D||(D-x)*BigInt(m)<2n*D||y*BigInt(m)<2n*D||(D-y)*BigInt(m)<2n*D)continue;let a=n[0]*D+2n*n[2]*x,b=n[1]*D+2n*n[3]*y;ck(BigInt(m*m)*(a*a+b*b)<=81n*D*D*nn,"gradient");checks++}}ck(F.F.length===edges-X.length);return {m,N:X.length,D:String(D),offsets:X.map(p=>p.map(String)),gp:F.ct,sides:F.tests,facets:F.F.length,edges,interior,gradientChecks:checks}}catch(e){if(e.message!=="not GP")throw e}}}
function rot(A,t,q){let [x,y,D]=A;return [(q*q-t*t)*x-2n*q*t*y,(q*q-t*t)*y+2n*q*t*x,D*(q*q+t*t)]}
function circle(n){if(n===4)return [[1n,1n,2n],[-1n,1n,2n],[-1n,-1n,2n],[1n,-1n,2n]];
return [[1n,1n,2n],rot([1n,1n,2n],577n,1000n),rot([1n,1n,2n],1732n,1000n),[-1n,-1n,2n],rot([1n,1n,2n],-1732n,1000n),rot([1n,1n,2n],-577n,1000n)]}
function torusGrid(n){let A=circle(n);ck(A.every(([x,y,D])=>2n*(x*x+y*y)===D*D));ck(3n*577n*577n<1000000n&&3n*578n*578n>1000000n&&1732n*1732n<3000000n&&1733n*1733n>3000000n);for(let attempt=0;;attempt++){ck(attempt<1000);let q=1000000n,off=[],H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let u=BigInt((rnd()%1001)-500),v=BigInt((rnd()%1001)-500),[a,b,A0]=rot(A[i],u,q),[c,d,B0]=rot(A[j],v,q),h=[A0*B0,a*B0,b*B0,c*A0,d*A0];ck(h[0]*h[0]===dot(h.slice(1),h.slice(1)));off.push([String(u),String(v)]);H.push(h)}try{let F=facetCatalog(H,4),edges=edgeCount(F.F);ck(F.F.length===edges-H.length);return {n,N:H.length,q:String(q),offsets:off,gp:F.ct,sides:F.tests,facets:F.F.length,edges,sphereChecks:H.length}}catch(e){if(e.message!=="not GP")throw e}}}

console.log(JSON.stringify({diag:[diagGrid(4),diagGrid(5),diagGrid(6)],torus:[torusGrid(4),torusGrid(6)]},null,2));
