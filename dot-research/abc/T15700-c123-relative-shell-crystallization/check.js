"use strict";
let assertions=0,banks=0,homogeneousCorrections=0,affineCorrections=0,rowChecks=0,actualSupportSigns=0,planeBranches=0,emptySphereBranches=0,relativeGapChecks=0,noncosphericalBranches=0,thickNegativeControls=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>sgn(sub(a,b))<=0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),phi=p=>[Q(1),...p,norm2(p)],pint=(...a)=>a.map(x=>Q(x));
function bit(P){let b=1;for(let p of P)for(let q of p)while((q[0]<0n?-q[0]:q[0])>(1n<<BigInt(b))||q[1]>(1n<<BigInt(b)))b++;return b}
// Independent original rows, greedily obtain pivot coordinates by exact elimination.
function pivots(rows){let A=rows.map((v,i)=>({a:v.slice(),i})),r=0,C=[],R=[];for(let j=0;j<rows[0].length;j++){let t=A.findIndex((v,i)=>i>=r&&sgn(v.a[j]));if(t<0)continue;[A[t],A[r]]=[A[r],A[t]];let z=A[r].a[j];for(let k=j;k<A[r].a.length;k++)A[r].a[k]=div(A[r].a[k],z);for(let i=r+1;i<A.length;i++){let c=A[i].a[j];if(sgn(c))for(let k=j;k<A[i].a.length;k++)A[i].a[k]=sub(A[i].a[k],mul(c,A[r].a[k]))}C.push(j);R.push(A[r].i);r++;if(r===A.length)break}return {R,C}}
function solve(A,b){let n=A.length,M=A.map((row,i)=>row.concat([b[i]]));for(let j=0;j<n;j++){let r=M.findIndex((v,i)=>i>=j&&sgn(v[j]));ok(r>=0);[M[r],M[j]]=[M[j],M[r]];let z=M[j][j];for(let k=j;k<=n;k++)M[j][k]=div(M[j][k],z);for(let i=0;i<n;i++)if(i!==j){let c=M[i][j];for(let k=j;k<=n;k++)M[i][k]=sub(M[i][k],mul(c,M[j][k]))}}return M.map(row=>row[n])}
function correct(P,E,z,affOnly){let A=E.map(i=>phi(P[i]).slice(0,affOnly?4:5)),{R,C}=pivots(A),K=R.map(i=>C.map(j=>A[i][j])),b=R.map(i=>neg(dot(phi(P[E[i]]),z))),w=solve(K,b),zz=z.slice();C.forEach((j,k)=>zz[j]=add(zz[j],w[k]));return zz}
function checkBank(P,E,z,cospherical){
 banks++;let B=bit(P),S=new Set(E),d=Q(0),g=null;
 for(let i=0;i<P.length;i++){let u=dot(phi(P[i]),z);if(S.has(i)){ok(sgn(u)<=0);if(le(d,abs(u)))d=abs(u)}else{ok(sgn(u)>0);if(!g||le(u,g))g=u}}
 ok(le(mul(d,Q(1n<<BigInt(63*B))),g));relativeGapChecks++;
 let v=correct(P,E,z,false);homogeneousCorrections++;
 for(let i=0;i<P.length;i++){let a=dot(phi(P[i]),z),b=dot(phi(P[i]),v);ok(S.has(i)?sgn(b)===0:sgn(b)>0);actualSupportSigns++;ok(le(abs(sub(a,b)),mul(Q(1n<<BigInt(62*B)),d)));rowChecks++}
 if(!sgn(v[4]))planeBranches++;else ok(cospherical);
 if(cospherical){let w=correct(P,E,z,true);ok(sgn(sub(w[4],Q(1)))===0);for(let i=0;i<P.length;i++){let b=dot(phi(P[i]),w);ok(S.has(i)?sgn(b)===0:sgn(b)>0);actualSupportSigns++}affineCorrections++;emptySphereBranches++}
 else {ok(sgn(v[4])===0);let w=correct(P,E,z,true);ok(E.some(i=>sgn(dot(phi(P[i]),w))!==0));noncosphericalBranches++}
}
// Exact Delaunay cubes, huge contrast perturbations.
for(let n of [3,4,5]){let P=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)P.push(pint(i,j,k));let B=bit(P),eps=Q(1n,1n<<BigInt(63*B+6));
 for(let i=0;i<n-1;i++)for(let j=0;j<n-1;j++)for(let k=0;k<n-1;k++){
 let c=Q(i*i+i+j*j+j+k*k+k),z=[sub(c,eps),Q(-2*i-1),Q(-2*j-1),Q(-2*k-1),Q(1)],E=P.map((p,t)=>[i,j,k].every((a,u)=>sgn(sub(p[u],Q(a)))===0||sgn(sub(p[u],Q(a+1)))===0)?t:-1).filter(t=>t>=0);ok(E.length===8);checkBank(P,E,z,true)
 }
}
// Rational circle/sphere stocks with original empty sphere cospherical contact.
for(let n of [4,8,15]){let E=[],C=[];for(let i=0;i<n;i++){let a=BigInt(i),b=BigInt(n),d=a*a+b*b;C.push([Q(b*b-a*a,d),Q(2n*a*b,d),Q(0)])}C.push(pint(0,0,1));let P=C.concat([pint(2,1,3),pint(-3,0,0),pint(1,5,0)]),B=bit(P),eps=Q(1,1n<<BigInt(63*B+6));E=C.map((_,i)=>i);checkBank(P,E,[sub(Q(-1),eps),Q(0),Q(0),Q(0),Q(1)],true)}
// Plane case: large literal ordinary radius realizes thin E; for noncospherical three collinear points force plane.
for(let t of [1,2,5,11]){
 let E=[pint(0,0,0),pint(0,t,0),pint(0,2*t,0),[Q(0),Q(0),Q(t,3)]],P=E.concat([pint(1,0,0),pint(1,t,t),pint(2,3*t,0)]),B=bit(P),C=BigInt(4*t*t+1),L=C*(1n<<BigInt(63*B+5));checkBank(P,E.map((_,i)=>i),[Q(-C),Q(L),Q(0),Q(0),Q(1)],false)
 // Rectangle in plane is cospherical even when input q bears huge linear component.
 E=[pint(0,0,0),pint(0,t,0),pint(0,t,t),pint(0,0,t)];P=E.concat([pint(1,0,0),pint(1,t,t),pint(2,3*t,0)]);B=bit(P);L=C*(1n<<BigInt(63*B+5));checkBank(P,E.map((_,i)=>i),[Q(-C),Q(L),Q(0),Q(0),Q(1)],true)
}
// Full rank lifted E cannot be a proper support; thick actual trace does not satisfy gap inequality.
let P=[pint(0,0,0),pint(1,0,0),pint(2,0,0),pint(0,1,0),pint(0,0,1),pint(7,7,7)],E=[0,1,2,3,4],z=[Q(-5),Q(0),Q(0),Q(0),Q(1)],v=correct(P,E,z,false);ok(v.every(a=>!sgn(a)));ok(!le(Q(5n*(1n<<BigInt(63*bit(P)))),dot(phi(P[5]),z)));thickNegativeControls++;
console.log(JSON.stringify({assertions,banks,relativeGapChecks,homogeneousCorrections,affineCorrections,rowChecks,actualSupportSigns,planeBranches,emptySphereBranches,noncosphericalBranches,thickNegativeControls},null,2));
