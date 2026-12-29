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


function compat(P,qs,e,d){
 for(let p of P){const a=qs.map(q=>abs(sub(q,p))).sort(cmp),lo=sub(mul(sub(ONE,e),a[a.length-1]),d),hi=add(mul(add(ONE,e),a[0]),d);
  if(cmp(lo,hi)>0)return false;}
 return true;
}
function near(P,q,order){const d=P.map(p=>abs(sub(p,q)));let best=order[0];for(let i of order)if(cmp(d[i],d[best])<0)best=i;return best;}
function controls(){
 let banks=0,pairs=0,strictBad=0,bad=0,cross=0,lower=0,zero=0;
 for(let n=2;n<=6;n++)for(let mask=0;mask<(1<<(n-1));mask++){
  const P=[Z];for(let j=0;j<n-1;j++)P.push(add(P[j],Q(mask&(1<<j)?2:1)));
  let orders=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];
  for(let k=1;k<n-1;k++)orders.push([k,...Array.from({length:n},(_,i)=>i).filter(i=>i!==k)]);
  for(let order of orders)for(let j=0;j<=10;j++){
   let e=Q(j,20),d=sub(HALF,e),sides=[];
   for(let i of [0,n-1]){
    let B=[];
    for(let k=0;k<=20;k++){
     let r=Q(k,20),qs=[sub(P[i],r),add(P[i],r)];pairs++;
     if(near(P,qs[0],order)===near(P,qs[1],order))continue;
     let gap=i===0?sub(P[1],P[0]):sub(P[n-1],P[n-2]);
     assert(cmp(mul(Q(2),r),gap)>=0,'bad pair threshold');
     if(cmp(d,Z)>0){assert(!compat(P,qs,e,mul(Q(9,10),d)),'strict subthreshold');strictBad++;}
     else{assert(!compat(P,qs,mul(Q(9,10),e),d),'strict subthreshold');strictBad++;}
     if(compat(P,qs,e,d)){assert(eq(mul(Q(2),r),gap),'boundary midpoint');if(cmp(d,Z)>0)assert(eq(gap,ONE),'mixed boundary needs min gap');B.push(qs);bad++;}
    }
    sides.push(B);
   }
   for(let a of sides[0])for(let b of sides[1]){assert(!compat(P,a.concat(b),e,d),'common transcript both endpoints impossible');cross++;}
   banks++;
  }
 }
 let cases=[];
 for(let j=0;j<=18;j++)for(let k=0;k<=24;k++){
  let e=Q(j,20),d=Q(k,20),sigma=add(e,d);
  if(cmp(sigma,Z)>0){let t=minQ(Q(1,8),div(add(e,mul(Q(2),d)),Q(4)));let Qq=[sub(HALF,t),add(HALF,t)];
   assert(compat([Z,ONE],Qq,e,d),'zero lower');assert(near([Z,ONE],Qq[0],[0,1])!==near([Z,ONE],Qq[1],[0,1]),'zero lower different');zero++;}
  if(cmp(sigma,HALF)<=0)continue;
  let a=mul(HALF,add(HALF,minQ(ONE,sigma))),Qq=[mul(Q(-1),a),a,sub(ONE,a),add(ONE,a)],P=[Z,ONE];
  assert(cmp(a,HALF)>0&&cmp(a,ONE)<0&&compat(P,Qq,e,d),'one lower common transcript');
  assert(Qq.map(q=>near(P,q,[0,1])).join(',')==='0,1,0,1','one lower different unique');assert(eq(abs(Qq[0]),abs(Qq[1]))&&eq(abs(sub(Qq[2],ONE)),abs(sub(Qq[3],ONE))),'same exact distances');
  lower++;cases.push({e:e.join('/'),d:d.join('/'),a:a.join('/')});
 }
 return {stats:{banks,pairs,strictBad,bad,cross,lower,zero},cases};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(controls(),null,2));