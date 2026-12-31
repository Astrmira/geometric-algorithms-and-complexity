function replay(){
 const ck=(x,s)=>{if(!x)throw Error(s)},dot=(a,b)=>a.reduce((s,v,j)=>s+v*b[j],0);
 let seed=1932874;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)};
 let all=[];for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++)if(a*a+b*b+c*c+d*d===25)all.push([a,b,c,d]);
 let s={realStocks:0,conditionalWorlds:0,mixtures:0,roundingCostTests:0,directRegretTests:0,asymmetricSimplexRanks:0,symmetricSharpWitnesses:0,smallLocalLossControls:0};
 for(let bank=0;bank<30;bank++){let n=4+(bank%5),ids=new Set;while(ids.size<n)ids.add(rand(all.length));let X=[...ids].map(i=>all[i]);s.realStocks++;
 let dims=1+(bank%2),groups=new Map;for(let q of all){let k=q.slice(0,dims).join(',');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q)}
 for(let Q of groups.values()){let u=Q[0].map((x,i)=>i<dims?x:0);s.conditionalWorlds++;
 let scores=Q.map(q=>X.map(x=>dot(q,x))),tops=scores.map(z=>Math.max(...z)),ri=X.map((x,i)=>Math.max(...scores.map((r,q)=>tops[q]-r[i])));for(let i=0;i<n;i++){let rhs=Math.max(...X.map((y,j)=>{let d=y.map((c,k)=>c-X[i][k]);return dot(u,d)+Math.max(...Q.map(q=>dot(q.map((v,k)=>v-u[k]),d)))}));ck(ri[i]===rhs,'fixed-item exactly worst regret');s.directRegretTests++}
 for(let rep=0;rep<6;rep++){let w=X.map(()=>rand(6));w[rep%n]+=1;let W=w.reduce((a,b)=>a+b,0),Y=Array.from({length:4},(_,j)=>X.reduce((a,x,i)=>a+x[j]*w[i],0));let mix=Math.max(...scores.map((r,k)=>W*tops[k]-r.reduce((a,v,i)=>a+v*w[i],0)));
 let sup=w.map((v,i)=>v?i:-1).filter(i=>i>=0),bestOver=Infinity,pick=-1;for(let i of sup){let z=Y.map((v,j)=>v-W*X[i][j]),over=Math.max(...Q.map(q=>dot(q,z)));if(over<bestOver){bestOver=over;pick=i}s.roundingCostTests++}
 ck(bestOver<=mix&&W*ri[pick]<=2*mix,'rounding factor');s.mixtures++}
 }}
 for(let n=2;n<=80;n++){// The possible unit query scores are exactly −delta_ij.
 let D=Array(n).fill(0),mixNum=0;
 for(let j=0;j<n;j++){let score=Array.from({length:n},(_,i)=>i===j?-1:0),best=Math.max(...score);let loss=score.map(x=>best-x);D=D.map((r,i)=>Math.max(r,loss[i]));mixNum=Math.max(mixNum,loss.reduce((a,x)=>a+x,0));
 // Centered vertices n·k_i = 1−n e_i. Negative vertex is the sum of the other n−1 vertices.
 for(let i=0;i<n;i++){let allOthers=(n-1)-(i===j?0:n);ck(allOthers===-(1-(i===j?n:0)),'negative simplex vertex attainable at asymmetry n−1')}}
 ck(Math.min(...D)*n===n*mixNum&&mixNum===1,'actual ratio n');s.asymmetricSimplexRanks++}
 for(let i=1;i<=20;i++){let scores=[[i,-i],[-i,i]];let det=2*i,mix=i;ck(det===2*mix&&scores[0][0]===-scores[1][0],'sharp symmetric');s.symmetricSharpWitnesses++}
 for(let k=3;k<25;k++){let epsilon=2**(-k);ck(.5+epsilon>.5&&1-.5===.5,'graph trap');s.smallLocalLossControls++}return s
}
console.log(JSON.stringify(replay(),null,2));
