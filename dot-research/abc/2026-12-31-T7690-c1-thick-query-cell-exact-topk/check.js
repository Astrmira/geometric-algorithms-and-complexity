'use strict';
const M=require('./cell_index.js'),bi=BigInt,sg=x=>x<0n?-1:x>0n?1:0;
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),A=(b,m)=>{if(!b)throw Error(m);};
const rank=(P,Q,den,k)=>{let vals=P.map(p=>p.reduce((a,v,j)=>a+(bi(v)*bi(den)-bi(Q[j]))**2n,0n));return vals.map((_,i)=>i).sort((a,b)=>sg(vals[a]-vals[b])||a-b).slice(0,k);};
let small={stocks:0,segments:0,triangles:0,guardSetsBruteForced:0,rankTargets:0,segmentOptimizerWinsOverMinimax:0,largestWin:0,actualQueryChecks:0,prunedChecks:0,badWitnessesRejected:0,tiedDistanceBlocks:0};
for(let seed=1;seed<=18;seed++){let n=8+seed%4,D=2+seed%3,t=seed%3?2:3;
 let P=Array.from({length:n},(_,i)=>Array.from({length:D},(_,j)=>((11*i+13*j+seed*3)*(2*i+3*seed+j)+j*7)%31-15));
 if(seed%4===0)P[2]=P[0].slice();let V=Array.from({length:t},(_,i)=>Array.from({length:D},(_,j)=>(seed*5+i*(j+4)*3+j)%17-8));
 let R=V.map((_,j)=>[1+(seed+j)%5,1+(j+seed)%3]);small.stocks++;if(t===2)small.segments++;else small.triangles++;
 for(let k=1;k<=Math.min(4,n);k++){let T=M.make(P,V,R,k),mm=M.minimax(T),ss=t===2?M.bestSegment(T):null,minB=n+1,minU=n+1;
 for(let v of T.rows)if(v.groups.some(g=>g.b-g.a>1))small.tiedDistanceBlocks++;
 for(let x=1;x<1<<n;x++){let G=[];for(let i=0;i<n;i++)if(x>>i&1)G.push(i);if(G.length!==k)continue;small.guardSetsBruteForced++;
 let res=M.finish(T,G);minB=Math.min(minB,Math.max(...res.perVertex));minU=Math.min(minU,res.ids.length);}
 A(mm.maxFootprint===minB&&mm.ids.length<=t*minU,'minimax or approximation oracle');if(ss){A(ss.optimalUnion===minU,'segment optimum');
 if(mm.ids.length>ss.ids.length){small.segmentOptimizerWinsOverMinimax++;small.largestWin=Math.max(small.largestWin,mm.ids.length-ss.ids.length);}}
 small.rankTargets++;let pruned=M.prune(T,ss||mm);
 for(let z=0;z<51;z++){let w=V.map((_,j)=>(z*(2*j+3)+j)%11),d=w.reduce((s,x)=>s+x,0);if(!d){w[0]=1;d=1;}
 let q=Array.from({length:D},(_,j)=>w.reduce((s,x,i)=>s+x*V[i][j],0));if(z%3===0)q[z%D]+=z%2?1:-1;
 let e=rank(P,q,d,k),b=ss||mm,r=M.query(T,b,q,d,w);if(r.certified){A(eq(r.ids,e)&&r.reads===b.ids.length,'actual top-k');small.actualQueryChecks++;let pr=M.query(T,pruned,q,d,w);A(pr.certified&&eq(pr.ids,e),'pruned top-k');small.prunedChecks++;}
 let far=q.slice();far[0]+=100*d;A(!M.query(T,b,far,d,w).certified,'reject witness');small.badWitnessesRejected++;}
 }}
let nx=12,D=7,P=Array.from({length:nx*nx},(_,i)=>{let x=i%nx,y=Math.floor(i/nx);return [20*x,20*y,...Array.from({length:D-2},(_,j)=>(x*(j+3)+y*(2*j+1)+j*j)%7-3)];});
let grid={sites:P.length,dimensions:D,triangles:0,vertexOccurrences:0,queries:0,actualFullTop8Prefixes:0,siteReads:0,fullScanSiteReads:0,maxReads:0,minReads:1e9,totalStoredIDEntries:0,prunedStoredIDEntries:0,prunedReads:0,prunedMax:0,offlineDominancePairs:0,guardBudgetHistogram:{}};
const v=(x,y)=>[20*x,20*y,...Array(D-2).fill(0)];for(let y=0;y<10;y+=2)for(let x=0;x<10;x+=2)for(let flag of [0,1]){let V=flag?[v(x,y),v(x,y+2),v(x+2,y+2)]:[v(x,y),v(x+2,y),v(x+2,y+2)];
 let R=V.map(p=>[3+(p[0]+p[1])/40%3,1]),T=M.make(P,V,R,8),b=M.minimax(T);
 let pr=M.prune(T,b);grid.prunedStoredIDEntries+=pr.ids.length;grid.offlineDominancePairs+=pr.testedPairs;grid.prunedMax=Math.max(grid.prunedMax,pr.ids.length);grid.triangles++;grid.vertexOccurrences+=3;grid.maxReads=Math.max(grid.maxReads,b.ids.length);grid.minReads=Math.min(grid.minReads,b.ids.length);
 grid.totalStoredIDEntries+=b.ids.length;grid.guardBudgetHistogram[b.maxFootprint]=(grid.guardBudgetHistogram[b.maxFootprint]||0)+1;
 for(let z=0;z<49;z++){let w=z<3?V.map((_,j)=>Number(j===z)):V.map((_,j)=>(z*(2*j+3)+j)%13+1),den=w.reduce((s,n)=>s+n,0);
 let q=Array.from({length:D},(_,j)=>w.reduce((s,n,h)=>s+n*V[h][j],0));if(z>=3)for(let h=2;h<D;h++)q[h]+=((z*(h+1)+h)%3-1)*den;
 let out=M.query(T,b,q,den,w);A(out.certified&&eq(out.ids,rank(P,q,den,8)),'grid full top8');grid.queries++;grid.actualFullTop8Prefixes++;
 let qpr=M.query(T,pr,q,den,w);A(qpr.certified&&eq(qpr.ids,out.ids),'pruned grid');grid.prunedReads+=qpr.reads;grid.siteReads+=out.reads;grid.fullScanSiteReads+=P.length;}}
let T=M.make([[10,0],[-4,0]],[[0,0]],[[3,1]],1),blk=M.finish(T,[1]),tol=M.query(T,blk,[3,0],1,[1]);
A(eq(tol.ids,[0])&&eq(blk.ids,[0,1]),'sharp plus twice radius with physical ID at tangency');
let Z=[[-100,0],[-100,1],[100,0],[100,1],[0,0],[0,1]],ends=[[-100,0],[100,0]],at=ends.map(v=>rank(Z,v,1,2));
A(!at.flat().includes(4)&&!at.flat().includes(5)&&eq(rank(Z,[0,0],1,2),[4,5]),'noncommon endpoint guards fail');
let dense=M.make([[0,3,4],[0,3,-4],[0,-3,4],[0,-3,-4],[0,4,3],[0,-4,3],[0,4,-3],[0,-4,-3]],[[0,0,0],[9,0,0]],[[0,1],[0,1]],1),de=M.bestSegment(dense);
A(de.ids.length===8,'no universal precision saving');
let S=M.make([[-10,0],[10,0],[0,11]],[[-10,0],[10,0]],[[0,1],[0,1]],1),sp=M.prune(S,M.finish(S,[0]));A(sp.ids.includes(2),'no common dominator of nowhere-optimal point');
console.log(JSON.stringify({complete:true,small,lowDimensionalMesh:grid,negative:{noUniversalWinnerButNeverTop1:2,naiveEndpointTop2:at,trueMiddleTop2:[4,5],allEqualRadii_8Sites_minLists:de.ids.length},sharpDilation:{endpointGuardRadius:4,tubeRadius:3,discardAtLessThan:10,atEqualityActualTop1:tol.ids[0]}},null,2));