"use strict"; // Fano-plane incidence: direct component-merge control.
const rows=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);
function adj(E){const A=Array.from({length:28},()=>[]);for(const [x,y]of E){A[x].push(y);A[y].push(x);}if(A.some(x=>x.length!==3))throw Error("degree");return A;}
function counts(A){let comps=0,seen=new Set();for(let v=0;v<A.length;v++){if(seen.has(v))continue;comps++;let q=[v];seen.add(v);for(let i=0;i<q.length;i++)for(const w of A[q[i]])if(!seen.has(w)){seen.add(w);q.push(w);}}let c4=0;for(let a=0;a<28;a++)for(let b=a+1;b<28;b++){const k=A[a].filter(v=>A[b].includes(v)).length;c4+=k*(k-1)/2;}return {comps,c4:c4/2};}
const E=[];for(let r=0;r<7;r++)for(const a of rows[r])E.push([a,7+r]);const start=E.concat(E.map(([a,r])=>[a+14,r+14]));
if(JSON.stringify(counts(adj(start)))!==JSON.stringify({comps:2,c4:0}))throw Error("initial");
const out=[];for(let i=0;i<E.length;i++){let T=start.map(e=>e.slice());[T[i][1],T[i+E.length][1]]=[T[i+E.length][1],T[i][1]];let z=counts(adj(T));if(z.comps!==1||z.c4!==0)throw Error("merge");out.push({type:i,...z});}
console.log(JSON.stringify(out));