// Independent signed cycle gas conditional ratio on fixed L3 non-Polya subdivision.
function run(){const L=3,adj=[[],[],[]],routes={};for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let p=i,route=[i];for(let k=1;k<L;k++){let v=adj.length;adj.push([-1]);adj[p].push(v);p=v;route.push(v)}adj[p].push(j);routes[i+":"+j]=route}
const n=adj.length,cycle=routes["0:1"].concat(routes["1:0"]),selectedPairs=cycle.map((x,i)=>[x,cycle[(i+1)%cycle.length]]);
let sum=0n,excluded=0n,included=0n,acyclic=0n;for(let w=0;w<1<<n;w++){let succ=adj.map((a,i)=>a[(w>>i)&1]),done=new Set(),count=0,ok=true;for(let i=0;i<n;i++){let p=new Map(),v=i;while(v>=0&&!done.has(v)&&!p.has(v)){p.set(v,p.size);v=succ[v]}if(v>=0&&p.has(v)){count++;if((p.size-p.get(v))%2)ok=false}for(const a of p.keys())done.add(a)}if(count===0)acyclic++;if(ok){let wt=2n**BigInt(count);sum+=wt;if(selectedPairs.every(([a,b])=>succ[a]===b))included+=wt;else excluded+=wt}}
if(sum!==34176n||excluded+included!==sum||included!==1024n)throw Error("conditional");
return {n,policies:1<<n,selectedCycleLength:cycle.length,Ztilt:String(sum),excluded:String(excluded),included:String(included),conditional:[String(included),String(sum)],acyclic:String(acyclic),scope:"finite actual semantic selected options, signed cycle conditional check, not highgirth asymptotic sampler"}
}
run()
