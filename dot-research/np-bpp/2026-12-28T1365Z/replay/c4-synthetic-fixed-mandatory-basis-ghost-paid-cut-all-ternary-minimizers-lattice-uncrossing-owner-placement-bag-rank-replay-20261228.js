// Exact finite represented-subspace controls; no physical B2 data.
'use strict';
const assert=require('node:assert/strict');
const rank = vs=>{const B=[]; for(let x0 of vs){let x=x0; while(x){const j=31-Math.clz32(x);if(B[j])x^=B[j];else{B[j]=x;break;}}}return B.filter(Boolean).length};
const sub=(a,b)=>(a&b)===a;
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
const fixtures=[
 {d:4,a:3,E:[[1,2],[1,4],[2,8],[4,8],[3,12],[5]],p:[5,2,1,5,1,3],T:[[0,1],[2,3]]},
 {d:5,a:2,E:[[1,3],[2,4],[8,16],[5,10],[11,17],[4],[6,24]],p:[2,0,4,1,3,5,2],T:[[0,[1,2]],[3,4]]},
 {d:3,a:5,E:[[],[1],[2],[4],[3,5],[6],[7]],p:[0,4,4,4,1,1,3],T:[0,[1,2]]}
];
const out=[];
for(const F of fixtures){
 const {d,a,E,p,T}=F,m=E.length,M=(1<<d)-1,basis=Array.from({length:d},(_,i)=>1<<i),cuts=[];
 let evals=0,subChecks=0,nestedChecks=0,disjChecks=0,compChecks=0,extremalChecks=0;
 for(let S=0;S<=M;S++){
  let best=Infinity,lo=null,hi=null,count=0;
  for(let id=0;id<3**m;id++){
   let j=id,L=basis.filter(x=>S&x),R=basis.filter(x=>!(S&x)),u=[],cost=0;
   for(let i=0;i<m;i++){let t=j%3;j=(j-t)/3;u.push(t);if(t===0)R.push(...E[i]);else if(t===2)L.push(...E[i]);else cost+=p[i];}
   const val=a*(rank(L)+rank(R)-d)+cost;evals++;
   if(val<best){best=val;lo=u.slice();hi=u.slice();count=1;}
   else if(val===best){count++;lo=lo.map((v,i)=>Math.min(v,u[i]));hi=hi.map((v,i)=>Math.max(v,u[i]));}
  }
  const score=u=>{let L=basis.filter(x=>S&x),R=basis.filter(x=>!(S&x)),cost=0;u.forEach((t,i)=>{if(t===0)R.push(...E[i]);else if(t===2)L.push(...E[i]);else cost+=p[i]});return a*(rank(L)+rank(R)-d)+cost};
  assert.equal(score(lo),best);assert.equal(score(hi),best);extremalChecks+=2;
  cuts.push({best,lo,hi,count});
 }
 assert.equal(cuts[0].best,0);
 for(let S=0;S<=M;S++){
  assert.equal(cuts[S].best,cuts[M^S].best);assert.deepEqual(cuts[S].lo,cuts[M^S].hi.map(x=>2-x));compChecks++;
  for(let U=0;U<=M;U++){
   assert(cuts[S].best+cuts[U].best>=cuts[S&U].best+cuts[S|U].best);subChecks++;
   if(sub(S,U)){assert(cuts[S].lo.every((x,i)=>x<=cuts[U].lo[i]));nestedChecks++}
   if(!(S&U)){assert(cuts[S].lo.every((x,i)=>x+cuts[U].lo[i]<=2));disjChecks++}
  }
 }
 const nodes=[];const build=(t,parent)=>{const v=nodes.length;nodes.push({i:v,parent,kids:[],leaf:null,S:0,rows:[]});
 if(typeof t==='number'){nodes[v].leaf=t;nodes[v].S=1<<t;}else{nodes[v].kids=t.map(x=>build(x,v));nodes[v].S=nodes[v].kids.reduce((s,i)=>s|nodes[i].S,0)}return v};
 const root=build(T,-1),paid=new Set();
 for(const v of nodes)if(v.parent>=0)cuts[v.S].lo.forEach((x,i)=>{if(x===1)paid.add(i)});
 for(let i=0;i<m;i++)if(!paid.has(i)){
  let v=root;while(true){const kids=nodes[v].kids.filter(k=>cuts[nodes[k].S].lo[i]===2);assert(kids.length<=1);if(!kids.length)break;v=kids[0]}nodes[v].rows.push(i);
  for(const u of nodes)if(u.parent>=0){let x=v;while(x>=0&&x!==u.i)x=nodes[x].parent;assert.equal(cuts[u.S].lo[i],x===u.i?2:0)}
 }
 let width=0,maxLocal=0,maxBag=0;const edgeW=new Map(),subtreeRows=v=>{const r=[...nodes[v].rows];for(const k of nodes[v].kids)r.push(...subtreeRows(k));return r};
 function spanList(vs){return Array.from({length:1<<d},(_,i)=>i).filter(x=>rank([...vs,x])===rank(vs));}
 const kept=Array.from({length:m},(_,i)=>i).filter(i=>!paid.has(i));
 for(const v of nodes)if(v.parent>=0){const I=subtreeRows(v.i),L=[...basis.filter(x=>v.S&x),...I.flatMap(i=>E[i])],R=[...basis.filter(x=>!(v.S&x)),...kept.filter(i=>!I.includes(i)).flatMap(i=>E[i])],w=rank(L)+rank(R)-d;
 const W=spanList(L).filter(x=>rank([...R,x])===rank(R));assert.equal(rank(W),w);assert(a*w<=cuts[v.S].best);edgeW.set(v.i,W);width=Math.max(width,w);}
 for(const v of nodes){const W=[...v.kids.flatMap(k=>edgeW.get(k)),...(v.parent>=0?edgeW.get(v.i):[]),...(v.leaf===null?[]:[1<<v.leaf])],Mi=v.rows.flatMap(i=>E[i]);
 assert.equal(rank([...W,...Mi]),rank(W));maxLocal=Math.max(maxLocal,rank(Mi));maxBag=Math.max(maxBag,rank(W));assert(rank(W)<=3*width+1)}
 const terminalWidth=Math.max(...nodes.filter(v=>v.parent>=0).map(v=>cuts[v.S].best));
 out.push({d,m,a,evals,subChecks,nestedChecks,disjChecks,compChecks,extremalChecks,terminalWidth,paid:[...paid].sort((a,b)=>a-b),paidCost:[...paid].reduce((s,i)=>s+p[i],0),width,maxLocal,maxBag,placements:nodes.flatMap(v=>v.rows.map(i=>[i,v.i]))});
}
console.log(JSON.stringify({controls:out}));
