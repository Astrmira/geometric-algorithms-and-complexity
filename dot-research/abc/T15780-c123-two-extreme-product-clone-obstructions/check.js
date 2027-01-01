"use strict";
let assertions=0,banks=0,dualCandidates=0,dualFeasible=0,primalCandidate=0,primalFeasible=0,recessionCandidate=0,recessionFeasible=0,zeroOptima=0,finitePositive=0,infiniteOptima=0,sparseChecks=0,actualBallSignChecks=0,actualBallApproximations=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad Q");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,le=(a,b)=>sgn(sub(a,b))<=0,eq=(a,b)=>sgn(sub(a,b))===0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),phi=p=>[Q(1),...p,norm2(p)],pint=(...p)=>p.map(x=>Q(x)),unit=(n,j)=>Array.from({length:n},(_,i)=>Q(i===j?1:0));
function* comb(n,k,lo=0,a=[]){if(!k){yield a;return}for(let i=lo;i<=n-k;i++)yield* comb(n,k-1,i+1,a.concat([i]))}
function pivotCols(A){let M=A.map(a=>a.slice()),r=0,J=[];for(let j=0;j<M[0].length;j++){let h=M.findIndex((a,i)=>i>=r&&sgn(a[j]));if(h<0)continue;[M[r],M[h]]=[M[h],M[r]];let z=M[r][j];for(let k=j;k<M[r].length;k++)M[r][k]=div(M[r][k],z);for(let i=r+1;i<M.length;i++){let c=M[i][j];if(sgn(c))for(let k=j;k<M[i].length;k++)M[i][k]=sub(M[i][k],mul(c,M[r][k]))}J.push(j);r++;if(r===M.length)break}return J}
// Unique solution of rectangular compatible system with independent columns, else null.
function solve(A,b){let m=A.length,n=A[0].length;if(n>m)return null;let M=A.map((row,i)=>row.concat([b[i]]));
 for(let j=0;j<n;j++){let h=M.findIndex((row,i)=>i>=j&&sgn(row[j]));if(h<0)return null;[M[j],M[h]]=[M[h],M[j]];let z=M[j][j];for(let k=j;k<=n;k++)M[j][k]=div(M[j][k],z);for(let i=j+1;i<m;i++){let c=M[i][j];if(sgn(c))for(let k=j;k<=n;k++)M[i][k]=sub(M[i][k],mul(c,M[j][k]))}}
 for(let i=n;i<m;i++)if(sgn(M[i][n]))return null;
 let x=Array(n);for(let i=n-1;i>=0;i--){let z=M[i][n];for(let j=i+1;j<n;j++)z=sub(z,mul(M[i][j],x[j]));x[i]=z}return x
}
function dual(P,E){let W=P.map(phi),S=new Set(E),d=W[0].length,e=unit(d,d-1),A=[];
 for(let i=0;i<P.length;i++)if(S.has(i)){A.push({v:W[i].concat([Q(0)]),cost:0,label:i});A.push({v:W[i].map(neg).concat([Q(0)]),cost:1,label:i})}else{A.push({v:W[i].map(neg).concat([Q(1)]),cost:0,label:i})}
 A.push({v:e.map(neg).concat([Q(0)]),cost:0,label:-1});let rows=Array.from({length:d+1},(_,j)=>A.map(a=>a.v[j])),rhs=unit(d+1,d),rank=pivotCols(rows).length,best=null,witness=null;
 for(let r=1;r<=rank;r++)for(let ids of comb(A.length,r)){dualCandidates++;let x=solve(rows.map(row=>ids.map(j=>row[j])),rhs);if(!x||x.some(t=>sgn(t)<0))continue;dualFeasible++;let obj=x.reduce((s,t,i)=>A[ids[i]].cost?add(s,t):s,Q(0));if(!best||!le(best,obj)){best=obj;witness={ids,x,A};}}
 return {best,witness}
}
function primal(P,E,isRecession=false){let W=P.map(phi),S=new Set(E),d=W[0].length,e=unit(d,d-1),J=pivotCols(W.concat([e])),r=J.length,cons=[],proj=v=>J.map(j=>v[j]),extend=(v,t)=>isRecession?v:v.concat([Q(t)]);
 for(let i=0;i<P.length;i++)if(S.has(i)){cons.push([extend(proj(W[i]),0),Q(0)]);cons.push([extend(proj(W[i]).map(neg),0),Q(isRecession?0:1)])}else cons.push([extend(proj(W[i]).map(neg),1),Q(isRecession?-1:0)]);
 cons.push([extend(proj(e).map(neg),0),Q(0)]);let n=r+(isRecession?0:1),best=null,z=null;
 for(let ids of comb(cons.length,n)){if(isRecession)recessionCandidate++;else primalCandidate++;let x=solve(ids.map(i=>cons[i][0]),ids.map(i=>cons[i][1]));if(!x||cons.some(([a,b])=>!le(dot(a,x),b)))continue;
 let expand=()=>{let w=Array.from({length:d},()=>Q(0));J.forEach((j,k)=>w[j]=x[k]);return w};
 if(isRecession){recessionFeasible++;return expand()}
 primalFeasible++;if(!best||!le(x[r],best)){best=x[r];z=expand()}
 }return isRecession?null:{best,z}
}

let mixedQueries=0,groupSigns=0,gradientChecks=0,halfspaceLPChecks=0,halfspaceCandidates=0,parentBanks=0,microcloneSigns=0,emptyContactParents=0,planeContactParents=0,gpQuadTests=0,liftRankChecks=0,determinantBoundChecks=0;
function strictHalfspace(P,E){let S=new Set(E),W=P.map(p=>[Q(1),...p]),J=pivotCols(W),r=J.length,cons=W.map((row,i)=>[J.map(j=>S.has(i)?row[j]:neg(row[j])),Q(-1)]);
 for(let ids of comb(cons.length,r)){halfspaceCandidates++;let x=solve(ids.map(i=>cons[i][0]),ids.map(i=>cons[i][1]));if(x&&cons.every(([a,b])=>le(dot(a,x),b)))return true}return false}
let P=Array.from({length:7},(_,i)=>pint(i-3,(i-3)**2,(i-3)**3)),W=P.map(p=>[Q(1),...p]);
 for(let ids of comb(P.length,4)){ok(pivotCols(ids.map(i=>W[i])).length===4);gpQuadTests++}
for(let b of [16,24,32]){let eps=Q(1n,1n<<BigInt(b)),X=P.map(p=>p.map(x=>mul(eps,x))),Y=X.map(p=>[add(Q(1),p[0]),p[1],p[2]]);
 for(let by of [-3,-1,0,2,4])for(let bz of [-2,0,1,3])for(let t of [-6,-1,0,2,8]){
 let z=[mul(eps,Q(t)),Q(-1),Q(by),Q(bz),Q(1)],power=p=>dot(phi(p),z),sx=X.map(p=>sgn(power(p))),sy=Y.map(p=>sgn(power(p))),E=sx.map((s,i)=>s<0?i:-1).filter(i=>i>=0);groupSigns+=sx.length+sy.length;
 if(!sx.includes(-1)||!sx.includes(1)||!sy.includes(-1)||!sy.includes(1))continue;
 mixedQueries++;let bn2=Q(1+by*by+bz*bz);ok(le(Q(1),mul(Q(4),bn2)));gradientChecks++;ok(strictHalfspace(P,E));halfspaceLPChecks++;
 }}
// Exact empty sphere-support subgroup selection by tiny radial clones.
let E=[pint(1,0,0),pint(-1,0,0),pint(0,1,0),pint(0,-1,0),pint(0,0,1)],O=[pint(3,0,0),pint(0,2,0),pint(0,0,-3)];let q=p=>sub(norm2(p),Q(1));
for(let b of [10,25,80,240]){
 let eps=Q(1n,1n<<BigInt(b));parentBanks++;emptyContactParents++;
 for(let p of E){ok(!sgn(q(p)));for(let side of [-1,1]){let u=p.map(z=>mul(z,add(Q(1),mul(Q(side),eps))));ok(sgn(q(u))===side);microcloneSigns++}}
 for(let p of O){for(let side of [-1,1]){let u=p.map(z=>mul(z,add(Q(1),mul(Q(side),eps))));ok(sgn(q(u))>0);microcloneSigns++}}
}
// Exact supporting plane (not cospherical) subgroup selection via real huge spheres.
E=[pint(0,0,0),pint(0,1,0),pint(0,2,0),pint(0,0,1)];O=[pint(1,0,0),pint(2,2,0)];
for(let b of [10,25,80,240]){
 let eps=Q(1n,1n<<BigInt(b)),L=Q(10n*(1n<<BigInt(b))),q=p=>add(sub(norm2(p),Q(5)),mul(L,p[0]));parentBanks++;planeContactParents++;
 for(let p of E)for(let side of [-1,1]){let x=[add(p[0],mul(Q(side),eps)),p[1],p[2]];ok(sgn(q(x))===side);microcloneSigns++}
 for(let p of O)for(let side of [-1,1]){let x=[add(p[0],mul(Q(side),eps)),p[1],p[2]];ok(sgn(q(x))>0);microcloneSigns++}
 ok(pivotCols(E.map(phi)).length===4);ok(pivotCols(E.map(p=>[Q(1),...p])).length===3); // no sphere through E, affine inconsistency
}
// Five independent lifted labels force q0=0, hence no tiny subgroup mixing.
P=[pint(0,0,0),pint(1,0,0),pint(2,0,0),pint(0,1,0),pint(0,0,1),pint(8,8,8)];ok(pivotCols(P.slice(0,5).map(phi)).length===5);liftRankChecks++;
for(let b=1;b<=40;b++){let M=1n<<BigInt(10*b);ok(720n*M**6n<=(1n<<BigInt(70*b)));ok((1n<<BigInt(71*b))>(1n<<BigInt(70*b)));determinantBoundChecks+=2}
console.log(JSON.stringify({assertions,mixedQueries,groupSigns,gradientChecks,halfspaceLPChecks,halfspaceCandidates,parentBanks,microcloneSigns,emptyContactParents,planeContactParents,gpQuadTests,liftRankChecks,determinantBoundChecks},null,2));
