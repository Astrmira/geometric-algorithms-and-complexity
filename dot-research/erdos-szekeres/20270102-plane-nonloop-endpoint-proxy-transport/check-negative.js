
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

function fails(P,r){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I}=arcs(P,W),p=(r+2)%3,q=(r+1)%3,A=E[r].slice().sort((x,y)=>x[1]-y[1]),H=Array(n).fill(0),G=A.map(()=>[]);
 for(let i=0;i<n;i++){let x=O[r][i];H[x]=1;for(let j=0;j<i;j++){let y=O[r][j];if(I[q][y]<I[q][x])H[x]=Math.max(H[x],1+H[y]);}G[H[x]-1].push(x);}
 let out=[];for(let i=0;i<A.length;i++){let f=A[i],D=S[f[3]][r],AA=S[f[4]][q],J=Array(n).fill(0),o=G[i].slice().sort((x,y)=>I[p][y]-I[p][x]);for(let k=0;k<o.length;k++){let x=o[k];J[x]=1;for(let l=0;l<k;l++){let y=o[l];if(I[r][y]>I[r][x])J[x]=Math.max(J[x],1+J[y]);}let c=Math.max(S[x][p],-S[x][q]-D),d=Math.min(D,-AA-c),L=E[p].filter(e=>S[e[3]][p]>=c&&S[e[4]][r]<=d).length;if(J[x]>L)out.push([i,x,J[x],L]);}}
 return out;
}
let P=[[79240,33505],[18034,96813],[8687,37197],[9472,37875],[63684,31],[7316,21786],[50392,85375],[13832,43991],[35401,25146],[36841,58499],[67257,72989],[86204,9573],[20283,71681],[77480,77755],[56974,62684]],A=[0,1,2].map(r=>fails(P,r));
let Q=[[21322,96844],[46682,60154],[91959,25777],[34143,87526],[38161,42834],[43743,99284],[6474,21425],[57829,37976],[60823,88503],[89500,63145],[29397,65152],[72113,45303],[98233,25334],[86102,35668],[29698,11526],[76139,25933],[37170,13982],[41507,69103],[4941,23502],[74762,46543],[38121,80764],[9346,2709]],B=[0,1,2].map(r=>fails(Q,r)),R=Q.map(v=>[-v[0],v[1]-v[0]]),C=[0,1,2].map(r=>fails(R,r));if(A.concat(B,C).some(v=>!v.length))throw Error("negative bank");console.log(JSON.stringify({A,B,C},null,2));