
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function feasible(P,r){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I}=arcs(P,W),p=(r+2)%3,q=(r+1)%3,G=E[r],L=P.map((v,x)=>G.map((f,j)=>I[r][f[4]]>=I[r][x]&&I[q][f[4]]<=I[q][x]?j:-1).filter(i=>i>=0)),M=Array(G.length).fill(0),adj=P.map((v,x)=>P.reduce((m,w,y)=>x!==y&&(I[r][x]<I[r][y])===(I[q][x]<I[q][y])?m|(1<<y):m,0)),memo=G.map(()=>new Map),cap=G.map(f=>P.map((v,x)=>{let D=S[f[3]][r],A=S[f[4]][q],c=Math.max(S[x][p],-S[x][q]-D),d=Math.min(D,-A-c);return E[p].filter(e=>S[e[3]][p]>=c&&S[e[4]][r]<=d).length;}));
 function check(j,mask){let f=G[j];if(f[3]===f[4])return true;if(memo[j].has(mask))return memo[j].get(mask);let H=Array(n).fill(0),ok=true;for(let i=n-1;i>=0;i--){let x=O[p][i];if(!(mask>>x&1))continue;H[x]=1;for(let k=i+1;k<n;k++){let y=O[p][k];if((mask>>y&1)&&I[r][y]>I[r][x])H[x]=Math.max(H[x],1+H[y]);}if(H[x]>cap[j][x]){ok=false;break;}}memo[j].set(mask,ok);return ok;}
 let nodes=0,unknown=false;function go(mask){if(!mask)return true;if(++nodes>100000){unknown=true;return false;}let p=-1,F=null;for(let i=0;i<n;i++)if(mask>>i&1){let A=L[i].filter(j=>!(M[j]&adj[i])&&check(j,M[j]|(1<<i)));if(!A.length)return false;if(F===null||A.length<F.length){F=A;p=i;}}F.sort((i,j)=>(G[i][3]!==G[i][4])-(G[j][3]!==G[j][4])||(M[j]!==0)-(M[i]!==0));for(let j of F){M[j]|=1<<p;if(go(mask&~(1<<p)))return true;M[j]&=~(1<<p);if(unknown)return false;}return false;}
 return {ok:go((1<<n)-1),unknown,nodes};
}
let Q={banks:0,maxNodes:0,failedCycles:0,contra:null,unknown:0};
for(let t=0;t<30000;t++){let n=3+rand(21),P=stock(n),ok=false,A=[];Q.banks++;for(let r=0;r<3;r++){let v=feasible(P,r);Q.maxNodes=Math.max(Q.maxNodes,v.nodes);if(v.unknown)Q.unknown++;A.push(v);if(v.ok){ok=true;break;}}if(ok)continue;Q.failedCycles++;let R=P.map(v=>[-v[0],v[1]-v[0]]),B=[];for(let r=0;r<3;r++){let v=feasible(R,r);Q.maxNodes=Math.max(Q.maxNodes,v.nodes);if(v.unknown)Q.unknown++;B.push(v);if(v.ok){ok=true;break;}}if(!ok&&!A.concat(B).some(v=>v.unknown)){Q.contra={P,A,B};break;}}
let P=[[21322,96844],[46682,60154],[91959,25777],[34143,87526],[38161,42834],[43743,99284],[6474,21425],[57829,37976],[60823,88503],[89500,63145],[29397,65152],[72113,45303],[98233,25334],[86102,35668],[29698,11526],[76139,25933],[37170,13982],[41507,69103],[4941,23502],[74762,46543],[38121,80764],[9346,2709]],R=P.map(v=>[-v[0],v[1]-v[0]]);Q.fixedRankCounterChoices=[...[0,1,2].map(r=>feasible(P,r)),...[0,1,2].map(r=>feasible(R,r))];
console.log(JSON.stringify(Q,null,2));