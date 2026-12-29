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


const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),sq=x=>mul(x,x);
const margin=(y,u)=>sub(mul(Q(2),dot(y,u)),dot(u,u));
const one=Q(1),zero=Q(0);

function physicalBound(){
 // For rational alpha values strictly above sqrt(3/7), the squared
 // upper bound in the common-cover test at tau=2s is <=0.
 let rows=[];
 for(let j=655;j<=1000;j++){
  const a=Q(j,1000),s=div(a,Q(2)),tau=mul(Q(2),s);
  assert(cmp(sq(a),Q(3,7))>0,'strict threshold');
  const D=sub(mul(Q(4),mul(sub(one,sq(s)),sub(one,sq(tau)))),sq(add(one,mul(Q(2),mul(s,tau)))));
  assert(eq(D,sub(Q(3),mul(Q(7),sq(a)))),'polynomial identity');
  assert(cmp(D,zero)<0,'common witness impossible');rows.push(a.join('/'));
 }
 assert(eq(sub(Q(3),mul(Q(7),Q(3,7))),zero),'irrational endpoint exact');
 return rows;
}
function abstractInventory(){
 // Independently enumerate rational barycentric partitions and all cover masks
 // which pass the strict 2/3 mass bound. If every pair is present, at most one
 // triple is eligible. Verify the exact dual bound for every allowed mask.
 let banks=0,pairLegal=0,triple=0,dual=0,m3PairLegal=0,m3=0;
 for(let n=3;n<=32;n++){
  for(let a=1;a<n;a++)for(let b=1;b<n-a;b++){
   let c=n-a-b;
   m3++;
   if(3*(a+b)<2*n&&3*(a+c)<2*n&&3*(b+c)<2*n)m3PairLegal++;
   for(let k=1;k<c;k++){
    let L=[a,b,k,c-k];banks++;
    const eligible=[];
    for(let mask=1;mask<16;mask++){
     let w=0;
     for(let i=0;i<4;i++)if(mask&(1<<i))w+=L[i];
     if(3*w<2*n)eligible.push(mask);
    }
    let allPairs=true;
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!eligible.includes((1<<i)|(1<<j)))allPairs=false;
    if(!allPairs)continue;
    pairLegal++;
    const triples=eligible.filter(m=>[7,11,13,14].includes(m));assert(triples.length<=1,'unique triple');
    triple+=triples.length;
    const dualWeight=triples.length?Array.from({length:4},(_,i)=>triples[0]&(1<<i)?Q(1,3):Q(2,3)):Array(4).fill(HALF);
    assert(eq(dualWeight.reduce(add,zero),triples.length?Q(5,3):Q(2)),'dual objective');
    for(let m of eligible){let w=dualWeight.reduce((s,x,i)=>m&(1<<i)?add(s,x):s,zero);assert(cmp(w,one)<=0,'dual feasibility');dual++;}
   }
  }
 }
 assert(m3PairLegal===0,'no m3 full pair table under strict 2/3');
 return {banks,pairLegal,triple,dual,m3,m3PairLegal};
}
function triangleBound(){
 const F=x=>sub(add(sub(mul(sq(x),x),mul(Q(3),sq(x))),mul(Q(9),x)),Q(3));
 const lo=Q(1,3),hi=Q(3,8);
 assert(cmp(F(lo),zero)<0&&cmp(F(hi),zero)>0,'polynomial root bracket');
 let rows=[];
 for(let j=375;j<=428;j++){
  const x=Q(j,1000),z=div(x,Q(4)),lhs=mul(z,sq(add(Q(3),mul(Q(4),z)))),rhs=mul(Q(3),mul(sub(one,z),sq(sub(one,mul(Q(4),z)))));
  assert(eq(sub(lhs,rhs),F(x)),'lower bary threshold algebra');
  assert(cmp(lhs,rhs)>0,'strict lower bary radius');rows.push(x.join('/'));
 }
 let inventoryBanks=0,checkedPairBounds=0;
 // Check rational direction triangles via stereographic unit directions.
 // For every balanced triangle, compute rational lambda from determinants
 // and verify the chord identity that drives the separation bound.
 let directions=[];
 for(let n=-8;n<=8;n++)if(n!==0){
  const t=Q(n,4),den=add(one,sq(t));
  directions.push([div(sub(one,sq(t)),den),div(mul(Q(2),t),den)]);
 }
 directions.push([one,zero],[Q(-1),zero]);
 const det=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));
 for(let i=0;i<directions.length;i++)for(let j=i+1;j<directions.length;j++)for(let k=j+1;k<directions.length;k++){
  const d=[directions[i],directions[j],directions[k]],u=[det(d[1],d[2]),det(d[2],d[0]),det(d[0],d[1])];
  if(!(u.every(x=>cmp(x,zero)>0)||u.every(x=>cmp(x,zero)<0)))continue;
  const sum=u.reduce(add,zero),L=u.map(x=>div(x,sum));inventoryBanks++;
  assert(L.every(x=>cmp(x,zero)>0&&cmp(x,HALF)<0),'true triangle bary');
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
   const c=3-a-b,difference=d[a].map((x,h)=>sub(x,d[b][h])),chord2=dot(difference,difference);
   const lhs=mul(mul(L[a],L[b]),chord2),rhs=sub(one,mul(Q(2),L[c]));
   assert(eq(lhs,rhs),'balanced chord identity');
   assert(cmp(mul(Q(4),mul(L[a],L[b])),sq(sub(one,L[c])))<=0,'AM-GM bound');checkedPairBounds++;
  }
 }
 return {rows,inventoryBanks,checkedPairBounds};
}
function run(){const radius=physicalBound(),inventory=abstractInventory(),triangle=triangleBound();return {radius,inventory,triangle,stats:{thresholdSigns:radius.length,allRational4Bary:inventory.banks,eligiblePairBanks:inventory.pairLegal,uniqueTripleBanks:inventory.triple,dualChecks:inventory.dual,threeBary:inventory.m3,trianglePolynomial:triangle.rows.length,physicalTriangles:triangle.inventoryBanks,chordChecks:triangle.checkedPairBounds}};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));