// Fixed damaged actual K33 grouped signed OR3 source control, no tuning.
// Replaces first A+++ row by -++; detects malformed orientation and repairs valid retained groups.
const n=9;
const trueRows=[];
for(let i=0;i<3;i++){
 const vs=[3*i,3*i+1,3*i+2];
 trueRows.push({id:"A"+i+"+",vs,sg:[1,1,1]},{id:"A"+i+"-",vs,sg:[0,0,0]});
}
for(let j=0;j<3;j++){
 const vs=[j,j+3,j+6],a=[0,1,2].map(i=>+(i!==j));
 trueRows.push({id:"B"+j+"a",vs,sg:a},{id:"B"+j+"t",vs,sg:a.map(x=>1-x)},{id:"B"+j+"z",vs,sg:[0,0,0]});
}
const obs=trueRows.map(r=>({id:r.id,vs:r.vs.slice(),sg:r.sg.slice()}));
obs[0].sg=[0,1,1];
const check=(rows,w)=>rows.filter(r=>!r.vs.some((v,j)=>w[v]===r.sg[j])).map(r=>r.id);
const assert=(b,s)=>{if(!b)throw Error(s)};
const cnt=Array.from({length:n},()=>[0,0]);for(const r of obs)for(let i=0;i<3;i++)cnt[r.vs[i]][r.sg[i]]++;
const valid=cnt.map(([a,b])=>(a===3&&b===2)||(a===2&&b===3));
const flip=cnt.map(([a,b],v)=>+(valid[v]&&b===3));
const rr=obs.map(r=>({id:r.id,vs:r.vs.slice(),sg:r.sg.map((x,i)=>x^flip[r.vs[i]])}));
const groups=new Map();for(const r of rr){let k=r.vs.join(","); if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
let cand=[];for(const [k,rs] of groups){let vs=rs[0].vs;if(!vs.every(v=>valid[v]))continue;let fs=rs.map(r=>r.sg.join(""));
  if(rs.length===2&&new Set(fs).size===2&&fs.includes("111")&&fs.includes("000"))cand.push({k,rs,vs,sh:0});
  else if(rs.length===3&&new Set(fs).size===3&&[0,1,2].every(i=>rs.reduce((a,r)=>a+r.sg[i],0)===1))cand.push({k,rs,vs,sh:1});
}
const occ=Array.from({length:n},()=>[0,0]);for(const g of cand)for(const v of g.vs)occ[v][g.sh]++;
const kept=cand.filter(g=>g.vs.every(v=>occ[v][g.sh]===1));
const keptIDs=new Set(kept.flatMap(g=>g.rs.map(r=>r.id)));
const dropped=obs.filter(r=>!keptIDs.has(r.id)).map(r=>r.id);
const A=kept.filter(g=>g.sh===0),B=kept.filter(g=>g.sh===1),a=A.length,b=B.length,t=a+b+1;
const av=Array.from({length:t},(_,i)=>i<a?A[i].vs.slice():[]), bv=Array.from({length:t},(_,i)=>i<b?B[i].vs.slice():[]);
const ae=Array(n).fill(-1),be=Array(n).fill(-1);
for(let i=0;i<a;i++)for(const v of av[i])ae[v]=i;
for(let j=0;j<b;j++)for(const v of bv[j])be[v]=j;
const add=(shore,offset,v)=>{let i=shore.findIndex((ls,j)=>j>=offset&&ls.length<3);assert(i>=0,"slot");shore[i].push(v);return i};
let next=n;
for(let v=0;v<n;v++){if(ae[v]>=0&&be[v]<0)be[v]=add(bv,b,v);if(be[v]>=0&&ae[v]<0)ae[v]=add(av,a,v)}
for(let i=a;i<t;i++)while(av[i].length<3){let v=next++;av[i].push(v);ae[v]=i;be[v]=add(bv,b,v)}
assert(av.every(x=>x.length===3)&&bv.every(x=>x.length===3),"cubic");
const dummyRows=[];for(let i=a;i<t;i++)for(let sign of [0,1])dummyRows.push({id:"DA"+i+sign,vs:av[i],sg:[sign,sign,sign]});
for(let j=b;j<t;j++)for(let s=0;s<3;s++)dummyRows.push({id:"DB"+j+s,vs:bv[j],sg:[0,1,2].map(i=>+(i===s))});
function matching(left,opts,rightOf,nr){
 const chosen=Array(nr).fill(-1),owner=Array(nr).fill(-1);
 function put(u,seen){for(const e of opts(u)){let v=rightOf(e);if(seen[v])continue;seen[v]=1;if(owner[v]<0||put(owner[v],seen)){owner[v]=u;chosen[v]=e;return true}}return false}
 for(const u of left)assert(put(u,Array(nr).fill(0)),"Hall");
 return chosen.filter(e=>e>=0);
}
const M=matching(Array.from({length:t},(_,i)=>i),i=>av[i],e=>be[e],t),mset=new Set(M);
const w=Array(next).fill(0);M.forEach(e=>w[e]=1);
const bad=[],good=new Map();
for(let j=0;j<b;j++){
 let rs=B[j].rs,sole=rs.find(r=>r.sg.reduce((a,x)=>a+x,0)===1),two=rs.find(r=>r.sg.reduce((a,x)=>a+x,0)===2);
 if(sole&&two){let e=sole.vs[sole.sg.indexOf(1)];if(mset.has(e)){bad.push(j);good.set(j,bv[j].filter(x=>x!==e))}}
}
const extra=matching(bad,j=>good.get(j),e=>ae[e],t);extra.forEach(e=>w[e]=1);
const canonicalRows=kept.flatMap(g=>g.rs).concat(dummyRows);assert(check(canonicalRows,w).length===0,"completed actual all rows");
const ww=w.slice(0,n).map((x,v)=>x^flip[v]);const dobs=check(obs,ww),dtrue=check(trueRows,ww);
assert(dobs.every(id=>dropped.includes(id)),"actual retained");
assert(dropped.length===5&&a===2&&b===2&&t===5,"fixed inventory");
const res={n,actualRows:obs.length,badTrue:1,badObserved:1,signCounts:cnt,invalidRoots:valid.flatMap((v,i)=>v?[]:[i]),keptA:a,keptB:b,
 aEdges:av,bEdges:bv,completedVertices:2*t,completedEdges:3*t,dummyRows:dummyRows.length,retainedRows:keptIDs.size,dropped,M,extra,actualWord:ww,defectsObserved:dobs,defectsTrue:dtrue,completedDefects:check(canonicalRows,w).length};
console.log(JSON.stringify(res));
