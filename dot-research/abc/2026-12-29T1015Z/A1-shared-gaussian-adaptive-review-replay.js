// Exact rational replay for adaptive shared-Gaussian numerical-comparison verification.
// Samples are deterministic latent vectors, not an empirical Gaussian probability estimate.
"use strict";
const ok=(b,s)=>{if(!b)throw Error(s)},gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a<0n?-a:a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);ok(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},Z=R(0),ONE=R(1),C=(a,b)=>{let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0},sg=a=>C(a,Z),add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-a[1]*b[0],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),sq=a=>dot(a,a),sum=(a,b)=>a.map((x,i)=>add(x,b[i])),dif=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,r)=>a.map(x=>mul(x,r)),Mv=(A,v)=>A.map(r=>dot(r,v)),pt=(...v)=>v.map(x=>R(x));
function rank(V){let piv=[];for(let row of V){let v=row.slice();for(let b of piv){let f=v[b.i];if(sg(f))v=v.map((z,i)=>sub(z,mul(f,b.v[i])))}let i=v.findIndex(sg);if(i>=0){let f=v[i];v=v.map(x=>div(x,f));piv.push({i,v})}}return piv.length}
let dat={banks:0,policies:0,pathsEqual:0,pathsDifferent:0,zeroQueries:0,informativeQueries:0,initialActiveRankSum:0,maxQueries:0,maxActiveRank:0,posteriorRankDropChecks:0,pastObservationChecks:0,committedActions:0,statesWithNoNewQueries:0,adaptiveStatesWithUpdates:0,fallbacks:0,zeroRankFinal:0,deterministicZeroVarianceComparisons:0,pointwiseCounterexample:0};
function trial(S,G,prio,mu0,L,latent,strict,record=true){let n=S.length,d=S[0].length,H=G.map((v,i)=>[i,...v]),norm=S.map(sq),actual=sum(mu0,Mv(L,latent)),E=[];for(let v=0;v<n;v++)for(let i=0;i<H[v].length;i++)for(let j=i+1;j<H[v].length;j++)E.push(scale(dif(S[H[v][j]],S[H[v][i]]),R(2)));
 let mu=mu0.slice(),Sig=L.map(u=>L.map(v=>dot(u,v))),observed=[],queries=0,actions=0,state=[0],fallback=false,activeRank=()=>rank(E.map(u=>Mv(Sig,u))),r0=activeRank();
 const variance=u=>dot(u,Mv(Sig,u)),value=(i,q)=>sub(norm[i],mul(R(2),dot(S[i],q)));
 function observe(v){let w=Mv(Sig,v),var0=dot(v,w);ok(sg(var0)>0,"informative comparison");let obs=dot(v,actual),res=sub(obs,dot(v,mu)),old=activeRank();
  mu=sum(mu,scale(w,div(res,var0)));Sig=Sig.map((u,i)=>u.map((a,j)=>sub(a,div(mul(w[i],w[j]),var0))));queries++;observed.push([v,obs]);
  ok(activeRank()===old-1,"active rank drops exactly one");if(record)dat.posteriorRankDropChecks++;
  for(let [a,b]of observed){ok(!C(dot(a,mu),b)&&!sg(variance(a)),"earlier comparison replay");if(record)dat.pastObservationChecks++}
 }
 function exactPath(){let p=[0];for(;;){let a=p.at(-1),j=winner(a,actual);if(j===a||strict&&!C(value(j,actual),value(a,actual)))return p;p.push(j);ok(p.length<=n,"exact path descends")}}
 function winner(x,q){let j=x;for(let y of G[x])if(C(value(y,q),value(j,q))<0||!C(value(y,q),value(j,q))&&prio[y]<prio[j])j=y;return j}
 function risks(x,j){let a=[],total=Z;for(let i of H[x])if(i!==j){let u=scale(dif(S[j],S[i]),R(2)),f=sub(value(i,mu),value(j,mu)),v=variance(u);ok(sg(f)>=0&&sg(v)>=0,"posterior margins PSD");
  let bound=sg(v)?div(v,add(v,mul(f,f))):Z;if(!sg(v)&&record)dat.deterministicZeroVarianceComparisons++;a.push({i,u,f,v,bound});total=add(total,bound)}return{a,total}}
 const budget=R(1,100*n); // exact rational Cantelli risk instead of analytic Φ
 for(;;){let x=state.at(-1),before=queries,j;
  for(;;){j=winner(x,mu);let q=risks(x,j);if(C(q.total,budget)<=0)break;let cand=q.a.filter(z=>sg(z.v)).sort((a,b)=>-C(a.bound,b.bound));ok(cand.length,"risk requires informative compare");observe(cand[0].u)}
  if(record){dat[queries===before?"statesWithNoNewQueries":"adaptiveStatesWithUpdates"]++;dat.committedActions++}
  actions++;let stop=j===x;if(strict&&j!==x){let u=scale(dif(S[x],S[j]),R(2)),f=sub(value(x,mu),value(j,mu));if(!sg(f)){ok(!sg(variance(u)),"strict tentative tie with uncertainty cannot pass risk budget");stop=true}}
  if(stop)break;
  if(state.includes(j)||actions>=n){fallback=true;if(record)dat.fallbacks++;let e;while((e=E.find(u=>sg(variance(u)))))observe(e);state=exactPath();break}
  state.push(j)
 }
 ok(queries<=r0,"informative queries ≤ initial active covariance rank");
 let truth=exactPath(),same=state.join(",")===truth.join(",");if(record){dat.policies++;dat.initialActiveRankSum+=r0;dat.informativeQueries+=queries;dat.maxQueries=Math.max(dat.maxQueries,queries);dat.maxActiveRank=Math.max(dat.maxActiveRank,r0);if(!queries)dat.zeroQueries++;dat[same?"pathsEqual":"pathsDifferent"]++;if(!activeRank())dat.zeroRankFinal++}
 return {same,queries,truth,state,r0}
}
let seed=43891;function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%k}
for(let bank=0;bank<150;bank++){let n=4+bank%5,d=3+bank%4,r=1+bank%d,S=[];while(S.length<n){let p=Array.from({length:d},()=>R(rng(17)-8));if(!S.some(q=>q.every((x,i)=>!C(x,p[i]))))S.push(p)}
 let G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&rng(4)<2)),prio=S.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rng(i+1);[prio[i],prio[j]]=[prio[j],prio[i]]}
 let L=Array.from({length:d},()=>Array.from({length:r},()=>R(rng(9)-4,bank%3?1:200))),mu=Array.from({length:d},()=>R(rng(41)-20)),latent=Array.from({length:r},()=>R(rng(9)-4));
 // Alternate a low residual covariance subset for zero-measurement cases and correlated dense directions.
 for(let strict of [false,true])trial(S,G,prio,mu,L,latent,strict);dat.banks++
}
// Exact pointwise tail counterexample: a certified low-probability error is not impossible.
let tail=trial([pt(0,-1),pt(0,1)],[[1],[0]],[0,1],pt(0,-1),[[Z],[R(1,1000)]],[R(2000)],true,false);
ok(!tail.same&&!tail.queries,"adversarial pointwise Gaussian-support tail");dat.pointwiseCounterexample=1;
// Original-covariance PCA counter: in diag(M²,1), every geometric comparison normal is y-only.
dat.rawPCA={ambientVarianceX:10000,ambientVarianceY:1,rawProjectionTerminalError:"1/2",normalProjectionTerminalError:"0"};
console.log(JSON.stringify(dat,null,2));