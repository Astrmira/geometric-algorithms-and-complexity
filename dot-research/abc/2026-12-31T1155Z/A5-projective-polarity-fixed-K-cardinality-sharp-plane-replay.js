/* Prime-order projective polarity, cloned absolute points, exact weighted shared-site stock.
   Every operation in the replay is integer arithmetic except no floating quantities are used. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")};
function mod(x,q){return (x%q+q)%q}
function key(x){return x.join(",")}
function points(q){let a=[];for(let y=0;y<q;y++)for(let z=0;z<q;z++)a.push([1,y,z]);for(let z=0;z<q;z++)a.push([0,1,z]);a.push([0,0,1]);return a}
function bilinear(u,v,q){return mod(q===2?u[0]*v[0]+u[1]*v[1]+u[2]*v[2]:u[0]*v[2]+u[2]*v[0]-2*u[1]*v[1],q)}
function diagBareiss(A){let n=A.length,B=A.map(r=>r.map(BigInt)),last=1n,pivots=0;for(let k=0;k<n;k++){let p=B[k][k];assert(p>0n,"nonpositive leading minor");pivots++;if(k===n-1)break;for(let i=k+1;i<n;i++)for(let j=i;j<n;j++){let x=p*B[i][j]-B[i][k]*B[k][j];assert(x%last===0n,"nonexact");B[i][j]=x/last;B[j][i]=B[i][j]}last=p}return pivots}
function run(q){let Q=points(q),v=Q.length;
assert(v===q*q+q+1&&new Set(Q.map(key)).size===v);
let P=Q.map(u=>Q.map(w=>bilinear(u,w,q)===0?1:0));
for(let i=0;i<v;i++)assert(P[i].reduce((s,x)=>s+x,0)===q+1);
let baseComparisons=0,baseSquares=0;for(let i=0;i<v;i++)for(let j=i;j<v;j++){assert(P[i][j]===P[j][i]);baseComparisons++;let z=0;for(let k=0;k<v;k++)z+=P[i][k]*P[k][j];assert(z===(i===j?q+1:1),"P squared");baseSquares++}
let abs=Q.map((_,i)=>i).filter(i=>P[i][i]===1);assert(abs.length===q+1);
for(let i of abs)for(let j of abs) if(i!==j)assert(!P[i][j],"absolute distinct edge");
let labels=[],copies=Q.map((_,i)=>{let a=[labels.length];labels.push(i);if(P[i][i]){a.push(labels.length);labels.push(i)}return a}),N=labels.length;
assert(N===q*q+2*q+2);
let M=Array.from({length:N},()=>Array(N).fill(0));for(let k=0;k<abs.length;k++){let i=copies[abs[k]][0],j=copies[abs[(k+1)%abs.length]][1];assert(i!==j&&!P[labels[i]][labels[j]]&&!M[i][j]);M[i][j]=M[j][i]=1}
let A=labels.map((p,i)=>labels.map((r,j)=>i===j?0:P[p][r]+M[i][j])),weights=labels.map(p=>P[p][p]?1:2);
assert(weights.reduce((s,x)=>s+x,0)===2*v);
let wchecks=0;for(let i=0;i<N;i++){assert(M[i].reduce((s,x)=>s+x,0)===(P[labels[i]][labels[i]]?1:0));let z=0;for(let j=0;j<N;j++){assert((A[i][j]===0||A[i][j]===1)&&A[i][j]===A[j][i]);z+=A[i][j]*weights[j]}assert(z===2*(q+1));wchecks++}
let miss=A.map(r=>r.reduce((s,x,i)=>x?s|(1n<<BigInt(i)):s,0n)),pairs=0;for(let i=0;i<N;i++)for(let j=i;j<N;j++){assert((miss[i]&miss[j])!==0n,"pair common miss");pairs++}
let triple0=q===2?[[1,0,0],[0,1,0],[0,0,1]]:[[0,1,0],[1,0,1],[1,0,q-1]],triple=triple0.map(p=>{let i=Q.findIndex(w=>key(w)===key(p));assert(i>=0&&!P[i][i]);return copies[i][0]});
assert((miss[triple[0]]&miss[triple[1]]&miss[triple[2]])===0n,"triple common miss");
let ceilRoot=1;while(ceilRoot*ceilRoot<q)ceilRoot++;let den=8*(2*ceilRoot+1),G=A.map((r,i)=>r.map((x,j)=>i===j?den:den/2+(x?-1:1)));
let gramChecks=0,centerChecks=0;for(let i=0;i<N;i++)for(let j=i;j<N;j++){assert(G[i][j]>0&&2*G[i][j]!==den);if(i!==j)assert((2*G[i][j]<den)===!!A[i][j]&&G[i][j]<den);gramChecks++;
// Multiply G = c0 J + diag(1/2-eps+tPpp) - t(D(P-delta J)D^T + M) by den*v.
let rhs=(den/2+1)*v-2*(q+1)+(i===j?(den/2-1+2*P[labels[i]][labels[i]])*v:0)-2*(P[labels[i]][labels[j]]*v-(q+1))-2*M[i][j]*v;
assert(rhs===G[i][j]*v,"centered identity");centerChecks++}
assert((den/2+1)*v-2*(q+1)>0&&den/2-1>2*(2*ceilRoot+1),"positive spectral lower");
let pivots=q<=7?diagBareiss(G):0;
return {q,v,N,absolute:abs.length,baseComparisons,baseSquares,wchecks,pairs,gramChecks,centerChecks,pivots,den,triple,triplePoints:triple0,W:[v,q*q],gap:[3*q*q,v],delta:[q+1,v]}
}
let R=[2,3,5,7,11,13,17].map(run);
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("PolarityK3Results",R);text(R)}
