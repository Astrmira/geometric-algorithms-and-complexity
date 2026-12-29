'use strict';
// Pure BigInt rational geometry; run with Node 18+.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const norm=a=>dot(a,a),sq=x=>mul(x,x),fmt=a=>a[0]+"/"+a[1];
function canonical(A,B,C){let d=gcd(gcd(A,B),C);A/=d;B/=d;C/=d;if(A<0n||(!A&&B<0n)){A=-A;B=-B;C=-C;}return [A,B,C];}
function line(p,q){const [a,b]=q.map((x,i)=>2n*(BigInt(x)-BigInt(p[i]))),c=q.reduce((s,x)=>s+BigInt(x)**2n,0n)-p.reduce((s,x)=>s+BigInt(x)**2n,0n);return canonical(a,b,c);}
const key=L=>L.join(","),val=(L,p)=>sub(add(mul(Q(L[0]),p[0]),mul(Q(L[1]),p[1])),Q(L[2]));
function dist(p,x){return norm(minus(p.map(z=>Q(z)),x));}
function candidates(G,v){return [v,...G[v]];}
function walk(P,G,x,signs=null){let v=0,A=[0];
 for(let k=0;k<P.length;k++){let best=v,dd=dist(P[v],x);
  for(const j of G[v]){let d=dist(P[j],x);
   let c=cmp(d,dd);if(signs){let L=line(P[best],P[j]),sg=signs.get(key(L));
    // A positive canonical side favors j iff oriented best->j has same sign.
    const raw=P[j].map((p,i)=>p-P[best][i]),orient=raw[0]>0||(!raw[0]&&raw[1]>0)?1:-1;
    assert(sg!==0&&sg!==undefined,'non chamber sign');assert(c===-orient*sg,'pair sign vs distance');
    c=-orient*sg;
   }
   if(c<0){best=j;dd=d;}
  }
  if(best===v)return A;A.push(best);v=best;
 }throw Error("nonterminating strict descent");
}
function label(a,b){let k=0;while(k<Math.min(a.length,b.length)&&a[k]===b[k])k++;
 if(k===a.length&&k===b.length)return null;
 const v=a[k-1];let reunion=null;
 for(let i=k;i<a.length&&!reunion;i++){const j=b.indexOf(a[i],k);if(j>=0)reunion=[a[i],i,j];}
 return {v,reunion,term:[a.at(-1),b.at(-1)]};
}
function navigable(P,G){let cnt=0;for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j){
 let x=P[j].map(z=>Q(z)),d=dist(P[i],x);assert(G[i].some(k=>cmp(dist(P[k],x),d)<0),'not strictly navigable');cnt++;
}return cnt;}
function fragments(P,G){const lines=new Map();
 for(let i=0;i<P.length;i++){let A=candidates(G,i);for(let j=0;j<A.length;j++)for(let k=j+1;k<A.length;k++){const L=line(P[A[j]],P[A[k]]);lines.set(key(L),L);}}
 const LL=[...lines.values()],F=[];
 for(const L of LL){let [a,b,c]=L,n=[Q(a),Q(b)],e=[Q(-b),Q(a)],o=scale(n,div(Q(c),norm(n))),T=[];
  for(const U of LL)if(key(U)!==key(L)){const du=add(mul(Q(U[0]),e[0]),mul(Q(U[1]),e[1]));if(!eq(du,Z))T.push(div(sub(Z,val(U,o)),du));else assert(!eq(val(U,o),Z),'coincident lines');}
  T.sort(cmp);T=T.filter((x,i)=>!i||!eq(x,T[i-1]));
  for(let j=0;j<=T.length;j++){const lo=j?T[j-1]:null,hi=j<T.length?T[j]:null;let t=lo?(hi?mul(add(lo,hi),HALF):add(lo,ONE)):(hi?sub(hi,ONE):Z),q=plus(o,scale(e,t)),eta=ONE;
   for(const U of LL)if(key(U)!==key(L)){let v=val(U,q),du=add(mul(Q(U[0]),n[0]),mul(Q(U[1]),n[1]));assert(!eq(v,Z),'fragment on second line');if(!eq(du,Z))eta=minQ(eta,div(abs(v),mul(Q(2),abs(du))));}
   let pp=plus(q,scale(n,eta)),mm=minus(q,scale(n,eta));
   const sp=new Map(LL.map(U=>[key(U),cmp(val(U,pp),Z)])),sm=new Map(LL.map(U=>[key(U),cmp(val(U,mm),Z)]));
   for(const U of LL){const k=key(U);assert(sp.get(k)!==0&&sm.get(k)!==0,'not strict');assert((sp.get(k)!==sm.get(k))===(k===key(L)),'wrong face incidence');}
   let p=walk(P,G,pp,sp),m=walk(P,G,mm,sm);
   assert(JSON.stringify(p)===JSON.stringify(walk(P,G,pp))&&JSON.stringify(m)===JSON.stringify(walk(P,G,mm)),'direct/control walk mismatch');
   F.push({L:key(L),lo:lo&&fmt(lo),hi:hi&&fmt(hi),q:q.map(fmt),p,m,mp:label(m,p),pm:label(p,m)});
  }
 }
 return {lines:LL.length,F};
}
const chain={P:[[-3,4],[0,5],[3,4]],G:[[1],[0,2],[1]]},diamond={P:[[0,-2],[-1,0],[1,0],[0,2]],G:[[1,2],[0,2,3],[0,1,3],[0,1,2]]};
let chains=fragments(chain.P,chain.G),diam=fragments(diamond.P,diamond.G);
let active=chains.F.filter(x=>x.mp);
assert(chains.lines===3&&chains.F.length===6&&active.length===3,'chain face number');
assert(active.filter(x=>x.L==="3,1,0").length===2&&active.filter(x=>x.L==="3,-1,0").length===1,'active rays');
assert(active.every(x=>x.mp.term[0]!==x.mp.term[1]),'chain terminal labels');
let diamRay=diam.F.filter(x=>x.L==="1,0,0");
assert(diamRay.some(x=>x.mp&&x.mp.reunion&&x.mp.reunion[0]===3&&x.mp.term[0]===3&&x.mp.term[1]===3),'diamond reunion ray');
const sample=(x,y)=>[Q(x,100),Q(y,100)];
assert(JSON.stringify(walk(diamond.P,diamond.G,sample(-1,100)))==="[0,1,3]"&&JSON.stringify(walk(diamond.P,diamond.G,sample(1,100)))==="[0,2,3]",'diamond terminal rejoin');
assert(JSON.stringify(walk(diamond.P,diamond.G,sample(-1,50)))==="[0,1]"&&JSON.stringify(walk(diamond.P,diamond.G,sample(1,50)))==="[0,2]",'diamond terminal split');
assert(JSON.stringify(walk(diamond.P,diamond.G,sample(-1,-100)))==="[0]"&&JSON.stringify(walk(diamond.P,diamond.G,sample(1,-100)))==="[0]",'diamond inactive face');
// n1=(3,1)/sqrt(10), n2=(3,-1)/sqrt(10), w2/w1=1/2.
// M/w1 = [[27/20,3/20],[3/20,3/20]], least axis (-t,1),
// t=3/(12+sqrt153), so 1/9<t<1/8. Use only integer inequalities.
assert(153n>12n**2n&&153n<15n**2n,'sqrt bracket');
assert(cmp(Q(441,4),mul(Q(4,25),Q(650)))>0,'trace least axis normalized flux > 2/5');
const upper=add(Q(3,10),mul(Q(7,5),Q(1,100)));
assert(eq(upper,Q(157,500))&&cmp(upper,Q(2,5))<0,'better PD normalized flux upper');
let seed=20261229;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const bankInventory=[];let totals={banks:0,nav:0,lines:0,fragments:0,active:0,reunions:0,termChanges:0};
function addBank(P,G){bankInventory.push({P,G});const F=fragments(P,G);totals.banks++;totals.nav+=navigable(P,G);totals.lines+=F.lines;totals.fragments+=F.F.length;for(const x of F.F)if(x.mp){totals.active++;if(x.mp.reunion)totals.reunions++;if(x.mp.term[0]!==x.mp.term[1])totals.termChanges++;}}
addBank(chain.P,chain.G);addBank(diamond.P,diamond.G);
for(let b=0;b<38;b++){let n=3+b%5,P=[];while(P.length<n){let p=[Number(rnd()%29)-14,Number(rnd()%29)-14];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p);}
 let G=P.map((_,i)=>P.map((_,j)=>j).filter(j=>i!==j)),edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let e=edges.length-1;e>0;e--){let j=rnd()%(e+1);[edges[e],edges[j]]=[edges[j],edges[e]];}
 // Remove genuine undirected edges only when every target stays strictly navigable.
 for(const [i,j] of edges){G[i]=G[i].filter(k=>k!==j);G[j]=G[j].filter(k=>k!==i);let ok=true;
 for(let a=0;a<n;a++)for(let t=0;t<n;t++)if(a!==t){let x=P[t].map(z=>Q(z)),d=dist(P[a],x);if(!G[a].some(k=>cmp(dist(P[k],x),d)<0))ok=false;}
 if(!ok){G[i].push(j);G[j].push(i);}}
 addBank(P,G);
}

function comparisonPlanes(P,G){let map=new Map();for(let i=0;i<P.length;i++){let A=candidates(G,i);for(let j=0;j<A.length;j++)for(let k=j+1;k<A.length;k++){let L=line(P[A[j]],P[A[k]]);map.set(key(L),L);}}return [...map.values()];}
function boundaryWalk(P,G,q,dir){let v=0,path=[0];for(let k=0;k<P.length;k++){let best=v;let db=dist(P[v],q),gb=sub(Z,mul(Q(2),dot(P[v].map(x=>Q(x)),dir)));
 for(const j of G[v]){let dj=dist(P[j],q),gj=sub(Z,mul(Q(2),dot(P[j].map(x=>Q(x)),dir))),c=cmp(dj,db);
 if(c===0){c=cmp(gj,gb);assert(c!==0,'higher-order unresolved tie');}
 if(c<0){best=j;db=dj;gb=gj;}}
 if(best===v)return path;path.push(best);v=best;}throw Error('nonterminating lexicographic path');
}
const mv=(A,x)=>A.map(row=>dot(row,x)),trans=A=>A[0].map((_,j)=>A.map(row=>row[j])),mm=(A,B)=>{let C=trans(B);return A.map(row=>C.map(col=>dot(row,col)));};
const outer=(x,y)=>x.map(a=>y.map(b=>mul(a,b))),matSub=(A,B)=>A.map((r,i)=>r.map((a,j)=>sub(a,B[i][j]))),matScale=(A,c)=>A.map(r=>scale(r,c));
const I=[[ONE,Z],[Z,ONE]];
function matEq(A,B){return A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j])));}
let projected=0,activeDraws=0,rejoinDraws=0,terminalDraws=0,projections=0;
for(const {P,G} of bankInventory){const LL=comparisonPlanes(P,G);for(let j=0;j<25;j++){
 let good=false;
 for(let tries=0;tries<100&&!good;tries++){
  const L=LL[rnd()%LL.length],n=[Q(L[0]),Q(L[1])],b=Q(L[2]),A=Array.from({length:2},()=>Array.from({length:2},()=>Q(Number(rnd()%11)-5))),S=mm(A,trans(A));S[0][0]=add(S[0][0],ONE);S[1][1]=add(S[1][1],ONE);
  let v=mv(S,n),k=dot(n,v);assert(cmp(k,Z)>0,'covariance positivity');let U=matSub(I,matScale(outer(v,n),div(ONE,k)));
  assert(mv(trans(U),n).every(x=>eq(x,Z)),'plane residual must be normal-null');
  assert(mv(U,v).every(x=>eq(x,Z)),'Gaussian normal independence covariance');
  assert(matEq(mm(mm(U,S),trans(U)),matSub(S,matScale(outer(v,v),div(ONE,k)))),'conditional covariance');
  projections++;
  let x=[Q(Number(rnd()%1001)-500,17),Q(Number(rnd()%1001)-500,13)],q=plus(x,scale(v,div(sub(b,dot(n,x)),k)));
  assert(eq(val(L,q),Z),'conditioned point off line');
  if(LL.some(H=>key(H)!==key(L)&&eq(val(H,q),Z)))continue;
  good=true;
  let eta=ONE;for(const H of LL)if(key(H)!==key(L)){let z=add(mul(Q(H[0]),n[0]),mul(Q(H[1]),n[1]));if(!eq(z,Z))eta=minQ(eta,div(abs(val(H,q)),mul(Q(2),abs(z))));}
  let p=boundaryWalk(P,G,q,n),m=boundaryWalk(P,G,q,scale(n,Q(-1)));
  let pp=walk(P,G,plus(q,scale(n,eta))),mp=walk(P,G,minus(q,scale(n,eta)));
  assert(JSON.stringify(p)===JSON.stringify(pp)&&JSON.stringify(m)===JSON.stringify(mp),'lexicographic-oracle mismatch');
  const l=label(m,p);projected++;if(l){activeDraws++;if(l.reunion)rejoinDraws++;if(l.term[0]!==l.term[1])terminalDraws++;}
 }
 assert(good,'failed to pick rational generic conditional surface point');
}}
function cross(a,b){return [sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];}
function unit(d){let a=Q(Number(rnd()%17)-8,7);if(d===2){let den=add(ONE,sq(a));return [div(mul(Q(2),a),den),div(sub(ONE,sq(a)),den)];}let b=Q(Number(rnd()%17)-8,7),r=add(sq(a),sq(b)),den=add(r,ONE);return [div(mul(Q(2),a),den),div(mul(Q(2),b),den),div(sub(ONE,r),den)];}
function value(N,W,u){let k=norm(u);assert(cmp(k,Z)>0,'zero direction');let h=N.reduce((s,n,i)=>add(s,mul(Q(W[i]),abs(dot(n,u)))),Z);return div(sq(h),k);}
let axisBanks=0,candidateAxes=0,gridDirections=0;
for(let d=2;d<=3;d++)for(let t=0;t<24;t++){
 let N=Array.from({length:4+t%5},()=>unit(d)),W=N.map(()=>1+rnd()%7);
 assert(N.every(n=>eq(norm(n),ONE)),'bad rational sphere normal');
 let candidatesAxis=[];
 if(d===2)candidatesAxis=N.map(n=>[sub(Z,n[1]),n[0]]);
 else for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){let v=cross(N[i],N[j]);if(cmp(norm(v),Z)>0)candidatesAxis.push(v);}
 assert(candidatesAxis.length>0,'span control');
 let best=candidatesAxis.map(u=>value(N,W,u)).reduce(minQ);
 axisBanks++;candidateAxes+=candidatesAxis.length;
 let grid=Array(d).fill(Q(-3));
 function rec(i){if(i===d){if(cmp(norm(grid),Z)>0){gridDirections++;assert(cmp(value(N,W,grid),best)>=0,'grid direction beat candidate minimum');}return;}for(let x=-3;x<=3;x++){grid[i]=Q(x);rec(i+1);}}
 rec(0);
}
const chainAccepted=chains.F.filter(x=>x.mp),n1Count=chainAccepted.filter(x=>x.L==="3,1,0").length,n2Count=chainAccepted.filter(x=>x.L==="3,-1,0").length;
assert(eq(Q(chainAccepted.length,chains.F.length),HALF)&&eq(Q(n1Count,chainAccepted.length),Q(2,3))&&eq(Q(n2Count,chainAccepted.length),Q(1,3)),'exact chain acceptance law');
assert(eq(mul(Q(1,3),Q(3,5)),Q(1,5)),'rank-1 normalized optimum');
const result2={banks:bankInventory.length,projections,projected,activeDraws,rejoinDraws,terminalDraws,axisBanks,candidateAxes,gridDirections,chain:{rawAcceptance:"1/2",acceptedN1:"2/3",acceptedN2:"1/3",normalizedRank1Min:"1/5"}};
if(typeof console!=="undefined")console.log(JSON.stringify(result2));
if(typeof returnResult==="function")returnResult(result2);
