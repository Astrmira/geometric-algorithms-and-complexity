
function flipTraceBank(A){
 const all=65535,rows=[],rowId=new Int16Array(1<<16);rowId.fill(-1);let trIndex=new Int16Array(1<<16),tri=[...C(16,3)].map(mask);trIndex.fill(-1);for(let [i,t] of tri.entries())trIndex[t]=i;
 const F5=[...C(16,5)].map(mask),fiveOf=tri.map(t=>{let ids=[];for(let [i,f] of F5.entries())if((t&f)===t)ids.push(i);return ids;});
 for(let [ri,F] of [...C(16,4)].entries()){let m=mask(F),pole=A.signs[A.ids[m|1<<16]],I=0,c=Array.from({length:4},(_,h)=>[...C(4,h)].map(J=>mask(J.map(j=>F[j]))));for(let i=0;i<16;i++)if(!(m>>i&1)){let s=A.signs[A.ids[m|1<<i]]*(F.filter(j=>j>i).length%2?-1:1);if(s!==pole)I|=1<<i;}rowId[m]=ri;rows.push({m,I,c});}
 function traces(r,I){let k=pc(I);return k>3?[]:r.c[3-k].map(a=>trIndex[a|I]);}
 let count=new Int16Array(tri.length);for(let r of rows)for(let t of traces(r,r.I))count[t]++;let cov=new Int16Array(F5.length),safe=F5.length;for(let i=0;i<tri.length;i++)if(count[i])for(let j of fiveOf[i])if(cov[j]++===0)safe--;
 let affected=A.masks.map(m=>{if(m>>16&1){let F=m^(1<<16);return [[rowId[F],all^F]];}return Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1).map(i=>[rowId[m^1<<i],1<<i]);});
 return {rows,rowId,tri,trIndex,F5,fiveOf,count,cov,safe,affected,traces};}
function summarizeFlip(A,B,flips,detail=false){
 let rows=new Map,diff=new Map;for(let i of flips)for(let [r,m] of B.affected[i])rows.set(r,(rows.get(r)||0)^m);
 for(let [r,m] of rows){if(!m)continue;let R=B.rows[r];for(let t of B.traces(R,R.I))diff.set(t,(diff.get(t)||0)-1);for(let t of B.traces(R,R.I^m))diff.set(t,(diff.get(t)||0)+1);}
 let s=B.safe,T=Array.from(B.count).filter(x=>x>0).length,delta=[],add=[],remove=[];
 for(let [t,d] of diff){let b=B.count[t],a=b+d;assert(a>=0,'trace support count nonnegative');if(!b&&a){T++;add.push(B.tri[t]);for(let v of B.fiveOf[t]){if(B.cov[v]++===0)s--;delta.push([v,1]);}}else if(b&&!a){T--;remove.push(B.tri[t]);for(let v of B.fiveOf[t]){if(--B.cov[v]===0)s++;delta.push([v,-1]);}}}
 let safe=detail?B.F5.filter((_,i)=>B.cov[i]===0):null;for(let [v,d] of delta)B.cov[v]-=d;
 return {s,T,add:add.sort((a,b)=>a-b),remove:remove.sort((a,b)=>a-b),safe};}
function independentFlipTrace(A,flips){
 let T=new Set,sgn=i=>A.signs[i]*(flips.includes(i)?-1:1);for(let F of C(16,4)){let m=mask(F),p=sgn(A.ids[m|1<<16]),I=0;for(let i=0;i<16;i++)if(!(m>>i&1)){let z=sgn(A.ids[m|1<<i])*((F.filter(j=>j>i).length%2)?-1:1);if(z!==p)I|=1<<i;}let k=pc(I);if(k<=3)for(let J of C(4,3-k))T.add(I|mask(J.map(j=>F[j])));}
 let safe=[];for(let J of C(16,5)){let f=mask(J),ok=true;for(let K of C(5,3))if(T.has(mask(K.map(j=>J[j])))){ok=false;break;}if(ok)safe.push(f);}
 return {T:[...T].sort((a,b)=>a-b),safe};}

function independentFastAll(A){
 const triples=[...C(16,3)].map(mask),tr=new Int16Array(1<<16);tr.fill(-1);for(let [i,t] of triples.entries())tr[t]=i;const fives=[...C(16,5)].map(J=>({m:mask(J),T:[...C(5,3)].map(I=>tr[mask(I.map(i=>J[i]))])})),rows=[];
 for(let F of C(16,4)){let m=mask(F),p=A.ids[m|1<<16],out=Array.from({length:16},(_,i)=>i).filter(i=>!(m>>i&1)).map(i=>({bit:1<<i,id:A.ids[m|1<<i],sign:F.filter(j=>j>i).length%2?-1:1})),cs=Array.from({length:4},(_,k)=>[...C(4,k)].map(J=>mask(J.map(j=>F[j]))));let I=0;for(let j of out)if(A.signs[j.id]*j.sign!==A.signs[p])I|=j.bit;let k=pc(I),T=k<=3?cs[3-k].map(t=>tr[t|I]):[];rows.push({F,m,p,out,cs,I,T});}
 let touches=Array.from({length:A.I.length},()=>[]);for(let [r,F] of rows.entries()){touches[F.p].push(r);for(let j of F.out)touches[j.id].push(r);}
 const stamp=new Int32Array(rows.length),seen=new Uint8Array(triples.length),result=[];let iter=0;
 function check(flips,detail=false){iter++;seen.fill(0);for(let f of flips)for(let r of touches[f])stamp[r]=iter;function s(i){return A.signs[i]*(flips.includes(i)?-1:1);}
 for(let [r,F] of rows.entries()){if(stamp[r]!==iter){for(let t of F.T)seen[t]=1;continue;}let I=0,p=s(F.p);for(let j of F.out)if(s(j.id)*j.sign!==p)I|=j.bit;let k=pc(I);if(k<=3)for(let t of F.cs[3-k])seen[tr[t|I]]=1;}
 let safe=[],sf=0,t=0;for(let x of seen)t+=x;for(let F of fives){let ok=true;for(let q of F.T)if(seen[q]){ok=false;break;}if(ok){sf++;if(detail)safe.push(F.m);}}
 return {s:sf,T:t,safe};}return {check};}
