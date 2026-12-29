'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const TP=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const mm=(A,B)=>A.map(row=>TP(B).map(col=>dot(row,col)));
const tr=A=>A.reduce((s,row,i)=>add(s,row[i]),Z);
const sum=A=>A.reduce((s,row)=>add(s,row.reduce((t,x)=>add(t,x),Z)),Z);
const rowSum=A=>A.map(row=>row.reduce((t,x)=>add(t,x),Z));
const eqM=(A,B)=>A.every((row,i)=>row.every((x,j)=>eq(x,B[i][j])));
let seed=391887;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function gramBound(G,H){
 const n=G.length,E=ident(n);if(!H)H=solve(G,E);
 assert(psdRank(G)===n&&eqM(mm(G,H),E),'positive definite exact inverse');
 assert(G.every((row,i)=>eq(row[i],ONE)),'unit Gram');
 const S=sum(H),aa=div(ONE,S),h=div(S,Q(n)),lower=add(h,div(Q((n-1)**2),sub(Q(n),div(ONE,h)))),T=tr(H);
 assert(cmp(aa,Z)>0&&cmp(aa,ONE)<0,'axial projection range');assert(cmp(T,lower)>=0,'exact trace inverse bound');
 const coeff=rowSum(H).map((v,i)=>sub(div(mul(Q(2),v),H[i][i]),ONE)),weighted=div(coeff.reduce((a,b,i)=>add(a,mul(b,H[i][i])),Z),T),
 cap=div(sub(Q(2*n-1),mul(Q(n*n),aa)),add(ONE,mul(Q(n*(n-2)),aa)));
 assert(eq(weighted,sub(div(mul(Q(2),S),T),ONE)),'weighted coefficient identity');
 assert(cmp(weighted,cap)<=0,'weakest own dot bounded by symmetric cone');
 let min=coeff.reduce(minQ);assert(cmp(min,weighted)<=0,'some own margin <= weighted mean');
 const all=coeff.every(c=>cmp(c,Z)>0&&cmp(mul(aa,sq(c)),Q(1,4))>=0);
 if(all)assert(cmp(cap,Z)>0&&cmp(mul(aa,sq(cap)),Q(1,4))>=0,'template root condition');
 return {equality:eq(T,lower),all,aa,cap,min,T,lower,H};
}
function randomBanks(){
 let stats={banks:0,strictTrace:0,traceEqualities:0,templateAll:0,weightIdentities:0,weakestDotBounds:0};
 for(let n=2;n<=12;n++)for(let z=0;z<28;z++){let E=ident(n),G=E.map(row=>row.slice());
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)G[i][j]=G[j][i]=Q(rnd(21)-10,40*n);
  let v=gramBound(G);stats.banks++;if(v.equality)stats.traceEqualities++;else stats.strictTrace++;if(v.all)stats.templateAll++;stats.weightIdentities++;stats.weakestDotBounds++;}
 return stats;
}
function symmetric(){
 let stats={banks:0,traceEqualities:0,exactOwnIdentities:0,rootConditionChecks:0},examples=[];
 for(let n=2;n<=20;n++)for(let i=1;i<=8;i++){
  let a=Q(i,16*n),aa=sq(a),off=div(sub(mul(Q(n),aa),ONE),Q(n-1)),E=ident(n),G=E.map((row,j)=>row.map((x,k)=>j===k?ONE:off)),
   gaxis=mul(Q(n),aa),gperp=div(mul(Q(n),sub(ONE,aa)),Q(n-1)),
   haxis=div(ONE,gaxis),hperp=div(ONE,gperp),delta=div(sub(haxis,hperp),Q(n)),
   H=E.map(row=>row.map(x=>add(mul(x,hperp),delta))),v=gramBound(G,H);
  assert(v.equality&&eq(v.aa,aa)&&eq(v.min,v.cap),'symmetric equality');stats.banks++;stats.traceEqualities++;
  for(let r of [ONE,Q(4,5),Q(9,10)]){let mu=mul(mul(r,a),v.cap),lam=add(mu,mul(r,a));
   assert(eq(lam,div(mul(mul(Q(2),mul(r,a)),rowSum(H)[0]),H[0][0])),'actual own dot reflection formula');
   assert((cmp(mu,HALF)>=0)===(cmp(mul(add(HALF,mul(r,a)),tr(H)),div(mul(Q(2),r),a))<=0),'root inequality equivalent');
   stats.exactOwnIdentities++;stats.rootConditionChecks++;}
  if(i===5)examples.push({n,a:a.join('/'),axialSquared:aa.join('/'),traceInverse:v.T.join('/'),traceLower:v.lower.join('/'),ownDotAtR1:mul(a,v.cap).join('/')});
 }
 return {stats,examples};
}
function run(){return {random:randomBanks(),symmetric:symmetric()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
