
function pruneWithOutside(A,pack,pools,D){
 let domains=D.map(a=>a.map(r=>({X:r.X,T:r.T.slice()}))),original=domains.map(a=>a.length),N=A.I.length,{rel,inc}=gpIncidence(A),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),obs=new Map(O.T.map(t=>[t.t,t.sets.map(c=>c.indices)])),rounds=[],tog=new Uint8Array(N),owner0=new Int8Array(N);owner0.fill(-1);pools.forEach((p,h)=>p.pool.forEach(x=>owner0[x]=h));
 for(let round=0;;round++){let own=owner0.slice();own.fill(-1);domains.forEach((a,h)=>a.forEach(r=>r.X.forEach(x=>{assert(owner0[x]===h,'domain within pool');own[x]=h;})));let active=Array.from({length:domains.length},(_,h)=>Array.from(own).filter(x=>x===h).length),unary=new Int8Array(680680);unary.fill(-1);
 for(let r=0;r<680680;r++){let h=-1;for(let k=0;k<6;k++){let a=own[rel[6*r+k]];if(a<0)continue;if(h<0)h=a;else if(h!==a){h=-2;break;}}unary[r]=h;}
 let next=[],radonLost=[],gpLost=[],targetsLost=[];
 for(let[h,a]of domains.entries()){let d=[],nR=0,nG=0,nt=0;for(let o of a){for(let x of o.X)tog[x]=1;let T=h===7?o.T:o.T.filter(t=>obs.get(t).every(I=>I.some(x=>tog[x]||own[x]>=0&&own[x]!==h)));nt+=o.T.length-T.length;
 if(h!==7&&!T.length){nR++;for(let x of o.X)tog[x]=0;continue;}
 let bad=false;outer:for(let x of o.X)for(let k=0;k<660;k++){let r=inc[660*x+k];if(unary[r]!==h)continue;let j=6*r,s=i=>A.signs[rel[j+i]]*(tog[rel[j+i]]?-1:1);if(!validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)])){bad=true;break outer;}}
 if(bad)nG++;else d.push({X:o.X,T});for(let x of o.X)tog[x]=0;}
 next.push(d);radonLost.push(nR);gpLost.push(nG);targetsLost.push(nt);}
 let counts=next.map(d=>d.length);rounds.push({round,active,counts,radonLost,gpLost,targetsLost});domains=next;if(counts.some(x=>!x)||radonLost.every(x=>!x)&&gpLost.every(x=>!x)&&targetsLost.every(x=>!x))break;}
 return {original,rounds,domains,impossible:domains.some(x=>!x.length)};
}

function provisionalPrune(A,pack,pools,D,except){
 let domains=D.map(a=>a.map(r=>({X:r.X,T:r.T.slice()}))),original=domains.map(a=>a.length),N=A.I.length,{rel,inc}=gpIncidence(A),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),obs=new Map(O.T.map(t=>[t.t,t.sets.map(c=>c.indices)])),rounds=[],tog=new Uint8Array(N),owner0=new Int8Array(N);owner0.fill(-1);pools.forEach((p,h)=>p.pool.forEach(x=>owner0[x]=h));
 for(let round=0;;round++){let own=owner0.slice();own.fill(-1);domains.forEach((a,h)=>a.forEach(r=>r.X.forEach(x=>{assert(owner0[x]===h,'domain within pool');own[x]=h;})));for(let x of pools[except].pool)own[x]=except;let active=Array.from({length:7},(_,h)=>Array.from(own).filter(x=>x===h).length),unary=new Int8Array(680680);unary.fill(-1);
 for(let r=0;r<680680;r++){let h=-1;for(let k=0;k<6;k++){let a=own[rel[6*r+k]];if(a<0)continue;if(h<0)h=a;else if(h!==a){h=-2;break;}}unary[r]=h;}
 let next=[],radonLost=[],gpLost=[],targetsLost=[];
 for(let[h,a]of domains.entries()){if(h===except){next.push(a);radonLost.push(0);gpLost.push(0);targetsLost.push(0);continue;}let d=[],nR=0,nG=0,nt=0;for(let o of a){for(let x of o.X)tog[x]=1;let T=o.T.filter(t=>obs.get(t).every(I=>I.some(x=>tog[x]||own[x]>=0&&own[x]!==h)));nt+=o.T.length-T.length;
 if(!T.length){nR++;for(let x of o.X)tog[x]=0;continue;}
 let bad=false;outer:for(let x of o.X)for(let k=0;k<660;k++){let r=inc[660*x+k];if(unary[r]!==h)continue;let j=6*r,s=i=>A.signs[rel[j+i]]*(tog[rel[j+i]]?-1:1);if(!validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)])){bad=true;break outer;}}
 if(bad)nG++;else d.push({X:o.X,T});for(let x of o.X)tog[x]=0;}
 next.push(d);radonLost.push(nR);gpLost.push(nG);targetsLost.push(nt);}
 let counts=next.map(d=>d.length);rounds.push({round,active,counts,radonLost,gpLost,targetsLost});domains=next;if(counts.some(x=>!x)||radonLost.every(x=>!x)&&gpLost.every(x=>!x)&&targetsLost.every(x=>!x))break;}
 return {original,rounds,domains,impossible:domains.some(x=>!x.length)};
}
