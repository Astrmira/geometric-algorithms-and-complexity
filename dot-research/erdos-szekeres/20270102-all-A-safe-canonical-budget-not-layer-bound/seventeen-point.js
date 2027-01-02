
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

function partners(P,R,r,e){let {O,I,T,E}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),Z=P.map(score),n=P.length,p=(r+1)%3,q=(r+2)%3,F=O.map((v,j)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:Z[v[k]][j],hi:Z[v[k]][j],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?Z[v[k-1]][j]:-Infinity,hi:k<n?Z[v[k]][j]:Infinity,inc:false,L:k,U:k-1});return W;});
let H=new Set;for(let a of F[0])for(let b of F[1])for(let c of F[2]){let A=[a,b,c];if(A[r].hi>e[0]||A[p].lo<e[1])continue;let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let g=A.map((v,j)=>v.L<n&&A[(j+1)%3].U>=0?T[j][v.L][A[(j+1)%3].U]:0);for(let i=1;i<=g[p];i++)for(let j=1;j<=g[q];j++)H.add(i+','+j);}
let K=R.slots.filter(t=>t[r]===e).length;if(H.size!==K)throw Error('partner volume');return H;}
function minima(R,r){return R.O[r].filter(y=>!R.O[r].some(x=>R.I[r][x]<R.I[r][y]&&R.I[(r+1)%3][x]<R.I[(r+1)%3][y]));}
function canonical(P,r){let R=get(P),{O,I,T}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),p=(r+1)%3,q=(r+2)%3,n=P.length,V=P.map(score),D=new Map;
for(let j=0;j<3;j++)for(let x of V)for(let y of V){let k=(j+1)%3,l=(j+2)%3,z=[];z[j]=x[j];z[k]=y[k];z[l]=-z[j]-z[k];let g=[];for(let h of [p,q]){let a=O[h].findIndex(t=>V[t][h]>=z[h]),b=-1;for(let i=0;i<n;i++)if(V[O[(h+1)%3][i]][(h+1)%3]<=z[(h+1)%3])b=i;g[h]=a>=0&&b>=0?T[h][a][b]:0;}for(let i=1;i<=g[p];i++)for(let j=1;j<=g[q];j++){let k=i+','+j,H=D.get(k)||[Infinity,-Infinity];H[0]=Math.min(H[0],z[r]);H[1]=Math.max(H[1],z[p]);D.set(k,H);}}
let atoms=[];for(let e of R.E[p])for(let f of R.E[q])if(e[1]<=f[0])atoms.push([Math.max(f[1],-e[0]-f[0]),Math.min(e[0],-f[1]-e[1])]);
let A=atoms.map(z=>z.join()).sort(),B=[...D.values()].map(z=>z.join()).sort();if(JSON.stringify(A)!==JSON.stringify(B))throw Error('atom multiset');return {R,D,atoms};}

let Q={stocks:0,roles:0,beforeRecords:0,exactSafeCells:0,zeroRecord:0,stronger:0,scope:null};
let SCOPE=[[0,-1500],[10000,-700],[20000,-900],[30000,0],[40000,-1300],[50000,-1200],[60000,-1400],[70000,-1100],[80000,-800],[90000,-300],[100000,-200],[110000,-400],[120000,-1000],[130000,-100],[140000,-500],[150000,-600],[132792,6542]],PS=[SCOPE];
for(let P of PS){let R=get(P);for(let r=0;r<3;r++){let p=(r+1)%3,q=(r+2)%3,A=minima(R,r),m=A.at(-1),U=P.filter((_,i)=>!A.includes(i)),B=U.length?get(U):null,loop=R.E[r].find(e=>e[2]===m&&e[3]===m),K=partners(P,R,r,loop),L=new Set;if(B)for(let e of B.E[r]){let f=R.E[r].find(f=>f[1]===e[1]);if(f[0]===e[0])continue;let X=partners(U,B,r,e),Y=partners(P,R,r,f);for(let z of X)if(!Y.has(z))L.add(z);}let C=canonical(P,r),D=A.map(x=>R.Z[x][q]),rec=[],mx=-Infinity;for(let j=0;j<A.length;j++)if(D[j]>mx){mx=D[j];rec.push(A[j]);}
let bs=[],seen=new Set;for(let j=0;j<rec.length;j++){let x=rec[j],a=R.Z[x][r],y=j?rec[j-1]:null,b=j?R.E[p].filter(e=>e[0]>-a-R.Z[y][q]&&e[1]<=R.Z[y][q]).length:0,T=new Map;
for(let z of K){let [i,j]=z.split(',').map(Number);if(C.D.get(z)[0]<a)T.set(i,Math.max(T.get(i)||0,j));}
if(Math.max(0,...T.keys())!==b)throw Error('strict before formula');bs.push(b);if(!b)Q.zeroRecord++;for(let i=1;i<=b;i++){let h=T.get(i),z=i+','+(h+1);if(!K.has(z)||C.D.get(z)[0]!==a||L.has(z)||seen.has(z))throw Error('new safe exact A record');seen.add(z);}Q.beforeRecords++;}
let h=R.E[p].length+bs.reduce((x,y)=>x+y,0),AA=new Set(A.map(x=>R.Z[x][r])),jnew=[...K].filter(z=>Number(z.split(',')[1])>=2&&AA.has(C.D.get(z)[0]));if(jnew.some(z=>L.has(z)))throw Error('safe A');let h2=R.E[p].length+jnew.length;if(h2<h||K.size-L.size<h2||R.slots.length-(B?B.slots.length:0)<h2)throw Error('bound');if(h2>h)Q.stronger++;Q.exactSafeCells+=jnew.length;Q.roles++;if(Q.stocks===0){Q.scope=Q.scope||{V:R.slots.length,rows:[]};Q.scope.rows.push({r,n:A.length,bs,h,h2});}}
Q.stocks++;}
console.log(JSON.stringify(Q,null,2));

