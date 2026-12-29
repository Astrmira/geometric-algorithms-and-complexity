"use strict";
function ck(v,m){if(!v)throw Error(m)}
let seed=0x741a8592;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(k){return rng()%k}
let C={stocks:0,queries:0,marked:0,sameDepthMarks:0,nearDepthMarks:0,farDepthMarks:0,macroAssignments:0,macroCoverChecks:0,occurrences:0,occurrenceTests:0,sharedPairs:0,sharedNodes:0,domainChecks:0,privateChecks:0,privateMultipleNodes:0,crossNodeChecks:0,nonrootPrivate:0};
function run(L,bank,K){
 let N=2**L,P=Array.from({length:N},(_,x)=>({x,y:x}));
 let perm=P.map(p=>p.x);for(let i=N-1;i>0;i--){let j=int(i+1),a=perm[i];perm[i]=perm[j];perm[j]=a}for(let p of P)p.y=bank===0?perm[p.x]:bank===1?p.x:(N-1-p.x);C.stocks++;
 function level(k,j){return Math.floor(k/2**(L-j))}
 function separation(x,a){for(let j=1;j<=L;j++)if(level(x,j)!==level(a,j))return j;return Infinity}
 function cuts(shift){let out=[0];let d=shift===0?2*K:K;while(d<L){out.push(d);d+=2*K}out.push(L);return out}
 let grids=[cuts(0),cuts(1)];
 function macro(g,j){for(let k=1;k<g.length;k++)if(j<=g[k])return k;return Infinity}
 function dom(Q,p){return (Q.sx===1?p.x<Q.e:p.x>Q.e)&&(Q.sy===1?p.y<Q.f:p.y>Q.f)}
 function val(Q,p){return Q.a*p.x*p.x+Q.m*N*p.x+Q.b*N*N}
 function hit(Q,p){return dom(Q,p)&&20*N*p.y<val(Q,p)}
 let summaries=[];
 for(let sx of [1,-1])for(let sy of [1,-1]){
   let Q=Array.from({length:95},()=>({sx,sy,e:1+int(N-2),f:1+int(N-2),a:int(7),m:10+int(22),b:int(22)-11}));
   for(let q of Q){C.queries++;q.marked=[];q.Groups=grids.map(()=>[]);
     for(let p of P)if(hit(q,p)){let dx=separation(p.x,q.e),dy=separation(p.y,q.f);ck(Number.isFinite(dx)&&Number.isFinite(dy),'strict excluded endpoint');C.marked++;if(dx===dy)C.sameDepthMarks++;if(Math.abs(dx-dy)<=K)C.nearDepthMarks++;else C.farDepthMarks++;
     let covered=false;for(let i=0;i<grids.length;i++){let g=grids[i],xd=macro(g,dx),yd=macro(g,dy);if(xd!==yd)continue;covered=true;let d=g[xd],prev=g[xd-1],r=level(q.e,d),c=level(q.f,d);
       ck(level(p.x,prev)===level(q.e,prev)&&level(p.y,prev)===level(q.f,prev),'label in actual parent');
       ck(sx===1?level(p.x,d)<r:level(p.x,d)>r,'full x outer child');ck(sy===1?level(p.y,d)<c:level(p.y,d)>c,'full y outer child');
       q.Groups[i].push({p,d,prev,r,c});C.macroAssignments++;
     }
     if(Math.abs(dx-dy)<=K){ck(covered,'two shifted macropartitions cover near depths');C.macroCoverChecks++}
   }}
   // Direct total occurrence count: each label once for each valid endpoint next child
   // that can mark it, not once for each complete endpoint leaf.
   for(let g of grids){let occ=0;for(let p of P)for(let i=1;i<g.length;i++){let d=g[i],prev=g[i-1],fan=2**(d-prev),rx=level(p.x,d)%fan,ry=level(p.y,d)%fan;occ+=(sx===1?fan-1-rx:rx)*(sy===1?fan-1-ry:ry)}C.occurrences+=occ;ck(occ<=N*(g.length-1)*2**(4*K),'occurrence per macro edge');C.occurrenceTests++}
   let maxSw=0,maxNodes=0;
   for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)for(let t=0;t<grids.length;t++){
     let a=Q[i],b=Q[j],g=grids[t],share=0;for(let d of g.slice(1)){if(level(a.e,d)!==level(b.e,d)||level(a.f,d)!==level(b.f,d))break;share=d}
     if(!share)continue;C.sharedPairs++;let M=[];
     for(let [u,v,h] of [[a,b,0],[b,a,1]])for(let z of u.Groups[t])if(z.d<=share){C.sharedNodes++;ck(dom(v,z.p),'shared prefix full outer cell is in both actual domains');C.domainChecks++;if(!hit(v,z.p)){M.push({...z,h});C.privateChecks++;if(z.prev>0)C.nonrootPrivate++}}
     let reverse=sx===-1&&sy===-1;
     M.sort((a,b)=>a.d-b.d||(reverse?b.p.x-a.p.x:a.p.x-b.p.x));
     let sw=0;for(let k=1;k<M.length;k++)sw+=M[k].h!==M[k-1].h;
     ck(sw<=2,'bounded common path private alternation');
     for(let u=0;u<M.length;u++)for(let v=u+1;v<M.length;v++){let a=M[u],b=M[v];if(a.d===b.d)continue;C.crossNodeChecks++;ck(sx===1?a.p.x<b.p.x:a.p.x>b.p.x,'outer vs inner x');ck(sy===1?a.p.y<b.p.y:a.p.y>b.p.y,'outer vs inner y');if(sx!==sy)ck(a.h===b.h,'incomparable cross-node private labels cannot be different types')}
     let nodes=new Set(M.map(z=>z.d)).size;if(nodes>1)C.privateMultipleNodes++;maxSw=Math.max(sw,maxSw);maxNodes=Math.max(nodes,maxNodes)
   }
   summaries.push({sx,sy,maxSw,maxNodes});
 }
 return {N,K,bank,summaries};
}
let controls=[];for(let [L,K] of [[7,1],[9,2],[10,3]])for(let bank=0;bank<3;bank++)controls.push(run(L,bank,K));
ck(C.sameDepthMarks>100&&C.nearDepthMarks>C.sameDepthMarks&&C.farDepthMarks>100&&C.privateMultipleNodes>10&&C.crossNodeChecks>100,'nonvacuous synchronized controls');
let result={checks:C,controls};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;