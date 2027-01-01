"use strict";
const s={assertions:0,projectivePlanes:0,projectivePairs:0,rankOneEigenChecks:0,
  subsetDensities:0,greedyBasisChecks:0,prefixFormulaChecks:0,globalBasisSupportChecks:0,
  rationalProjectionBanks:0,localProjectionChecks:0,gradientMarginalChecks:0,
  globalAnnihilationChecks:0,energyChecks:0,balancedTheoremChecks:0,thresholdChecks:0};
function ok(v,m){if(!v)throw Error(m);s.assertions++}
function pg(q){
 const P=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++)P.push([1,a,b]);
 for(let b=0;b<q;b++)P.push([0,1,b]);P.push([0,0,1]);
 const n=P.length,F=P.map(l=>P.map((p,i)=>l.reduce((z,x,j)=>z+x*p[j],0)%q===0?i:-1).filter(i=>i>=0));
 const k=q+1;ok(n===q*q+q+1,"PG inventory");
 const counts=Array.from({length:n},()=>new Uint8Array(n)),deg=Array(n).fill(0);
 for(const E of F){ok(E.length===k,"PG line size");for(const i of E)deg[i]++;
   for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++){counts[E[a]][E[b]]++;counts[E[b]][E[a]]++}
 }
 for(let i=0;i<n;i++){ok(deg[i]===k,"PG degree");for(let j=i+1;j<n;j++){ok(counts[i][j]===1,"PG unique pair");s.projectivePairs++}}
 // For constant feature rank1, balanced Q entries 1/k. k*M has N on diagonal minus J:
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const scaled=i===j?k*deg[i]-deg[i]:-counts[i][j];
   ok(scaled===(i===j?n-1:-1),"exact rank1 projection Laplacian");s.rankOneEigenChecks++
 }
 ok(n===k*(k-1)+1,"rank1 nullity bound exactly 1");s.projectivePlanes++;return {P,F,n,k}
}
for(const q of [2,3,5,7,11,13,17])pg(q);
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,R(-b[0],b[1])),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),prod=a=>a.reduce(mul,one),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),trans=A=>A[0].map((_,i)=>A.map(a=>a[i]));
function* choose(n,k,i=0,a=[]){if(!k){yield a;return}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,a.concat(j))}
function rank(A){
 if(!A.length||!A[0].length)return 0;let M=A.map(a=>a.slice()),r=0;
 for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&!cmp(M[j][i],z))j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];const q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])))}r++}
 return r
}
function det(A){
 if(!A.length)return one;let M=A.map(a=>a.slice()),d=one;
 for(let i=0;i<M.length;i++){let j=i;while(j<M.length&&!cmp(M[j][i],z))j++;if(j===M.length)return z;if(j!==i){[M[j],M[i]]=[M[i],M[j]];d=mul(d,R(-1))}let a=M[i][i];d=mul(d,a);for(let j=i+1;j<M.length;j++){let t=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])))}}
 return d
}
function inverse(A){
 const n=A.length,M=A.map((a,i)=>a.concat(Array.from({length:n},(_,j)=>R(i===j?1:0))));
 for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;ok(j<n,"invertible positive Gram");[M[j],M[i]]=[M[i],M[j]];const q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(i!==j){let t=M[j][i];M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])))}}
 return M.map(r=>r.slice(n))
}
function prefixTest(V,F){
 const n=V.length,rankMasks=Array(1<<n);
 for(let S=0;S<(1<<n);S++){
   rankMasks[S]=F.reduce((tot,e)=>tot+rank(e.filter(v=>S&(1<<v)).map(v=>V[v])),0);
 }
 let best=R(1e6),bestS=0;
 for(let S=1;S<(1<<n);S++){const c=S.toString(2).replace(/0/g,"").length,b=R(rankMasks[S],c);if(cmp(b,best)<0){best=b;bestS=S}}
 let S=Array.from({length:n},(_,i)=>i).filter(i=>bestS&(1<<i)),N=S.length;
 let rankSum=0;for(const e of F)rankSum+=rank(e.filter(v=>bestS&(1<<v)).map(v=>V[v]));
 ok(cmp(best,R(rankSum,N))===0,"density min exact");
 for(let j=0;j<32;j++){
   const w=V.map((_,i)=>((i+1)*(j+5)*17)%31-15),order=S.slice().sort((a,b)=>w[b]-w[a]||a-b);
   let globalMax=0;
   for(const e of F){
     const U=e.filter(i=>bestS&(1<<i)),r=rank(U.map(i=>V[i]));
     let mx=-Infinity;
     for(const B of choose(U.length,r))if(rank(B.map(i=>V[U[i]]))===r){
       mx=Math.max(mx,B.reduce((sum,i)=>sum+w[U[i]],0));s.greedyBasisChecks++;
     }
     let greedy=[],cnt=0,prefixFormula=r*w[order[N-1]];
     for(let a=0;a<N;a++){
       let u=order[a];
       if(U.includes(u)&&rank(greedy.concat([u]).map(i=>V[i]))>greedy.length){greedy.push(u);cnt++}
       const pref=U.filter(v=>order.slice(0,a+1).includes(v));
       ok(cnt===rank(pref.map(v=>V[v])),"greedy prefix basis");
       if(a+1<N)prefixFormula+=(w[u]-w[order[a+1]])*cnt;
     }
     ok(mx===greedy.reduce((x,i)=>x+w[i],0)&&mx===prefixFormula,"exact max basis prefix identity");s.prefixFormulaChecks++;globalMax+=mx
   }
   ok(cmp(R(globalMax),mul(best,R(S.reduce((x,i)=>x+w[i],0))))>=0,"global support bound by min density");s.globalBasisSupportChecks++
 }
}
prefixTest([[1,0,0],[1,1,0],[1,2,0],[0,0,1],[1,3,0],[1,4,0],[1,0,1]].map(v=>v.map(x=>R(x))),
 [[0,1,2,3],[1,4,5],[2,4,6],[0,5,6],[3,4,6]]);
prefixTest([[1,0],[1,0],[0,1],[0,1],[1,1],[1,2],[1,3],[1,4]].map(v=>v.map(x=>R(x))),
 [[0,1,2,4],[1,3,5],[0,6,7],[2,3,6],[4,5,7]]);
// Exact min-density and Cauchy lower in PG(3) with actual moment-plane rank=min(3,m).
{
 const {n,k,F}=pg(3),N=n,full=(1<<n)-1;
 let best=R(1e6);
 for(let S=1;S<=full;S++){
   const pc=x=>{let v=0;while(x){x&=x-1;v++}return v},cnt=pc(S),ms=F.map(e=>e.filter(v=>S&(1<<v)).length);
   const b=R(ms.reduce((a,m)=>a+Math.min(3,m),0),cnt);
   ok(ms.reduce((a,m)=>a+m,0)===k*cnt,"restricted regular incidences");
   ok(ms.reduce((a,m)=>a+m*(m-1),0)===cnt*(cnt-1),"restricted projective pair budget");
   ok(cmp(b,R(3*k*k,cnt+3*k-1))>=0,"exact minimum subset density estimate");
   if(cmp(b,best)<0)best=b;s.subsetDensities++;
 }
 ok(cmp(best,R(3))<=0,"full rank density candidate");
}
function gramProject(V,E,weights){
 const A=E.map(i=>V[i].map(x=>mul(x,R(weights[i])))),r=rank(A);
 const cols=[];for(let j=0;j<A[0].length;j++){
   const tryC=cols.concat(j);if(rank(A.map(a=>tryC.map(k=>a[k])))>cols.length)cols.push(j)
 }
 ok(cols.length===r,"local basis columns");
 if(!r)return Array.from({length:E.length},()=>Array(E.length).fill(z));
 const F=A.map(a=>cols.map(j=>a[j])),T=trans(F),G=T.map(a=>T.map(b=>dot(a,b))),Gi=inverse(G);
 const Q=F.map(a=>F.map(b=>dot(a,Gi.map(row=>dot(row,b)))));
 let diag=sum(Q.map((a,i)=>a[i]));ok(cmp(diag,R(r))===0,"projection rank trace");
 for(let i=0;i<Q.length;i++)for(let j=0;j<Q.length;j++){
   ok(cmp(Q[i][j],Q[j][i])===0,"symmetric projection");
   ok(cmp(dot(Q[i],Q.map(row=>row[j])),Q[i][j])===0,"idempotent projection");s.localProjectionChecks++;
 }
 // Cauchy-Binet leverage marginal at rational positive squared row weights.
 let denom=z,nums=Array(E.length).fill(z);
 for(const B of choose(E.length,r)){
   const w=sq(det(B.map(j=>F[j])));denom=add(denom,w);for(const j of B)nums[j]=add(nums[j],w)
 }
 ok(cmp(denom,det(G))===0,"Cauchy-Binet determinant");
 for(let i=0;i<E.length;i++){ok(cmp(div(nums[i],denom),Q[i][i])===0,"exact logdet gradient marginal");s.gradientMarginalChecks++}
 return Q
}
function verifyProject(V,F,weights,balanced=false){
 const n=V.length,M=Array.from({length:n},()=>Array(n).fill(z)),scaled=V.map((a,i)=>a.map(x=>mul(x,R(weights[i]))));
 let re=0,leverageSq=z;
 for(const E of F){
   const Q=gramProject(V,E,weights);re+=rank(E.map(i=>V[i]));
   for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
     const u=E[i],v=E[j];M[u][v]=add(M[u][v],sub(R(i===j?1:0),Q[i][j]));if(i===j)leverageSq=add(leverageSq,sq(Q[i][i]))
   }
 }
 for(const row of M)for(const c of trans(scaled)){ok(!cmp(dot(row,c),z),"global dependency annihilates scaled features");s.globalAnnihilationChecks++}
 let off=z;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)off=add(off,sq(M[i][j]));
 ok(cmp(off,sub(R(re),leverageSq))===0,"linear bank offdiag projection energy");s.energyChecks++;
 if(balanced){
   const Delta=F.length*F[0].length/n,b=R(re,n),diag=sub(R(Delta),b);
   ok(M.every((row,i)=>cmp(row[i],diag)===0),"exact balanced diagonal");
   const bound=div(mul(R(n),b),add(mul(R(Delta),diag),b));ok(cmp(R(rank(V)),bound)<=0,"balanced theorem rank bound");s.balancedTheoremChecks++;
 }
 s.rationalProjectionBanks++;
}
verifyProject([[1,0,0],[1,1,0],[1,2,0],[0,0,1],[1,3,0],[1,4,0],[1,0,1]].map(a=>a.map(x=>R(x))),
 [[0,1,2,3],[1,4,5],[2,4,6],[0,5,6]],[1,2,3,4,2,3,1]);
const q=7,k=6,V=[];for(let h=0;h<k;h++)for(let x=0;x<q;x++)V.push(Array.from({length:3},(_,j)=>R(Math.floor(h/2)===j?1:0)));
const F=[];for(let t=0;t<q;t++)for(let a=0;a<q;a++)F.push(Array.from({length:k},(_,h)=>h*q+(a+t*h)%q));
verifyProject(V,F,Array(V.length).fill(1),true);
for(let k=15;k<=500;k++){
 const N=k*k-k+1,nmin=R(3*k*k-12*k+4,4);
 ok(4*N<5*(k*(k-4)+4),"empty sphere PG rank threshold");
 ok(cmp(nmin,R(k))>0&&cmp(mul(R(k-3),nmin),R(2*N))>0,"empty sphere PG planar contradiction");s.thresholdChecks+=2
}
for(let k=8;k<=500;k++){
 const N=k*k-k+1,nmin=k*k-3*k+1;
 ok(3*N<4*(k*(k-3)+3),"polygon PG rank threshold");ok(k*nmin-2*N>3*N,"polygon sides contradiction");s.thresholdChecks+=2
}
console.log(JSON.stringify(s,null,2));