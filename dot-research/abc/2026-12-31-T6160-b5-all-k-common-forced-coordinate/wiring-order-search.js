function test(k,S,bits){let {A,C}=S,N=C.length,G=Array.from({length:N},()=>[]),R=Array.from({length:N},()=>[]),L=A.map((X,i)=>{let a=X.map(x=>x.id);return bits>>i&1?a.reverse():a;});for(let a of L)for(let i=0;i+1<a.length;i++){G[a[i]].push(a[i+1]);R[a[i+1]].push(a[i]);}
let F=(1<<k)-1,src=Array(N).fill(0),sink=Array(N).fill(0);for(let i=0;i<k;i++){for(let [E,T,v] of [[G,src,L[i][0]],[R,sink,L[i].at(-1)]]){let S=new Set([v]),Q=[v];for(let j=0;j<Q.length;j++)for(let z of E[Q[j]])if(!S.has(z)){S.add(z);Q.push(z);}for(let z of Q)T[z]|=1<<i;}}
let ok=src.some((s,i)=>s===F&&sink[i]===F);return{ok,src,sink,L};}

let seed=82933;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function run(k,limit){let P=Array.from({length:k},(_,i)=>i),C=[],L=Array.from({length:k},()=>[]),T={k,words:0,orient:0,bad:0,example:null};function testWord(){T.words++;let S={A:L.map(A=>A.map(id=>({id}))),C:C.map(z=>z.slice())};for(let bits=0;bits<1<<(k-1);bits++){let r=test(k,S,bits);T.orient++;if(!r.ok){T.bad++;T.example={k,C:S.C,bits,...r};return;}}}
function dfs(){if(T.bad||T.words>=limit)return;if(C.length===k*(k-1)/2){testWord();return;}let J=[];for(let j=0;j<k-1;j++)if(P[j]<P[j+1])J.push(j);for(let j of J){let a=P[j],b=P[j+1],id=C.length;C.push([a,b]);L[a].push(id);L[b].push(id);[P[j],P[j+1]]=[b,a];dfs();[P[j],P[j+1]]=[a,b];L[a].pop();L[b].pop();C.pop();if(T.bad||T.words>=limit)return;}}
if(k<=5)dfs();else for(let z=0;z<limit&&!T.bad;z++){while(C.length){let[a,b]=C.pop();L[a].pop();L[b].pop();}P.forEach((_,i)=>P[i]=i);while(C.length<k*(k-1)/2){let J=[];for(let j=0;j<k-1;j++)if(P[j]<P[j+1])J.push(j);let j=J[rand(J.length)],a=P[j],b=P[j+1],id=C.length;C.push([a,b]);L[a].push(id);L[b].push(id);[P[j],P[j+1]]=[b,a];}testWord();}
return T;}
for(let k=4;k<=11;k++){let T=run(k,k<=5?1e6:k<=7?1000:250);console.log(JSON.stringify(T));if(T.bad)break;}
