// Fixed 9-line projective normal control, no raw generation.
console.log((()=>{
function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
const V=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,1,1],[2,1,1],[1,2,1],[1,1,2],[2,2,1]];
const weight=[1,1,1,0,0,1,1,0,0];let max=0,maxW=0,largest=[],count=0;let planes=new Set();
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let P=V.map((v,k)=>det(V[i],V[j],v)===0?k: -1).filter(k=>k>=0),key=P.join(",");if(planes.has(key))continue;planes.add(key);let w=P.reduce((s,k)=>s+weight[k],0);maxW=Math.max(maxW,w);if(P.length>max){max=P.length;largest=[P.map(i=>i+1)]}else if(P.length===max)largest.push(P.map(i=>i+1))}
const W=V.filter((_,i)=>weight[i]);let minDet=Infinity;for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)for(let k=j+1;k<W.length;k++){let a=Math.abs(det(W[i],W[j],W[k]));minDet=Math.min(minDet,a);count++}
let result={lines:V.length,planes:planes.size,maxDistinct:max,uniformDensity:V.length/max,largest,certificateWeightNumerator:weight,totalNumerator:5,maxPlaneWeightNumerator:maxW,weightedDensity:5/maxW,witnessTripleTests:count,witnessMinAbsDet:minDet};
if(max!==5||maxW!==2||minDet!==1||count!==10)throw Error(JSON.stringify(result));return result;})());
