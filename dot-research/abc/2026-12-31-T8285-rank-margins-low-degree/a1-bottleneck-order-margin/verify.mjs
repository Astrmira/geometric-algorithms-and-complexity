function controls(){
 let rng=0x2ab4431f,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>Math.floor(rand()*n/4294967296),stats={stocks:0,strictStocks:0,orders:0,weakWitnesses:0,strictWitnesses:0,pathRadius:0,terminalBuffer:0,noiseCubes:0,boxBanks:0,boxOrders:0,boxFeasible:0,boxInfeasible:0,checks:0,example:null};
 function C(b,w){stats.checks++;if(!b)throw Error(w)}
 let perms={};function perm(n){if(perms[n])return perms[n];let out=[];function rec(a,m){if(a.length===n){out.push(a);return}for(let i=0;i<n;i++)if(!(m>>i&1))rec(a.concat(i),m|1<<i)}rec([],0);return perms[n]=out}
 let P=[];for(let a=-65;a<=65;a++)for(let b=-65;b<=65;b++)if(a*a+b*b===4225)P.push([a,b]);let dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
 function path(G,score,s){let p=[s];while(true){let a=s;for(let j of G[s])if(score[j]>score[a]||(a!==s&&score[j]===score[a]&&j<a))a=j;if(a===s)return p;C(score[a]>score[s]&&p.length<G.length,'strict finite graph path');p.push(a);s=a}}
 function radius(s,G,start){let n=s.length,base=path(G,s,start),minP=Infinity,minT=Infinity,best=null;
 for(let pi of perm(n)){let B=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)B=Math.max(B,s[pi[j]]-s[pi[i]]);let y2=Array(n);for(let i=n-1;i>=0;i--)y2[pi[i]]=Math.max(2*s[pi[i]]-B,i+1<n?y2[pi[i+1]]:-Infinity);
 C(y2.every((v,i)=>Math.abs(v-2*s[i])<=B)&&pi.every((a,i)=>i===0||y2[pi[i-1]]>=y2[a]),'weak bottleneck feasible');stats.weakWitnesses++;
 let Q=8*n,z=y2.map(x=>x*(Q/2));for(let i=0;i<n;i++)z[pi[i]]+=n-i;C(z.every((v,i)=>Math.abs(v-Q*s[i])<=Q*B/2+n)&&pi.every((a,i)=>i===0||z[pi[i-1]]>z[a]),'strict arbitrarily-small extra order witness');stats.strictWitnesses++;
 let p=path(G,z,start);if(p.join(',')!==base.join(','))minP=Math.min(minP,B);if(p.at(-1)!==base.at(-1)&&B<minT){minT=B;best={pi,B,y2}}stats.orders++;
 }C(minT>=minP,'terminal margin dominates path');
 if(new Set(s).size===s.length){let v=Infinity;for(let i=0;i<base.length;i++){let u=base[i],a=i+1<base.length?base[i+1]:u;for(let b of [u,...G[u]])if(b!==a)v=Math.min(v,s[a]-s[b])}C(v===minP,'exact strict greedy path margin via all permutations');stats.pathRadius++}
 if(minT>minP&&minP<Infinity)stats.terminalBuffer++;
 if(best){let E=2*best.B+1,Q=32*n,y=best.y2.map(v=>v*(Q/2));for(let i=0;i<n;i++)y[best.pi[i]]+=(n-i)*4*E;C(y.every((v,i)=>Math.abs(v-Q*s[i])+E<=Q*E/2),'entire noise cube in density inner cube');for(let i=1;i<n;i++)C(y[best.pi[i-1]]-y[best.pi[i]]>2*E,'every point of noise cube realizes different order');stats.noiseCubes++}
 return {minP,minT,base}
 }
 for(let t=0;t<260;t++){let n=3+ri(4),X=[];while(X.length<n){let p=P[ri(P.length)];if(!X.includes(p))X.push(p)}let q=P[ri(P.length)],s=X.map(x=>dot(x,q)),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&ri(100)<60));radius(s,G,ri(n));stats.stocks++;if(new Set(s).size===s.length)stats.strictStocks++}
 for(let t=0;t<300;t++){let n=3+ri(4),L=Array.from({length:n},()=>ri(40)-20),U=L.map(v=>v+ri(20));for(let pi of perm(n)){let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(U[pi[i]]<=L[pi[j]])ok=false;if(ok){let Q=2*n,y=Array(n);for(let i=0;i<n;i++){y[pi[i]]=Q*L[pi[i]];for(let j=i+1;j<n;j++)y[pi[i]]=Math.max(y[pi[i]],Q*L[pi[j]]+j-i)}C(y.every((x,i)=>x>=Q*L[i]&&x<=Q*U[i])&&pi.every((a,i)=>i===0||y[pi[i-1]]>y[a]),'explicit strict interval-order realization');stats.boxFeasible++}else{C(pi.some((a,i)=>pi.slice(i+1).some(b=>U[a]<=L[b])),'strict order direct pair impossibility');stats.boxInfeasible++}stats.boxOrders++}stats.boxBanks++}
 let r=radius([-50,0,1,80],[[1,2],[3],[3],[]],0);C(r.minP===1&&r.minT===51,'exact terminal buffer example');stats.example={scores:[-50,0,1,80],pathMarginHalfUnits:r.minP,terminalMarginHalfUnits:r.minT,ratio:r.minT/r.minP};
 return stats
}
console.log(JSON.stringify(controls(),null,2))