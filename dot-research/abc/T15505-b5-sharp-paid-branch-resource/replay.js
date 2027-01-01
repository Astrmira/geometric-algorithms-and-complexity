
"use strict";
const assert=(x,m)=>{if(!x)throw new Error(m)};
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)%n}}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function build(k,mode,extra,seed){
 let R=rng(seed),old=[],hid=[],vs=[],E=[],rot=[],blocks=[],exception=-1,deleted=null;
 function v(o){let z=vs.length;vs.push(o);rot.push([]);(o?old:hid).push(z);return z}
 function edge(a,b,sa,sb){assert(a!==b,"loop");let id=E.length;E.push({a,b,sa,sb});return id}
 function block(h,mode,signs){
  let k=h.length, o=Array.from({length:k},()=>v(true)),p=[],es=[],sb=new Map();
  if(mode==="A") {old.pop();vs.pop();rot.pop();o.pop()} // last old was not used
  for(let i=0;i<k;i++){p.push(h[i]);if(i<o.length)p.push(o[i]);}
  const seen=new Map();
  function add(a,b){
   let z=key(a,b);if(seen.has(z))return seen.get(z);
   let sa=vs[a]?0:signs[h.indexOf(a)], sb=vs[b]?0:signs[h.indexOf(b)];
   if((mode==="B"||mode==="C")&&key(a,b)===key(h[0],o[0])){
    if(a===h[0])sa^=1;else sb^=1;
   }
   const id=edge(a,b,sa,sb);seen.set(z,id);es.push(id);return id
  }
  for(let i=0;i<p.length;i++)add(p[i],p[(i+1)%p.length]);
  for(let i=0;i<k;i++)if(!(mode==="B"&&i===0))add(h[i],h[(i+1)%k]);
  assert(k!==2||mode==="E"||mode==="A","k=2 odd mode");
  if(k>3){
   const f=(mode==="B"||mode==="C")?0:R(k);
   for(let i=2;i<k-1;i++)add(h[f],h[(f+i)%k])
  }
  if(mode==="B"){
   // h0-h1 cannot be part of perimeter since o0 retained.
   assert(!seen.has(key(h[0],h[1])),"removed diagonal reappeared");
  }
  if(mode==="C") deleted=seen.get(key(h[1],o[0]));
  let sz=p.length;
  for(let i=0;i<sz;i++){
   let a=p[i], ids=es.filter(j=>E[j].a===a||E[j].b===a);
   ids.sort((u,v)=>{let b=j=>E[j].a===a?E[j].b:E[j].a;return (p.indexOf(b(u))-i+sz)%sz-(p.indexOf(b(v))-i+sz)%sz});
   rot[a].push(ids)
  }
  blocks.push({p,es});
 }
 if(k===1){
  assert(mode==="E"&&extra===0,"star case");
  let a=v(false);
  for(let s=0;s<2;s++)for(let j=0;j<1+R(5);j++){
   let b=v(true),i=edge(a,b,s,0);rot[a].push(i);rot[b].push(i)
  }
  return {vs,E,rot,old,hid,mode,deleted}
 }
 let h=Array.from({length:k},()=>v(false));
 if(mode==="B"||mode==="C")exception=h[0];
 block(h,mode,Array(k).fill(0));
 for(let i=0;i<extra;i++){
  let eligible=hid.filter(x=>x!==exception), a=eligible[R(eligible.length)],k=2+R(5),hs=[a,...Array.from({length:k-1},()=>v(false))];
  block(hs,"E",[R(2),...Array(k-1).fill(0)]);
 }
 // Attach private old leaf when one sign missing; occasionally more leaves to either side.
 const sgn=(i,a)=>E[i].a===a?E[i].sa:E[i].sb;
 for(let a of hid){
  let ss=new Set(rot[a].flat().map(i=>sgn(i,a)));
  for(let s of [0,1])if(!ss.has(s)){
   let b=v(true),e=edge(a,b,s,0);rot[a].push([e]);rot[b].push([e]);blocks.push({p:[a,b],es:[e]});
  }
  if(a!==exception&&R(3)===0){
   let b=v(true),e=edge(a,b,R(2),0);rot[a].push([e]);rot[b].push([e]);blocks.push({p:[a,b],es:[e]})
  }
 }
 const flat=rot.map((wedges,a)=>{
  if(a===exception){assert(wedges.length===1,"extra at exceptional");return wedges[0]}
  let sorted=wedges.slice().sort((x,y)=>sgn(x[0],a)-sgn(y[0],a));
  assert(sorted.every(w=>w.every(i=>sgn(i,a)===sgn(w[0],a))),"mixed normal wedge");
  return sorted.flat()
 });
 return {vs,E,rot:flat,old,hid,mode,deleted}
}
function faces(V,E,rot,active=null){
 let seen=new Set(),out=[];
 for(let id=0;id<E.length;id++)if(!active||active.has(id))for(let s=0;s<2;s++){
  const first=2*id+s;if(seen.has(first))continue;
  let d=first,ds=[],vv=[],par=0;
  do{
   assert(!seen.has(d),"face repeat");seen.add(d);ds.push(d);
   let e=E[d>>1],a=d%2?e.b:e.a,b=d%2?e.a:e.b;
   vv.push(a);par^=e.volt??0;
   let r=rot[b],i=r.indexOf(d^1);assert(i>=0,"missing dart");
   d=r[(i+r.length-1)%r.length];
  }while(d!==first)
  out.push({ds,vv,par})
 }
 assert(seen.size===2*(active?active.size:E.length),"dart coverage");
 return out;
}
function control(G,remove=null){
 let {vs,old,hid}=G,E=G.E.map(e=>({...e,volt:1^e.sa^e.sb})),active=new Set(E.map((_,i)=>i).filter(i=>i!==remove));
 let rot=G.rot.map((r,a)=>r.filter(i=>active.has(i)).map(i=>2*i+(E[i].a===a?0:1)));
 const ff=faces(vs.length,E,rot,active),F=ff.slice().sort((a,b)=>b.ds.length-a.ds.length)[0],inside=ff.filter(x=>x!==F);
 assert(ff.length===active.size-vs.length+2,"raw Euler");
 assert(F.vv.filter(v=>vs[v]).length===old.length&&new Set(F.vv.filter(v=>vs[v])).size===old.length,"old boundary coverage");
 let slack=F.ds.length-2*old.length,b=inside.filter(f=>f.par).length,dig=0,quad=0,even=0;
 for(let f of inside){
  let df=0;
  for(let j=0;j<f.ds.length;j++){
   let a=f.vv[j],p=E[f.ds[(j+f.ds.length-1)%f.ds.length]>>1],q=E[f.ds[j]>>1],
      ps=p.a===a?p.sa:p.sb,qs=q.a===a?q.sa:q.sb;
   if(ps===qs)df++;
  }
  assert((df%2)===f.par&&df!==1,"face defect");
  slack+=f.ds.length-(f.par?3:2);
  if(f.ds.length===2)dig++;
  if(f.ds.length===4)quad++;
  if(!f.par)even++;
 }
 assert(slack===2*hid.length-2-b,"resource identity");
 // Expand matching poles, rotations independently.
 let phys=[],mate=[],P=vs.map((o,a)=>{let p=phys.length;phys.push({old:o,raw:a});mate.push(-1);if(o)return [p,p];
  phys.push({old:false,raw:a});mate.push(p);mate[p]=p+1;return [p,p+1]});
 let PE=[],PR=phys.map(()=>[]),cmp=phys.map(()=>[]),em=new Map(),match=new Map();
 function put(a,b,isM){let i=PE.length;PE.push({a,b,isM});if(!isM){cmp[a].push(b);cmp[b].push(a)}return i}
 for(let i of active){let e=E[i],a=P[e.a][e.sa],b=P[e.b][e.sb],j=put(a,b,false);em.set(i,j)}
 for(let a of hid)match.set(a,put(P[a][0],P[a][1],true));
 const dart=(j,p)=>2*j+(PE[j].a===p?0:1);
 for(let a=0;a<vs.length;a++){
  let ids=G.rot[a].filter(i=>active.has(i));
  if(vs[a]){PR[P[a][0]]=ids.map(i=>dart(em.get(i),P[a][0]));continue}
  const sgn=i=>E[i].a===a?E[i].sa:E[i].sb;
  assert(ids.filter((x,i)=>sgn(x)!==sgn(ids[(i+1)%ids.length])).length===2,"two sign runs");
  let start=ids.findIndex((x,i)=>sgn(x)===0&&sgn(ids[(i+ids.length-1)%ids.length])===1);
  ids=ids.slice(start).concat(ids.slice(0,start));
  for(let s of [0,1]){let p=P[a][s];PR[p]=[dart(match.get(a),p),...ids.filter(i=>sgn(i)===s).map(i=>dart(em.get(i),p))]}
 }
 let pf=faces(phys.length,PE,PR),outer=pf.slice().sort((a,b)=>b.vv.filter(v=>phys[v].old).length-a.vv.filter(v=>phys[v].old).length)[0];
 assert(pf.length===PE.length-phys.length+2,"physical Euler");
 const ord=F.vv.filter(v=>vs[v]),po=outer.vv.filter(v=>phys[v].old).map(v=>phys[v].raw);
 assert(ord.length===po.length&&ord.every((x,i)=>x===po[(po.indexOf(ord[0])+i)%po.length]),"physical old order");
 let H=old.map(()=>[]),paths=0,productive=new Set();
 // Actual alternating comparisons and matching-edge traversal. Old endpoints stop.
 for(let i=0;i<old.length;i++){
  let r=P[old[i]][0],Q=[r],seen=new Set([r]),reach=new Set();
  for(let j=0;j<Q.length;j++)for(let v of cmp[Q[j]]){
   if(phys[v].old){assert(v!==r,"self");reach.add(phys[v].raw);continue}
   let w=mate[v];productive.add(w);
   if(!seen.has(w)){seen.add(w);Q.push(w)}
  }
  H[i]=[...reach].sort((a,b)=>a-b);paths+=reach.size;
 }
 assert(productive.size===2*hid.length,"productive banks");
 for(let i=0;i<old.length;i++)for(let j=0;j<old.length;j++)assert(H[i].includes(old[j])===H[j].includes(old[i]),"mate symmetric");
 let reach=new Set([old[0]]),Q=[old[0]];
 for(let i=0;i<Q.length;i++)for(let x of H[old.indexOf(Q[i])])if(!reach.has(x)){reach.add(x);Q.push(x)}
 assert(reach.size===old.length,"connected old graph");
 // Independent O(n^3) polygon dissection DP for o(H), using four states parity/exterior.
 let n=ord.length,M=ord.map(a=>new Set(H[old.indexOf(a)])),dp=Array.from({length:n},()=>Array(n));
 for(let d=2;d<n;d++)for(let i=0;i+d<n;i++){
  let j=i+d,z=Array(4).fill(-1e9);
  for(let k=i+1;k<j;k++){
   function child(a,b){
    if(b===a+1)return [[M[a].has(ord[b])?0:2,0]];
    let out=[];
    for(let s=0;s<4;s++)if(dp[a][b][s]>-1e8)
     out.push(M[a].has(ord[b])?[0,dp[a][b][s]+(s===1?1:0)]:[s,dp[a][b][s]]);
    return out
   }
   for(let [a,x] of child(i,k))for(let [c,y] of child(k,j)){
    let s=(1^(a&1)^(c&1))|((a|c)&2);z[s]=Math.max(z[s],x+y)
   }
  }dp[i][j]=z;
 }
 let ob=n===2?0:Math.max(...dp[0][n-1].map((v,s)=>v+(s===1&&M[0].has(ord[n-1])?1:0)));
 assert(ob===b,"independent odd-face DP");
 return {n,t:hid.length,b,slack,dig,quad,even,outer:F.ds.length,rawEdges:active.size,physicalEdges:PE.length,demands:paths/2,H,ord}
}
function run(mode="default"){
 let X=[],R=rng(0x31415926),stats={stocks:0,banks:0,old:0,demands:0,odd:0,rawEdges:0,physicalEdges:0,evenEquality:0,oddA:0,oddB:0,oddC:0,removedC:0};
 function add(k,m,e,seed){
  const G=build(k,m,e,seed),r=control(G);
  assert(r.slack===(m==="E"?0:1)&&r.dig===0,"equality type");
  assert(r.b===2*r.t-2-(m==="E"?0:1),"sharp price");
  assert(r.quad===(m==="B"?1:0)&&r.even===(m==="C"?1:0),"face class");
  if(m==="C"){
   let q=control(G,G.deleted);
   assert(q.slack===1&&q.even===0&&JSON.stringify(q.H)===JSON.stringify(r.H),"redundant even triangle");
   stats.removedC++
  }
  stats.stocks++;stats.banks+=r.t;stats.old+=r.n;stats.demands+=r.demands;stats.odd+=r.b;stats.rawEdges+=r.rawEdges;stats.physicalEdges+=r.physicalEdges;
  stats[m==="E"?"evenEquality":"odd"+m]++;
  if(X.length<8||k===20&&e===0)X.push({k,m,e,...r});
 }
 const max=mode==="small"?7:20;
 for(let i=0;i<8;i++)add(1,"E",0,123+i);
 for(let k=2;k<=max;k++)for(let m of ["E","A",...(k>=3?["B","C"]:[])])add(k,m,0,1+k*100+m.charCodeAt(0));
 for(let i=0;i<(mode==="small"?20:180);i++){
  let k=3+R(6),m=["E","A","B","C"][R(4)],e=1+R(5);add(k,m,e,1+R(1e8))
 }
 return {mode,stats,examples:X};
}
if(require.main===module)console.log(JSON.stringify(run(process.argv[2]||"default")));
module.exports={run,build,control};
