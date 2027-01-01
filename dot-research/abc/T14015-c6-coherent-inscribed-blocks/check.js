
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
function edgesShadow(n,H,allChecks){let E=new Set,depth=0,levels=[];
function rec(l,r,h){if(r-l<2)return;depth=Math.max(depth,h+1);if(!levels[h])levels[h]=new Set;
let m=(l+r)>>1,L=new Set,R=new Set;
for(let F of H)if(F[0]>=l&&F[3]<r&&F[0]<m&&F[3]>=m){for(let side of [F.filter(i=>i<m),F.filter(i=>i>=m)])for(let e of comb(side,2)){let k=key(e);(e[0]<m?L:R).add(k);E.add(k);levels[h].add(k)}}
for(let S of [L,R])for(let [a,b] of [...S].map(k=>k.split(",").map(Number)))for(let [c,d] of [...S].map(k=>k.split(",").map(Number))){ck(!(a<c&&c<b&&b<d),"shadow crossing");allChecks.shadowCrossChecks++}
rec(l,m,h+1);rec(m,r,h+1)}
rec(0,n,0);for(let F of H){ck(comb(F,2).some(e=>E.has(key(e))),"shadow misses tetra");allChecks.hitChecks++}
for(let level of levels){let G=Array.from({length:n},()=>new Set());for(let k of level){let [i,j]=k.split(",").map(Number);G[i].add(j);G[j].add(i)}let left=new Set(range(n));while(left.size){let v=[...left].find(v=>[...G[v]].filter(x=>left.has(x)).length<=2);ck(v!==undefined,"outerplanar degeneracy");left.delete(v);allChecks.levelPeels++}}
return {E,depth,levels:levels.map(s=>s.size)}}
function color(n,E,C){let G=Array.from({length:n},()=>new Set());for(let k of E){let [i,j]=k.split(",").map(Number);G[i].add(j);G[j].add(i)}let left=new Set(range(n)),order=[],max=0;while(left.size){let v=-1,d=Infinity;for(let w of left){let z=[...G[w]].filter(x=>left.has(x)).length;if(z<d){v=w;d=z}}max=Math.max(max,d);left.delete(v);order.push(v)}
ck(max<C,"color bound");let col=Array(n).fill(-1);for(let v of order.reverse()){let a=new Set([...G[v]].map(x=>col[x])),c=0;while(a.has(c))c++;col[v]=c}ck(Math.max(...col)<C);return {colors:Math.max(...col)+1,degeneracy:max,largestColor:Math.max(...range(Math.max(...col)+1).map(c=>col.filter(x=>x===c).length))}}
function checkShadows(n,lower,upper,counts){let a=edgesShadow(n,lower,counts),b=edgesShadow(n,upper,counts),E=new Set([...a.E,...b.E]);return {depth:a.depth,lowerShadow:a.E.size,upperShadow:b.E.size,unionShadow:E.size,lowerLevels:a.levels,upperLevels:b.levels,lowerColor:color(n,a.E,4*a.depth),upperColor:color(n,b.E,4*b.depth),unionColor:color(n,E,8*a.depth)}}
function local(u,z){return classify(u.map(t=>[1n,t,t*t,t*t*t]),u.map((t,i)=>[1n,t,t*t,t*t*t,z[i]]))}
function bin(n,j){let z=1n;for(let k=1;k<=j;k++)z=z*BigInt(n+1-k)/BigInt(k);return z}
function deriv(T,j){let s=0n;for(let k of [2,4,6])if(k>=j)s+=bin(k,j)*T**BigInt(k-j);return s}
function make(blocks,q){let A=[],H=[],group=[],starts=[];for(let b=0;b<blocks.length;b++){let {T,u,z}=blocks[b];T=BigInt(T);starts.push(A.length);u=u.map(BigInt);z=z.map(BigInt);let l=[0n,0n,0n,0n];for(let j=0;j<=3;j++)for(let k=0;k<=j;k++)l[k]+=deriv(T,j)*bin(j,k)*(-T)**BigInt(j-k);let n=[1,2,3].map(k=>2n*T**BigInt(k)-l[k]),c=n.findIndex(x=>x!==0n),kap=deriv(T,4);ck(c>=0);let nc=n[c],sg=nc<0n?-1n:1n,D=q**4n*nc*sg;
for(let i=0;i<u.length;i++){let t=T*q+u[i],P=[1,2,3].map(k=>t**BigInt(k)*(q**BigInt(4-k))*nc*sg);P[c]+=(z[i]-kap*u[i]**4n)*sg;A.push([D,...P]);H.push([D*D,...P.map(x=>D*x),P.reduce((s,x)=>s+x*x,0n)]);group.push(b)}
}
return {A,H,group,starts}}
function mixedExpected(n,F){let [a,b,c,d]=F;return {lower:b===a+1&&d===c+1,upper:a===0&&d===n-1&&c===b+1}}
function testImplant(blocks,q){let {A,H,group,starts}=make(blocks,q),n=A.length,X=classify(A,H),loc=blocks.map(b=>local(b.u.map(BigInt),b.z.map(BigInt))),L=new Set(X.lower.map(key)),U=new Set(X.upper.map(key)),expectedL=[],expectedU=[],counts={...X.counts,mixedSignChecks:0,facetIdentityChecks:0,shadowCrossChecks:0,hitChecks:0,levelPeels:0},localLow=loc.map((R,b)=>R.lower.map(F=>F.map(i=>i+starts[b])));for(let F of comb(range(n),4)){let b=group[F[0]],same=F.every(i=>group[i]===b);let e=same?{lower:localLow[b].some(G=>key(G)===key(F)),upper:false}:mixedExpected(n,F);ck(L.has(key(F))===e.lower&&U.has(key(F))===e.upper,"facet identity");counts.facetIdentityChecks++;if(e.lower)expectedL.push(F);if(e.upper)expectedU.push(F)}
for(let F of comb(range(n),5))if(!F.every(i=>group[i]===group[F[0]])){ck(X.c.get(key(F))===1,"mixed determinant sign");counts.mixedSignChecks++}
return {n,q:String(q),lower:X.lower.length,upper:X.upper.length,counts,localLow,shadow:checkShadows(n,X.lower,X.upper,counts)}}
function seedHeights(n,id){return range(n).map(i=>BigInt(((i+2)*(i+11)*(id+17)*1543+i*i*i*113+id*673)%1999))}
function randomLift(n,id){let A=range(n).map(i=>{let t=BigInt(i);return [1n,t,t*t,t*t*t]});let z=seedHeights(n,id);let H=A.map((a,i)=>a.concat(z[i]*100000000000000000000n+BigInt(i)**4n));
let X=classify(A,H),c={...X.counts,shadowCrossChecks:0,hitChecks:0,levelPeels:0};return {n,id,lower:X.lower.length,upper:X.upper.length,counts:c,shadow:checkShadows(n,X.lower,X.upper,c)}}

function genericLocal(u,z,d){return classify(u.map(t=>[1n,...range(d-1).map(j=>t**BigInt(j+1))]),u.map((t,i)=>[1n,...range(d-1).map(j=>t**BigInt(j+1)),z[i]]))}
function makeGeneral(blocks,q,d){let A=[],H=[],group=[],starts=[];for(let b=0;b<blocks.length;b++){let {T,u,z}=blocks[b];T=BigInt(T);starts.push(A.length);u=u.map(BigInt);z=z.map(BigInt);function deriv(j){let c=0n;for(let i=1;i<d;i++){let k=2*i;if(k>=j)c+=bin(k,j)*T**BigInt(k-j)}return c}
let l=Array(d).fill(0n);for(let j=0;j<d;j++)for(let k=0;k<=j;k++)l[k]+=deriv(j)*bin(j,k)*(-T)**BigInt(j-k);let n=range(d-1).map(j=>2n*T**BigInt(j+1)-l[j+1]),c=n.findIndex(x=>x!==0n),kap=deriv(d);ck(c>=0);let nc=n[c],sg=nc<0n?-1n:1n,D=q**BigInt(d)*nc*sg;
for(let i=0;i<u.length;i++){let t=T*q+u[i],P=range(d-1).map(j=>t**BigInt(j+1)*(q**BigInt(d-j-1))*nc*sg);P[c]+=(z[i]-kap*u[i]**BigInt(d))*sg;A.push([D,...P]);H.push([D*D,...P.map(x=>D*x),P.reduce((s,x)=>s+x*x,0n)]);group.push(b)}
}
return {A,H,group,starts}}
function testGeneral(blocks,q,d){let {A,H,group,starts}=makeGeneral(blocks,q,d),n=A.length,X=classify(A,H),loc=blocks.map(b=>genericLocal(b.u.map(BigInt),b.z.map(BigInt),d)),L=new Set(X.lower.map(key)),U=new Set(X.upper.map(key)),counts={...X.counts,mixedSignChecks:0,facetIdentityChecks:0,sphereChecks:0},localLow=loc.map((R,b)=>R.lower.map(F=>F.map(i=>i+starts[b])));for(let F of comb(range(n),d)){let b=group[F[0]],same=F.every(i=>group[i]===b);let e=same?{lower:localLow[b].some(G=>key(G)===key(F)),upper:false}:{lower:range(d/2).every(j=>F[2*j]+1===F[2*j+1]),upper:F[0]===0&&F[d-1]===n-1&&range(d/2-1).every(j=>F[2*j+1]+1===F[2*j+2])};ck(L.has(key(F))===e.lower&&U.has(key(F))===e.upper,"facet identity");counts.facetIdentityChecks++}
for(let F of comb(range(n),d+1))if(!F.every(i=>group[i]===group[F[0]])){ck(X.c.get(key(F))===1,"mixed determinant sign");counts.mixedSignChecks++}
let S=A.map((row,i)=>{let h=H[i].at(-1),D=row[0],R=[D*D+h,...row.slice(1).map(x=>2n*D*x),h-D*D];ck(R[0]*R[0]===R.slice(1).reduce((s,x)=>s+x*x,0n),"actual spherical");counts.sphereChecks++;return R});
return {d,n,q:String(q),lower:X.lower.length,upper:X.upper.length,counts,localLow}}

const canonicalZ7=[0,1,0,3,0,7,0],canonicalZ11=[0,1,0,3,0,7,0,13,0,21,0];
function blocks(k){return range(k).map(i=>({T:i*2-2,u:range(7),z:canonicalZ7}))}
let g=genericLocal(range(7).map(BigInt),canonicalZ7.map(BigInt),4);
ck(JSON.stringify(g.lower)===JSON.stringify([[0,1,2,6],[0,2,3,4],[0,2,4,6],[0,4,5,6],[2,3,4,6]]),"exact L7");
let R4=[2,3,4].map(k=>{let b=blocks(k),q=10000n,a=testImplant(b,q),X=make(b,q),n=X.A.length;
for(let i=0;i<n;i++){let row=X.A[i],h=X.H[i].at(-1),D=row[0],R=[D*D+h,...row.slice(1).map(x=>2n*D*x),h-D*D];ck(R[0]*R[0]===R.slice(1).reduce((s,x)=>s+x*x,0n))}a.counts.sphereChecks=n;return a});
let B6=[{T:-1,u:range(11),z:canonicalZ11},{T:2,u:range(11),z:canonicalZ11}];
let R6=testGeneral(B6,100000000n,6);
console.log(JSON.stringify({localL7:g.lower,bank4:R4,bank6:R6},null,2));
