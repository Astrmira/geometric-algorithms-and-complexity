function controls(){
 let rng=0x18a46ed9,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>rand()%n,stats={stocks:0,starts:0,firstDivergence:0,finalMismatch:0,escape:0,benignDivergence:0,escapeReturns:0,escapeInequalities:0,reunionEpisodes:0,reunionCertified:0,intervalBanks:0,offlineSubsets:0,offlineOptima:0,certificateChecks:0,onlineReads:0,witnessHits:0,maxRatio:0,maxR:0,checks:0};
 function C(b,w){stats.checks++;if(!b)throw Error(w)}
 let P=[];for(let i=-65;i<=65;i++)for(let j=-65;j<=65;j++)if(i*i+j*j===4225)P.push([i,j]);const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
 for(let t=0;t<850;t++){let n=6+ri(Math.min(22,P.length-6)),X=[];while(X.length<n){let p=P[ri(P.length)];if(!X.includes(p))X.push(p)}let q=P[ri(P.length)],f=X.map(x=>dot(q,x)),hat=f.map(x=>x+ri(5001)-2500),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&ri(100)<25));
 function successor(score){return score.map((v,i)=>{let b=i;for(let j of G[i])if(score[j]>score[b]||(b!==i&&score[j]===score[b]&&j<b))b=j;return b})}
 let S=successor(f),H=successor(hat);
 function path(A,s,score){let p=[s];while(A[s]!==s){let v=A[s];C(score[v]>score[s]&&p.length<=n,'true strict successor termination');p.push(v);s=v}return p}
 let root=S.map((_,i)=>path(S,i,f).at(-1));
 for(let s0=0;s0<n;s0++){let P=path(S,s0,f),Q=path(H,s0,hat),first=-1,escape=false;for(let k=0;k<Math.min(P.length,Q.length);k++){let s=P[k];if(s!==Q[k])break;if(S[s]!==H[s]){first=k;break}}
  for(let k=0;k<Q.length;k++){let s=Q[k],b=H[s],a=S[s],bad=b===s?s!==root[s]:root[b]!==root[s];if(bad){escape=true;C(hat[b]>=hat[a]&&hat[b]-f[b]-(hat[a]-f[a])>=f[a]-f[b],'necessary cross-class error comparison');stats.escapeInequalities++}}
  let different=P.at(-1)!==Q.at(-1);C(!different||escape,'no escape terminal invariant');C(first!==-1||!different,'first divergence condition');stats.starts++;stats.firstDivergence+=+(first>=0);stats.finalMismatch+=+different;stats.escape+=+escape;stats.benignDivergence+=+(first>=0&&!escape);stats.escapeReturns+=+(escape&&!different);
  let pos=new Map(P.map((s,i)=>[s,i])),J=Array(n).fill(-1);for(let s=0;s<n;s++){let z=s;for(let i=0;i<=n;i++){if(pos.has(z)){J[s]=pos.get(z);break}if(S[z]===z)break;z=S[z]}}
  for(let s=0;s<n;s++)if(J[s]>=0&&!pos.has(s)){stats.reunionEpisodes++;let z=s,j=J[s],good=true,seen=0;while(!pos.has(z)){let v=H[z];if(v===z||J[v]!==j){good=false;break}C(!(seen>>v&1),'off-trunk finite strict path');seen|=1<<z;z=v}if(good){C(pos.has(z)&&pos.get(z)===j,'reunion exact trunk index');stats.reunionCertified++}}
 }
 stats.stocks++}
 for(let t=0;t<2400;t++){let n=2+ri(9),np=1+ri(Math.min(n,7)),cN=2+ri(4),L=[],U=[],V=[],K=[],pg=[],cost=Array.from({length:np},()=>1+ri(20));
 for(let i=0;i<n;i++){let l=ri(40)-20,u=l+ri(30);L.push(l);U.push(u);V.push(l+ri(u-l+1));K.push(ri(cN));pg.push(ri(np))}
 // fixed priorities: lower candidate ID wins scalar ties
 let gt=(v,i,w,j)=>v>w||v===w&&i<j,ge=(v,i,w,j)=>v>w||v===w&&i<=j,
  winner=V.reduce((a,v,i)=>gt(v,i,V[a],a)?i:a,0),cls=K[winner],FULL=(1<<np)-1;
 function state(mask){let lo=L.map((x,i)=>mask>>pg[i]&1?V[i]:x),hi=U.map((x,i)=>mask>>pg[i]&1?V[i]:x),a=0;for(let i=1;i<n;i++)if(gt(hi[i],i,hi[a],a))a=i;let A=K[a],b=-1,l=a;for(let i=0;i<n;i++){if(K[i]===A&&gt(lo[i],i,lo[l],l))l=i;if(K[i]!==A&&(b<0||gt(hi[i],i,hi[b],b)))b=i}let cert=b<0||gt(lo[l],l,hi[b],b);
  let poss=new Set();for(let i=0;i<n;i++){let win=true;for(let j=0;j<n;j++)if(i!==j&&!gt(hi[i],i,lo[j],j)){win=false;break}if(win)poss.add(K[i])}
  C(cert===(poss.size===1),'class certificate endpoints equivalence');if(cert)C(A===cls,'actual class');stats.certificateChecks++;return {lo,hi,a,b,A,l,cert}
 }
 let opt=Infinity,opts=[];for(let mask=0;mask<=FULL;mask++){let z=state(mask),p=cost.reduce((s,c,j)=>s+(mask>>j&1?c:0),0);stats.offlineSubsets++;if(z.cert){if(p<opt){opt=p;opts=[mask]}else if(p===opt)opts.push(mask)}}
 let cur=0,res=cost.slice(),paid=0,lambdaSum=0,rmax=0;while(true){let z=state(cur);if(z.cert)break;let W=0,RA=0;for(let i=0;i<n;i++)if(K[i]===z.A&&gt(z.hi[i],i,z.hi[z.b],z.b)&&!(cur>>pg[i]&1)){W|=1<<pg[i];RA|=1<<pg[i]}if(!(cur>>pg[z.b]&1))W|=1<<pg[z.b];
 C(W!==0,'unresolved witness nonempty');rmax=Math.max(rmax,RA.toString(2).split('1').length-1);
 for(let optmask of opts){C((optmask&~cur&W)!==0,'every offline optimal certificate hits witness');stats.witnessHits++}
 let I=Array.from({length:np},(_,i)=>i).filter(i=>W>>i&1),d=Math.min(...I.map(i=>res[i]));for(let i of I)res[i]-=d;let pick=I.find(i=>res[i]===0);C(pick!==undefined,'residual tariff exhausted');cur|=1<<pick;paid+=cost[pick];lambdaSum+=d;stats.onlineReads++;
 }
 C(lambdaSum<=opt&&paid<=(rmax+1)*lambdaSum&&paid<=(rmax+1)*opt,'weighted class certificate guarantee');stats.intervalBanks++;stats.offlineOptima+=opts.length;stats.maxRatio=Math.max(stats.maxRatio,opt?paid/opt:1);stats.maxR=Math.max(stats.maxR,rmax);
 }
 return stats
}
console.log(JSON.stringify(controls(),null,2))