function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function solve(groups,n,origin){
let k=groups.length,M=1<<k,ok=x=>new Set(groups.filter((_,i)=>x&(1<<i))).size<=2,V=Array.from({length:M},(_,x)=>x).filter(ok),ix=new Map(V.map((x,i)=>[x,i])),sub=V.map(m=>{let a=[];if(m)for(let u=(m-1)&m;;u=(u-1)&m){a.push(ix.get(u));if(!u)break}return a}),moves=V.map(m=>groups.map((_,i)=>{let b=1<<i,q=m&~b,r=[[ix.get(q),0]];if(!(m&b)&&ok(q|b))r.push([ix.get(q|b),1]);return r}));
function red(F){let g=F[0];for(let m=1;m<F.length;m++){let w=F[m];if(sub[m].some(i=>F[i]>=w))F[m]=-99}for(let m=0;m<F.length;m++)if(F[m]>=0)F[m]-=g;return {F,g}}
function step(F,i){let G=Array(V.length).fill(-99);for(let j=0;j<V.length;j++)if(F[j]>=0)for(let [v,w] of moves[j][i])if(F[j]+w>G[v])G[v]=F[j]+w;return red(G)}
let init=V.map(m=>pc(m)<=2?pc(m)+(origin&&pc(m)<=1?1:0):-99),I=red(init),A=[I.F],ids=new Map([[I.F.join(),0]]),cache=[],D=new Map([[0,I.g]]),depths=[];
function trans(u,i){if(!cache[u])cache[u]=[];if(cache[u][i])return cache[u][i];let q=step(A[u],i),k=q.F.join(),v=ids.get(k);if(v===undefined){v=A.length;ids.set(k,v);A.push(q.F)}return cache[u][i]=[v,q.g]}
for(let d=0;d<n-k;d++){let E=new Map;for(let [u,g] of D)for(let i=0;i<k;i++){let [v,w]=trans(u,i),h=g+w;if(!E.has(v)||h<E.get(v))E.set(v,h)}D=E;depths.push({d:d+1,active:D.size,all:A.length});if(A.length>1000000)throw Error('state explosion')}
let best=99;for(let [u,g] of D)best=Math.min(best,g+Math.max(...A[u]));return {groups,n,origin,best,depths}
}const R=[solve([0,0,1,2],16,false),solve([0,0,1,2],15,true)];console.log(JSON.stringify(R,null,2));