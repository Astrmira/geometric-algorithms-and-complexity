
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
function circUnit(p,q){let g=gcd(p,q);p/=g;q/=g;return [q*q-p*p,2n*p*q,q*q+p*p]}
function circle24(){let U=[0,131652,267949,414214,577350,767327,1000000,1303225,1732051,2414214,3732051,7595754],R=U.map(t=>circUnit(BigInt(t),1000000n));return R.concat([[-1n,0n,1n]],U.slice(1).reverse().map(t=>circUnit(-BigInt(t),1000000n)))}
function lowerDiagram(U){let P=U.map(([x,y,d])=>[Q(x,d),Q(y,d)]),R=range(P.length).filter(i=>P[i][0][0]>0n&&cmp(ab(P[i][1]),Q(3,10))<=0).sort((i,j)=>cmp(P[i][1],P[j][1])),T=range(P.length).filter(i=>P[i][1][0]>0n&&cmp(ab(P[i][0]),Q(3,10))<=0).sort((i,j)=>cmp(P[i][0],P[j][0])),H0=P.map(([u,v],i)=>R.includes(i)?mul(v,v):Q(10)),H1=P.map(([u,v],i)=>T.includes(i)?mul(u,u):Q(10)),cross=[],tests=0;for(let i=0;i<R.length-1;i++)for(let j=0;j<T.length-1;j++){let I=[R[i],R[i+1]],J=[T[j],T[j+1]],[a,b]=I.map(k=>P[k]),[c,d]=J.map(k=>P[k]),s=div(subQ(b[0],a[0]),subQ(b[1],a[1])),t=div(subQ(d[1],c[1]),subQ(d[0],c[0])),A=add(a[1],b[1]),B=add(c[0],d[0]),x=div(subQ(B,mul(t,A)),subQ(Q(1),mul(s,t))),y=subQ(A,mul(s,x));ck(cmp(ab(x),Q(6,5))<0&&cmp(ab(y),Q(6,5))<0);let E=[I,J],H=[H0,H1];for(let z of [0,1]){let g=P.map(([u,v],i)=>subQ(H[z][i],add(mul(x,u),mul(y,v)))),v=g[E[z][0]];for(let k of range(P.length)){let s=cmp(g[k],v);ck(s===(E[z].includes(k)?0:1),"strict weight pair");tests++}}
cross.push({I,J,x:str(x),y:str(y)})}
return {P,R,T,H0,H1,cross,tests}}
function torusCirc(U){return U.map(([x,y,d])=>[x-y,x+y,2n*d])}
function rotateR(A,t){let [x,y,d]=A,[a,b]=t,D=b*b+a*a;return [(b*b-a*a)*x-2n*a*b*y,(b*b-a*a)*y+2n*a*b*x,d*D]}
function gridPrisms(scale){let U=circle24(),A=torusCirc(U),m=A.length,B=lowerDiagram(U),ts=range(m).map(()=>range(m).map(()=>Q(0)));for(let i=0;i<m;i+=2){let [ax,ay,ad]=A[i],[bx,by,bd]=A[i+1],nx=ax*bd+bx*ad,ny=ay*bd+by*ad,s0=2n*(-nx*ay+ny*ax),s1=2n*(-nx*by+ny*bx);ck(s0!==0n&&s1!==0n);for(let j=0;j<m;j++){ts[i][j]=mul(Q(1,scale),mul(minus(B.H0[j]),Q(ad,s0)));ts[i+1][j]=mul(Q(1,scale),mul(minus(B.H1[j]),Q(bd,s1)))}}
let H=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++){let [ax,ay,ad]=rotateR(A[i],ts[i][j]),[bx,by,bd]=A[j],p=[ad*bd,ax*bd,ay*bd,bx*ad,by*ad];ck(p[0]*p[0]===dot(p.slice(1),p.slice(1)));H.push(p)}
let marked=[],tests=0;for(let i=0;i<m;i+=2)for(let {I,J} of B.cross){let K=I.map(j=>i*m+j).concat(J.map(j=>(i+1)*m+j)),sg=0;for(let j of range(H.length))if(!K.includes(j)){let s=sign(det(K.concat(j).map(k=>H[k])));ck(s!==0&&(!sg||sg===s),"strict actual prism facet");sg=s;tests++}marked.push({K,sg})}return {m,N:H.length,scale:String(scale),arc0:B.R,arc1:B.T,cross:B.cross,lowerDiagramTests:B.tests,sphereChecks:H.length,markedFacets:marked.length,supportTests:tests,marked}}

console.log(JSON.stringify(gridPrisms(1000n),null,2));
