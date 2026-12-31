function run(){
 let seed=651837,rd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)},ck=(x,m)=>{if(!x)throw Error(m)},s={banks:0,positive:0,negative:0,masks:0,steps:0,witnessNecessity:0,onlinePageCost:0,offlinePageCost:0,maxNormalized:0,exactLowerBanks:0};
 function bank(S,L,U,P,C,pool,tau){
 let n=S.length,m=C.length,cost=mask=>C.reduce((t,x,i)=>t+((mask>>i&1)?x:0),0);
 const val=(a,i,mask)=>(mask>>P[i]&1)?S[i]:a[i],
 cert=(i,mask)=>Array.from({length:n},(_,j)=>j).every(j=>i===j||val(L,i,mask)+tau>=val(U,j,mask));
 let good=[],opt=Infinity;for(let mask=0;mask<1<<m;mask++){s.masks++;if(pool.some(i=>cert(i,mask))){good.push(mask);opt=Math.min(opt,cost(mask))}}
 let observed=L.slice(),upper=U.slice(),mask=0,res=C.slice(),dual=0,returned=-1;
 while(true){
 let live=pool.filter(i=>!observed.some((v,j)=>i!==j&&v>upper[i]+tau));
 if(!live.length)break;let ok=live.find(i=>upper.every((v,j)=>i===j||observed[i]+tau>=v));if(ok!==undefined){returned=ok;break}
 let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>upper[j]-upper[i]||i-j),a=order[0],b=order[1],labels=new Set;
 for(let i of live){let j=i===a?b:a;ck(j!==undefined&&upper[j]>observed[i]+tau,'blocker');if(observed[i]!==upper[i])labels.add(i);if(observed[j]!==upper[j])labels.add(j)}
 let W=[...new Set([...labels].map(i=>P[i]))],bits=W.reduce((t,p)=>t|(1<<p),0);ck(W.length>0&&W.length<=pool.length+1&&W.every(p=>!(mask>>p&1)),'page witness');
 for(let M of good){ck(M&bits,'every true offline feasible cert hits');s.witnessNecessity++}
 let delta=Math.min(...W.map(p=>res[p]));ck(delta>0,'res');dual+=delta;s.steps++;
 for(let p of W)res[p]-=delta;
 for(let p of W)if(res[p]===0){mask|=1<<p;for(let i=0;i<n;i++)if(P[i]===p)observed[i]=upper[i]=S[i]}
 }
 let feasible=pool.some(i=>Math.max(...S)-S[i]<=tau);ck(feasible===(opt<Infinity),'promise-free offline existence');ck((returned>=0)===feasible,'online existence');
 if(feasible){ck(cert(returned,mask)&&Math.max(...S)-S[returned]<=tau,'true robust answer');ck(dual<=opt&&cost(mask)<=(pool.length+1)*dual,'competitive');s.positive++;s.onlinePageCost+=cost(mask);s.offlinePageCost+=opt;if(opt>0)s.maxNormalized=Math.max(s.maxNormalized,cost(mask)/(opt*(pool.length+1)))}else s.negative++;
 s.banks++;return {opt,mask,returned}
 }
 for(let j=0;j<3000;j++){let n=2+rd(12),m=1+rd(Math.min(8,n)),pool=Array.from({length:n},(_,i)=>i).filter(()=>rd(3)!==0);if(!pool.length)pool=[rd(n)];let S=Array.from({length:n},()=>rd(22)-11),L=S.map(x=>x-rd(8)),U=S.map(x=>x+rd(8)),P=Array.from({length:n},(_,i)=>i<m?i:rd(m)),C=Array.from({length:m},()=>1+rd(9));bank(S,L,U,P,C,pool,1+rd(8))}
 // For the sharp lower construction enumerate every possible first outsider-read position, and every ordering of candidates is symmetric.
 for(let m=1;m<=12;m++){let n=m+1,L=Array(n).fill(0),U=Array(n).fill(2),P=Array.from({length:n},(_,i)=>i),C=Array(n).fill(1),tau=2;U[m]=3;
 for(let k=0;k<=m;k++){let S=Array(n).fill(0);if(k<m){S[m]=3;S[m-1]=2}
 // Reveal k zero candidates, then the outsider, and then the remaining candidates (last is high if k<m).
 let mask=0;for(let i=0;i<k;i++)mask|=1<<i;
 let cert=(i,M)=>(M>>i&1?S[i]:L[i])+tau>=Math.max(...U.filter((_,j)=>j!==i).map((_,a)=>{let j=a>=i?a+1:a;return M>>j&1?S[j]:U[j]}));
 ck(!Array.from({length:m},(_,i)=>i).some(i=>cert(i,mask)),'no early outsider cert');mask|=1<<m;
 if(k<m){for(let j=k;j<m-1;j++){ck(!Array.from({length:m},(_,i)=>i).some(i=>cert(i,mask)),'no early candidate cert');mask|=1<<j}
 ck(!Array.from({length:m},(_,i)=>i).some(i=>cert(i,mask)),'last high necessary');ck(cert(m-1,1<<(m-1)),'one read offline high');mask|=1<<(m-1)}
 else ck(cert(0,1<<m),'one read offline low outsider');
 ck(mask===(1<<n)-1&&Array.from({length:m},(_,i)=>i).some(i=>cert(i,mask)),'m+1 lower');s.exactLowerBanks++
 }
 }
 return s
}
console.log(JSON.stringify(run(),null,2))