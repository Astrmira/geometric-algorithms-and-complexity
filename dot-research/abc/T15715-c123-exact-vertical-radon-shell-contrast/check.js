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
function actual(P,E,z,t,infinite){let S=new Set(E),d=z.length,W=P.map(phi),B=Q(1);for(let p of P)if(!le(norm2(p),B))B=norm2(p);B=add(B,Q(1));let h=Array.from({length:d},()=>Q(0));h[0]=Q(-1,2);h[d-1]=div(Q(1),mul(Q(2),B));let w;
 if(infinite)w=z.map((a,i)=>add(mul(Q(1000),a),h[i]));
 else {let eps=div(t,mul(Q(1000),add(t,Q(1))));w=z.map((a,i)=>add(mul(sub(Q(1),eps),a),mul(eps,h[i])))}
 ok(sgn(w[d-1])>0);let dep=Q(0),gap=null;
 for(let i=0;i<P.length;i++){let q=dot(W[i],w);ok(S.has(i)?sgn(q)<0:sgn(q)>0);actualBallSignChecks++;if(S.has(i)){if(le(dep,neg(q)))dep=neg(q)}else if(!gap||le(q,gap))gap=q}
 const affine=w.slice(1,-1),r2=sub(div(dot(affine,affine),mul(Q(4),mul(w[d-1],w[d-1]))),div(w[0],w[d-1]));ok(sgn(r2)>0);ok(sgn(dep)>0);
 if(infinite)ok(le(Q(1000),div(gap,dep)));else ok(le(mul(Q(998,1000),t),div(gap,dep)));actualBallApproximations++;
}
function run(P,E,expected=null){banks++;let A=dual(P,E),B=primal(P,E),R=primal(P,E,true);ok(!!R===!A.best);
 if(!A.best){infiniteOptima++;actual(P,E,R,Q(1),true);if(expected!==null)ok(expected==="inf");return}
 ok(B.best&&eq(A.best,B.best));if(expected!==null)ok(expected!=="inf"&&eq(A.best,Q(expected)));
 let {ids,x,A:cols}=A.witness,used=ids.filter((_,j)=>sgn(x[j])>0);ok(used.length<=P[0].length+3);
 let labs=[...new Set(used.map(j=>cols[j].label).filter(j=>j>=0))].sort((i,j)=>i-j),F=labs.map((j,k)=>E.includes(j)?k:-1).filter(k=>k>=0);ok(F.length>0&&F.length<labs.length);
 let Bsub=primal(labs.map(i=>P[i]),F),Rsub=primal(labs.map(i=>P[i]),F,true);ok(!Rsub&&eq(Bsub.best,A.best));sparseChecks++;
 if(!sgn(A.best))zeroOptima++;else {finitePositive++;actual(P,E,B.z,A.best,false)}
}
// All trace subsets of short collinear stocks, plus two explicit exact optima.
let L=Array.from({length:5},(_,i)=>pint(i,0,0));for(let s=1;s<(1<<5)-1;s++)run(L,L.map((_,i)=>s>>i&1?i:-1).filter(i=>i>=0));
run(L.slice(0,4),[0,1,2],3);run(L.slice(0,3),[0,2],0);run(L.slice(0,4),[1,2],"inf");
let P=[pint(0,0,0),pint(2,0,0),pint(2,2,0),pint(0,2,0),pint(1,1,0)];
 for(let E of [[0,1,2,3],[0,1],[0,1,2],[0,4],[0,2],[0,1,4]])run(P,E);
P=[pint(0,0,0),pint(1,0,0),pint(2,0,0),pint(0,1,0),pint(0,0,1),pint(2,2,2),pint(-2,-1,0)];for(let E of [[0,1,2,3,4],[0,1,2],[2,5,6],[0,3,4],[0,1,4,5],[0,2,3,4,5,6]])run(P,E);
P=[pint(1,0,0),pint(-1,0,0),pint(0,1,0),pint(0,-1,0),pint(0,0,1),pint(3,0,0),pint(0,3,0)];run(P,[0,1,2,3,4],"inf");
P=[pint(0,0,0),pint(0,1,0),pint(0,2,0),pint(0,0,1),pint(1,0,0),pint(2,0,1)];run(P,[0,1,2,3],"inf");
P=[[Q(1,3),Q(1,2),Q(0)],[Q(2,3),Q(-1,5),Q(0)],[Q(1),Q(1,3),Q(0)],pint(0,1,0),pint(2,0,0),pint(1,2,1)];for(let E of [[0,1,2],[0,1,2,3],[0,2,4,5]])run(P,E);
console.log(JSON.stringify({assertions,banks,dualCandidates,dualFeasible,primalCandidate,primalFeasible,recessionCandidate,recessionFeasible,zeroOptima,finitePositive,infiniteOptima,sparseChecks,actualBallSignChecks,actualBallApproximations},null,2));
