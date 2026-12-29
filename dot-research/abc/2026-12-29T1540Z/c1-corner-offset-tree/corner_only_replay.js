"use strict";
function ck(v,m){if(!v)throw Error(m)}
let seed=0x15a7a37;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(k){return rng()%k}
let C={stocks:0,groups:0,queries:0,pairs:0,orderChecks:0,dominanceChecks:0,fullMarks:0,singlePartialMarks:0,doublePartialMarks:0,commonPrivate:0,exclusiveDomainPrivate:0,partialRuns:0,nontrivialCuts:0};
function run(q,m,bank){
 let n=q*m,Xper=[],Yper=[];
 // Random walks in the weak product order, at least one repeated row and column.
 let chain=[[0,0]],r=0,c=0;
 while(r<q-1||c<q-1){let t=int(3);if(r===q-1)t=1;else if(c===q-1)t=0;if(t!==1)r++;if(t!==0)c++;chain.push([r,c])}
 let cells=new Map(chain.map(([r,c],i)=>[r+'/'+c,i]));
 // Give chain cells real rank-balanced labels, completing a rank permutation by
 // reserving the diagonal for filling. Base diagonal plus near-grid cyclic shift
 // yields chains with several labels per cell rather than abstract cell counts.
 let P=[],diag=Array.from({length:n},(_,i)=>i),perm=[...diag];
 // Split into row-level local swaps without changing global rank populations.
 for(let i=0;i<q-1;i++)if(cells.has(i+'/'+(i+1))&&cells.has((i+1)+'/'+i)===false){
   let a=i*m+int(m),b=(i+1)*m+int(m),z=perm[a];perm[a]=perm[b];perm[b]=z;
 }
 // Use arbitrary disjoint row/column pairs from the chain to make occupied runs.
 let availX=Array.from({length:q},(_,r)=>Array.from({length:m},(_,j)=>r*m+j));
 let availY=Array.from({length:q},(_,r)=>Array.from({length:m},(_,j)=>r*m+j));
 function pop(A){return A.splice(int(A.length),1)[0]}
 for(let [r,c] of chain){let k=Math.min(availX[r].length,availY[c].length,3+int(Math.max(1,Math.floor(m/3))));for(let i=0;i<k;i++)P.push({x:pop(availX[r]),y:pop(availY[c]),r,c,ci:cells.get(r+'/'+c)})}
 let sx=availX.flat(),sy=availY.flat();while(sx.length){let x=pop(sx),y=pop(sy),r=Math.floor(x/m),c=Math.floor(y/m);P.push({x,y,r,c,ci:cells.get(r+'/'+c)??-1})}
 ck(P.length===n&&new Set(P.map(p=>p.x)).size===n&&new Set(P.map(p=>p.y)).size===n,'rank permutations');
 P.sort((a,b)=>a.x-b.x);P.forEach((p,id)=>p.id=id);C.stocks++;
 function cls(l,u,k){let lo=k*m,hi=(k+1)*m-1;return u<lo||l>hi?0:(l<=lo&&u>=hi?2:1)}
 function key(a,b,c,d){return [Array.from({length:q},(_,k)=>cls(a,b,k)),Array.from({length:q},(_,k)=>cls(c,d,k))]}
 function val(Q,p){return Q.a*p.x*p.x+Q.s*n*p.x+Q.b*n*n}
 function trace(Q,p){return p.x>=Q.l&&p.x<=Q.u&&p.y>=Q.c&&p.y<=Q.d&&20*n*p.y<val(Q,p)}
 function domain(Q,p){return p.x>=Q.l&&p.x<=Q.u&&p.y>=Q.c&&p.y<=Q.d}
 let maxSw=0,maxPartial=0,heavyExample=null;
 for(let g=0;g<45;g++){
  let A=int(q-1),B=A+1+int(q-A-1),D=int(q-1),E=D+1+int(q-D-1);
  // Force both endpoints partial, except some complete endpoints.
  let cuts=[int(4)===0,int(4)===0,int(4)===0,int(4)===0];
  let make=()=>({l:A*m+(cuts[0]?0:1+int(m-1)),u:(B+1)*m-1-(cuts[1]?0:1+int(m-1)),c:D*m+(cuts[2]?0:1+int(m-1)),d:(E+1)*m-1-(cuts[3]?0:1+int(m-1)),a:int(8),s:9+int(25),b:int(29)-14});
  let Q=Array.from({length:20},make),K=key(Q[0].l,Q[0].u,Q[0].c,Q[0].d);
  if(!K[0].some(i=>i===2)&&!K[1].some(i=>i===2))continue;
  for(let u of Q)ck(JSON.stringify(key(u.l,u.u,u.c,u.d))===JSON.stringify(K),'same coarse clip key');
  let keep=P.filter(p=>p.ci>=0&&K[0][p.r]>0&&K[1][p.c]>0&&!(K[0][p.r]===1&&K[1][p.c]===1)).sort((a,b)=>a.ci-b.ci||a.y-b.y);
  let runs=[];
  for(let p of keep){let type=K[0][p.r]===1?'R'+p.r:K[1][p.c]===1?'C'+p.c:'F'+p.ci,last=runs.at(-1);if(!last||last.key!==type)runs.push({key:type,ps:[]});runs.at(-1).ps.push(p)}
  ck(new Set(runs.map(r=>r.key)).size===runs.length,'noninterleaving fixed runs after double-partial deletion');
  for(let R of runs){if(R.key[0]==='R')R.ps.sort((a,b)=>a.x-b.x);else R.ps.sort((a,b)=>a.y-b.y)}
  let order=runs.flatMap(R=>R.ps),pos=new Map(order.map((p,i)=>[p.id,i]));
  let par=runs.filter(r=>r.key[0]!=='F');ck(par.length<=4,'at most four surviving partial runs');C.partialRuns+=par.length;
  for(let i=0;i<order.length;i++)for(let j=i+1;j<order.length;j++){let a=order[i],b=order[j];ck(!(a.x>b.x&&a.y>b.y),'dominance extension');C.dominanceChecks++}
  for(let u of Q){u.full=0;u.single=0;u.doub=0;u.mark=[];for(let p of P){if(p.ci<0||!trace(u,p))continue;let k=K[0][p.r],l=K[1][p.c];ck(k>0&&l>0,'hit in intersected blocks');if(k===1&&l===1){u.doub++;continue}u.mark.push(p);if(k===1||l===1)u.single++;else u.full++}C.queries++;C.fullMarks+=u.full;C.singlePartialMarks+=u.single;C.doublePartialMarks+=u.doub;let h=u.full+u.single+u.doub;if(h>10&&u.single>0.4*h&&u.doub<0.1*h)heavyExample={q,m,bank,full:u.full,single:u.single,double:u.doub,depth:h,key:K};}
  C.groups++;
  function sw(a){let n=0;for(let i=1;i<a.length;i++)if(a[i].t!==a[i-1].t)n++;return n}
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
   let a=Q[i],b=Q[j],M=[];
   if(!a.mark.length||!b.mark.length)continue;
   for(let [u,v,t] of [[a,b,0],[b,a,1]])for(let p of u.mark)if(!trace(v,p))M.push({p,t,common:domain(v,p)});
   M.sort((a,b)=>pos.get(a.p.id)-pos.get(b.p.id));
   let inside=M.filter(z=>z.common);ck(sw(inside)<=2,'common-domain private crossings <= quadratic degree');C.commonPrivate+=inside.length;
   for(let z of M){if(!z.common){C.exclusiveDomainPrivate++;let R=runs.find(R=>R.ps.includes(z.p));ck(R&&R.key[0]!=='F','outside-domain private only single-partial runs');}else{let v1=val(a,z.p),v2=val(b,z.p);ck(z.t===0?v1>v2:v2>v1,'actual private sign')}}
   let excBlocks=0;for(let R of par){let last='';for(let p of R.ps){let state=Number(domain(a,p))+2*Number(domain(b,p));if(state!==last){if(state===1||state===2)excBlocks++;last=state;}}}
   ck(sw(M)<=2+2*excBlocks,'at most two new transitions per exclusive domain run');
   C.nontrivialCuts+=excBlocks;C.orderChecks++;C.pairs++;maxSw=Math.max(maxSw,sw(M));maxPartial=Math.max(maxPartial,excBlocks);
  }
 }
 return {q,m,bank,maxSw,maxPartial,heavyExample};
}
let examples=[];for(let q of [7,12,21])for(let b=0;b<3;b++)examples.push(run(q,12,b));
ck(C.fullMarks>100&&C.singlePartialMarks>100&&C.doublePartialMarks>100&&C.exclusiveDomainPrivate>100&&C.commonPrivate>100,'nonvacuous controls');
let result={checks:C,examples};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;