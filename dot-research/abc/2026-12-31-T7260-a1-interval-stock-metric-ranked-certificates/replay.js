
"use strict";
let stats={asserts:0,banks:0,stockMetricCompletions:0,queryMetricExtensions:0,distinctScoreCompletions:0,fullScoreChecks:0,subsetProjectionAssignments:0,readSubsets:0,coordinateExtrema:0,pairExtrema:0,scoreCertChecks:0,idCertChecks:0,derivedLowerPairs:0,strictMetadataGap:0};
function ass(b,m){stats.asserts++;if(!b)throw Error(m)}
let state=0x97da68b1;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
const ids=n=>Array.from({length:n},(_,i)=>i),mat=(n,fn)=>ids(n).map(i=>ids(n).map(j=>fn(i,j))),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),key=(v,id)=>[v,id],cmp=(a,b)=>a[0]-b[0]||a[1]-b[1];
function fw(U){let D=U.map(r=>[...r]),n=D.length;for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);return D}
function met(D){let n=D.length;return ids(n).every(i=>ids(n).every(j=>D[i][j]===D[j][i]&&(i===j?D[i][j]===0:D[i][j]>0)&&ids(n).every(k=>D[i][j]<=D[i][k]+D[k][j])))}
function closeMeta(L,U){let D=fw(U),n=D.length,A=ids(n);ass(met(D)&&A.every(i=>A.every(j=>L[i][j]<=D[i][j])),"feasible stock upper");let M=mat(n,(a,b)=>Math.max(0,...A.flatMap(j=>A.map(k=>L[j][k]-D[a][j]-D[b][k]))));for(let i of A)for(let j of A){ass(M[i][j]>=L[i][j]&&M[i][j]<=D[i][j]&&M[i][j]===M[j][i],"lower closure");if(M[i][j]>L[i][j])stats.derivedLowerPairs++;if(M[i][j]<D[i][j])stats.strictMetadataGap++;for(let k of A)ass(Math.abs(M[i][j]-M[i][k])<=D[j][k],"separate lower Lipschitz")}return {D,M}}
function scoreClose(D,M,l,u){let A=ids(D.length),U=A.map(i=>Math.min(...A.map(j=>u[j]+D[i][j]))),L=A.map(i=>Math.max(0,...A.map(j=>l[j]-D[i][j]),...A.map(j=>M[i][j]-U[j])));return {L,U}}
function after(D,M,b,S,f){let A=ids(D.length);return {L:A.map(i=>Math.max(b.L[i],...S.map(j=>Math.max(f[j]-D[i][j],M[i][j]-f[j])))),U:A.map(i=>Math.min(b.U[i],...S.map(j=>f[j]+D[i][j])))}}
function ext(D,M,b,S,z){return ids(D.length).map(i=>Math.min(b.U[i],...S.map((j,t)=>z[t]+D[i][j])))}
function valid(D,M,l,u,f){return f.every((x,i)=>x>=l[i]&&x<=u[i]&&f.every((y,j)=>Math.abs(x-y)<=D[i][j]&&x+y>=M[i][j]))}
function enumerate(D,M,l,u,A=ids(D.length)){let out=[],v=[];function dfs(t){if(t===A.length){out.push([...v]);return}let i=A[t];for(let z=l[i];z<=u[i];z++){if(v.every((x,j)=>Math.abs(x-z)<=D[i][A[j]]&&x+z>=M[i][A[j]])){v.push(z);dfs(t+1);v.pop()}}}dfs(0);return out}
function stockEnum(L,U){let A=ids(L.length),P=A.flatMap(i=>A.filter(j=>j<i).map(j=>[i,j])),D=mat(A.length,()=>0),out=[];function dfs(t){if(t===P.length){if(met(D))out.push(D.map(r=>[...r]));return}let [i,j]=P[t];for(let d=L[i][j];d<=U[i][j];d++){D[i][j]=D[j][i]=d;dfs(t+1)}}dfs(0);return out}
function rank(F,f,k,sc){return [...F].sort((a,b)=>f[a]-f[b]||a-b).slice(0,k).map(i=>sc?[i,f[i]]:i)}
function bank(L,U,l,u,f,F,k){let n=L.length,A=ids(n),{D,M}=closeMeta(L,U),b=scoreClose(D,M,l,u),stocks=stockEnum(L,U),scoreSet=new Set();stats.banks++;stats.stockMetricCompletions+=stocks.length;
 for(let d of stocks){let C=enumerate(d,d,l,u);stats.queryMetricExtensions+=C.length;for(let s of C)scoreSet.add(s.join(","))}
 let C=enumerate(D,M,l,u);ass(C.length===scoreSet.size&&C.every(s=>scoreSet.has(s.join(","))),"complete score projection");ass(C.some(s=>eq(s,f)),"actual score");stats.distinctScoreCompletions+=C.length;
 for(let s of C){let d=mat(n,(i,j)=>Math.min(D[i][j],s[i]+s[j]));ass(met(d)&&A.every(i=>A.every(j=>L[i][j]<=d[i][j]&&d[i][j]<=U[i][j]))&&valid(d,d,l,u,s),"explicit augmented metric");stats.fullScoreChecks++}
 let W=rank(F,f,k,false),theta=key(f[W[k-1]],W[k-1]),losers=F.filter(i=>!W.includes(i)),pairs=W.slice(1).map((j,t)=>[W[t],j]).concat(losers.map(j=>[W[k-1],j])),score=rank(F,f,k,true),id=rank(F,f,k,false);
 let demands=[];for(let i of W){if(b.L[i]<f[i])demands.push(["lo",i]);if(b.U[i]>f[i])demands.push(["hi",i])}for(let i of losers)if(cmp(key(b.L[i],i),theta)<=0)demands.push(["ex",i]);
 for(let mask=0;mask<(1<<n);mask++){let S=A.filter(i=>mask>>i&1),C0=C.filter(s=>S.every(i=>s[i]===f[i])),e=after(D,M,b,S,f);let Q=enumerate(D,M,b.L,b.U,S),actual=new Set(C.map(s=>S.map(i=>s[i]).join(",")));ass(Q.length===actual.size,"subset size");for(let z of Q){ass(actual.has(z.join(",")),"subset projection");let s=ext(D,M,b,S,z);ass(valid(D,M,l,u,s)&&S.every((i,t)=>s[i]===z[t]),"subset extension explicit");stats.subsetProjectionAssignments++}
 for(let i of A){ass(e.L[i]===Math.min(...C0.map(s=>s[i]))&&e.U[i]===Math.max(...C0.map(s=>s[i])),"tight updated score");stats.coordinateExtrema++;for(let j of A){ass(Math.max(...C0.map(s=>s[i]-s[j]))===Math.min(D[i][j],e.U[i]-e.L[j]),"pair extrema");stats.pairExtrema++}}
 let cert=C0.every(s=>eq(rank(F,s,k,true),score)),idcert=C0.every(s=>eq(rank(F,s,k,false),id)),covered=demands.every(([t,i])=>S.some(a=>{let low=Math.max(f[a]-D[i][a],M[i][a]-f[a]);return t==="lo"?low===f[i]:t==="hi"?f[a]+D[i][a]===f[i]:cmp(key(low,i),theta)>0}));
 ass(cert===covered&&cert===(W.every(i=>e.L[i]===f[i]&&e.U[i]===f[i])&&losers.every(i=>cmp(key(e.L[i],i),theta)>0)),"scored certificate");ass(idcert===pairs.every(([i,j])=>cmp(key(e.U[i],i),key(e.L[j],j))<0),"ID certificate");stats.readSubsets++;stats.scoreCertChecks++;stats.idCertChecks++;
 }
 return {D,M,b};
}
for(let t=0;t<140;t++){let n=2+rand(3),X=mat(n+1,()=>0);for(let i=0;i<=n;i++)for(let j=0;j<i;j++)X[i][j]=X[j][i]=1+rand(8);X=fw(X);let L=mat(n,()=>0),U=mat(n,()=>0);for(let i=0;i<n;i++)for(let j=0;j<i;j++){L[i][j]=L[j][i]=Math.max(1,X[i][j]-rand(2));U[i][j]=U[j][i]=X[i][j]+rand(3)}let f=X[n].slice(0,n),l=f.map(x=>Math.max(0,x-rand(4))),u=f.map(x=>x+rand(4)),F=ids(n).filter(()=>rand(3)!==0);if(!F.length)F=[rand(n)];bank(L,U,l,u,f,F,1+rand(F.length))}
let z=bank([[0,1,5],[1,0,1],[5,1,0]],[[0,2,5],[2,0,4],[5,4,0]],[0,0,0],[9,9,9],[1,1,4],[0,1,2],2);ass(z.M[1][2]===3,"derived lower");
let t=bank([[0,1],[1,0]],[[0,10],[10,0]],[0,0],[10,10],[2,0],[0,1],1);let e=after(t.D,t.M,t.b,[0],[2,0]);ass(e.L[1]===0&&e.U[1]===10&&Math.abs(t.D[0][1]-2)===8,"unsafe exact-upper substitution");
console.log(JSON.stringify({stats,derived:{D:z.D,M:z.M},unsafeExample:{exactMetadataLower:e.L[1],unsafeUpperAsTrue:Math.abs(t.D[0][1]-2)}},null,2));
