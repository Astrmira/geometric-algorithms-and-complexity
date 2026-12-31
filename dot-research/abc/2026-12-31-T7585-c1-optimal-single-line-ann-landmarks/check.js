'use strict';
const A=require('./line_optimal.js'),ok=(v,m='check')=>{if(!v)throw Error(m);};
const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function brute(sets,n){if(n>15)throw Error('oracle too large');let strs=[...new Set(sets.map(S=>S.reduce((m,i)=>m|1<<i,0)))],best=n;
 for(let x=0;x<(1<<n);x++){let k=pc(x);if(k<best&&strs.every(m=>m&x))best=k;}
 return best;}
function bruteCost(sets,cost){let Q=[...new Set(sets.map(S=>S.reduce((m,i)=>m|1<<i,0)))],n=cost.length,best=Infinity;
 for(let x=0;x<1<<n;x++){let v=cost.reduce((a,b,i)=>a+((x>>i)&1)*b,0);if(v<best&&Q.every(t=>t&x))best=v;}return best;}
function test(){
 let seed=149109,rng=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;};
 let weighted=0,oracle=0,siteChecks=0,allCells=0,eqChecks=0,mixed=0,idxCuts=0,nearestChecks=0,caseRows=[],gaps=0;
 for(let z=0;z<12;z++){let dim=4+z%3,n=8+z%4,P=Array.from({length:n},()=>Array.from({length:dim},()=>rng(11)-5));
  if(z%3===0)P[n-1]=P[0].slice();let L={origin:Array.from({length:dim},()=>rng(5)-2),slope:Array.from({length:dim},()=>rng(3)-1)};
  if(!L.slope.some(Boolean))L.slope[0]=1;
  let E=A.atlas(P,L,[1,2,3,4],{growthNum:z%4?2:null}),masks=[];
  function at(rows,rank,tier){let S=rows.map(a=>a.ids),G=A.minimumLabels(S,n),b=brute(S,n);oracle++;ok(G.runs.length===b&&G.labels.length===b);let cost=Array.from({length:n},(_,i)=>(i*7+rank*3+z)%11),wg=A.minimumCostLabels(S,cost),want=bruteCost(S,cost);ok(wg.cost===BigInt(want)&&wg.labels.reduce((v,i)=>v+cost[i],0)===want);weighted++;
   for(let v of G.runs)for(let i=v.i;i<=v.end;i++)ok(S[i].includes(v.id));let C=A.compact(E.F,G.labels);idxCuts+=C.cuts.length;
   for(let row of rows){let L=A.lookup(C,row.t);ok(row.ids.includes(L.winner));for(let j of G.labels){let d=A.polySign(A.sub(E.F[L.winner],E.F[j]),row.t);ok(d<0||d===0&&L.winner<=j);nearestChecks++;}
    siteChecks++;}return G.labels.length;}
  for(let j=0;j<4;j++)masks.push(at(E.perRank[j],j+1,true));
  let mixedRows=E.cells.flatMap((cell,j)=>{let a=(j+z)%4;return cell.rows[a]&&j%5!==0?[{ids:cell.rows[a],t:cell.pt}]:[];});gaps+=E.cells.length-mixedRows.length;at(mixedRows,0,false);mixed++;
  allCells+=E.cells.length;eqChecks+=E.cuts.length;caseRows.push(masks);
 }
 const P=[[0,1],[-1,0],[1,0],[0,-1],[0,3]],line={origin:[0,0],slope:[1,0]};
 let F=A.distPolys(P,line),T=A.compact(F,[4,3,2,1,0]);
 ok(A.lookup(T,A.rat(-1,100)).winner===1&&A.lookup(T,A.rat(0)).winner===0&&A.lookup(T,A.rat(1,100)).winner===2);
 // A generic repeated label can violate the one-run lemma without single-crossing.
 let fake=[[0],[1],[0]],fallback=A.minimumLabels(fake,2);ok(fallback.runs.length===3&&fallback.labels.length===2);
 // Polynomial single-line optimizer above the old finite subset-oracle cap.
 const NN=45,P2=Array.from({length:NN},(_,i)=>[3*i-65,(i*17%13)-6,(i*7%9)-4,(i*i%11)-5]);
 let E2=A.atlas(P2,{origin:[0,0,0,0],slope:[1,0,0,0]},[5,11],{growthNum:null}),larger=[];
 for(let y of E2.perRank){let res=A.minimumLabels(y.map(x=>x.ids),NN),ix=A.compact(E2.F,res.labels);
  for(let w of y)ok(w.ids.includes(A.lookup(ix,w.t).winner));larger.push({optimalLabels:res.labels.length,cellsVerified:y.length,lookupCuts:ix.cuts.length});}
 // Large affine envelope, true integer unweighted sites on one line. Verify
 // integer, midpoint tie, and quarter-offset requests including exterior ones.
 let big=4096,G=Array.from({length:big},(_,i)=>[1n,-2n*BigInt(i),BigInt(i*i)]),IX=A.compact(G,G.map((_,i)=>i)),
 largeChecks=0,maxCmp=0;for(let q=-11;q<=4*big+8;q+=3){let ans=A.lookup(IX,A.rat(q,4));
  let want=Math.max(0,Math.min(big-1,Math.floor((q+1)/4)));ok(ans.winner===want);largeChecks++;maxCmp=Math.max(maxCmp,ans.comparisons);}
 return{randomStocks:12,weightedIndependentSubsetOptimumChecks:weighted,independentExhaustiveOptimumChecks:oracle,arbitraryMixedRankEligibilityChecks:mixed,allRealSignCells:allCells,exactBoundaryCells:eqChecks,skippedPositionsInMixedEligibility:gaps,eligibleOptimalRankVerifications:siteChecks,independentWinnerComparisons:nearestChecks,optimalSizesByStock:caseRows,isolatedTieCompactEnvelope:{left:1,point:0,right:2,storedBreakpoints:T.cuts.length,contactLines:T.contactLines},largerSingleLine:{N:NN,breakpoints:E2.cuts.length,tiers:larger},largeLocator:{sites:big,openWinners:IX.open.length,storedBreakpoints:IX.cuts.length,storedBoundaryIDs:IX.point.length,gridAndTieQueries:largeChecks,maxComparisons:maxCmp},nonSingleCrossingControl:{minimumLabels:2,minimumSegments:3}};
}
console.log(JSON.stringify(test(),null,2));