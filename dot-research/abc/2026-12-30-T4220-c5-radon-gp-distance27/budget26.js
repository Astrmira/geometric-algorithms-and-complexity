
function provisionalPruneMulti(A,pack,pools,D,except){
 let domains=D.map(a=>a.map(r=>({X:r.X,T:r.T.slice()}))),original=domains.map(a=>a.length),N=A.I.length,{rel,inc}=gpIncidence(A),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),obs=new Map(O.T.map(t=>[t.t,t.sets.map(c=>c.indices)])),rounds=[],tog=new Uint8Array(N),owner0=new Int8Array(N);owner0.fill(-1);pools.forEach((p,h)=>p.pool.forEach(x=>owner0[x]=h));
 for(let round=0;;round++){let own=owner0.slice();own.fill(-1);domains.forEach((a,h)=>a.forEach(r=>r.X.forEach(x=>{assert(owner0[x]===h,'domain within pool');own[x]=h;})));for(let h of except)for(let x of pools[h].pool)own[x]=h;let active=Array.from({length:7},(_,h)=>Array.from(own).filter(x=>x===h).length),unary=new Int8Array(680680);unary.fill(-1);
 for(let r=0;r<680680;r++){let h=-1;for(let k=0;k<6;k++){let a=own[rel[6*r+k]];if(a<0)continue;if(h<0)h=a;else if(h!==a){h=-2;break;}}unary[r]=h;}
 let next=[],radonLost=[],gpLost=[],targetsLost=[];
 for(let[h,a]of domains.entries()){if(except.includes(h)){next.push(a);radonLost.push(0);gpLost.push(0);targetsLost.push(0);continue;}let d=[],nR=0,nG=0,nt=0;for(let o of a){for(let x of o.X)tog[x]=1;let T=o.T.filter(t=>obs.get(t).every(I=>I.some(x=>tog[x]||own[x]>=0&&own[x]!==h)));nt+=o.T.length-T.length;
 if(!T.length){nR++;for(let x of o.X)tog[x]=0;continue;}
 let bad=false;outer:for(let x of o.X)for(let k=0;k<660;k++){let r=inc[660*x+k];if(unary[r]!==h)continue;let j=6*r,s=i=>A.signs[rel[j+i]]*(tog[rel[j+i]]?-1:1);if(!validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)])){bad=true;break outer;}}
 if(bad)nG++;else d.push({X:o.X,T});for(let x of o.X)tog[x]=0;}
 next.push(d);radonLost.push(nR);gpLost.push(nG);targetsLost.push(nt);}
 let counts=next.map(d=>d.length);rounds.push({round,active,counts,radonLost,gpLost,targetsLost});domains=next;if(counts.some(x=>!x)||radonLost.every(x=>!x)&&gpLost.every(x=>!x)&&targetsLost.every(x=>!x))break;}
 return {original,rounds,domains,impossible:domains.some(x=>!x.length)};
}

function provisionalPruneWithOutside(A,pack,pools,D,except){
 let domains=D.map(a=>a.map(r=>({X:r.X,T:r.T.slice()}))),original=domains.map(a=>a.length),N=A.I.length,{rel,inc}=gpIncidence(A),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),obs=new Map(O.T.map(t=>[t.t,t.sets.map(c=>c.indices)])),rounds=[],tog=new Uint8Array(N),owner0=new Int8Array(N);owner0.fill(-1);pools.forEach((p,h)=>p.pool.forEach(x=>owner0[x]=h));
 for(let round=0;;round++){let own=owner0.slice();own.fill(-1);domains.forEach((a,h)=>a.forEach(r=>r.X.forEach(x=>{assert(owner0[x]===h,'domain within pool');own[x]=h;})));for(let x of pools[except].pool)own[x]=except;let active=Array.from({length:domains.length},(_,h)=>Array.from(own).filter(x=>x===h).length),unary=new Int8Array(680680);unary.fill(-1);
 for(let r=0;r<680680;r++){let h=-1;for(let k=0;k<6;k++){let a=own[rel[6*r+k]];if(a<0)continue;if(h<0)h=a;else if(h!==a){h=-2;break;}}unary[r]=h;}
 let next=[],radonLost=[],gpLost=[],targetsLost=[];
 for(let[h,a]of domains.entries()){if(h===except){next.push(a);radonLost.push(0);gpLost.push(0);targetsLost.push(0);continue;}let d=[],nR=0,nG=0,nt=0;for(let o of a){for(let x of o.X)tog[x]=1;let T=h===7?o.T:o.T.filter(t=>obs.get(t).every(I=>I.some(x=>tog[x]||own[x]>=0&&own[x]!==h)));nt+=o.T.length-T.length;
 if(h!==7&&!T.length){nR++;for(let x of o.X)tog[x]=0;continue;}
 let bad=false;outer:for(let x of o.X)for(let k=0;k<660;k++){let r=inc[660*x+k];if(unary[r]!==h)continue;let j=6*r,s=i=>A.signs[rel[j+i]]*(tog[rel[j+i]]?-1:1);if(!validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)])){bad=true;break outer;}}
 if(bad)nG++;else d.push({X:o.X,T});for(let x of o.X)tog[x]=0;}
 next.push(d);radonLost.push(nR);gpLost.push(nG);targetsLost.push(nt);}
 let counts=next.map(d=>d.length);rounds.push({round,active,counts,radonLost,gpLost,targetsLost});domains=next;if(counts.some(x=>!x)||radonLost.every(x=>!x)&&gpLost.every(x=>!x)&&targetsLost.every(x=>!x))break;}
 return {original,rounds,domains,impossible:domains.some(x=>!x.length)};
}

function buildOverloadDomains(A,pack,pools,D,except){
 let own=new Int8Array(A.I.length);own.fill(-1);for(let[h,a]of D.entries())for(let r of a)for(let x of r.X)own[x]=h;for(let h of except)for(let x of pools[h].pool)own[x]=h;
 let gp=Array.from({length:7},()=>[]),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]);
 for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let I=gpRelation(A.ids,Sm,J.map(i=>L[i])),hs=[...new Set(I.map(x=>own[x]).filter(x=>x>=0))];if(hs.length===1&&except.includes(hs[0]))gp[hs[0]].push(I);}}
 let tog=new Uint8Array(A.I.length),domains=D.slice(),stats=[];
 for(let h of except){let p=pack.rows[h],pool=pools[h],S=new Set(pool.pool),G=gp[h],out=new Map,st={h,H:p.H,quota:p.q+1+(pool.augmented?1:0),baseChoices:0,extraVisits:0,count:0,targets:[]};
 function badGP(I){let s=x=>A.signs[x]*(tog[x]?-1:1);return !validGP([s(I[0])*s(I[1]),-s(I[2])*s(I[3]),s(I[4])*s(I[5])]);}
 for(let t of p.pack){let obs=O.T.find(x=>x.t===t.t).sets,parts=t.W.map(W=>obs.find(r=>JSON.stringify(r.W)===JSON.stringify(W)).indices),R=obs.filter(r=>r.indices.every(x=>own[x]<0||own[x]===h)).map(r=>r.indices),seen=new Set;
 function record(X){let Z=X.slice().sort((a,b)=>a-b),k=Z.join();if(!out.has(k))out.set(k,{X:Z,T:[]});let o=out.get(k);if(!o.T.includes(t.t))o.T.push(t.t);seen.add(k);}
 function extra(X,k){st.extraVisits++;let badR=R.find(I=>I.every(x=>!tog[x])),badG=badR?null:G.find(badGP);if(!k){if(!badR&&!badG)record(X);return;}
 let I=badR||badG||pool.pool;for(let y of I)if(S.has(y)&&!tog[y]){tog[y]=1;extra(X.concat(y),k-1);tog[y]=0;}}
 function visit(i,X){if(i===parts.length){st.baseChoices++;extra(X,1+(pool.augmented?1:0));return;}for(let x of parts[i]){tog[x]=1;visit(i+1,X.concat(x));tog[x]=0;}}
 visit(0,[]);st.targets.push({t:t.t,count:seen.size});
 }st.count=out.size;domains[h]=[...out.values()];stats.push(st);
 }
 return {stats,domains};
}

function outsidePairDomain(A,pools,D){
 let N=A.I.length,inside=new Set(pools.flatMap(p=>p.pool)),outside=Array.from({length:N},(_,i)=>i).filter(i=>!inside.has(i)),potential=new Uint8Array(N);D.forEach(a=>a.forEach(r=>r.X.forEach(x=>potential[x]=1)));let {rel,inc}=gpIncidence(A),external=new Uint8Array(680680);for(let r=0;r<680680;r++){let yes=true;for(let k=0;k<6;k++)if(potential[rel[6*r+k]]){yes=false;break;}if(yes)external[r]=1;}
 let allowed=new Map,tog=new Uint8Array(N),legal=[],stats={outside:outside.length,singleLegal:0,singleForced:0,singleImpossible:0,pairTests:0,pairLegal:0};
 function bad(r){let j=6*r,s=k=>A.signs[rel[j+k]]*(tog[rel[j+k]]?-1:1);return !validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)]);}
 for(let x of outside){tog[x]=1;let K=null;for(let j=0;j<660;j++){let r=inc[660*x+j];if(!external[r]||!bad(r))continue;let I=Array.from(rel.slice(6*r,6*r+6));if(K===null)K=I.filter(y=>y!==x&&!inside.has(y));else K=K.filter(y=>I.includes(y));if(!K.length)break;}tog[x]=0;allowed.set(x,K);if(K===null){legal.push(x);stats.singleLegal++;}else if(K.length)stats.singleForced++;else stats.singleImpossible++;}
 let pairs=new Set,domain=[];function test(x,y){if(x===y)return;let k=Math.min(x,y)+','+Math.max(x,y);if(pairs.has(k))return;pairs.add(k);let a=allowed.get(x),b=allowed.get(y);if(a!==null&&!a.includes(y)||b!==null&&!b.includes(x))return;stats.pairTests++;tog[x]=1;tog[y]=1;let bad0=false;outer:for(let z of [x,y])for(let j=0;j<660;j++){let r=inc[660*z+j];if(external[r]&&bad(r)){bad0=true;break outer;}}tog[x]=0;tog[y]=0;if(!bad0){domain.push({X:[Math.min(x,y),Math.max(x,y)],T:[]});stats.pairLegal++;}}
 for(let i=0;i<legal.length;i++)for(let j=i+1;j<legal.length;j++)test(legal[i],legal[j]);for(let x of outside){let a=allowed.get(x);if(a)for(let y of a)test(x,y);}
 return {domain,stats};
}

function finalOutsidePairCheck(A,pack,Q){
 let O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]),obs=new Map(O.T.map(q=>[q.t,q.sets.map(c=>c.indices)])),{rel,inc}=gpIncidence(A),tog=new Uint8Array(A.I.length),tests=0,radonRefuted=0,gpRefuted=0,survivors=[],kstats={};
 function rec(h,X,T){if(h<7){for(let r of Q.domains[h]){for(let x of r.X)tog[x]=1;rec(h+1,X.concat(r.X),T.concat([r.T]));for(let x of r.X)tog[x]=0;}return;}
 for(let o of Q.domains[7]){tests++;for(let x of o.X)tog[x]=1;let t=T.findIndex(L=>!L.some(t=>obs.get(t).every(I=>I.some(x=>tog[x]))));if(t>=0){radonRefuted++;kstats[t]=(kstats[t]||0)+1;}else{let bad=false;outer:for(let x of X.concat(o.X))for(let k=0;k<660;k++){let r=inc[660*x+k],j=6*r,s=i=>A.signs[rel[j+i]]*(tog[rel[j+i]]?-1:1);if(!validGP([s(0)*s(1),-s(2)*s(3),s(4)*s(5)])){bad=true;break outer;}}if(bad)gpRefuted++;else survivors.push(X.concat(o.X));}for(let x of o.X)tog[x]=0;}
 }
 rec(0,[],[]);
 return {tests,radonRefuted,gpRefuted,survivors,kstats};
}
