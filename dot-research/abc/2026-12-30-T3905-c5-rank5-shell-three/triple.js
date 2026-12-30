
function tripleShell(A,B){
 const N=A.I.length,key2=(a,b)=>Math.min(a,b)*N+Math.max(a,b),key3=(a,b,c)=>[a,b,c].sort((x,y)=>x-y).reduce((s,x)=>s*N+x,0),all=Array.from({length:N},(_,i)=>i);
 let first=Array(N).fill(null),rest=Array(N).fill(null),blocks=Array.from({length:N},(_,i)=>new Int16Array(B.count[i]*5)),pos=new Int32Array(N),checks1=0;
 for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let R=gpRelation(A.ids,Sm,J.map(i=>L[i])),s=gpSigns(A.signs,R),p=s[0]===s[1]?2:s[0]===s[2]?1:0;checks1++;
 for(let x of [R[2*p],R[2*p+1]]){let other=R.filter(y=>y!==x);for(let y of other)blocks[x][pos[x]++]=y;if(!first[x]){first[x]=other;rest[x]=Array(5).fill(null);}else for(let [i,y] of first[x].entries())if(!R.includes(y))rest[x][i]=rest[x][i]===null?other:rest[x][i].filter(v=>other.includes(v));}}}
 for(let i=0;i<N;i++)assert(pos[i]===B.count[i]*5,'all blocker raw lists');
 function closure(x,y,z){if(!first[x])return true;let i=first[x].indexOf(y);if(i>=0&&(!rest[x][i]||rest[x][i].includes(z)))return true;i=first[x].indexOf(z);return i>=0&&(!rest[x][i]||rest[x][i].includes(y));}
 let blocked=new Map,stats={checks1,checks2:0,blockedGenerated:0,blockedClosure:0,blockedValid:0,validSingleTotal:0,validSingleGP:0,majorityPairs:0,forbiddenTriples:0,safePruned:0,evaluated:0,affEvaluated:0,min:7,hist:{},baseTargetsHit:0};
 for(let x=0;x<N;x++)if(first[x])for(let [i,y] of first[x].entries()){let L=rest[x][i]||all;for(let z of L){if(z===x||z===y)continue;stats.blockedGenerated++;if(!closure(y,x,z)||!closure(z,x,y))continue;let k=key3(x,y,z);if(!blocked.has(k))blocked.set(k,[x,y,z].sort((a,b)=>a-b));}}
 stats.blockedClosure=blocked.size;
 // Independent raw blocker-list generation and direct intersection tests.
 let directSet=new Set,rawClosureTests=0;
 function cover(x,y,z){let C0=blocks[x];for(let k=0;k<C0.length;k+=5){let ok=false;for(let j=k;j<k+5;j++)if(C0[j]===y||C0[j]===z){ok=true;break;}rawClosureTests++;if(!ok)return false;}return true;}
 for(let x=0;x<N;x++)if(B.count[x]){let C0=blocks[x];for(let k=0;k<5;k++){let y=C0[k],choices=all;for(let j=0;j<C0.length;j+=5){let ok=false;for(let p=j;p<j+5;p++)if(C0[p]===y)ok=true;if(!ok){choices=Array.from(C0.slice(j,j+5));break;}}
 for(let z of choices)if(z!==x&&z!==y&&cover(y,x,z)&&cover(z,x,y)&&cover(x,y,z))directSet.add(key3(x,y,z));}}
 assert(directSet.size===blocked.size&&[...directSet].every(k=>blocked.has(k)),'independent literal blocker-list triple generation matches all');
 let single=new Set(B.valid),wanted=new Set,used=new Set;for(let t of blocked.values()){for(let i of t)used.add(i);for(let [i,j] of C(3,2))wanted.add(key2(t[i],t[j]));}
 let repair=new Map,forbidden=new Set,raw=Array.from({length:N},(_,i)=>used.has(i)?new Int16Array(660*6):null),at=new Int32Array(N);
 for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let R=gpRelation(A.ids,Sm,J.map(i=>L[i])),s=gpSigns(A.signs,R),p=s[0]===s[1]?2:s[0]===s[2]?1:0,q=[0,1,2].filter(i=>i!==p);stats.checks2++;
 for(let x of R)if(raw[x])for(let y of R)raw[x][at[x]++]=y;
 for(let a of [R[2*q[0]],R[2*q[0]+1]])for(let b of [R[2*q[1]],R[2*q[1]+1]]){let k=key2(a,b);if(!(wanted.has(k)||single.has(a)&&single.has(b)))continue;let other=R.filter(x=>x!==a&&x!==b);repair.set(k,repair.has(k)?repair.get(k).filter(x=>other.includes(x)):other);}
 for(let a of [R[2*p],R[2*p+1]])for(let k of q){let b=R[2*k],c=R[2*k+1],z=key3(a,b,c);if(blocked.has(z))forbidden.add(z);}
 }}
 for(let i of used)assert(at[i]===660*6,'all actual affected GP relation entries');
 stats.majorityPairs=repair.size;stats.forbiddenTriples=forbidden.size;
 function pairOK(a,b,c){let q=repair.get(key2(a,b));return !q||q.includes(c);}
 let invalidSingles=new Set;for(let [m,L] of repair){let a=Math.floor(m/N),b=m%N;if(!single.has(a)||!single.has(b))continue;for(let c of B.valid)if(c!==a&&c!==b&&!L.includes(c))invalidSingles.add(key3(a,b,c));}
 let directGPchecks=0,directBlockedValid=0;
 function directGP(t){let [a,b,c]=t;function s(i){return A.signs[i]*(i===a||i===b||i===c?-1:1);}for(let x of t){let R=raw[x];for(let k=0;k<R.length;k+=6){directGPchecks++;let p=s(R[k])*s(R[k+1]),q=-s(R[k+2])*s(R[k+3]),r=s(R[k+4])*s(R[k+5]);if(p===q&&q===r)return false;}}return true;}
 let trace=flipTraceBank(A),I=independentFastAll(A),base=trace.F5.filter((_,i)=>trace.cov[i]===0),baseAdd=new Uint8Array(N),tested=0,baseTargets=new Set(base.flatMap(m=>{let L=Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1);return [...C(5,3)].map(J=>mask(J.map(i=>L[i])));})),out=[],low=[],ledger=[],indSafe=0;
 function checkAdd(i){if(!baseAdd[i]){let r=summarizeFlip(A,trace,[i]),hit=r.add.some(t=>baseTargets.has(t)),rawHit=false;
 for(let [ri,t] of trace.affected[i]){let F=trace.rows[ri],I=F.I^t,k=pc(I);if(k<=3)for(let m of F.c[3-k])if(baseTargets.has(m|I))rawHit=true;}
 assert(hit===rawHit,'independent base-absent target entry comparison');baseAdd[i]=hit?2:1;tested++;}return baseAdd[i]===2;}
 function evaluate(t,kind){let [a,b,c]=t,ok=pairOK(a,b,c)&&pairOK(a,c,b)&&pairOK(b,c,a)&&!(kind==='blocked'&&forbidden.has(key3(a,b,c)));if(kind==='blocked'){let d=directGP(t);assert(ok===d,'direct full affected-GP triple match');if(d)directBlockedValid++;}else assert(ok===!invalidSingles.has(key3(a,b,c)),'independent invalid-single-triple union match');if(!ok)return;
 if(kind==='blocked')stats.blockedValid++;else stats.validSingleGP++;
 let L=t.map(i=>trace.affected[i]),ov=L[0].some(x=>L[1].some(y=>x[0]===y[0])||L[2].some(y=>x[0]===y[0]))||L[1].some(x=>L[2].some(y=>x[0]===y[0]));if(!ov&&!t.some(checkAdd)){stats.safePruned++;return;}
 let r=summarizeFlip(A,trace,t,true),q=I.check(t,true);assert(r.s===q.s&&r.T===q.T&&JSON.stringify(r.safe)===JSON.stringify(q.safe),'independent full reconstructed trace/safe masks triple');indSafe+=q.s;ledger.push([t,r.T,r.s]);let aff=t.some(i=>A.masks[i]>>16&1);stats.evaluated++;if(aff)stats.affEvaluated++;stats.min=Math.min(stats.min,r.s);stats.hist[r.s]=(stats.hist[r.s]||0)+1;let holes=r.add.filter(v=>base.some(f=>(f&v)===v));if(holes.length){stats.baseTargetsHit++;out.push({t,kind,aff,s:r.s,T:r.T,holes});}if(r.s<7)low.push({t,W:t.map(i=>A.I[i]),kind,aff,r});}
 for(let J of C(B.valid.length,3)){stats.validSingleTotal++;evaluate(J.map(i=>B.valid[i]),'single');}
 for(let t of blocked.values())evaluate(t,'blocked');
 assert(directBlockedValid===stats.blockedValid&&stats.validSingleTotal-invalidSingles.size===stats.validSingleGP,'all independent GP counts');
 return {stats,independent:{directSet:directSet.size,rawClosureTests,invalidSingles:invalidSingles.size,directGPchecks,directBlockedValid,baseTargetChecks:tested,safeMasks:indSafe},out,low,ledgerSHA256:sha(JSON.stringify(ledger))};}
