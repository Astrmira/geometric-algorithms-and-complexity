"use strict";let assertions=0;function ok(v){assertions++;if(!v)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>sgn(sub(a,b))===0,num=a=>Number(a[0])/Number(a[1]);
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),pint=(...a)=>a.map(x=>Q(x));
let spheres=0,physicalSigns=0,exactContactRows=0,exactGeometryReject=0,spectralChecks=0,covarianceChecks=0,localRankChecks=0,varianceChecks=0,caseResults=[];
function comb(n,k){let a=[];function f(s,p){if(p.length===k){a.push(p.slice());return}for(let i=s;i<=n-(k-p.length);i++)f(i+1,[...p,i])}f(0,[]);return a}
function power(p,c,r2){return sub(norm2(vsub(p,c)),r2)}
function witness(P,E){let A=E.map(i=>[...P[i].map(x=>mul(Q(2),x)),Q(1),norm2(P[i])]),piv=[],r=0;
 for(let j=0;j<4&&r<A.length;j++){let k=r;while(k<A.length&&sgn(A[k][j])===0)k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let d=A[r][j];A[r]=A[r].map(x=>div(x,d));for(let i=0;i<A.length;i++)if(i!==r&&sgn(A[i][j])!==0){let f=A[i][j];A[i]=A[i].map((x,q)=>sub(x,mul(f,A[r][q])))}piv.push(j);r++}
 if(r!==E.length){exactGeometryReject++;return null}
 let free=[0,1,2,3].filter(j=>!piv.includes(j)),want=new Set(E);
 for(let t=0;t<=4*P.length;t++){let x=[Q(0),Q(0),Q(0),Q(0)];for(let a=0;a<free.length;a++)x[free[a]]=Q(BigInt(t)**BigInt(a+1));
 for(let k=0;k<piv.length;k++){let j=piv[k],v=A[k][4];for(let q of free)v=sub(v,mul(A[k][q],x[q]));x[j]=v}
 let c=x.slice(0,3),r2=add(norm2(c),x[3]);ok(sgn(r2)>0);let full=[];for(let i=0;i<P.length;i++)if(sgn(power(P[i],c,r2))===0)full.push(i);
 if(full.length===E.length&&full.every(i=>want.has(i))){spheres++;physicalSigns+=P.length;exactContactRows+=full.length;return {E:full,c,r2}}if(!free.length)break;
 }
 exactGeometryReject++;return null
}
const dprod=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),Frob=A=>A.flat().reduce((s,v)=>s+v*v,0),zeroM=d=>Array.from({length:d},()=>Array(d).fill(0)),outer=x=>x.map(v=>x.map(w=>v*w));
function plus(A,B,c=1){for(let i=0;i<A.length;i++)for(let j=0;j<A[i].length;j++)A[i][j]+=c*B[i][j];return A}
function diff(A,B){return A.map((r,i)=>r.map((x,j)=>x-B[i][j]))}
function eig(A){A=A.map(x=>x.slice());let n=A.length;for(let it=0;it<100*n*n;it++){let p=0,q=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>m){m=Math.abs(A[i][j]);p=i;q=j}if(m<1e-12)break;
 let z=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(z),s=Math.sin(z),a=A[p][p],b=A[q][q],v=A[p][q];
 for(let k=0;k<n;k++)if(k!==p&&k!==q){let x=A[k][p],y=A[k][q];A[k][p]=A[p][k]=c*x-s*y;A[k][q]=A[q][k]=s*x+c*y}
 A[p][p]=c*c*a-2*c*s*v+s*s*b;A[q][q]=s*s*a+2*c*s*v+c*c*b;A[p][q]=A[q][p]=0;
 }return A.map((r,i)=>r[i]).sort((x,y)=>y-x)}
function analyze(P,B,beta,U,S,name,qLocal=null){let n=P.length,m=B.length,alpha=Array(n).fill(0);for(let j=0;j<m;j++)for(let v of B[j].E)alpha[v]+=beta[j]/B[j].E.length;
 ok(Math.abs(alpha.reduce((a,b)=>a+b,0)-1)<1e-8);let N=Array.from({length:n},()=>Array(m).fill(0)),eta=0;
 for(let i=0;i<n;i++){let e=0;for(let j=0;j<m;j++)if(B[j].E.includes(i)){N[i][j]=Math.sqrt(beta[j])/(B[j].E.length*Math.sqrt(alpha[i]));e+=beta[j]}eta=Math.max(eta,e)}
 let A=N.map(x=>N.map(y=>dprod(x,y))),ev=eig(A),sig2=ev[1];ok(Math.abs(ev[0]-1)<1e-8);spectralChecks++;
 let w=S.reduce((a,i)=>a+alpha[i],0),r=U[0].length,F=Array(n).fill(null),mean=zeroM(r);for(let i=0;i<S.length;i++){let v=S[i];ok(Math.abs(dprod(U[i],U[i])-1)<1e-10);F[v]=outer(U[i]);plus(mean,F[v],alpha[v])}
 let target=zeroM(r);for(let i=0;i<r;i++)target[i][i]=w/r;ok(Frob(diff(mean,target))<1e-16);covarianceChecks++;
 let lhs=0,badMass=0;for(let j=0;j<m;j++){let M=zeroM(r),E=B[j].E;for(let v of E)if(F[v])plus(M,F[v],1/E.length);
 let bad=!S.every(v=>E.includes(v));if(bad){badMass+=beta[j];let eigs=eig(M);ok(Math.abs(eigs[r-1])<1e-8);ok(Frob(diff(M,mean))+1e-8>=w*w/(r*r));localRankChecks++}
 if(qLocal!==null){let ev0=eig(M);if(qLocal<r)ok(Math.abs(ev0[qLocal])<1e-8);ok(Frob(diff(M,mean))>=1/qLocal-1/r-1e-8)}
 lhs+=beta[j]*Frob(diff(M,mean));}
 let varGlobal=w-w*w/r;ok(lhs<=sig2*varGlobal+1e-8);ok(sig2*varGlobal+1e-8>=badMass*w*w/(r*r));ok(sig2+1e-8>=(1-eta)/20);varianceChecks++;
 if(qLocal!==null)ok(sig2+1e-8>=(r-qLocal)/(qLocal*(r-1)));
 caseResults.push({name,n,m,r,w,eta,sigma:Math.sqrt(sig2),badMass,lhs,varGlobal,qLocal});
}
function oct(){let P=[];for(let r of [1,2])for(let i=0;i<3;i++)for(let s of [-1,1]){let v=[0,0,0];v[i]=s*r;P.push(pint(...v))}return P}
{let P=oct(),U=P.map((p,i)=>{let j=i<6?0:1,r=j+1,v=p.map(num);return [j===0?Math.sqrt(2/5):0,j===1?Math.sqrt(2/5):0,...v.map(x=>x/r*Math.sqrt(3/5))]});
 let pair=[];for(let i=0;i<6;i++)for(let j=6;j<12;j++){let B=witness(P,[i,j]);ok(B);pair.push(B)}analyze(P,pair,pair.map(()=>1/pair.length),U,Array.from({length:12},(_,i)=>i),"balanced octahedral cross pairs",2);
 let tet=[];for(let a of comb(6,2))for(let b of comb(6,2)){let E=[...a,...b.map(v=>v+6)],B=witness(P,E);if(B)tet.push(B)}
 ok(tet.length>0);analyze(P,tet,tet.map(()=>1/tet.length),U,Array.from({length:12},(_,i)=>i),"balanced octahedral four-contact",4);
 let triples=[[],[]];for(let s=0;s<2;s++)for(let A of comb(6,2))for(let d=0;d<6;d++){let E=s===0?[...A,d+6]:[d,...A.map(v=>v+6)];let B=witness(P,E);if(B)triples[s].push(B)}
 ok(triples[0].length>0&&triples[1].length>0);let B=[...triples[0],...triples[1]],beta=[...triples[0].map(()=>.5/triples[0].length),...triples[1].map(()=>.5/triples[1].length)];analyze(P,B,beta,U,Array.from({length:12},(_,i)=>i),"balanced octahedral triple contact",3);
}
function circleData(m,G){let P=[];for(let j=1;j<=m;j++){let t=Q(j,m+2),v=mul(t,t),x=div(sub(Q(1),v),add(Q(1),v)),y=div(mul(Q(2),t),add(Q(1),v));P.push([x,y,Q(0)],[neg(y),x,Q(0)],[neg(x),neg(y),Q(0)],[y,neg(x),Q(0)])}
 let H=P.length;for(let j=1;j<=G;j++)P.push(pint(1,0,2*j));
 let S=Array.from({length:H},(_,i)=>i),B=[];for(let j=1;j<=G;j++){let c=pint(0,0,j),r2=Q(1+j*j),E=[];for(let i=0;i<P.length;i++){if(sgn(power(P[i],c,r2))===0)E.push(i);physicalSigns++}ok(E.join(",")===[...S,H+j-1].join(","));spheres++;exactContactRows+=E.length;B.push({E,c,r2})}
 let U=S.map(i=>[1/Math.sqrt(3),Math.sqrt(2/3)*num(P[i][0]),Math.sqrt(2/3)*num(P[i][1])]);return {P,H,G,S,B,U}}
for(let m of [2,4,12]){let {P,H,G,S,B,U}=circleData(m,5),res0=caseResults.length;analyze(P,B,B.map(()=>1/G),U,S,"universal circle H="+H);ok(Math.abs(caseResults[res0].sigma-1/Math.sqrt(H+1))<1e-8)}
{let {P,H,G,S,B,U}=circleData(3,4),bridge=[];for(let a of comb(H,2))for(let b of comb(G,2)){let E=[...a,...b.map(v=>v+H)],w=witness(P,E);ok(w);bridge.push(w)}
 let theta=.2,all=[...B,...bridge],beta=[...B.map(()=> (1-theta)/B.length),...bridge.map(()=>theta/bridge.length)];analyze(P,all,beta,U,S,"circle core with true 2+2 bridges");
}
console.log(JSON.stringify({assertions,spheres,physicalSigns,exactContactRows,exactGeometryReject,spectralChecks,covarianceChecks,localRankChecks,varianceChecks,caseResults},null,2));
