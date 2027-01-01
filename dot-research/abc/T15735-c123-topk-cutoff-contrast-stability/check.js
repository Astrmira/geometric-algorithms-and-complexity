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

let weakBanks=0,weakFeasible=0,weakImpossible=0,tieOnly=0,strictPossible=0,weakCandidates=0,certificateCandidates=0,certificateChecks=0,sparseWeakChecks=0,cutoffChecks=0,zeroSpanQueries=0;
function weak(P,E){let S=new Set(E),rows=[];for(let i of E)for(let j=0;j<P.length;j++)if(!S.has(j)){let a=P[i].map((x,z)=>mul(Q(-2),sub(x,P[j][z]))),b=sub(norm2(P[j]),norm2(P[i]));rows.push([a,b])}let J=pivotCols(rows.map(x=>x[0])),A=rows.map(([a,b])=>[J.map(j=>a[j]),b]),r=J.length;
 for(let ids of comb(A.length,r)){weakCandidates++;let y=solve(ids.map(i=>A[i][0]),ids.map(i=>A[i][1]));if(y&&A.every(([a,b])=>le(dot(a,y),b)))return true}return false}
function cert(P,E){let S=new Set(E),W=P.map(phi),d=W[0].length,e=unit(d,d-1),A=P.map((_,i)=>({v:S.has(i)?W[i].concat([Q(0)]):W[i].map(neg).concat([Q(1)]),label:i,mu:0}));A.push({v:e.map(neg).concat([Q(0)]),label:-1,mu:1});let R=Array.from({length:d+1},(_,j)=>A.map(a=>a.v[j])),b=unit(d+1,d),rank=pivotCols(R).length,best=null,wit=null;
 for(let k=1;k<=rank;k++)for(let ids of comb(A.length,k)){certificateCandidates++;let x=solve(R.map(row=>ids.map(j=>row[j])),b);if(!x||x.some(a=>sgn(a)<0))continue;let mu=x.reduce((s,t,i)=>A[ids[i]].mu?add(s,t):s,Q(0));if(!best||!le(mu,best)){best=mu;wit={x,ids,A}}}
 return {best,wit}}
function run(P,E,expected){weakBanks++;let w=weak(P,E),c=cert(P,E),T=dual(P,E).best,strict=!T||sgn(T)>0,exclude=c.best&&sgn(c.best)>0;
 ok(w===!exclude);ok(strict===!c.best);if(w)weakFeasible++;else weakImpossible++;if(strict)strictPossible++;else if(w)tieOnly++;if(expected)ok(expected===(strict?"strict":w?"tie":"no"));
 if(c.best){let {x,ids,A}=c.wit,used=ids.filter((_,j)=>sgn(x[j])>0),labs=[...new Set(used.map(j=>A[j].label).filter(j=>j>=0))];ok(labs.length<=P[0].length+3);if(exclude){ok(labs.length<=P[0].length+2);let subE=labs.map((i,j)=>E.includes(i)?j:-1).filter(i=>i>=0);ok(!weak(labs.map(i=>P[i]),subE));sparseWeakChecks++}
 // Certify A-B>=mu for finite exact query samples.
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){let y=pint(a,b,a-b),scores=P.map(p=>norm2(p.map((z,j)=>sub(z,y[j])))),S=new Set(E),Amax=E.map(i=>scores[i]).reduce((u,v)=>le(u,v)?v:u),Bmin=scores.filter((_,i)=>!S.has(i)).reduce((u,v)=>le(u,v)?u:v);ok(le(c.best,sub(Amax,Bmin)));certificateChecks++}}
 // For query samples with strict gap verify exact radius-cutoff formula and monotonicity.
 let S=new Set(E);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){let y=pint(a,b,a-b),scores=P.map(p=>norm2(p.map((z,j)=>sub(z,y[j])))),A=E.map(i=>scores[i]).reduce((u,v)=>le(u,v)?v:u),C=E.map(i=>scores[i]).reduce((u,v)=>le(u,v)?u:v),B=scores.filter((_,i)=>!S.has(i)).reduce((u,v)=>le(u,v)?u:v);if(!le(A,B)||eq(A,B))continue;let D=sub(A,C),G=sub(B,A);
 let r1=add(A,mul(G,Q(1,4))),r2=add(A,mul(G,Q(1,2))),t1=div(sub(B,r1),sub(r1,C)),t2=div(sub(B,r2),sub(r2,C));ok(le(t2,t1));cutoffChecks++;
 if(!sgn(D)){zeroSpanQueries++;ok(!T)}else {let t=div(G,D);ok(le(t1,t));if(T)ok(le(t,T));cutoffChecks++}
 }}
let P=[pint(-1,-1,0),pint(1,1,0),pint(-1,1,0),pint(1,-1,0)];run(P,[0,1],"tie");run(P,[0,2],"strict");
P=Array.from({length:5},(_,i)=>pint(i,0,0));for(let s=1;s<31;s++)run(P,P.map((_,i)=>s>>i&1?i:-1).filter(i=>i>=0));
P=[pint(0,0,0),pint(1,0,0),pint(2,0,0),pint(0,1,0),pint(0,0,1),pint(2,2,2),pint(-2,-1,0)];for(let E of [[0,1,2,3,4],[0,1,2],[2,5,6],[0,3,4],[0,1,4,5],[0,2,3,4,5,6]])run(P,E);
console.log(JSON.stringify({assertions,weakBanks,weakFeasible,weakImpossible,tieOnly,strictPossible,weakCandidates,certificateCandidates,certificateChecks,sparseWeakChecks,cutoffChecks,zeroSpanQueries},null,2));
