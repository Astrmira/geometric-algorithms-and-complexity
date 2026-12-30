// Fixed abstract GF(3) additive menu controls, no raw inventory.
// Node >=18; exact integer values mod 3.
"use strict";
const mod=x=>((x%3)+3)%3;
const z=d=>Array(d).fill(0);
const add=(a,b)=>a.map((x,j)=>mod(x+b[j]));
const sub=(a,b)=>a.map((x,j)=>mod(x-b[j]));
const neg=a=>a.map(x=>mod(-x));
const key=a=>a.join("");
const rk=vs=>basis(vs).length;
function basis(vs){
 const b=[];
 for(const v of vs){let u=v.slice();
  for(const w of b){const p=w.findIndex(x=>x!==0),c=u[p]; if(c)u=sub(u,w.map(x=>mod(c*x)));}
  const p=u.findIndex(x=>x!==0); if(p<0)continue;
  if(u[p]===2)u=u.map(x=>mod(2*x));
  // Existing rows remain echelon, insert in pivot order.
  b.push(u);b.sort((a,c)=>a.findIndex(x=>x!==0)-c.findIndex(x=>x!==0));
 }
 return b;
}
function hull(vs){if(!vs.length)return null;return {a:vs[0],b:basis(vs.slice(1).map(v=>sub(v,vs[0])))};}
function gen(h){return h?[h.a,...h.b.map(v=>add(h.a,v))]:[];}
function union(hs){return hull(hs.flatMap(gen));}
function sum(hs,d){if(hs.some(x=>!x))return null;return {a:hs.reduce((a,h)=>add(a,h.a),z(d)),b:basis(hs.flatMap(h=>h.b))};}
function contains(h,v){return !!h&&rk([...h.b,sub(v,h.a)])===h.b.length;}
function negHull(h){return h&&{a:neg(h.a),b:h.b};}
function idim(a,b){if(!a||!b)return -1;
 const s=sum([a,negHull(b)],a.a.length);if(!contains(s,z(a.a.length)))return -1;
 return a.b.length+b.b.length-rk([...a.b,...b.b]);}
function path(g,initial=null){
 const n=g.length,d=g[0][0].length;
 let live=g.map(a=>a.map(()=>true));
 let edge=initial||g.slice(0,-1).map((a,i)=>a.map(()=>g[i+1].map(()=>true)));
 function pass(){
  const L=[],R=[];
  for(let i=0;i<n;i++)L[i]=g[i].map((v,s)=>!live[i][s]?null:sum([hull([v]),...(i?[union(L[i-1].filter((h,t)=>edge[i-1][t][s]))]:[])],d));
  for(let i=n-1;i>=0;i--)R[i]=g[i].map((v,s)=>!live[i][s]?null:sum([hull([v]),...(i<n-1?[union(R[i+1].filter((h,t)=>edge[i][s][t]))]:[])],d));
  return {L,R};
 }
 const init=pass();let dels=0, rounds=0;
 while(true){
  const {L,R}=pass();let change=0;
  const kill=[];
  for(let i=0;i<n;i++)for(let s=0;s<g[i].length;s++)if(live[i][s]&&!contains(sum([L[i][s],R[i][s],hull([neg(g[i][s])])],d),z(d)))kill.push([i,s]);
  const cut=[];
  for(let i=0;i<n-1;i++)for(let s=0;s<g[i].length;s++)for(let t=0;t<g[i+1].length;t++)if(live[i][s]&&live[i+1][t]&&edge[i][s][t]&&!contains(sum([L[i][s],R[i+1][t]],d),z(d)))cut.push([i,s,t]);
  for(const [i,s] of kill){live[i][s]=false;change++;}
  for(const [i,s,t] of cut){if(edge[i][s][t]){edge[i][s][t]=false;change++;}}
  if(!change)break;dels+=change;rounds++;
 }
 const {L,R}=pass();
 const H=union(L[n-1]);
 let width=-1,rawWidth=-1;
 for(let i=0;i<n-1;i++)for(let s=0;s<g[i].length;s++)for(let t=0;t<g[i+1].length;t++){
  rawWidth=Math.max(rawWidth,idim(init.L[i][s],negHull(init.R[i+1][t])));
  if(live[i][s]&&live[i+1][t]&&edge[i][s][t])width=Math.max(width,idim(L[i][s],negHull(R[i+1][t])));
 }
 // Exact side-sum tables indexed local state; filter by union of
 // allowed adjacent-state opposite hulls. Each merged entry is an actual sum.
 let D=[],maxEntries=0;
 for(let i=0;i<n;i++){
  const next=g[i].map(()=>new Map());
  for(let s=0;s<g[i].length;s++)if(live[i][s]){
   const vals=i?D.flatMap((m,t)=>edge[i-1][t][s]?[...m.values()]:[]):[[z(d),1]];
   for(const [v,c] of vals){const u=add(v,g[i][s]);
    if(i===n-1?!u.every(x=>x===0):!R[i+1].some((h,t)=>live[i+1][t]&&edge[i][s][t]&&contains(h,neg(u))))continue;
    const k=key(u),old=next[s].get(k);next[s].set(k,[u,c+(old?old[1]:0)]);
   }
  }
  D=next;maxEntries=Math.max(maxEntries,D.reduce((s,m)=>s+m.size,0));
 }
 const count=D.reduce((a,m)=>a+([...m.values()].reduce((b,[v,c])=>b+c,0)),0);
 let brute=0,all=0;
 function rec(i,v){if(i===n){all++;if(v.every(x=>x===0))brute++;return;}for(const u of g[i])rec(i+1,add(v,u));}
 rec(0,z(d));
 if(count!==brute)throw Error("count mismatch "+JSON.stringify({count,brute}));
 return {n,d,globalHullRank:H?H.b.length:-1,globalContainsZero:contains(H,z(d)),rawWidth,width,deletedStatesOrPairs:dels,rounds,maxEntries,count,brute,all};
}
const out=[];
for(let m=1;m<=4;m++){
 const g=Array.from({length:4*m},(_,i)=>{
  const e=z(m);e[Math.floor(i/4)]=1;return [e,neg(e)];
 });
 const r=path(g);if(r.count!==6**m||r.rawWidth!==1||r.width!==1||r.globalHullRank!==m||r.deletedStatesOrPairs!==0)throw Error("four-label block");
 out.push({control:"independent_four_label_exact2",m,...r});
}
for(const m of [3,5]){
 const g=Array.from({length:m},(_,i)=>{const e=z(m-1);if(i<m-1)e[i]=1;if(i>0)e[i-1]=2;return [z(m-1),e];});
 const r=path(g);if(r.count!==2||r.deletedStatesOrPairs!==2*(m-1)||r.width!==0)throw Error("chain equality");
 out.push({control:"edge_prune_chain",m,...r});
}
// q3-q1-q2=0; q4-q1+q2=0. Every two sign labels
// extend over GF3, but no all-nonzero global assignment.
const bad=[[2,2],[2,1],[1,0],[0,1]].map(v=>[v,neg(v)]);
const r=path(bad);if(r.count!==0||r.deletedStatesOrPairs!==0||!r.globalContainsZero)throw Error("propagation boundary");
out.push({control:"projective_GF3_four_line_no_boolean",...r});
console.log(JSON.stringify(out,null,2));
