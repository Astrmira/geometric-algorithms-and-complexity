'use strict';
function assert(x,msg){if(!x)throw Error(msg);}
let result={total:0,metricPairs:0,metricTriangles:0,coverageChecks:0,noUniversal:0,oddNoUniversal:0,permutationCases:0,oddAbstractCycle:null};
for(let n=2;n<=5;n++){
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 let A=Array.from({length:n},()=>Array(n).fill(false));
 function check(){result.total++;
  const lo=2*(n+1),hi=4*(n+1),D=Array.from({length:n+1},()=>Array(n+1).fill(0)),R=Array.from({length:n},(_,i)=>lo+2*(i+1));
  for(let i=0;i<n;i++)D[n][i]=D[i][n]=R[i];
  for(const [i,j] of pairs){D[i][j]=D[j][i]=A[i][j]&&A[j][i]?hi:A[i][j]||A[j][i]?(R[i]+R[j])/2:lo;result.metricPairs++;}
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++){assert(D[i][k]<=D[i][j]+D[j][k],'nonmetric');result.metricTriangles++;}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert((D[i][j]>=R[j])===A[i][j],'wrong realized missing matrix');if(i!==j)assert(D[i][j]!==R[j],'comparison tie');result.coverageChecks++;}
  let out=A.map(row=>row.reduce((s,b)=>s+(b?1:0),0));if(out.some(k=>!k))return;result.noUniversal++;let inc=Array.from({length:n},(_,j)=>A.reduce((s,row)=>s+(row[j]?1:0),0));
  if(n%2){result.oddNoUniversal++;assert(inc.some(k=>k>=2),'odd no-universal missing row obstruction');}
  if(inc.every(k=>k<=1)){result.permutationCases++;assert(n%2===0&&out.every(k=>k===1)&&inc.every(k=>k===1),'not matching permutation');for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i][j])assert(A[j][i],'one-way perm cycle');}
 }
 function rec(k){if(k===pairs.length){check();return;}const [i,j]=pairs[k];A[i][j]=A[j][i]=false;rec(k+1);A[j][i]=true;rec(k+1);A[i][j]=true;rec(k+1);A[j][i]=A[i][j]=false;}
 rec(0);
}
// Arbitrary reflexive directed matrix (not a metric): complement one-way N=3 cycle.
// Each row/col has two 1 entries: primal and dual 1/2 certify W=3/2.
const A=[[true,false,true],[true,true,false],[false,true,true]];
assert(A.every(x=>x.filter(Boolean).length===2),'row count');
for(let j=0;j<3;j++)assert(A.filter(x=>x[j]).length===2,'col count');
assert(Array.from({length:3},(_,t)=>A[0][t]||A[1][t]).every(Boolean),'pair not cover');
assert(!A.some(row=>row.every(Boolean)),'universal cycle');
result.oddAbstractCycle={N:3,K:2,W:"3/2",gap:"4/3",metric:false};
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof returnResult==="function")returnResult(result);
