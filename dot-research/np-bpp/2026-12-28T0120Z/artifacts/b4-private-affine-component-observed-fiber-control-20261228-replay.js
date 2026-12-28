const result = (function(){

"use strict";
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
const bit=(x,j)=>(x>>j)&1;
const parity=x=>pop(x)&1;
const range=n=>Array.from({length:n},(_,j)=>j);
let seed=0x9a43c12f;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
const assert=(x,m)=>{if(!x)throw Error(m)};
const uniq=arr=>[...new Set(arr)].sort((a,b)=>a-b);
const span=vs=>{let S=new Set([0]);for(const v of vs)for(const s of [...S])S.add(s^v);return S};
const basis=vs=>{let b=[],S=new Set([0]);for(const v of vs)if(!S.has(v)){b.push(v);for(const s of [...S])S.add(s^v)}return b};
const rank=vs=>basis(vs).length;
const xor=vs=>vs.reduce((a,b)=>a^b,0);
const val=(labs,x)=>xor(labs.filter((_,j)=>bit(x,j)));
const dot=(a,b)=>parity(a&b);
const maskOf=js=>js.reduce((s,j)=>s|(1<<j),0);
const eq=(rows,x)=>rows.every(([a,b])=>dot(a,x)===b);
function rref(rows,n){
 let R=rows.map(x=>x.slice()),piv=[],p=0;
 for(let j=0;j<n;j++){
  let k=R.findIndex((r,i)=>i>=p&&bit(r[0],j));if(k<0)continue;
  [R[k],R[p]]=[R[p],R[k]];
  for(let h=0;h<R.length;h++)if(h!==p&&bit(R[h][0],j)){R[h][0]^=R[p][0];R[h][1]^=R[p][1]}
  piv.push(j);p++;
 }
 assert(!R.slice(p).some(([a,b])=>!a&&b),"consistent inputs");
 return {R:R.slice(0,p),piv};
}
function factor(rows,n){
 const {R,piv}=rref(rows,n),adj=range(n).map(()=>[]);
 for(let k=0;k<R.length;k++)for(let j=0;j<n;j++)if(j!==piv[k]&&bit(R[k][0],j)){
  adj[piv[k]].push(j);adj[j].push(piv[k])
 }
 const todo=new Set(range(n)),C=[];
 while(todo.size){
  let v=todo.values().next().value,Q=[v];todo.delete(v);
  for(let k=0;k<Q.length;k++)for(const u of adj[Q[k]])if(todo.has(u)){todo.delete(u);Q.push(u)}
  const M=maskOf(Q);
  C.push({M,js:Q,rows:R.filter(([a])=>(a&M)!==0),p:piv.filter(j=>bit(M,j)).length})
 }
 assert(C.every(c=>c.rows.every(([a])=>(a&~c.M)===0)),"block rows supported");
 return C
}
function pairHull(F,M){
 const J=range(30).filter(j=>bit(M,j));
 return range(1<<J.length).map(s=>J.reduce((x,j,k)=>x|(bit(s,k)<<j),0)).filter(x=>
  F.some(y=>true)&&J.every(j=>F.some(y=>bit(y,j)===bit(x,j)))&&J.every((j,k)=>J.slice(k+1).every(h=>F.some(y=>bit(y,j)===bit(x,j)&&bit(y,h)===bit(x,h))))
 );
}
function equations2(F,M){
 if(!F.length)return null;const J=range(30).filter(j=>bit(M,j)),E=[];
 for(let k=0;k<J.length;k++)for(let l=k;l<J.length;l++){
  const a=k===l?1<<J[k]:(1<<J[k])|(1<<J[l]),b=dot(a,F[0]);
  if(F.every(y=>dot(a,y)===b))E.push([a,b])
 }
 return E
}
function affineWords(c,n){return range(1<<n).filter(x=>(x&~c.M)===0&&eq(c.rows,x))}
function makeD(n){
 const base=rnd(1<<n),cs=[];
 for(let j=0,J=rnd(7);j<J;j++){
  const u=rnd(n),v=(u+1+rnd(n-1))%n;let a=rnd(2),b=rnd(2);
  if(bit(base,u)!==a&&bit(base,v)!==b)a=bit(base,u);
  cs.push([[u,a],[v,b]])
 }
 const D=range(1<<n).filter(x=>cs.every(c=>c.some(([j,a])=>bit(x,j)===a)));
 return {D,cs,base};
}
let stat={cases:0,blocks:0,cutFactorTests:0,zeroFreeBlocks:0,projectedFiberEmpty:0,projectedFiberExact2CNF:0,projectedFiberNon2CNF:0,activeProjectionPinTests:0,unionWordsChecked:0,allBlocksAbsorbed:0,globalLocalWordsChecked:0,uniformConditionTests:0,conditionFibers:0,strongConditionTrue:0,strongConditionFalse:0};
function inspectBlock(C,n,D,cs){
 const A=affineWords(C,n),touch=maskOf(cs.flatMap(c=>c.map(([j])=>j)))&C.M;
 const active=uniq(A.map(x=>x&touch));
 const live=active.filter(s=>{stat.activeProjectionPinTests++;return D.some(x=>(x&touch)===s)});
 const union=A.filter(x=>live.includes(x&touch));
 const direct=A.filter(x=>D.some(y=>(y&C.M)===x));
 assert(union.join(",")===direct.join(","),"active union exact");
 stat.unionWordsChecked+=A.length;
 if(!direct.length){stat.projectedFiberEmpty++;return {empty:true,eqs:null,bij:false}}
 const E=equations2(direct,C.M),H=D.filter(x=>eq(E,x)),absorbs=H.every(x=>eq(C.rows,x));
 const bij=pairHull(direct,C.M).join(",")===direct.join(",");
 assert(absorbs===bij,"exact pins aliases iff projected fiber 2CNF");
 if(bij)stat.projectedFiberExact2CNF++;else stat.projectedFiberNon2CNF++;
 return {empty:false,eqs:E,bij}
}
function testUniform(C,n,A,readMasks){
 const J=C.js, base=A[0],K=basis(A.map(x=>x^base));
 const read=x=>readMasks.reduce((s,m,j)=>s|(dot(m,x)<<j),0);
 const buckets=new Map();for(const x of A){const s=read(x);if(!buckets.has(s))buckets.set(s,[]);buckets.get(s).push(x)}
 const V=basis(A.filter(x=>read(x)===read(base)).map(x=>x^base));
 const forms=uniq(J.map(j=>V.reduce((s,v,k)=>s|(bit(v,j)<<k),0))).filter(Boolean);
 const criterion=forms.length===V.length;
 let all=true;
 for(const F of buckets.values()){
  stat.conditionFibers++;
  const direct=pairHull(F,C.M).join(",")===F.join(",");
  all&&=direct;
 }
 assert(all===criterion,"uniform affine pin/alias criterion");
 assert(buckets.size===2**rank(K.map(read)),"readout rank count"); // read is homogeneous linear
 stat.uniformConditionTests++;if(all)stat.strongConditionTrue++;else stat.strongConditionFalse++;
}
for(let it=0;it<512;it++){
 const n=2+rnd(4),x0=rnd(1<<n),rows=range(rnd(n+2)).map(()=>{const a=rnd(1<<n);return [a,dot(a,x0)]});
 const A=range(1<<n).filter(x=>eq(rows,x)),C=factor(rows,n),{D,cs}=makeD(n);
 stat.cases++;stat.blocks+=C.length;
 for(const c of C)if(c.p===c.js.length)stat.zeroFreeBlocks++;
 const prod=range(1<<n).filter(x=>C.every(c=>eq(c.rows,x)));
 assert(prod.join(",")===A.join(","),"factor exact");
 for(let s=0;s<(1<<n);s++){
  const t=((1<<n)-1)^s,As=uniq(A.map(x=>x&s)),At=uniq(A.map(x=>x&t));
  const splits=As.length*At.length===A.length;
  const componentContained=C.every(c=>!(c.M&s)||!(c.M&t));
  assert(splits===componentContained,"canonical component minimum bipartition");stat.cutFactorTests++;
 }
 const results=C.map(c=>inspectBlock(c,n,D,cs)),trueF=D.filter(x=>eq(rows,x));
 if(results.some(r=>r.empty))assert(!trueF.length,"empty block implies global local empty");
 else{
  const E=results.flatMap(r=>r.eqs),D2=D.filter(x=>eq(E,x));
  assert(D2.filter(x=>eq(rows,x)).join(",")===trueF.join(","),"safe all local consequences");
  if(results.every(r=>r.bij)){
   assert(D2.join(",")===trueF.join(","),"all block absorption exact");
   stat.allBlocksAbsorbed++;
  }
 }
 stat.globalLocalWordsChecked+=D.length;
 for(const c of C){
  const B=affineWords(c,n);
  for(let s=0;s<(1<<c.js.length);s++){
   const P=c.js.filter((_,j)=>bit(s,j)).map(j=>1<<j);
   testUniform(c,n,B,P);
   if(c.js.length>=2&&P.length<5)testUniform(c,n,B,[...P,(1<<c.js[0])|(1<<c.js[1])]);
  }
 }
}
const strict={connected:[],cross:{},menuPath:[]};
function carrier(h){
 const n=3+2*h,rows=[[7,1]];
 for(let j=0;j<h;j++)rows.push([3|(1<<(3+2*j))|(1<<(4+2*j)),0]);
 const C=factor(rows,n);assert(C.length===1&&C[0].p===h+1,"connected private component");
 return {n,rows,C:C[0]}
}
for(let h=1;h<=6;h++){
 const {n,rows,C}=carrier(h),A=affineWords(C,n);
 assert(A.length===2**(h+2)&&!equations2(A,C.M).length,"no unit/pair private consequence");
 const active=uniq(A.map(x=>x&7));assert(active.length===4,"four active states");
 const F=A.filter(x=>bit(x,0)<=bit(x,1)&&bit(x,1)<=bit(x,2));
 assert(F.length===2**(h+1),"chain fiber count");
 const E=equations2(F,C.M),expected=[[4,1],[3,0],...range(h).map(j=>[(1<<(3+2*j))|(1<<(4+2*j)),0])];
 assert(A.every(x=>eq(expected,x)===(F.includes(x))),"chain pins aliases on L");
 // Test expected pins+aliases imply original affine equations over whole cube algebraically by basis/literal substitution.
 const expectedWords=range(1<<n).filter(x=>eq(expected,x));
 assert(expectedWords.join(",")===F.join(","),"chain full pins alias chart");
 assert(E.length>=h+2,"all implied pins aliases acquired");
 assert(pairHull(A,C.M).length>A.length,"nonbijunctive free carrier");
 testUniform(C,n,A,[4]); // c pin gives uniform aliases.
 strict.connected.push({h,privateRank:h+1,affineNullity:h+2,activeStates:active.length,chainWords:F.length,uniformPinRank:1});
}
{
 const rows=[[7,1],[56,1]],A=range(64).filter(x=>eq(rows,x));
 const Dall=range(64).filter(x=>!((x&7)&&(x&56)));
 const Dallow=range(64).filter(x=>range(3).every(i=>range(3).every(j=>(i===0&&j===0)||!bit(x,i)||!bit(x,3+j))));
 for(const D of [Dall,Dallow])for(const M of [7,56])assert(uniq(D.map(x=>x&M)).length===8,"each projected cube full");
 const f0=A.filter(x=>Dall.includes(x)),f1=A.filter(x=>Dallow.includes(x));
 assert(f0.length===0&&f1.join(",")==="9","cross-block independent fiber failure");
 strict.cross={eachOddFiber:4,allNineCrossConflicts:0,eightCrossConflicts:1,uniqueWord:f1[0]}
}
// Exact projected menu and actual original labels, with component-local affine solutions only.
let menuStats={cases:0,closureNo:0,feasible:0,blocks:0,menus:0,menuStates:0,observedWords:0,globalOriginalWords:0,replacementChecks:0,globalComparisons:0,cutRankChecks:0,strictCompression:0};
function quotient(r){
 const base=r.D[0],g=Array(r.n).fill(-1),rep=[];
 for(let j=0;j<r.n;j++){
  if(r.D.every(x=>bit(x,j)===bit(base,j)))continue;
  let k=rep.findIndex(h=>r.D.every(x=>(bit(x,j)^bit(base,j))===(bit(x,h)^bit(base,h))));
  if(k<0){k=rep.length;rep.push(j)}g[j]=k;
 }
 const d=rep.length,toY=x=>rep.reduce((s,j,k)=>s|((bit(x,j)^bit(base,j))<<k),0),toX=y=>range(r.n).reduce((s,j)=>s|((bit(base,j)^(g[j]<0?0:bit(y,g[j])))<<j),0);
 const labs=range(d).map(k=>xor(r.labs.filter((_,j)=>g[j]===k))),t=val(r.labs,base);
 assert(rank(r.D.map(toY))===d,"quotient affine hull");return {base,g,d,toY,toX,labs,t}
}
function globalWords(P,D){
 const out=[];
 function rec(xs,z){
  if(xs.length===D.length){if(z===P.target&&P.cross.every(c=>c.some(([i,j,b])=>bit(xs[i],j)===b)))out.push(xs.join(","));return}
  for(const x of D[xs.length])rec([...xs,x],z^val(P.R[xs.length].labs,x));
 }rec([],0);return out
}
for(let it=0;it<256;it++){
 const m=2+rnd(2),R=[];
 for(let i=0;i<m;i++){const n=2+rnd(3),d=makeD(n);R.push({n,labs:range(n).map(()=>rnd(32)),...d})}
 const cross=[];for(let i=0;i<m-1;i++)for(let j=0,J=rnd(4);j<J;j++)cross.push([[i,rnd(R[i].n),rnd(2)],[i+1,rnd(R[i+1].n),rnd(2)]]);
 const target=it%2?rnd(32):xor(R.map(r=>val(r.labs,r.base))),P={R,cross,target};
 const Q=R.map(quotient),b=target^xor(Q.map(q=>q.t)),orig=globalWords(P,R.map(r=>r.D));
 menuStats.cases++;menuStats.globalOriginalWords+=orig.length;if(orig.length)menuStats.feasible++;
 let fail=false,menus=[];
 for(let i=0;i<m;i++){
  const q=Q[i],ext=span(Q.flatMap((v,j)=>j===i?[]:v.labs));
  const L=range(1<<q.d).filter(y=>ext.has(b^val(q.labs,y)));
  if(!L.length){fail=true;break}
  const rows=[];for(let a=1;a<(1<<q.d);a++)if(L.every(y=>dot(a,y)===dot(a,L[0])))rows.push([a,dot(a,L[0])]);
  const C=factor(rows,q.d);
  const activeGroups=uniq([...R[i].cs.flatMap(c=>c.map(([j])=>q.g[j])),...cross.flatMap(c=>c.filter(([r])=>r===i).map(([,j])=>q.g[j]))]).filter(j=>j>=0);
  const Amask=maskOf(activeGroups),menu=[];
  for(const c of C){
   const A=affineWords(c,q.d),S=Amask&c.M,seen=new Map();
   const label=y=>val(q.labs,y);
   for(const y of A){const k=(y&S)+":"+label(y);if(!seen.has(k))seen.set(k,y)}
   const V=basis(A.map(y=>label(y)^label(A[0]))),W=span(q.labs);
   assert(V.every(v=>ext.has(v)&&W.has(v)),"block cut rank");
   const actrank=rank(A.map(y=>(y^A[0])&S)),lambda=Math.log2([...W].filter(v=>ext.has(v)).length);
   assert(seen.size<=2**(actrank+lambda),"observed rank upper");
   menuStats.blocks++;menuStats.menus++;menuStats.menuStates+=seen.size;menuStats.observedWords+=A.length;menuStats.cutRankChecks++;
   if(seen.size<A.length)menuStats.strictCompression++;
   menu.push({c,S,seen,label});
  }
  const allY=[];
  function rec(k,y){if(k===menu.length){allY.push(y);return}for(const x of menu[k].seen.values())rec(k+1,y|x)}
  rec(0,0);
  const Dnew=allY.map(q.toX).filter(x=>R[i].D.includes(x));
  menus.push({menu,Dnew});
 }
 if(fail){menuStats.closureNo++;assert(!orig.length,"affine menu false NO");continue}
 const got=globalWords(P,menus.map(m=>m.Dnew));assert(Boolean(got.length)===Boolean(orig.length),"projected menus global feasibility");
 menuStats.globalComparisons++;
 for(const s of orig){
  const xs=s.split(",").map(Number),ys=xs.map((x,i)=>Q[i].toY(x));
  const backs=ys.map((y,i)=>Q[i].toX(menus[i].menu.reduce((v,m)=>v|m.seen.get((y&m.S)+":"+m.label(y&m.c.M)),0)));
  assert(got.includes(backs.join(",")),"actual projected menu replacement");menuStats.replacementChecks++;
 }
}
for(let m=2;m<=4;m++)for(let h=1;h<=3;h++){
 const {n,rows,C}=carrier(h),A=affineWords(C,n),regions=[];
 for(let i=0;i<m;i++){
  const S=(i>0?1:0)|(i<m-1?4:0);
  const D=new Map();for(const y of A){const s=y&S;if(!D.has(s))D.set(s,[]);D.get(s).push(y)}
  assert(D.size===(i===0||i===m-1?2:4),"path observed menu count");
  regions.push(D);
 }
 let full=0,menus=0;
 function rec(i,last,weight){
  if(i===m){full+=weight;menus++;return}
  for(const [s,ys] of regions[i])if(i===0||((bit(last,2)^bit(s,0))===1))rec(i+1,s,weight*ys.length);
 }rec(0,0,1);
 assert(full===2**(m*(h+1)+1)&&menus===2**(m-1),"path actual count");
 strict.menuPath.push({m,h,rawWords:full,menuWords:menus,maxMenu:Math.max(...regions.map(x=>x.size))})
}
return {stat,menuStats,strict};

})();
console.log(JSON.stringify(result,null,2));
