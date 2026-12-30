
function verifyAugmentedPools(A,pack,pools){
 let values=A.I.map(J=>determinant(J.map(j=>A.R[j])));assert(values.every((x,i)=>sg(x)===A.signs[i]),'literal determinants');
 let B=flipTraceBank(A),safe=B.F5.filter((_,i)=>!B.cov[i]),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),owner=new Int16Array(A.I.length);owner.fill(-1);let gp=Array.from({length:7},()=>[]),poolsets=pools.map((p,h)=>{assert(p.H===pack.rows[h].H&&p.q===pack.rows[h].q&&safe.includes(p.H),'same known safe hole');let S=new Set(p.pool);assert(S.size===p.pool.length,'unique pool');for(let x of S){assert(x>=0&&x<A.I.length&&owner[x]===-1,'pairwise disjoint pools');owner[x]=h;}return S;});
 let kernelChecks=0,allCircuits=0,part={};for(let W of C(A.n,6)){let I=W.map((_,k)=>A.ids[mask(W.filter((_,i)=>i!==k))]),v=I.map((i,k)=>k%2?-values[i]:values[i]);assert(v.every(x=>x!==0n),'all uniform circuits');for(let j=0;j<5;j++){assert(v.reduce((s,x,i)=>s+x*A.R[W[i]][j],0n)===0n,'literal circuit kernel');kernelChecks++;}let k=Math.min(v.filter(x=>x>0n).length,v.filter(x=>x<0n).length);part[k]=(part[k]||0)+1;allCircuits++;}
 let gpChecks=0,gpInside=0;for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let I=gpRelation(A.ids,Sm,J.map(i=>L[i])),h=owner[I[0]];gpChecks++;if(h<0||!I.every(x=>owner[x]===h))continue;let a=values[I[0]]*values[I[1]],b=-values[I[2]]*values[I[3]],c=values[I[4]]*values[I[5]];assert(a+b+c===0n&&validGP([sg(a),sg(b),sg(c)]),'literal internal GP relation');gp[h].push(I);gpInside++;}}
 let Q=[],tog=new Uint8Array(A.I.length),score=0;
 for(let [h,p] of pack.rows.entries()){let pool=pools[h],S=poolsets[h],seen=new Set,stats={H:p.H,q:p.q,augmented:pool.augmented,pool:pool.pool.length,GP:gp[h].length,checkedTargets:0,packCircuits:0,choices:0,radonRefuted:0,gpRefuted:0};for(let t of p.pack){assert((p.H&t.t)===t.t&&pc(t.t)===3&&!seen.has(t.t),'unique target');seen.add(t.t);let obs=O.T.find(d=>d.t===t.t).sets,parts=t.W.map(W=>{let c=obs.find(r=>JSON.stringify(r.W)===JSON.stringify(W));assert(c&&c.indices.every(x=>S.has(x)),'packed base aligned circuit inside enlarged pool');return c.indices;});assert(parts.length===p.q&&new Set(parts.flat()).size===6*p.q,'within target disjoint circuit sets');stats.packCircuits+=parts.length;stats.checkedTargets++;
 if(!pool.augmented)continue;let cand=obs.filter(r=>r.indices.every(x=>S.has(x))),G=gp[h];
 function rec(i){if(i<parts.length){for(let x of parts[i]){tog[x]=1;rec(i+1);tog[x]=0;}return;}stats.choices++;if(cand.some(r=>r.indices.every(x=>!tog[x]))){stats.radonRefuted++;return;}let s=x=>A.signs[x]*(tog[x]?-1:1);for(let I of G){if(!validGP([s(I[0])*s(I[1]),-s(I[2])*s(I[3]),s(I[4])*s(I[5])])){stats.gpRefuted++;return;}}throw Error('unrefuted local saturated choice');}
 rec(0);
 }
 assert(seen.size===10,'all ten target triples');score+=p.q+(pool.augmented?1:0);Q.push(stats);
 }
 assert(new Set(pools.map(p=>p.H)).size===7&&safe.length===7,'all original seven holes included');
 return {safe,allCircuits,part,kernelChecks,gpChecks,gpInside,pool:pools.reduce((s,p)=>s+p.pool.length,0),score,rows:Q};
}
