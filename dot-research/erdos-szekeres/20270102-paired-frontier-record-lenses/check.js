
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

let Q={stocks:0,roles:0,records:0,gaps:0,nonempty:0,columns:0,loopCells:0,volumeChecks:0};
for(let t=0;t<400;t++){let P=stock(4+rand(12)),R=get(P),n=P.length,DB=cells(R.B);for(let r=0;r<3;r++){let p=(r+1)%3,q=(r+2)%3,A=R.O[r].filter(y=>!R.O[r].some(x=>R.I[r][x]<R.I[r][y]&&R.I[p][x]<R.I[p][y])),Z=R.O[q].filter(y=>!R.O[q].some(x=>R.I[p][x]>R.I[p][y]&&R.I[q][x]>R.I[q][y])),M=A.filter(x=>Z.includes(x)),F=R.O[r].filter(x=>!R.O[r].some(y=>x!==y&&dom(R.Z,y,x,q)));if(M.length!==F.length||M.some(x=>!F.includes(x)))throw Error('M Fmax');
let MA=[],MZ=[],d=-Infinity,a=Infinity;for(let x of A)if(R.Z[x][q]>d){d=R.Z[x][q];MA.push(x);}for(let x of Z.slice().reverse())if(R.Z[x][r]<a){a=R.Z[x][r];MZ.unshift(x);}if(M.join()!==MA.join()||M.join()!==MZ.join())throw Error('records');Q.records+=M.length;
let sum=0;for(let i=0;i+1<M.length;i++){Q.gaps++;let U=A.filter(x=>R.I[r][M[i]]<R.I[r][x]&&R.I[r][x]<R.I[r][M[i+1]]),W=Z.filter(x=>R.I[q][M[i]]<R.I[q][x]&&R.I[q][x]<R.I[q][M[i+1]]);if(U.some(x=>R.Z[x][q]>=R.Z[M[i]][q]||W.some(y=>R.Z[x][r]>=R.Z[y][r]||R.Z[x][q]>=R.Z[y][q]))||W.some(y=>R.Z[y][r]<=R.Z[M[i+1]][r]))throw Error('lens order');
if(!U.length||!W.length)continue;Q.nonempty++;let X=get(U.map(x=>P[x])),Y=get(W.map(x=>P[x])),u=X.E[p].length,v=Y.E[r].length,PA=new Map,PZ=new Map;
for(let z of cells(X.B)){let h=z.split(',').map(Number);PA.set(h[p],Math.max(PA.get(h[p])||0,h[q]));}for(let z of cells(Y.B)){let h=z.split(',').map(Number);PZ.set(h[r],Math.max(PZ.get(h[r])||0,h[q]));}
let loops=[M[i],M[i+1]].map(x=>R.E[q].find(e=>e[2]===x&&e[3]===x));if(loops.some(x=>!x))throw Error('loop');
let bound=0;for(let j=1;j<=u;j++)for(let k=1;k<=v;k++){let s=PA.get(j)+PZ.get(k);for(let l=1;l<=s;l++){let z=[];z[r]=k;z[p]=j;z[q]=l;if(!DB.has(z.join()))throw Error('body column');Q.columns++;}bound+=s;}
if(bound>R.slots.length)throw Error('local volume');Q.volumeChecks++;
for(let e of loops){let F=R.slots.filter(t=>t[q]===e);if(F.length<u*v)throw Error('loop count');let M0=new Set(F.map(t=>R.E[r].indexOf(t[r]))),M1=new Set(F.map(t=>R.E[p].indexOf(t[p]))),ok=false,AA=[...M0],BB=[...M1];for(let mask=1;mask<1<<AA.length;mask++){let H=AA.filter((_,i)=>mask>>i&1);if(H.length!==v)continue;let N=BB.filter(j=>H.every(i=>F.some(t=>R.E[r].indexOf(t[r])===i&&R.E[p].indexOf(t[p])===j)));if(N.length>=u){ok=true;break;}}if(!ok)throw Error('loop rectangle');Q.loopCells+=u*v;}
sum+=u*v;}
if(sum>R.slots.length)throw Error('global loop sum');Q.roles++;}Q.stocks++;}
console.log(JSON.stringify(Q,null,2));
