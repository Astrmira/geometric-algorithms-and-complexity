// Fixed LOGICAL positive cardinal ladder control, no physical compiler/lift.
const names=["P","F","G","J","q","s1","s2","s3","x1","x2","x3","x4","w1","w2","w3","w4"], id=s=>names.indexOf(s);
const s=["q","s1","s2","s3","q"],x=["x1","x2","x3","x4"],w=["w1","w2","w3","w4"];
let rows=[["P","F","G"],["P","G","J"],["P","J","F"]];
for(let i=0;i<4;i++)rows.push([s[i],x[i],w[i]],[s[i+1],"P",w[i]]);
rows=rows.map(r=>r.map(id));if(rows.length!==11||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==11||rows.some(r=>new Set(r).size!==3))throw Error("proper");
const md=(v,p)=>(v%p+p)%p;
function rank(A,p){A=A.map(r=>r.slice());let k=0,n=A[0]?.length||0;for(let j=0;j<n&&k<A.length;j++){let t=k;while(t<A.length&&!md(A[t][j],p))t++;if(t===A.length)continue;[A[k],A[t]]=[A[t],A[k]];
 let u=1;while(md(u*A[k][j],p)!==1)u++;A[k]=A[k].map(v=>md(v*u,p));for(let i=k+1;i<A.length;i++){const c=A[i][j];if(c)A[i]=A[i].map((v,z)=>md(v-c*A[k][z],p))}k++}return k}
function hullRank(points,p){return points.length?rank(points.slice(1).map(a=>a.map((v,i)=>md(v-points[0][i],p))),p):-1}
const H=[0,1,2,3,8,9,10,11];
function fieldChart(p){const out=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let q=0;q<p;q++){
 const X=[a,b,c,md(4-a-b-c,p)],S=[q],V=[1,0,0,0,q];for(let i=0;i<3;i++)S.push(md(S[i]+X[i]-1,p));
 V.push(...S.slice(1),...X,...X.map((v,i)=>md(1-S[i]-v,p)));
 if(rows.some(r=>md(r.reduce((z,j)=>z+V[j],0),p)!==1))throw Error("row");out.push(V);}
 return out}
const A2=fieldChart(2),A3=fieldChart(3);
function profile(A){return [...new Set(A.map(v=>H.map(i=>v[i]).join(",")))].map(s=>s.split(",").map(Number)).filter(v=>v.every(x=>x===0||x===1))}
function saturation(A,p,J){const o=A[0],M=names.map((_,i)=>A.slice(1).map(v=>md(v[i]-o[i],p))),r=rank(J.map(i=>M[i]),p);return names.map((_,i)=>i).filter(i=>rank(J.map(j=>M[j]).concat([M[i]]),p)===r)}
for(const [A,p] of [[A2,2],[A3,3]])if(saturation(A,p,[8,9,10]).join()!=H.join())throw Error("wrong H");
const M2=profile(A2),M3=profile(A3),M=M2.filter(v=>M3.some(w=>v.join()===w.join()));
if(M2.length!==8||M3.length!==5||M.length!==1||M[0].slice(4).join()!=="1,1,1,1")throw Error("menus");
if(hullRank(M2,2)!==3||hullRank(M3,3)!==3||hullRank(M,2)!==0||hullRank(M,3)!==0)throw Error("hull");
const B2=A2.filter(v=>H.map(i=>v[i]).join()===M[0].join()),B3=A3.filter(v=>H.map(i=>v[i]).join()===M[0].join());
if(hullRank(A2,2)!==4||hullRank(A3,3)!==4||hullRank(B2,2)!==1||hullRank(B3,3)!==1)throw Error("drop");
const exact=A2.filter(v=>rows.every(r=>r.reduce((z,i)=>z+v[i],0)===1));
if(exact.length!==1||exact[0].slice(8,12).join()!=="1,1,1,1")throw Error("true");
console.log(JSON.stringify({logicalRows:rows.length,logicalLabels:names.length,H:H.map(i=>names[i]),d:[4,4],sizes:[A2.length,A3.length],fieldRowChecks:11*(A2.length+A3.length),menuSizes:[M2.length,M3.length,M.length],menuHullRanks:[3,3,0],conditionalDims:[1,1],canonicalExact:exact.length}));
// Verified output:
// {"logicalRows":11,"logicalLabels":16,"H":["P","F","G","J","x1","x2","x3","x4"],"d":[4,4],"sizes":[16,81],"fieldRowChecks":1067,"menuSizes":[8,5,1],"menuHullRanks":[3,3,0],"conditionalDims":[1,1],"canonicalExact":1}
