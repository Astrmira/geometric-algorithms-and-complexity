function run(){
function red(B,x){for(let i=B.length-1;i>=0;i--)if(B[i]&&(x>>i&1))x^=B[i];return x}
function add(B,x){let R=B.slice();x=red(R,x);if(!x)return null;let i=31-Math.clz32(x);for(let j=i+1;j<R.length;j++)if((R[j]||0)&(1<<i))R[j]^=x;R[i]=x;return R}
function basis(T){let B=[];for(let v of T){let R=add(B,v);if(R)B=R}return B}
function rank(T){return basis(T).filter(Boolean).length}
function id(B,d){return Array.from({length:d},(_,j)=>B[j]||0).join(',')}
function allPlanes(d){let M=new Map;for(let a=1;a<(1<<d);a++)for(let b=a+1;b<(1<<d);b++){let P=[a,b,a^b].sort((a,b)=>a-b);M.set(P.join(','),P)}return [...M.values()]}
function allSpaces(d,k){let A=[[]];for(let j=1;j<=k;j++){let M=new Map;for(let H of A)for(let v=1;v<(1<<d);v++){let R=add(H,v);if(R)M.set(id(R,d),R)}A=[...M.values()]}return A}
function missing(E,H){return E.reduce((s,e)=>s+(e.P.some(v=>red(H,v)===0)?0n:e.w),0n)}
function gcd(a,b){while(b){let r=a%b;a=b;b=r}return a}
let seed=0x102e4acf;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
let instances=[];
for(let i=0;i<34;i++){let d=3+i%3,k=1+i%Math.min(2,d-1),P=allPlanes(d),m=Math.min(P.length,5+rnd()%9);for(let j=P.length-1;j>0;j--){let t=rnd()%(j+1);[P[j],P[t]]=[P[t],P[j]]}instances.push({name:"r"+i,d,k,E:P.slice(0,m).map(C=>({P:C,w:BigInt(1+rnd()%13)}))})}
instances.push({name:"huge-heavy-star",d:4,k:1,E:allPlanes(4).map((P,i)=>({P,w:P.includes(1)?(1n<<BigInt(100+i%3))+BigInt(i+1):1n}))});
{let E=[];for(let j=1;j<=14;j++)E.push({P:[1,1<<j,(1<<j)^1],w:5n});for(let j=15;j<=22;j+=2)E.push({P:[1<<j,1<<(j+1),(1<<j)^(1<<(j+1))],w:1n});instances.push({name:"rank1-star-plus-noise",d:23,k:1,E})}
let totals={instances:0,skippedZeroOpt:0,optChecks:0,updates:0,coverUpdates:0,rankUpdates:0,paidUpdates:0,distanceChecks:0,heavyOwners:0,maxGridBits:0,maxSteps:0,maxRank:0,rankExceededK:0,maxMissRatio:0},out=[];
for(let {name,d,k,E} of instances){
let T=[...new Set(E.flatMap(e=>e.P))].sort((a,b)=>a-b),idx=new Map(T.map((v,i)=>[v,i]));
let Hs=k===1?T.map(v=>basis([v])):allSpaces(d,k),eta=null,star=null;for(let H of Hs){let m=missing(E,H);if(eta===null||m<eta){eta=m;star=H}}
totals.optChecks+=Hs.length;if(!eta){totals.skippedZeroOpt++;continue}totals.instances++;
let n=T.length,N=n+E.length,D=1n,A=[],B=[];
for(let e of E){let w=e.w;if(w>eta){totals.heavyOwners++;let h=gcd(eta,w),a=eta/h,b=w/h;A.push([a,b]);B.push([1n,1n]);D=D*b/gcd(D,b)}else{let h=gcd(w,eta),a=w/h,b=eta/h;A.push([1n,1n]);B.push([a,b]);D=D*b/gcd(D,b)}}
let a=A.map(([x,y])=>x*(D/y)),b=B.map(([x,y])=>x*(D/y)),Q=24n*BigInt(N)*D,u=Array(N).fill(0n),goal=Array(N).fill(0n);
for(let j=0;j<n;j++)if(!red(star,T[j]))goal[j]=Q;
for(let i=0;i<E.length;i++)if(!E[i].P.some(v=>!red(star,v))){if(E[i].w>eta||a[i]!==D)throw Error('hidden heavy miss');goal[n+i]=Q}
function greedy(x){let R=[],B=[];for(let j of Array.from({length:n},(_,i)=>i).sort((i,j)=>x[i]>x[j]?-1:x[i]<x[j]?1:i-j)){let C=add(R,T[j]);if(C){R=C;B.push(j)}}return B}
function rankWeight(x){return greedy(x).reduce((s,j)=>s+x[j],0n)}
function paid(x){return b.reduce((s,bj,i)=>s+bj*x[n+i],0n)}
function cover(x,i){return E[i].P.reduce((s,v)=>s+D*x[idx.get(v)],a[i]*x[n+i])}
if(rankWeight(goal)>BigInt(k)*Q||paid(goal)>D*Q||E.some((_,i)=>cover(goal,i)<D*Q))throw Error('exact comparator infeasible');
function dist(x){return x.reduce((s,z,j)=>s+(z-goal[j])**2n,0n)}
let old=dist(u),updates=0,cap=N*N*24*24;
for(;;){let C=null,kind='';let G=greedy(u),r=G.reduce((s,j)=>s+u[j],0n);
if(24n*r>BigInt(24*k+1)*Q){C=G.map(j=>[j,D]);kind='rank'}
else if(24n*paid(u)>25n*D*Q){C=b.map((bj,i)=>[n+i,bj]);kind='paid'}
else{for(let i=0;i<E.length;i++)if(24n*cover(u,i)<23n*D*Q){C=E[i].P.map(v=>[idx.get(v),-D]);C.push([n+i,-a[i]]);kind='cover';break}}
if(!C)break;
for(let [j,c] of C){let v=u[j]-c;u[j]=v<0n?0n:v>Q?Q:v}
let now=dist(u);if(old-now<=BigInt(N)*D*D)throw Error('distance descent');old=now;totals.distanceChecks++;updates++;totals[kind+'Updates']++;if(updates>cap)throw Error('iteration bound');
}
let S=T.filter((_,j)=>12n*u[j]>=Q),H=basis(S),r=H.filter(Boolean).length,miss=missing(E,H);
if(2n*miss>3n*eta||r>12*k)throw Error('rounding guarantee');for(let i=0;i<E.length;i++)if(!E[i].P.some(v=>red(H,v)===0)){if(8n*a[i]*u[n+i]<=5n*D*Q)throw Error('paid threshold')}
// The stronger rounded bound uses y>17/24, not merely 5/8.
for(let i=0;i<E.length;i++)if(!E[i].P.some(v=>red(H,v)===0)&&24n*a[i]*u[n+i]<=17n*D*Q)throw Error('strict threshold');
totals.updates+=updates;totals.maxGridBits=Math.max(totals.maxGridBits,Q.toString(2).length);totals.maxSteps=Math.max(totals.maxSteps,updates);totals.maxRank=Math.max(totals.maxRank,r);if(r>k)totals.rankExceededK++;totals.maxMissRatio=Math.max(totals.maxMissRatio,Number(miss)/Number(eta));
out.push({name,d,k,m:E.length,eta:String(eta),miss:String(miss),rank:r,updates,gridBits:Q.toString(2).length,heavy:E.filter(e=>e.w>eta).length});
}
return{totals,examples:out.filter(x=>x.name.startsWith('huge')||x.name.startsWith('rank1')||x.rank>x.k).slice(-12)};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
