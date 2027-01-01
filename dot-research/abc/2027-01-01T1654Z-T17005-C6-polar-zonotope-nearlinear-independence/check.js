'use strict';
function assert(x,m='assertion'){if(!x)throw Error(m)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function det(a){if(!a.length)return 1n;if(a.length===1)return a[0][0];let s=0n;for(let j=0;j<a.length;j++)s+=(j%2?-1n:1n)*a[0][j]*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function* choose(n,k,start=0,p=[]){if(!k){yield p;return}for(let i=start;i<=n-k;i++)yield*choose(n,k-1,i+1,[...p,i])}
function primitive(v,orient=false){let g=v.reduce(gcd,0n);if(!g)return null;let x=v.map(a=>a/g);if(orient&&x.find(a=>a)!==abs(x.find(a=>a)))x=x.map(a=>-a);return x}
function signature(v){return v.join(',')}
function rays(g){const d=g[0].length;let r=new Map();for(let I of choose(g.length,d-1)){let M=I.map(i=>g[i]);let a=primitive(Array.from({length:d},(_,j)=>(j%2?-1n:1n)*det(M.map(x=>x.filter((_,k)=>j!==k)))),true);if(a)r.set(signature(a),a)}return Array.from(r.values()).flatMap(x=>[x,x.map(a=>-a)])}
function rankFull(g){return Array.from(choose(g.length,g[0].length)).some(I=>det(I.map(i=>g[i]))!==0n)}
function fan(g){assert(g.length<=16&&rankFull(g));let R=rays(g),mask=R.map(r=>{let p=0,m=0,z=0;g.forEach((h,j)=>{let s=dot(h,r);if(s>0n)p|=1<<j;else if(s<0n)m|=1<<j;else z|=1<<j});return {p,m,z}});let C=[],full=(1<<g.length)-1,queries=0;for(let s=0;s<=full;s++){let cov=0,V=[];for(let i=0;i<R.length;i++){let {p,m}=mask[i];queries++;if(!(p&~s)&&!(m&s)){cov|=p|m;V.push(i)}} if(cov===full){assert(V.length>=g[0].length);C.push(V)}}return {g,R,C,mask,queries}}
function completeFacet(F,S){return F.C.some(I=>I.every(i=>S.has(i)))}
function greedy(F,order,atMost=Infinity){let S=new Set();for(let i of order){S.add(i);if(F.C.some(I=>I.filter(x=>S.has(x)).length>Math.min(I.length-1,atMost)))S.delete(i)}return S}
function incidence(F){return F.R.map((r,i)=>[F.g.filter(h=>dot(h,r)===0n).length,F.C.filter(I=>I.includes(i)).length])}
function canon(F,I){return I.map(i=>signature(F.R[i])).sort().join(';')}
function count(F){let mc=0,ms=0,inc=0;for(let [m,c] of incidence(F)){assert(c<=m*m-m+2 || F.g[0].length===3);mc=Math.max(mc,c);ms=Math.max(ms,m);inc+=m}return {n:F.g.length,rays:F.R.length,chambers:F.C.length,maxMultiplicity:ms,maxChambersPerRay:mc,hyperplaneRayIncidences:inc,chamberVertexSquare:F.C.reduce((s,I)=>s+I.length**2,0),signCompatibilityChecks:F.queries}}
function B(a){return a.map(r=>r.map(BigInt))}
const out={generic:[],richPlane:[],pencil:[]};
for(let n of [4,5,6,7,8,9]){let g=Array.from({length:n},(_,t)=>[1n,BigInt(t),BigInt(t*t),BigInt(t*t*t)]),F=fan(g);assert(F.R.length===2*n*(n-1)*(n-2)/6);let S=greedy(F,F.R.map((_,i)=>i));assert(!completeFacet(F,S));assert(incidence(F).every(([m,c])=>m===3&&c===8));out.generic.push({...count(F),independent:S.size})}
for(let [m,o] of [[6,[[1,2,3,1],[2,1,4,1],[-1,2,-1,1]]],[7,[[1,2,3,1],[2,1,4,1],[-1,2,-1,1],[1,0,2,1]]],[8,[[0,0,0,1],[0,1,1,1],[0,2,2,1],[1,0,1,1],[3,1,0,1]]]]) {
 const P=Array.from({length:m},(_,t)=>[1n,BigInt(t),BigInt(t*t)]),O=B(o),G=[...P.map(x=>[...x,0n]),...O],Q=fan(P),F=fan(G);let ids=new Map(F.R.map((x,i)=>[signature(x),i])),fiber=[],type2=new Set(),collisions=0;
 for(let i=0;i<Q.R.length;i++){let x=Q.R[i],vals=O.map(y=>dot(x,y.slice(0,3))),V=[];if(i%2===0)for(let I of choose(vals.length,2))if(vals[I[0]]===vals[I[1]])collisions++;for(let z of new Set(vals)){let v=primitive([...x,-z]);let j=ids.get(signature(v));assert(j!==undefined,'missing lifted ray');assert(!type2.has(j));type2.add(j);V.push(j)}fiber.push(V)}
 let T=F.R.map((r,i)=>i).filter(i=>{let r=F.R[i];return r.slice(0,3).some(x=>x)&&P.filter(h=>dot(h,r.slice(0,3))===0n).length>=2});assert(T.length===type2.size&&T.every(i=>type2.has(i)));
 assert(collisions<=m*O.length*(O.length-1)/2);let order=Q.R.map((_,i)=>i).sort((a,b)=>fiber[b].length-fiber[a].length||a-b),S0=greedy(Q,order,2),S=new Set([...S0].flatMap(i=>fiber[i]));assert(!completeFacet(F,S));
 out.richPlane.push({...count(F),planeGenerators:m,offGenerators:O.length,quotientRays:Q.R.length,quotientChambers:Q.C.length,quotientCellSquares:Q.C.reduce((s,I)=>s+I.length**2,0),projectionCollisions:collisions,type2Rays:type2.size,selectedQuotientRays:S0.size,independent:S.size})
}
for(let [l,o] of [[5,[[1,0,1,0],[0,1,0,1],[1,1,1,1],[2,3,1,2],[1,2,3,4]]],[4,[[0,0,1,0],[0,0,0,1],[1,0,1,1]]],[6,[[1,0,0,0],[0,0,1,0],[0,1,0,1],[0,2,-1,1]]]]) {
 const L=Array.from({length:l},(_,t)=>[1n,BigInt(t+1),0n,0n]),O=B(o),G=[...L,...O],F=fan(G);let ids=F.R.map((_,i)=>i),B0=ids.filter(i=>L.some(h=>dot(h,F.R[i])===0n)),sel=ids.filter(i=>B0.includes(i)&&L.some((h,j)=>j%2===0&&(l%2===0||j<l-1)&&dot(h,F.R[i])===0n));
 assert(!completeFacet(F,new Set(sel)));let unseen=ids.filter(i=>!B0.includes(i));let avoid=F.C.filter(I=>I.every(i=>unseen.includes(i))),fullRank=rankFull(O);if(fullRank){let F2=fan(O),C2=new Set(F2.C.map(I=>canon(F2,I)));for(let I of avoid)assert(C2.has(canon(F,I)),'lost safe chamber');assert(unseen.every(i=>F2.R.some(r=>signature(r)===signature(F.R[i]))))}else{assert(unseen.length<=2);assert(!avoid.length)}
 out.pencil.push({...count(F),pencil:l,offFullRank:fullRank,peeledRays:B0.length,unseenRays:unseen.length,retainedChambers:avoid.length,independent:sel.length})
}
console.log(JSON.stringify(out,null,2));
