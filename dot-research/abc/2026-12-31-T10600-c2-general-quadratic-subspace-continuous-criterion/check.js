"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual interpolation");return R.A.map(r=>r[n]);}
function inv(A){let n=A.length,R=rref(A.map((r,i)=>cat(r,unit(n,i))),n);ck(R.piv.length===n,"invertible homogeneous frame");return R.A.map(r=>r.slice(n));}
function rank(A,n){return rref(A,n).piv.length;}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}

let counter={assertions:0,mixedWRoleBanks:0,baselineIndependentSubsets:0,actualGenericLFeatureSets:0,actualGenuineBoundarySets:0,actualStrictOffSigns:0,positiveFrames:0,sourceIndependentRatioPairs:0,firstRatioOrders:0,secondRatioOrders:0,actualSignComparisons:0,gradedRelationBanks:0,gradedKernelDimensions:[]};
function M(m,diag,cross){let R=Array.from({length:m},()=>zeros(m));for(let [i,v] of diag)R[i][i]=F(v);for(let [i,j,v] of cross)R[i][j]=R[j][i]=F(v,2);return R;}
function stereo(t){let n=norm(t),D=add(O,n);return cat(scale(t,div(T,D)),[div(sub(O,n),D)]);}
function grid(m,vals){let out=[];function rec(a){if(a.length===m){out.push(a);return;}for(let x of vals)rec(a.concat([x]));}rec([]);return out;}
let m=3,W0=[M(3,[[0,1],[1,-1]],[]),M(3,[],[[0,1,2],[0,2,1]])],k=W0.length+1,L=m+k+1,d=L-2,
    evalQ=p=>W0.map(Q=>dot(p,mv(Q,p))),B=p=>[O,...p,...evalQ(p)],A=p=>cat(B(p),[norm(p)]),G=p=>cat([O],cat(p,[norm(p)]));
let base=[],pool=grid(m-1,[F(-3),F(-2),F(-1),F(-2,3),F(1,4),F(2,5),O,F(3,2),F(2)]).map(stereo);
for(let p of pool){let a=base.concat([p]),r=Math.min(L-1,a.length);if(combos(a,r).every(Q=>rank(Q.map(B),L-1)===r))base=a;if(base.length===L+2)break;}
ck(base.length===L+2,"genuine mixed quadratic W sphere all roles");
for(let I of combos(base,L-1)){ck(det(I.map(B))[0]!==0n,"all mixed W baseline boundary sets independent");counter.baselineIndependentSubsets++;}
let seed=581;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
let P;
for(let trial=0;trial<40;trial++){
 let a=base.slice(0,L+1).map(p=>plus(p,p.map(()=>F(rn(),100000000)))),p0=plus(base[L+1],base[L+1].map(()=>F(rn(),100000000))),pr=[p0];
 for(let i=0;i<2;i++)pr.push(plus(p0,p0.map(()=>F(rn(),1000000000000))));
 let temp=a.concat(pr);if(combos(temp,L).every(I=>det(I.map(A))[0]!==0n)){P=temp;break;}
}
ck(!!P,"actual generic mixed W role stock");
let ids=P.map((_,i)=>i),an=ids.slice(0,L+1),basis=an.slice(0,L),pr=ids.slice(L+1);
for(let I of combos(ids,L)){ck(det(I.map(i=>A(P[i])))[0]!==0n,"actual generic W L rows");counter.actualGenericLFeatureSets++;}
let X=P.map(p=>cat(p,scale(evalQ(p),F(1,10n**38n)))),e0,quads=combos(an,L-1);for(let I of combos(an,L-2))for(let p of pr)quads.push(I.concat([p]));
function fit(P){return cat(solve(P.map(B),P.map(p=>neg(norm(p)))),[O]);}
function sphere(P){let q=solve(P.map(p=>cat([O],p)),P.map(p=>neg(norm(p)))),c=scale(q.slice(1),neg(F(1,2))),r2=sub(norm(c),q[0]);ck(r2[0]>0n,"actual ordinary sphere genuine");return{c,r2};}
for(let I of quads){
 let q=fit(I.map(i=>P[i])),coeff=q.slice(m+1,L-1),H=Array.from({length:m},(_,i)=>unit(m,i));
 for(let j=0;j<W0.length;j++)for(let i=0;i<m;i++)for(let l=0;l<m;l++)H[i][l]=add(H[i][l],mul(coeff[j],W0[j][i][l]));
 for(let i=0;i<m;i++){let pert=H[i].reduce((s,v,j)=>add(s,abs(sub(v,i===j?O:Z))),Z);ck(le(pert,F(1,4)),"true mixed diagonal-dominance PD interpolation");}
 ck(lt(F(-2),q[0])&&lt(q[0],F(-1,2)),"genuine compact near-unit fitted W ellipsoid");
 let sp=sphere(I.map(i=>X[i])),e=sgn(div(det(I.map(i=>cat([O],X[i]))),det(I.map(i=>B(P[i])))));
 if(e0===undefined)e0=e;else ck(e===e0,"actual common mixed W orientation");
 for(let i of ids){let src=dot(q,A(P[i])),phys=sub(norm(minus(X[i],sp.c)),sp.r2);
  if(I.includes(i)){qck(src,Z,"real W boundary");qck(phys,Z,"true actual sphere boundary");}
  else{ck(src[0]!==0n&&sgn(src)===sgn(phys),"actual strict W off-sign on sphere");counter.actualStrictOffSigns++;}
 }
 counter.actualGenuineBoundarySets++;
}
let Am=tr(basis.map(i=>A(P[i]))),Gm=tr(basis.map(i=>G(X[i]))),Ai=inv(Am),Gi=inv(Gm),alpha=mv(Ai,A(P[L])),beta=mv(Gi,G(X[L])),D=alpha.map((a,i)=>unit(L,i).map(v=>mul(v,div(beta[i],a))));
for(let i=0;i<L;i++)ck(sgn(alpha[i])===sgn(beta[i])&&alpha[i][0]!==0n,"actual positive mixed W frame");
let Mi=inv(mm(Gm,mm(D,Ai))),U=P.map(p=>mv(Ai,A(p))),V=X.map(p=>mv(Ai,mv(Mi,G(p))));
for(let i=0;i<L;i++)qck(V[L][i],alpha[i],"extra W anchor normalized exactly");counter.positiveFrames++;
function rr(v,i,j){return div(div(v[i],v[j]),div(alpha[i],alpha[j]));}
for(let p of pr){
 for(let i=0;i<L;i++){ck(sgn(U[p][i])===sgn(V[p][i])&&sgn(U[p][i])===sgn(U[pr[0]][i]),"mixed W chamber signs");counter.actualSignComparisons++;}
 for(let i=0;i<L-1;i++)ck(sgn(sub(rr(U[p],i,L-1),O))===sgn(sub(rr(V[p],i,L-1),O)),"sixth ratio signs mixed W");
 let ders=[];for(let j=0;j<m;j++){let da=[Z,...unit(m,j),...W0.map(Q=>mul(T,mv(Q,P[p])[j])),mul(T,P[p][j])];ders.push(mv(Ai,da));}
 let gr=[];for(let i=0;i<L-1;i++)gr.push(ders.map(z=>sub(div(z[i],U[p][i]),div(z[L-1],U[p][L-1]))));
 let cover=new Set();for(let [i,j] of combos(Array.from({length:L-1},(_,k)=>k),2))if(rank([gr[i],gr[j]],m)===2){cover.add(i);cover.add(j);counter.sourceIndependentRatioPairs++;}
 ck(cover.size===L-1,"noncommuting W source gradients cover all ratio coordinates");
}
for(let [p,q] of combos(pr,2)){
 for(let [i,j] of combos(Array.from({length:L},(_,k)=>k),2)){
  let a=abs(div(U[p][i],U[p][j])),b=abs(div(U[q][i],U[q][j])),c=abs(div(V[p][i],V[p][j])),d=abs(div(V[q][i],V[q][j]));
  ck(sgn(sub(a,b))===sgn(sub(c,d))&&sgn(sub(a,b))!==0,"actual mixed W first order");counter.firstRatioOrders++;
 }
 for(let [i,j] of combos(Array.from({length:L-1},(_,k)=>k),2)){
  let a=abs(div(sub(rr(U[p],i,L-1),O),sub(rr(U[p],j,L-1),O))),b=abs(div(sub(rr(U[q],i,L-1),O),sub(rr(U[q],j,L-1),O))),c=abs(div(sub(rr(V[p],i,L-1),O),sub(rr(V[p],j,L-1),O))),d=abs(div(sub(rr(V[q],i,L-1),O),sub(rr(V[q],j,L-1),O)));
  ck(sgn(sub(a,b))===sgn(sub(c,d))&&sgn(sub(a,b))!==0,"actual mixed W second order");counter.secondRatioOrders++;
 }
}
counter.mixedWRoleBanks++;
// Independent exact graded polynomial multiplication kernels.
function polyMat(Q){let m=Q.length,R={};for(let i=0;i<m;i++)for(let j=i;j<m;j++){let e=Array(m).fill(0);e[i]++;e[j]++;let v=mul(Q[i][j],i===j?O:T);if(v[0])R[e.join(",")]=v;}return R;}
function pmul(A,B){let R={};for(let [p,a] of Object.entries(A))for(let [q,b] of Object.entries(B)){let k=p.split(",").map((x,i)=>Number(x)+Number(q.split(",")[i])).join(",");R[k]=add(R[k]??Z,mul(a,b));}return R;}
function prank(ps){let keys=Array.from(new Set(ps.flatMap(p=>Object.keys(p))));return rank(ps.map(p=>keys.map(k=>p[k]??Z)),keys.length);}
let full2=[M(2,[[0,1],[1,1]],[]),M(2,[[0,1],[1,-1]],[]),M(2,[],[[0,1,1]])],
    complex4=[M(4,[[0,1],[1,1],[2,1],[3,1]],[]),M(4,[[0,1],[1,1],[2,-1],[3,-1]],[]),M(4,[],[[0,2,1],[1,3,-1]]),M(4,[],[[0,3,1],[1,2,1]])],
    diag3=[M(3,[[0,1]],[]),M(3,[[1,1]],[]),M(3,[[2,1]],[])],mixed3=[M(3,[[0,1],[1,1],[2,1]],[]),...W0];
for(let Ws of [full2,complex4,diag3,mixed3]){
 let m=Ws[0].length,k=Ws.length,Q=Ws.map(polyMat),x=Array.from({length:m},(_,i)=>({[Array.from({length:m},(_,j)=>i===j?1:0).join(",")]:O})),one={[Array(m).fill(0).join(",")]:O},
     k3=x.flatMap(u=>Q.map(q=>pmul(u,q))),k4=[];for(let i=0;i<k;i++)for(let j=i;j<k;j++)k4.push(pmul(Q[i],Q[j]));
 let d3=k3.length-prank(k3),d4=k4.length-prank(k4),features=[one,...x,...Q],all=[];
 for(let i=0;i<features.length;i++)for(let j=i;j<features.length;j++)all.push(pmul(features[i],features[j]));
 let total=all.length-prank(all);ck(total===k+d3+d4,"exact graded quadratic relation kernel splitting");
 counter.gradedKernelDimensions.push({m,k,canonical:k,cubic:d3,quartic:d4,total});counter.gradedRelationBanks++;
}
console.log(JSON.stringify(counter,null,2));
