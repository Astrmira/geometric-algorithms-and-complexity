
function cubeCircuitBank(){
 let P=Array.from({length:8},(_,i)=>Array.from({length:3},(_,k)=>(i>>k&1)?1n:-1n)),A=P.map(p=>[1n,...p]),rows=[];
 for(let k=2;k<=5;k++)for(let J of C(8,k)){let q=null;for(let I of C(4,k-1)){let v=J.map((_,i)=>BigInt(i%2?-1:1)*determinant(J.filter((_,j)=>j!==i).map(j=>I.map(l=>A[j][l]))));if(v.some(x=>!x))continue;if(![0,1,2,3].every(l=>v.reduce((s,x,i)=>s+x*A[J[i]][l],0n)===0n))continue;if(v[0]<0n)v=v.map(x=>-x);let d=v.reduce(gcd,0n);q=v.map(x=>Number(x/d));break;}if(q){let a=mask(J.filter((_,i)=>q[i]>0)),b=mask(J.filter((_,i)=>q[i]<0));rows.push({J,q,a,b,M:a|b});}}
 let traces=[...C(8,3)].map(J=>({J,m:mask(J),constraints:rows.map((r,i)=>{let b=mask(J)&r.M;return b===r.a?[i,1]:b===r.b?[i,-1]:null;}).filter(x=>x)}));return {rows,traces};}
const sign=(i,k)=>i>>k&1?1:-1;

function cubeFacetSystem(B){
 let facets=[];for(let axis=0;axis<4;axis++)for(let side of [0,1]){if(axis===0&&side===1)continue;let other=[0,1,2,3].filter(x=>x!==axis),labels=Array.from({length:8},(_,j)=>mask(other.filter((_,k)=>j>>k&1))|(side<<axis)),traces=B.B.traces.map(t=>({m:mask(t.J.map(k=>labels[k])),constraints:t.constraints}));facets.push({axis,side,labels,traces});}
 const safe5=[...C(16,5)].map(J=>({m:mask(J),ts:[...C(5,3)].map(K=>mask(K.map(i=>J[i])))}));let targets=new Map;
 for(let [f,F] of facets.entries())for(let t of F.traces){if(!t.constraints.length)continue;if(!targets.has(t.m))targets.set(t.m,[]);targets.get(t.m).push({f,constraints:t.constraints});}
 let base=new Set(B.T);for(let F of facets)for(let t of F.traces)if(!t.constraints.length)base.add(t.m);
 return {facets,targets,base,safe5};}
