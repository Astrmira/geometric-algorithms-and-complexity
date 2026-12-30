
function liftedSigns(P,M){
 const n=P.length+1,R=P.map(p=>{p=p.map(BigInt);let s=dot(p,p),v=BigInt(M);return [v*v+s,...p.map(a=>2n*v*a),s-v*v];}).concat([[1n,0n,0n,0n,1n]]);
 let I=[...C(n,5)],ids=new Int16Array(1<<n);ids.fill(-1);const signs=new Int8Array(I.length),masks=[];
 for(let [i,J] of I.entries()){let m=mask(J),d=determinant(J.map(j=>R[j]));assert(d!==0n,'main GP rank5 lifted signs');ids[m]=i;masks.push(m);signs[i]=sg(d);}
 return {n,R,I,ids,masks,signs};}
function gpRelation(ids,Sm,U){let [a,b,c,d]=U;return [ids[Sm|1<<a|1<<b],ids[Sm|1<<c|1<<d],ids[Sm|1<<a|1<<c],ids[Sm|1<<b|1<<d],ids[Sm|1<<a|1<<d],ids[Sm|1<<b|1<<c]];}
function gpSigns(signs,R,a=-1,b=-1){let z=R.map(i=>signs[i]*(i===a||i===b?-1:1));return [z[0]*z[1],-z[2]*z[3],z[4]*z[5]];}
function validGP(s){return !(s[0]===s[1]&&s[1]===s[2]);}
function gpBlockers(A){
 const {n,ids,signs,I}=A,partners=Array.from({length:I.length},()=>null),count=new Uint32Array(I.length);let checks=0;
 for(let S of C(n,3)){let Sm=mask(S),L=Array.from({length:n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let R=gpRelation(ids,Sm,J.map(i=>L[i])),s=gpSigns(signs,R);assert(validGP(s),'exact physical GP sign relation');checks++;
 let p=s[0]===s[1]?2:s[0]===s[2]?1:0;for(let i of [R[2*p],R[2*p+1]]){let other=R.filter(j=>j!==i);if(!count[i])partners[i]=other;else if(partners[i].length)partners[i]=partners[i].filter(j=>other.includes(j));count[i]++;}}}
 let valid=[],bad=0,nonempty=0,partnerEdges=0,hist={};for(let i=0;i<I.length;i++){if(!count[i])valid.push(i);else {bad++;let k=partners[i].length;hist[k]=(hist[k]||0)+1;if(k){nonempty++;partnerEdges+=k;}}}
 return {checks,count,partners,valid,bad,nonempty,partnerEdges,hist};}
function affected(A,i,a,b){
 const {n,I,masks,ids,signs}=A,W=I[i],M=masks[i],out=Array.from({length:n},(_,j)=>j).filter(j=>!(M>>j&1));let checks=0;
 for(let J of C(5,3)){let S=J.map(j=>W[j]),base=mask(S),p=W.filter(j=>!(base>>j&1));for(let L of C(out.length,2)){let U=p.concat(L.map(j=>out[j])).sort((a,b)=>a-b),R=gpRelation(ids,base,U);checks++;if(!validGP(gpSigns(signs,R,a,b)))return {ok:false,checks};}}
 return {ok:true,checks};}
function gpDoubleCandidates(A,B){let set=new Set,stats={initial:0,checks:0,validBoth:0,validBlocked:0,failed:0},good=[];function offer(i,j){if(i===j)return;let a=Math.min(i,j),b=Math.max(i,j),m=a*A.I.length+b;if(set.has(m))return;set.add(m);stats.initial++;
 if(B.count[a]&&!B.partners[a].includes(b)||B.count[b]&&!B.partners[b].includes(a)){stats.failed++;return;}
 let q=affected(A,a,a,b);stats.checks+=q.checks;if(!q.ok){stats.failed++;return;}let v=affected(A,b,a,b);stats.checks+=v.checks;if(!v.ok){stats.failed++;return;}good.push([a,b]);if(!B.count[a]&&!B.count[b])stats.validBoth++;else stats.validBlocked++;}
 for(let J of C(B.valid.length,2))offer(B.valid[J[0]],B.valid[J[1]]);for(let i=0;i<A.I.length;i++)if(B.count[i])for(let j of B.partners[i])offer(i,j);return {good,stats};}

function gpDoubleFast(A,B){
 let keys=new Map,stats={candidates:0,blockerRejected:0,relationChecks:0,majorityConflicts:0,validBoth:0,validBlocked:0},N=A.I.length;function offer(i,j){if(i===j)return;let a=Math.min(i,j),b=Math.max(i,j),m=a*N+b;if(keys.has(m))return;if(B.count[a]&&!B.partners[a].includes(b)||B.count[b]&&!B.partners[b].includes(a)){keys.set(m,-1);stats.blockerRejected++;return;}keys.set(m,1);stats.candidates++;}
 for(let [i,j] of C(B.valid.length,2))offer(B.valid[i],B.valid[j]);for(let i=0;i<N;i++)if(B.count[i])for(let j of B.partners[i])offer(i,j);
 for(let S of C(A.n,3)){let Sm=mask(S),L=Array.from({length:A.n},(_,i)=>i).filter(i=>!(Sm>>i&1));for(let J of C(L.length,4)){let R=gpRelation(A.ids,Sm,J.map(i=>L[i])),s=gpSigns(A.signs,R),p=s[0]===s[1]?2:s[0]===s[2]?1:0,q=[0,1,2].filter(i=>i!==p);stats.relationChecks++;for(let a of [R[2*q[0]],R[2*q[0]+1]])for(let b of [R[2*q[1]],R[2*q[1]+1]]){let k=Math.min(a,b)*N+Math.max(a,b);if(keys.get(k)===1){keys.set(k,0);stats.majorityConflicts++;}}}}
 let good=[];for(let [k,v] of keys)if(v===1){let a=Math.floor(k/N),b=k%N;good.push([a,b]);if(!B.count[a]&&!B.count[b])stats.validBoth++;else stats.validBlocked++;}good.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return {good,stats};}
