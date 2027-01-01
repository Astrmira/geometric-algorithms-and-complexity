
"use strict";
function ck(x,m=""){if(!x)throw Error(m)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,s=1n,p0=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];s=-s}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/p0;for(let j=i+1;j<n;j++)a[j][i]=0n;p0=p}return s*a[n-1][n-1]}
function comb(A,k){let out=[];function rec(i,b){if(b.length===k){out.push(b.slice());return}for(let j=i;j<=A.length-k+b.length;j++){b.push(A[j]);rec(j+1,b);b.pop()}}rec(0,[]);return out}
function range(n){return Array.from({length:n},(_,i)=>i)}
function sign(z){return z<0n?-1:z>0n?1:0}
function key(a){return a.join(",")}
function parity(x){return x%2?-1:1}
function classify(A,H){let n=A.length,d=A[0].length,set=range(n),c=new Map,ac=comb(set,d),hc=comb(set,d+1);let counts={affineChecks:0,liftChecks:0,facetTests:0},lower=[],upper=[];
for(let I of ac){ck(det(I.map(i=>A[i]))>0n,"alternating affine");counts.affineChecks++}
for(let I of hc){let z=sign(det(I.map(i=>H[i])));ck(z!==0,"generic lifted");c.set(key(I),z);counts.liftChecks++}
for(let F of ac){let s=0,good=true;for(let j of set)if(!F.includes(j)){let I=F.concat(j).sort((a,b)=>a-b),q=c.get(key(I))*parity(F.filter(i=>i>j).length);counts.facetTests++;if(s&&s!==q)good=false;else s=q}if(good)(s>0?lower:upper).push(F)}
return {lower,upper,counts,c}}
function local(u,z){return classify(u.map(t=>[1n,t,t*t,t*t*t]),u.map((t,i)=>[1n,t,t*t,t*t*t,z[i]]))}
function mixedExpected(n,F){let [a,b,c,d]=F;return {lower:b===a+1&&d===c+1,upper:a===0&&d===n-1&&c===b+1}}
function torus(A,B){let H=[];for(let [D,X,XX,V] of A){let Q=D*B,q=Q*Q,uu=X*X,vv=V*V,R=q+uu,S=q+vv,den=2n*R*S;
let row=[den,(q-uu-2n*X*Q)*S,(q-uu+2n*X*Q)*S,(q-vv-2n*V*Q)*R,(q-vv+2n*V*Q)*R];ck(row[0]*row[0]===row.slice(1).reduce((s,x)=>s+x*x,0n),"torus norm");H.push(row)}return H}


function heights(m){let n=3*m,H=BigInt(n)**11n;return range(n).map(i=>BigInt(i)**4n+(i%3===1?H:0n))}
function localTest(m){let n=3*m,z=heights(m),R=local(range(n).map(BigInt),z),loc=R.lower,L=new Set(loc.map(key));let marks=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){ck(L.has(key([3*i,3*i+2,3*j,3*j+2])),"missing atom facet");marks++}
let ends=range(n).filter(i=>i%3!==1),old=ends.length===4?[ends]:local(ends.map(BigInt),ends.map(i=>BigInt(i)**4n)).lower.map(I=>I.map(i=>ends[i])),oldSet=new Set(old.map(key));for(let F of loc)if(F.every(i=>i%3!==1))ck(oldSet.has(key(F)),"noncyclic old-only facet");
let ears=[];for(let j=0;j<m;j++){let a=3*j;if(j>0)ears.push([0,a,a+1,a+2]);if(j<m-1)ears.push([a,a+1,a+2,3*m-1]);}let predicted=new Set([...old,...ears].map(key));ck(predicted.size===loc.length&&loc.every(F=>predicted.has(key(F))),"ear catalog");
let betaW=range(m-1).map(i=>3*i+1).concat(3*m-3,3*m-1),alphaW=range(m).flatMap(i=>[3*i+1,3*i+2]).concat(3*m-3).sort((a,b)=>a-b),selected=new Set(betaW),aSel=new Set(alphaW);ck(betaW.every((v,i)=>!i||v>betaW[i-1]+1)&&loc.every(F=>!F.every(i=>selected.has(i))));ck(alphaW.length===2*m+1&&loc.every(F=>!F.every(i=>aSel.has(i)))&&!aSel.has(0)&&!selected.has(0),"local alpha witness");
let alpha=-1,beta=-1,visits=0;if(n<=18){let ma=loc.map(I=>I.reduce((s,i)=>s|1<<i,0));for(let s=0;s<1<<n;s++){visits++;if(ma.some(t=>(t&s)===t))continue;let c=0;for(let z=s;z;z&=z-1)c++;alpha=Math.max(alpha,c);if(!(s&(s<<1)))beta=Math.max(beta,c)}ck(beta===m+1&&alpha===2*m+1)}
return {m,n,H:(BigInt(n)**11n).toString(),alpha,beta,marks,lower:loc.length,oldOnly:loc.filter(F=>F.every(i=>i%3!==1)).length,oldFacetCount:old.length,ears:ears.length,betaW,alphaW,visits,counts:R.counts,loc}}
function makeDiag(m,k,q){let A=[],H=[],group=[],starts=[],z=heights(m);for(let b=0;b<k;b++){let T=BigInt(2*b+1),n=-18n*T**3n,kap=15n*T*T,sg=-1n,absn=-n,D=q**4n*absn;starts.push(A.length);for(let i=0;i<3*m;i++){let u=BigInt(i),t=T*q+u,X=t*q**3n*absn,XX=t*t*q*q*absn,V=t**3n*q*absn+(z[i]-kap*u**4n)*sg;A.push([D,X,XX,V]);H.push([D*D,D*X,D*XX,D*V,V*V]);group.push(b)}}return {A,H,group,starts}}
function test(m,k,q,B){let check=localTest(m),loc=check.loc,{A,H,group,starts}=makeDiag(m,k,q),n=A.length,X=classify(A,H),L=new Set(X.lower.map(key)),U=new Set(X.upper.map(key)),counts={...X.counts,mixedSignChecks:0,facetIdentityChecks:0,torusBases:0,torusNorms:n},S=torus(A,B),orient=0;
for(let F of comb(range(n),4)){let b=group[F[0]],same=F.every(i=>group[i]===b),e=same?{lower:loc.some(G=>key(G.map(i=>i+starts[b]))===key(F)),upper:false}:mixedExpected(n,F);ck(L.has(key(F))===e.lower&&U.has(key(F))===e.upper,"facet identity");counts.facetIdentityChecks++}
for(let F of comb(range(n),5)){let s=sign(det(F.map(i=>S[i]))),z=X.c.get(key(F));ck(s!==0,"torus full GP");if(!orient)orient=s*z;ck(s*z===orient,"all torus signs");counts.torusBases++;if(!F.every(i=>group[i]===group[F[0]])){ck(z===1,"mixed signs");counts.mixedSignChecks++}}
let independent=check.alphaW.concat(...range(k-1).map(j=>check.betaW.map(i=>i+(j+1)*3*m))),set=new Set(independent);ck(independent.length===m*k+m+k&&[...X.lower,...X.upper].every(F=>!F.every(i=>set.has(i))),"independent witness");
return {m,k,n,q:String(q),B:String(B),lower:X.lower.length,upper:X.upper.length,orient,counts,independent,alpha:m*k+m+k}}

function ellipses(m,k,q){let {A,H,group,starts}=makeDiag(m,k,q),n=A.length,loc=localTest(m).loc,L=[];
for(let F of comb(range(n),4)){let b=group[F[0]],same=F.every(i=>group[i]===b),e=same?loc.some(G=>key(G.map(i=>i+starts[b]))===key(F)):mixedExpected(n,F).lower;if(!e)continue;
let den=det(F.map(i=>H[i].slice(0,4))),num=det(F.map(i=>{let r=H[i];return [r[0],r[1],r[4],r[3]]}));ck(den>0n&&num<0n,"nonpositive ellipse coefficient");L.push(F);}
return {m,k,n,q:String(q),elliptic:L.length}}

console.log(JSON.stringify([ellipses(3,2,10n**20n),ellipses(4,2,10n**22n),ellipses(3,3,10n**20n)],null,2));
