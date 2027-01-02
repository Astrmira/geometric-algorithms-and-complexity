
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


const score=p=>[p[0],p[1]-p[0],-p[1]];
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=planeBoxes(P,O,T);let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}if(slots.length!==cells(B).size)throw Error('V');return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function order(n){let O=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i)],I=Array(3);for(let i=n-1;i>0;i--){let j=rand(i+1);[O[1][i],O[1][j]]=[O[1][j],O[1][i]];}I[0]=O[0];I[1]=Array(n);O[1].forEach((x,i)=>I[1][x]=i);let adj=Array.from({length:n},()=>[]),ind=Array(n).fill(0);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(I[1][x]<I[1][y]){adj[y].push(x);ind[x]++;}let Q=O[0].filter(x=>!ind[x]),R=[];while(Q.length){let k=rand(Q.length),x=Q.splice(k,1)[0];R.push(x);for(let y of adj[x])if(!--ind[y])Q.push(y);}O.push(R);I[2]=Array(n);R.forEach((x,i)=>I[2][x]=i);return {O,I};}

function flow(R,multi){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}let Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),B=[];for(let a of E[0])for(let b of E[1])for(let c of E[2]){let I=[a[0],b[0],c[0]],O=[c[1],a[1],b[1]],l=O.map((x,r)=>Z[x][r]),h=I.map((x,r)=>Z[x][r]);if(!l.every((x,r)=>x<=h[r]))continue;let L=[],H=[];for(let x=0;x<n;x++){if(l.every((v,r)=>v<=Z[x][r]))L.push(x);if(h.every((v,r)=>v>=Z[x][r]))H.push(x);}B.push({l,h,L,H});}
let m=B.length,N=2*n+2*m+2,s=N-2,t=N-1,C=Array.from({length:N},()=>[]);function edge(a,b,v){let e={to:b,v,rev:C[b].length},f={to:a,v:0,rev:C[a].length};C[a].push(e);C[b].push(f);}
for(let x=0;x<n;x++){edge(s,x,1);edge(n+x,t,1);}for(let j=0;j<m;j++){let u=2*n+2*j,v=u+1;edge(u,v,1);for(let x of B[j].L)edge(x,u,n+1);for(let x of B[j].H)edge(v,n+x,n+1);if(multi)for(let k=0;k<m;k++)if(k!==j&&B[k].l.every((z,r)=>z<=B[j].h[r]))edge(v,2*n+2*k,n+1);}
let f=0;while(f<n){let prev=Array(N).fill(null),Q=[s];prev[s]={};for(let i=0;i<Q.length&&!prev[t];i++)for(let e of C[Q[i]])if(e.v&&!prev[e.to]){prev[e.to]={a:Q[i],e};Q.push(e.to);}if(!prev[t])break;for(let x=t;x!==s;){let {a,e}=prev[x];e.v--;C[x][e.rev].v++;x=a;}f++;}return{f,boxes:m,B};}


function a(b,m){if(!b)throw Error(m);}
function arcsO(R){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}return E;}
function count(I,E,X,Y){let n=I[0].length,Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),N=0;for(let a of E[0])for(let b of E[1])for(let c of E[2]){let e=[a,b,c],l=e.map((_,r)=>Z[e[(r+2)%3][1]][r]),h=e.map((v,r)=>Z[v[0]][r]);if(l.every((v,r)=>v<=h[r])&&X.some(x=>l.every((v,r)=>v<=Z[x][r]))&&Y.some(y=>h.every((v,r)=>v>=Z[y][r])))N++;}return N;}
function sub(R,B){let O=R.O.map(A=>A.filter(x=>B.includes(x)).map(x=>B.indexOf(x))),I=O.map(o=>{let p=[];o.forEach((x,i)=>p[x]=i);return p;});return arcsO({O,I}).map(A=>A.map(e=>e.map(x=>B[x])));}


function maxChains(R,r){let n=R.O[0].length,q=(r+1)%3,I=R.I,O=R.O,E=Array(n).fill(1),F=Array(n).fill(1);for(let x of O[r])for(let y of O[r]){if(y===x)break;if(I[q][y]<I[q][x])E[x]=Math.max(E[x],E[y]+1);}for(let x of O[r].slice().reverse())for(let y of O[r].slice().reverse()){if(y===x)break;if(I[q][y]>I[q][x])F[x]=Math.max(F[x],F[y]+1);}let g=Math.max(...E),C=[];function dfs(A){let x=A.at(-1);if(A.length===g){C.push(A);return;}for(let y of O[r])if(I[r][y]>I[r][x]&&I[q][y]>I[q][x]&&E[y]===E[x]+1&&E[y]+F[y]===g+1)dfs([...A,y]);}for(let x of O[r])if(E[x]===1&&E[x]+F[x]===g+1)dfs([x]);return{g,C};}
let Q={stocks:0,sigmaOne:0,qualifying:0,pairNoExtra:0,chainIntersections:0,slotChecks:0,universalMembershipCases:0,allRobust:0,actualMinimalCandidates:0};
for(let it=0;it<18000;it++){let n=3+rand(11),R=it&1?order(n):stage(stock(n)),E=arcsO(R),I=R.I,S=R.O[0],J=count(I,E,S,S),g=E.reduce((s,A)=>s+A.length,0);Q.stocks++;if(J!==g-1)continue;Q.sigmaOne++;if(!E.every(A=>A.some(e=>e[0]!==e[1])))continue;
 let plus=E.map((A,r)=>A.findIndex(e=>I[r][e[0]]===n-1)),minus=E.map((A,r)=>A.findIndex(e=>I[(r+1)%3][e[1]]===0)),u=plus.map((v,r)=>v===minus[r]);if(u.filter(Boolean).length<2)continue;Q.qualifying++;
 let no=[];for(let r=0;r<3;r++){let q=(r+1)%3,t=(r+2)%3;if(!u[t])continue;let k=0;for(let i=0;i<E[r].length;i++)if(i!==minus[r])for(let j=0;j<E[q].length;j++)if(j!==plus[q]&&I[q][E[r][i][1]]<=I[q][E[q][j][0]])k++;if(!k)no.push(r);}
 a(no.length>=(u.every(Boolean)?2:1),"zero extra pairs");Q.pairNoExtra+=no.length;
 let MC=[0,1,2].map(r=>maxChains(R,r));for(let r of no){let q=(r+1)%3,t=(r+2)%3;for(let A of MC[r].C)for(let B of MC[q].C)for(let x of A.filter(y=>B.includes(y))){a(x===A[0]||x===B.at(-1),"endpoint intersection");Q.chainIntersections++;}}
 for(let r of no){let q=(r+1)%3,t=(r+2)%3,z=E[t][plus[t]][0];function edgePairs(k){let M=[];for(let x of S)for(let y of S)if(I[k][x]<I[k][y]&&I[(k+1)%3][x]<I[(k+1)%3][y])M.push([x,y]);let F=[];for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(M[i].every(x=>!M[j].includes(x)))F.push([M[i],M[j]]);return F;}let A=edgePairs(r),B=edgePairs(q);for(let i=0;i<Math.min(20,A.length);i++)for(let j=0;j<Math.min(20,B.length);j++){let X=A[i],Y=B[j],P=0;for(let a0 of X)for(let b0 of Y)P+=a0.filter(x=>b0.includes(x)).length;let k=+(X.some(a0=>a0.includes(z)))+ +(Y.some(a0=>a0.includes(z)));if(k)a(P<=3,"edge universal slot");Q.slotChecks++;Q.universalMembershipCases+=k>0;}}let pair=MC.map(M=>{for(let A of M.C)for(let B of M.C)if(A.every(x=>!B.includes(x)))return[A,B];return null;});for(let r of no){let q=(r+1)%3,t=(r+2)%3,z=E[t][plus[t]][0];if(!pair[r]||!pair[q])continue;let P=0;for(let A of pair[r])for(let B of pair[q])P+=A.filter(x=>B.includes(x)).length;let k=+(pair[r].some(A=>A.includes(z)))+ +(pair[q].some(A=>A.includes(z)));if(k)a(P<=3,"local universal slot");Q.slotChecks++;Q.universalMembershipCases+=k>0;}if(pair.some(x=>!x))continue;Q.allRobust++;
 let P=[],d=[],T=Array(n).fill(0);for(let r=0;r<3;r++){for(let A of pair[r])for(let x of A)T[x]++;let q=(r+1)%3;P[r]=0;for(let A of pair[r])for(let B of pair[q])P[r]+=A.filter(x=>B.includes(x)).length;}
 for(let r of no){let q=(r+1)%3,t=(r+2)%3,z=E[t][plus[t]][0];a(!pair[t].some(A=>A.includes(z)),"own loop absent");if(T[z])a(P[r]<=3,"universal slot");Q.universalMembershipCases++;Q.slotChecks++;}
 if(J===n-1){Q.actualMinimalCandidates++;a(n<=10,"bound");if(u.every(Boolean))a(n<=9,"three bound");}
}
console.log(JSON.stringify(Q,null,2));