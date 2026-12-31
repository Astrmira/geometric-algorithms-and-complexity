'use strict';const ck=x=>{if(!x)throw Error('assert')};
function make(r,off,withLeaves){
 let P=Array.from({length:r},(_,i)=>['u','s'+i+'a','o'+i+'a','s'+i+'b','o'+i+'b','s'+i+'c','v']);
 let A=P[off],B=P[(off+1)%r],a=A[2],b=A[4],c=B[4],d=B[2],F=[],edges=new Set;
 function key(a,b){return a<b?a+'|'+b:b+'|'+a}function ed(a,b){ck(a!==b);let k=key(a,b);ck(!edges.has(k));edges.add(k)}
 for(let p of P)for(let j=1;j<p.length;j++)ed(p[j-1],p[j]);
 for(let i=0;i<r;i++)F.push(P[i].concat(P[(i+1)%r].slice(1,-1).reverse()));
 // Local plane graph: triangle X--b--y--Y--d--X with pendants X--x--a and y--c.
 const M=[['x','X'],['y','Y']],W=[[a,'x'],[b,'X'],[b,'y'],[c,'y'],[d,'X'],[d,'Y']];
 for(let [p,q]of M.concat(W))ed(p,q);
 // The outside walk runs a,b,c,d in this order; use the reverse as the exterior faces' opposite boundary.
 let outside=[a,'x','X',b,'y',c,'y','Y',d,'X','x'].reverse();
 let inner=['X',b,'y','Y',d]; // interior directed cycle opposite the reversed local outside.
 let base=F.splice(off,1)[0],anchors=[a,b,c,d];
 function arc(w,p,q){let i=w.indexOf(p),j=w.indexOf(q),v=[];ck(i>=0&&j>=0&&i!==j);for(let k=i;;k=(k+1)%w.length){v.push(w[k]);if(k===j)break}return v}
 for(let i=0;i<4;i++){let p=anchors[i],q=anchors[(i+1)%4];F.push(arc(base,p,q).concat(arc(outside,q,p).slice(1,-1)))}F.push(inner);
 if(withLeaves){let V=new Set(P.flat());for(let p of V){let f=F.find(f=>f.includes(p)),q='mate_'+p;f.splice(f.indexOf(p)+1,0,q,p);ed(p,q)}}
 let rot=new Map,used=new Set;for(let f of F)for(let i=0;i<f.length;i++){let p=f[(i+f.length-1)%f.length],v=f[i],q=f[(i+1)%f.length];
    ck(edges.has(key(v,q)));ck(!used.has(v+'>'+q));used.add(v+'>'+q);if(!rot.has(v))rot.set(v,new Map);let m=rot.get(v);ck(!m.has(p));m.set(p,q)}
 let expect=2*edges.size;ck(used.size===expect);for(let [v,m]of rot){let p=m.keys().next().value,q=p,s=new Set;do{ck(!s.has(q)&&m.has(q));s.add(q);q=m.get(q)}while(q!==p);ck(s.size===m.size)}
 ck(rot.size-edges.size+F.length===2);
 // Direct all four hidden choices. Distinct old terminal contact traces:
 const S={};for(let v of [a,b,c,d])S[v]=[];
 for(let i=0;i<4;i++){let yes=new Set(M.map((p,j)=>p[(i>>j&1)?0:1]));for(let v of Object.keys(S))if(W.filter(w=>w[0]===v).every(w=>yes.has(w[1])))S[v].push(i)}
 let H=new Set;for(let u of Object.keys(S))for(let v of Object.keys(S))if(u<v&&!S[u].some(z=>S[v].includes(z)))H.add(key(u,v));
 let goal=new Set([[a,b],[c,d],[a,d],[b,d]].map(([u,v])=>key(u,v)));ck(H.size===4&&[...H].every(e=>goal.has(e)));
 // Exact lower via triangle a,b,d; a single paid pair with no old direct wires
 // gives only a bipartite conflict graph among old labels with feasible nonempty terms.
 let tri=[a,b,d];ck(tri.every((v,i)=>tri.every((w,j)=>i===j||H.has(key(v,w)))));
 // Single-pair separate graphs: within-left edge, within-right edge, cross star.
 let separate=[[[a,b]],[[c,d]],[[a,d],[b,d]]];for(let h of separate){
  let left=new Set(h.map(e=>e[0])),right=new Set(h.map(e=>e[1]));ck([...left].every(v=>!right.has(v))&&h.length===left.size*right.size)}
 return {r,off,withLeaves,addedPairs:2,separatePairs:3,darts:expect,V:rot.size,E:edges.size,F:F.length,hiddenRows:4,desiredEdges:H.size};
}
let A=[];for(let r=3;r<=24;r++)for(let i=0;i<r;i++)A.push(make(r,i,false),make(r,i,true));for(let r of [32,64,128])for(let i of [0,Math.floor(r/2),r-1])A.push(make(r,i,true));
console.log(JSON.stringify({stocks:A.length,darts:A.reduce((s,x)=>s+x.darts,0),rows:A.reduce((s,x)=>s+x.hiddenRows,0),max:A.at(-1)}));