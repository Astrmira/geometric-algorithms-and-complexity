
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

function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}ck(b!==0n);let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function minus(a){return [-a[0],a[1]]}
function subQ(a,b){return add(a,minus(b))}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){return sign(a[0]*b[1]-b[0]*a[1])}
function ab(a){return [abs(a[0]),a[1]]}
function str(a){return a.map(String)}

function qDer(u,v){let f=add(mul(u,u),mul(Q(2),mul(v,v))),h=add(add(mul(u,u),mul(v,v)),mul(f,f)),z=add(Q(1),h),fu=mul(Q(2),u),fv=mul(Q(4),v),hu=mul(Q(2),add(u,mul(f,fu))),hv=mul(Q(2),add(v,mul(f,fv))),P=[mul(Q(2),u),mul(Q(2),v),mul(Q(2),f),subQ(h,Q(1))],Pu=[Q(2),Q(0),mul(Q(2),fu),hu],Pv=[Q(0),Q(2),mul(Q(2),fv),hv];let Nu=Pu.map((a,j)=>div(subQ(mul(a,z),mul(P[j],hu)),mul(z,z))),Nv=Pv.map((a,j)=>div(subQ(mul(a,z),mul(P[j],hv)),mul(z,z)));return [Nu,Nv]}
function integerRow(x){let d=x.reduce((s,a)=>s/gcd(s,a[1])*a[1],1n);return x.map(([a,b])=>a*(d/b))}
function sphereParab(X,Y,D){let p=[X*D,Y*D,X*X+2n*Y*Y],h=dot(p,p),DD=D**4n;return [DD+h,...p.map(x=>2n*D*D*x),h-DD]}
function patch(m){let seed=34221;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}for(let attempt=0;;attempt++){let D=BigInt(m*10000),P=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++)P.push([BigInt(i*10000+5000-m*5000+(rnd()%1001)-500),BigInt(j*10000+5000-m*5000+(rnd()%1001)-500)]);let H=P.map(([x,y])=>sphereParab(x,y,D));ck(H.every(h=>h[0]*h[0]===dot(h.slice(1),h.slice(1))));try{let F=facetCatalog(H,4),E=new Set(F.F.flatMap(I=>comb(I,2).map(key)));return {m,N:H.length,D:String(D),P:P.map(r=>r.map(String)),gp:F.ct,facets:F.F.length,edges:E.size,supportTests:F.tests,sphereNorms:H.length}}catch(e){if(e.message!=="not GP"||attempt>100)throw e}}}
let A=qDer(Q(0),Q(0)),B=qDer(Q(1,10),Q(1,10)),W=A.concat(B).map(integerRow),z=det(W);ck(z!==0n);
function control(){return {witness:{tangents:W.map(r=>r.map(String)),det:String(z)},banks:[patch(4),patch(5)]}}

console.log(JSON.stringify(control(),null,2));
