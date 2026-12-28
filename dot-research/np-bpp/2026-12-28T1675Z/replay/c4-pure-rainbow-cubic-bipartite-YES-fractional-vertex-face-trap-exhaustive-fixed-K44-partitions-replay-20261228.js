function run(){
let n=4,E=[];for(let s=0;s<3;s++)for(let i=0;i<n;i++)E.push([i,(i+s)%n]);
let adj=Array.from({length:n},()=>[]);E.forEach(([u,v],i)=>adj[u].push(i));let M=[];function mat(i,S,A){if(i===n){M.push(A.slice());return}for(let a of adj[i])if(!(S>>E[a][1]&1)){A.push(a);mat(i+1,S|(1<<E[a][1]),A);A.pop()}}mat(0,0,[]);
let C=Array(E.length).fill(-1),count=0,hit=null,yes=0;
function cnt(A){let x=Array(n).fill(0);for(let a of A)x[C[a]]++;return x}
function dfs(S,j){if(j===n){count++;let good=M.filter(A=>cnt(A).every(x=>x===1));if(!good.length)return;yes++;
for(let p=0;p<M.length;p++)for(let q=p+1;q<M.length;q++){
let A=M[p],B=M[q],a=cnt(A),b=cnt(B);if(a.every(x=>x===1)||b.every(x=>x===1)||a.some((x,i)=>x+b[i]!==2))continue;
let U=new Set([...A,...B]),F=M.filter(D=>D.every(e=>U.has(e)));if(F.length!==2||F.some(D=>cnt(D).every(x=>x===1)))continue;
if(!hit)hit={n,E,C:C.slice(),rainbow:good[0],A,B,countsA:a,countsB:b,support:[...U].sort((x,y)=>x-y),faceMatchings:F,allM:M.slice()};
}return}
let a=0;while(S>>a&1)a++;let [u,v]=E[a];for(let b=a+1;b<E.length;b++)if(!(S>>b&1)&&E[b][0]!==u&&E[b][1]!==v)for(let c=b+1;c<E.length;c++)if(!(S>>c&1)&&E[c][0]!==u&&E[c][1]!==v&&E[c][0]!==E[b][0]&&E[c][1]!==E[b][1]){C[a]=C[b]=C[c]=j;dfs(S|1<<a|1<<b|1<<c,j+1);C[a]=C[b]=C[c]=-1}}
dfs(0,0);return{count,yes,hit};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
