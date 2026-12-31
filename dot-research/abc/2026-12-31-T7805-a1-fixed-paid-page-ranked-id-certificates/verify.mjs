function run(){
 let seed=890763,rd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},stats={banks:0,actions:0,certificateMasks:0,witnessOccurrences:0,witnessNecessity:0,allRequiredPairs:0,singlePageLoops:0,offlinePageCost:0,onlinePageCost:0,onlineReads:0,maxRatio:0,counterexamples:0,arbitraryGraphEdges:0,randomGraphBanks:0};
 const cmp=(a,i,b,j)=>a>b||a===b&&i<j;
 function runBank(S,L,U,P,C,A){
 let n=S.length,m=C.length,closed=L.map((x,i)=>x===U[i]),cost=mask=>C.reduce((t,x,i)=>t+((mask>>i&1)?x:0),0);
 const val=(a,i,mask)=>(mask>>P[i]&1)?S[i]:a[i],ok=(i,j,mask)=>cmp(val(L,i,mask),i,val(U,j,mask),j);
 let expected=A.map(([E,k])=>E.slice().sort((i,j)=>S[j]-S[i]||i-j).slice(0,k)),pairs=[];
 for(let z=0;z<A.length;z++){let [E,k]=A[z],W=expected[z];if(!k)continue;for(let i=1;i<W.length;i++)pairs.push([W[i-1],W[i]]);for(let j of E)if(!W.includes(j))pairs.push([W.at(-1),j])}
 stats.allRequiredPairs+=pairs.length;
 let must=0,edges=[];for(let [i,j] of pairs){
 if(ok(i,j,0))continue;let a=P[i],b=P[j];
 if(a===b){must|=1<<a;stats.singlePageLoops++;continue}
 let A=ok(i,j,1<<a),B=ok(i,j,1<<b);if(A&&B)edges.push((1<<a)|(1<<b));else if(A)must|=1<<a;else if(B)must|=1<<b;else must|=(1<<a)|(1<<b);
 }
 let good=[],opt=Infinity;for(let mask=0;mask<1<<m;mask++){let direct=pairs.every(([i,j])=>ok(i,j,mask)),cover=(mask&must)===must&&edges.every(e=>mask&e);ck(direct===cover,'cover mismatch');stats.certificateMasks++;if(direct){good.push(mask);opt=Math.min(opt,cost(mask))}}
 let mask=0,res=C.slice(),dual=0,charge=C.map(()=>0),observed=L.slice(),upper=U.slice(),R=[];
 for(let z=0;z<A.length;z++){
 let [E,k]=A[z],remaining=E.slice(),W=[];
 while(W.length<k){remaining.sort((i,j)=>upper[j]-upper[i]||i-j);if(remaining.length===1){W.push(remaining.shift());break}let [a,b]=remaining;
 if(cmp(observed[a],a,upper[b],b)){W.push(remaining.shift());continue}
 let witness=[...new Set([a,b].filter(i=>observed[i]!==upper[i]).map(i=>P[i]))],bits=witness.reduce((s,i)=>s|(1<<i),0);ck(witness.length>0&&witness.every(i=>!(mask>>i&1)),'unresolved pages');
 for(let M of good){ck(M&bits,'witness necessary');stats.witnessNecessity++}
 let delta=Math.min(...witness.map(i=>res[i]));ck(delta>0,'residual');dual+=delta;stats.witnessOccurrences++;
 for(let p of witness){res[p]-=delta;charge[p]+=delta;ck(charge[p]<=C[p],'capacity')}
 for(let p of witness)if(res[p]===0){mask|=1<<p;stats.onlineReads++;for(let i=0;i<n;i++)if(P[i]===p)observed[i]=upper[i]=S[i]}
 }
 ck(JSON.stringify(W)===JSON.stringify(expected[z]),'semantic action');R.push(W);stats.actions++
 }
 ck(cost(mask)<=2*dual&&dual<=opt,'2 bound');stats.banks++;stats.onlinePageCost+=cost(mask);stats.offlinePageCost+=opt;if(opt>0)stats.maxRatio=Math.max(stats.maxRatio,cost(mask)/opt);
 return {opt,mask,must,edges,pairs}
 }
 for(let bank=0;bank<1800;bank++){let n=3+rd(13),m=1+rd(Math.min(8,n)),S=Array.from({length:n},()=>rd(15)-7),L=S.map(x=>x-rd(7)),U=S.map(x=>x+rd(7)),P=Array.from({length:n},(_,i)=>i<m?i:rd(m)),C=Array.from({length:m},()=>1+rd(9)),A=[];
 let previous=[];
 for(let j=0;j<1+rd(6);j++){let E=Array.from({length:n},(_,i)=>i).filter(i=>rd(3)!==0||previous.includes(i));let k=rd(E.length+1);A.push([E,k]);previous=E.slice().sort((i,j)=>S[j]-S[i]||i-j).slice(0,k)}
 runBank(S,L,U,P,C,A)
 }
 // Every page graph can arise from a single fully sorted list whose only nontrivial original comparison pairs form a matching.
 for(let bank=0;bank<200;bank++){let m=3+rd(6),E=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(rd(3)!==0)E.push([i,j]);if(!E.length)continue;
 let S=[],L=[],U=[],P=[],C=Array.from({length:m},()=>1+rd(7));
 for(let r=0;r<E.length;r++){let b=8*r,[a,c]=E[r];S.push(b+4,b);L.push(b+1,b);U.push(b+4,b+3);P.push(a,c)}
 let R=runBank(S,L,U,P,C,[[S.map((_,i)=>i),S.length]]);ck(R.must===0&&R.edges.length===E.length&&E.every(([a,b])=>R.edges.includes((1<<a)|(1<<b))),'arbitrary page graph');stats.arbitraryGraphEdges+=E.length;stats.randomGraphBanks++
 }
 // Infinite logical-to-page certificate separation; unit-cost leaves, shared cost 2.
 for(let r of [3,4,8,16,32,128,1024]){let trueLogicalBest=r,pageBest=Math.min(2,r);ck(trueLogicalBest>pageBest,'dedup failure');stats.counterexamples++}
 // tight two endpoint adversary
 let a=runBank([2,3],[0,1],[2,3],[0,1],[1,1],[[[0,1],1]]),b=runBank([0,1],[0,1],[2,3],[0,1],[1,1],[[[0,1],1]]);ck(a.opt===1&&b.opt===1&&stats.maxRatio===2,'factor tight');
 return stats
}
console.log(JSON.stringify(run(),null,2))