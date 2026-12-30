
function saturationDomains(A,pack,pools){
 let N=A.I.length,owner=new Int8Array(N);owner.fill(-1);pools.forEach((p,h)=>p.pool.forEach(x=>{assert(owner[x]<0,'disjoint pool');owner[x]=h;}));
 let gp=Array.from({length:7},()=>[]),O=radonObstructions(A,[...new Set(pack.rows.flatMap(r=>r.pack.map(t=>t.t)))]);
 for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let I=gpRelation(A.ids,Sm,J.map(i=>L[i])),h=owner[I[0]];if(h>=0&&I.every(x=>owner[x]===h))gp[h].push(I);}}
 let tog=new Uint8Array(N),domain=[],stats=[];
 for(let [h,p] of pack.rows.entries()){let D=new Map,G=gp[h],pool=pools[h],S=new Set(pool.pool),st={H:p.H,quota:p.q+(pool.augmented?1:0),baseChoices:0,extraChecks:0,targets:[]};
 function badGP(I){let s=x=>A.signs[x]*(tog[x]?-1:1);return !validGP([s(I[0])*s(I[1]),-s(I[2])*s(I[3]),s(I[4])*s(I[5])]);}
 for(let t of p.pack){let obs=O.T.find(x=>x.t===t.t).sets,parts=t.W.map(W=>obs.find(r=>JSON.stringify(r.W)===JSON.stringify(W)).indices),R=obs.filter(r=>r.indices.every(x=>S.has(x))).map(r=>r.indices),cnt=0,distinct=new Set;
 function record(X){let Z=X.slice().sort((a,b)=>a-b),k=Z.join();if(!D.has(k))D.set(k,{X:Z,T:[]});let a=D.get(k);if(!a.T.includes(t.t))a.T.push(t.t);distinct.add(k);cnt++;}
 function visit(i,X){if(i<parts.length){for(let x of parts[i]){tog[x]=1;visit(i+1,X.concat(x));tog[x]=0;}return;}st.baseChoices++;
 let badR=R.filter(I=>I.every(x=>!tog[x])),badG=G.filter(badGP);
 if(!pool.augmented){if(!badR.length&&!badG.length)record(X);return;}
 let C=null;for(let I of badR.concat(badG)){if(C===null)C=I.filter(x=>!tog[x]);else C=C.filter(x=>I.includes(x));if(!C.length)return;}
 if(C===null)C=pool.pool.filter(x=>!tog[x]);for(let y of C){tog[y]=1;st.extraChecks++;if(R.every(I=>I.some(x=>tog[x]))&&!G.some(badGP))record(X.concat(y));tog[y]=0;}
 }
 visit(0,[]);st.targets.push({t:t.t,withDup:cnt,count:distinct.size});
 }
 domain.push([...D.values()]);stats.push({...st,count:D.size});
 }
 return {stats,domain};
}
