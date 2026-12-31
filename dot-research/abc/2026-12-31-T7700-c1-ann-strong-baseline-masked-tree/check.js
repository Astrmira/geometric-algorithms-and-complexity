'use strict';
const M=require('./cell_index.js'),K=require('./projected_bvh.js'),B=BigInt,sg=x=>x<0n?-1:x>0n?1:0;
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),assert=(x,m)=>{if(!x)throw Error(m);};
function aggregate(P,k,cells,queries){
 let n=P.length,all=P.map((_,i)=>i),war={queries:0,k,n,D:P[0].length,cells:cells.length,proofEligible:0,independentExactPrefixChecks:0,thresholdReadIdentities:0,offline:{cellRawIDs:0,cellPrunedIDs:0,dominancePairs:0,cellVertexOccurrences:0,vertexToSiteDistances:0,globalTrees:{},localTrees:{}},online:{fullScanReads:0,cellOnlyReads:0,globalProjected:{reads:0,boxes:0,pops:0},globalRadial:{reads:0,boxes:0,pops:0},localRadial:{reads:0,boxes:0,pops:0},maskedGlobalRadial:{reads:0,boxes:0,pops:0,splitComparisons:0}},distribution:{localFewerThanGlobalRadial:0,same:0,localMore:0,largestReadsSaved:0,localFewerBoxes:0,localMoreBoxes:0,globalRadialMaxReads:0,localRadialMaxReads:0}};
 let F0=K.features(P,2,64,false),F1=K.features(P,2,64,true),G0=K.tree(F0,all),G1=K.tree(F1,all);
 function ts(t){return{nodes:t.nodes,buildTouches:t.buildTouches,splitComparisons:t.buildSortComparisons};}
 war.offline.globalTrees={projected:ts(G0),radial:ts(G1)};war.offline.localTrees={nodes:0,buildTouches:0,splitComparisons:0};
 let idx=[];
 for(let C of cells){let T=M.make(P,C.V,C.R,k),raw=M.minimax(T),blk=M.prune(T,raw),tree=K.tree(F1,blk.ids);
 war.offline.cellVertexOccurrences+=C.V.length;war.offline.vertexToSiteDistances+=C.V.length*n;war.offline.cellRawIDs+=raw.ids.length;war.offline.cellPrunedIDs+=blk.ids.length;war.offline.dominancePairs+=blk.testedPairs;
 for(let [key,v] of Object.entries(ts(tree)))war.offline.localTrees[key]+=v;idx.push({T,blk,tree,mask:K.maskFor(G1,blk.ids)});}
 const add=(w,e)=>{w.reads+=e.reads;w.boxes+=e.boxChecks;w.pops+=e.pops;};
 for(let z of queries){let {ci,q,d,w}=z,{T,blk,tree,mask}=idx[ci],truth=P.map((p,i)=>({i,v:p.reduce((s,x,j)=>s+(B(q[j])-B(d)*B(x))**2n,0n)})).sort((a,b)=>sg(a.v-b.v)||a.i-b.i).slice(0,k).map(x=>x.i);
 let cert=M.query(T,blk,q,d,w);assert(cert.certified&&eq(cert.ids,truth),'cell routing and complete top-k');
 let a=K.search(F0,G0,q,d,k),b=K.search(F1,G1,q,d,k),c=K.search(F1,tree,q,d,k),h=K.search(F1,G1,q,d,k,mask);
 assert(eq(a.ids,truth)&&eq(b.ids,truth)&&eq(c.ids,truth)&&eq(h.ids,truth)&&h.reads===c.reads,'independent exact top-k');
 assert(a.reads===K.preCount(F0,all,q,d,a.kval)&&b.reads===K.preCount(F1,all,q,d,b.kval)&&c.reads===K.preCount(F1,blk.ids,q,d,c.kval),'independent point lower-bound read identity');
 war.thresholdReadIdentities+=4;war.proofEligible++;war.queries++;war.independentExactPrefixChecks+=5;war.online.fullScanReads+=n;war.online.cellOnlyReads+=cert.reads;
 add(war.online.globalProjected,a);add(war.online.globalRadial,b);add(war.online.localRadial,c);add(war.online.maskedGlobalRadial,h);war.online.maskedGlobalRadial.splitComparisons+=h.maskComparisons;
 if(c.reads<b.reads)war.distribution.localFewerThanGlobalRadial++;else if(c.reads===b.reads)war.distribution.same++;else war.distribution.localMore++;
 if(c.boxChecks<b.boxChecks)war.distribution.localFewerBoxes++;else if(c.boxChecks>b.boxChecks)war.distribution.localMoreBoxes++;
 war.distribution.largestReadsSaved=Math.max(war.distribution.largestReadsSaved,b.reads-c.reads);war.distribution.globalRadialMaxReads=Math.max(war.distribution.globalRadialMaxReads,b.reads);war.distribution.localRadialMaxReads=Math.max(war.distribution.localRadialMaxReads,c.reads);}
 return war;}
let D=7,nx=12,P=Array.from({length:nx*nx},(_,i)=>{let x=i%nx,y=Math.floor(i/nx);return [20*x,20*y,...Array.from({length:D-2},(_,j)=>(x*(j+3)+y*(2*j+1)+j*j)%7-3)];});
let v=(x,y)=>[20*x,20*y,...Array(D-2).fill(0)],cells=[],queries=[];
function route(q,d){let x=Math.min(4,Math.floor(q[0]/(d*40))),y=Math.min(4,Math.floor(q[1]/(d*40))),xx=q[0]-40*d*x,yy=q[1]-40*d*y,b=Number(yy>xx);
 return{ci:(5*y+x)*2+b,w:b?[40*d-yy,yy-xx,xx]:[40*d-xx,xx-yy,yy]};}
for(let y=0;y<10;y+=2)for(let x=0;x<10;x+=2)for(let flag of [0,1]){let V=flag?[v(x,y),v(x,y+2),v(x+2,y+2)]:[v(x,y),v(x+2,y),v(x+2,y+2)],R=V.map(p=>[3+(p[0]+p[1])/40%3,1]);cells.push({V,R});
 for(let z=0;z<49;z++){let w=z<3?V.map((_,j)=>Number(j===z)):V.map((_,j)=>(z*(2*j+3)+j)%13+1),d=w.reduce((s,n)=>s+n,0);
 let q=Array.from({length:D},(_,j)=>w.reduce((s,n,h)=>s+n*V[h][j],0));if(z>=3)for(let h=2;h<D;h++)q[h]+=((z*(h+1)+h)%3-1)*d;
 queries.push({q,d,...route(q,d)});}}
let sheet=aggregate(P,8,cells,queries);
let groups=8,layers=16,dim=2+groups+1,H=Array.from({length:groups*layers},(_,i)=>{let j=i%groups,l=Math.floor(i/groups);
 return[(j%4)-1,Math.floor(j/4),...Array.from({length:dim-2},(_,h)=>h===j?100+l:0)];});
let W=[[-4,-4],[4,-4],[0,4]].map(a=>[...a,...Array(dim-2).fill(0)]),R=W.map(()=>[30,1]);let sq=[];
for(let i=0;i<260;i++){let w=[i%7+1,i%9+1,i%5+1],d=w.reduce((s,x)=>s+x,0),q=W[0].map((_,j)=>w.reduce((s,x,h)=>s+x*W[h][j],0));
 q[2+i%(dim-2)]=(i%2===0?22:-22)*d;sq.push({q,d,w,ci:0});}
let shadows=aggregate(H,4,[{V:W,R}],sq);
let rays=13,D2=2+rays+1,E=Array.from({length:rays*2},(_,i)=>[0,0,...Array.from({length:D2-2},(_,j)=>j===Math.floor(i/2)?100*(i%2?1:-1):0)]),vv=(x,y)=>[x,y,...Array(D2-2).fill(0)],negativeCells=[],nq=[];
for(let g=0;g<4;g++){let V=[vv(3*g,0),vv(3*g+2,0),vv(3*g,2)];negativeCells.push({V,R:V.map(()=>[10,1])});for(let i=0;i<79;i++){
 let w=[1,1,1],d=3,q=V[0].map((_,j)=>V.reduce((s,a)=>s+a[j],0));q[2+i%(D2-2)]=d*(i%2?8:-8);nq.push({q,d,w,ci:g});}}
let bad=aggregate(E,4,negativeCells,nq);assert(bad.offline.cellPrunedIDs===4*E.length,'all labels possible throughout full family');
let out={complete:true,sheet,shadowRays:shadows,noConcentration:bad};console.log(JSON.stringify(out,null,2));