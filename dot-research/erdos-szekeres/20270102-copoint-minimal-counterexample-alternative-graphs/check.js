console.log(JSON.stringify((function(){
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

function rank(A,n){A=A.map(x=>x.slice());let m=A.length,h=0;const mod=1009,f=x=>((x%mod)+mod)%mod,pow=(a,b)=>{let x=1;for(;b;b>>=1,a=f(a*a))if(b&1)x=f(x*a);return x;};for(let j=0;j<n&&h<m;j++){let k=h;while(k<m&&!f(A[k][j]))k++;if(k===m)continue;[A[h],A[k]]=[A[k],A[h]];let u=pow(f(A[h][j]),mod-2);for(let i=h+1;i<m;i++){let v=f(A[i][j]*u);if(v)for(let z=j;z<n;z++)A[i][z]=f(A[i][z]-v*A[h][z]);}h++;}return h;}
function chainRows(P,W){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I,T}=arcs(P,W),rows=[[],[],[]];
for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3;
for(let e1 of E[u])for(let e2 of E[v]){
let C=S[e1[3]][u],d1=S[e1[4]][v],D=S[e2[3]][v],A=S[e2[4]][r];if(d1>D)continue;let a=Math.max(A,-C-D),c=Math.min(C,-A-d1),X=O[r].filter(x=>S[x][r]>=a&&S[x][u]<=c),h=0,chains=[];
for(let m=1;m<1<<X.length;m++){let C=X.filter((_,j)=>m>>j&1);if(C.some((x,j)=>j&&I[u][C[j-1]]>=I[u][x]))continue;let z=C.reduce((z,x)=>z+W[r][x],0);if(z>h){h=z;chains=[];}if(z===h)chains.push(C);}
if(h)rows[r].push({a,c,h,chains,X});}}
return {rows,O,I};}
function verify(P,W){let n=P.length,{rows,O,I}=chainRows(P,W),Q={rects:0,chains:0,positions:0,comparisons:0,rankChecks:0,unitRedRects:0,unitDisjoint:0,unitEnvelope:0};
for(let r=0;r<3;r++){let u=(r+1)%3,adj=Array.from({length:n},()=>new Set),diff=[];for(let R of rows[r]){let {h,chains,X}=R;Q.rects++;Q.chains+=chains.length;let positions=Array.from({length:h},()=>new Set),pfx=new Map;
for(let C of chains){let p=0;for(let x of C){if(pfx.has(x)&&pfx.get(x)!==p)throw Error("nonunique optimal prefix");pfx.set(x,p);for(let k=p;k<p+W[r][x];k++)positions[k].add(x);p+=W[r][x];}if(p!==h)throw Error("length");diff.push(P.map((_,x)=>W[r][x]*(Number(C.includes(x))-Number(chains[0].includes(x)))));}
for(let k=0;k<h;k++){let A=[...positions[k]].sort((x,y)=>I[r][x]-I[r][y]);Q.positions++;for(let j=0;j<A.length;j++)for(let i=0;i<j;i++){Q.comparisons++;if(I[u][A[i]]<=I[u][A[j]])throw Error("cooccupancy comparable");adj[A[i]].add(A[j]);adj[A[j]].add(A[i]);}}
if(W[r].every(w=>w===1)){let red=!chains[0].some(x=>chains.every(C=>C.includes(x))),disjoint=chains.some(C=>chains.some(D=>C.every(x=>!D.includes(x))));if(red!==disjoint)throw Error("Menger");if(red)Q.unitRedRects++;if(disjoint)Q.unitDisjoint++;
let A=positions.map(F=>[...F].sort((x,y)=>I[r][x]-I[r][y])),top=A.map(F=>F.at(-1)),bot=A.map(F=>F[0]);for(let C of [top,bot]){if(!chains.some(D=>D.join()===C.join()))throw Error("envelope not chain");Q.unitEnvelope++;}}
}
let cc=[],seen=new Set;for(let x=0;x<n;x++)if(!seen.has(x)){let A=[x];seen.add(x);for(let j=0;j<A.length;j++)for(let y of adj[A[j]])if(!seen.has(y)){seen.add(y);A.push(y);}cc.push(A);}
for(let d of diff)for(let A of cc)if(A.reduce((s,x)=>s+d[x],0)!==0)throw Error("component balance");if(rank(diff,n)>n-cc.length)throw Error("rank bound");Q.rankChecks++;}
return Q;}
let Q={banks:0,roots:0,unit:0,weighted:0};for(let i=0;i<2400;i++){let n=2+rand(9),P=stock(n),W=[0,1,2].map(()=>P.map(()=>i%2?1+rand(4):1)),A=verify(P,W);Q.banks++;Q.roots+=n;Q[i%2?"weighted":"unit"]++;for(let k in A)Q[k]=(Q[k]||0)+A[k];}return Q;})(),null,2));
