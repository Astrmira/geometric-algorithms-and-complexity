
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
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=[];let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function dup(R,r){let p=(r+1)%3,q=(r+2)%3,n=R.Z.length,B=Array(n).fill(1),G=Array(n).fill(1);for(let x of R.O[p])for(let y of R.O[p]){if(R.I[p][y]>=R.I[p][x])break;if(R.I[q][y]<R.I[q][x])B[x]=Math.max(B[x],1+B[y]);}for(let i=n-1;i>=0;i--){let x=R.O[q][i];for(let j=i+1;j<n;j++){let y=R.O[q][j];if(R.I[r][x]<R.I[r][y])G[x]=Math.max(G[x],1+G[y]);}}let M=new Map;for(let x=0;x<n;x++){let k=B[x]+','+G[x];if(!M.has(k))M.set(k,[]);M.get(k).push(x);}return [...M].filter(([k,A])=>A.length>1);}

function ranks(P){let n=P.length,b=Array(n).fill(1),g=Array(n).fill(1),H=[];for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(P[i]>P[j])b[i]=Math.max(b[i],1+b[j]);else g[i]=Math.max(g[i],1+g[j]);for(let i=0;i<n;i++)for(let q=0;q<g[i];q++)H[q]=Math.max(H[q]||0,b[i]);return {b,g,H,N:H.reduce((a,b)=>a+b,0)};}
function cells(H){return H.flatMap((w,q)=>Array.from({length:w},(_,p)=>[p+1,q+1]));}
function less(a,b,t){return t===0?a[0]>=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]):a[0]<=b[0]&&a[1]>=b[1]&&(a[0]!==b[0]||a[1]!==b[1]);}
function order(C,t,seq){let n=C.length,P=C.map((a,i)=>new Set(C.map((b,j)=>less(b,a,t)?j:-1).filter(j=>j>=0)));for(let i=1;i<seq.length;i++)P[seq[i]].add(seq[i-1]);let M=new Set,O=[];while(O.length<n){let j=P.findIndex((A,i)=>!M.has(i)&&[...A].every(x=>M.has(x)));if(j<0)throw Error('cycle');M.add(j);O.push(j);}return O;}
function count(C,t){let n=C.length,P=C.map(a=>C.reduce((z,b,j)=>z+(less(b,a,t)?2**j:0),0)),F=Array(1<<n).fill(0);F[0]=1;for(let m=0;m<1<<n;m++)if(F[m])for(let i=0;i<n;i++)if(!(m>>i&1)&&(P[i]&m)===P[i])F[m|1<<i]+=F[m];return F.at(-1);}
function shapes(n,k=n){if(!n)return [[]];let A=[];for(let w=Math.min(n,k);w>=1;w--)for(let t of shapes(n-w,w))A.push([w,...t]);return A;}

function canonical(P,r){let R=get(P),{O,I,T}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),p=(r+1)%3,q=(r+2)%3,n=P.length,V=P.map(score),D=new Map;
for(let j=0;j<3;j++)for(let x of V)for(let y of V){let k=(j+1)%3,l=(j+2)%3,z=[];z[j]=x[j];z[k]=y[k];z[l]=-z[j]-z[k];let g=[];for(let h of [p,q]){let a=O[h].findIndex(t=>V[t][h]>=z[h]),b=-1;for(let i=0;i<n;i++)if(V[O[(h+1)%3][i]][(h+1)%3]<=z[(h+1)%3])b=i;g[h]=a>=0&&b>=0?T[h][a][b]:0;}for(let i=1;i<=g[p];i++)for(let j=1;j<=g[q];j++){let k=i+','+j,H=D.get(k)||[Infinity,-Infinity];H[0]=Math.min(H[0],z[r]);H[1]=Math.max(H[1],z[p]);D.set(k,H);}}
let atoms=[];for(let e of R.E[p])for(let f of R.E[q])if(e[1]<=f[0])atoms.push([Math.max(f[1],-e[0]-f[0]),Math.min(e[0],-f[1]-e[1])]);
let A=atoms.map(z=>z.join()).sort(),B=[...D.values()].map(z=>z.join()).sort();if(JSON.stringify(A)!==JSON.stringify(B))throw Error('atom multiset');return {R,D,atoms};}

function calcH(P,R,Bstock,Cb){let A=R.O[0].filter(y=>!R.O[0].some(x=>R.I[0][x]<R.I[0][y]&&R.I[1][x]<R.I[1][y])),m=A.at(-1),loop=R.E[0].find(e=>e[2]===m&&e[3]===m),K=R.slots.filter(t=>t[0]===loop).length,loss=0,CS=canonical(P,0);for(let e of Cb.R.E[0]){let f=R.E[0].find(f=>f[1]===e[1]);if(!f)throw Error('out');if(f[0]===e[0])continue;for(let [k,z] of Cb.D){let w=CS.D.get(k);if(z[0]<=e[0]&&z[1]>=e[1]&&!(w[0]<=f[0]&&w[1]>=f[1]))loss++;}}return K-loss;}

function minHoleCost(P){let R=get(P),A=R.O[0].filter(y=>!R.O[0].some(x=>R.I[0][x]<R.I[0][y]&&R.I[1][x]<R.I[1][y])),Z=R.Z,D=ranks(A.map(x=>Z[x][2])),C=cells(D.H),I=D.b.map((v,i)=>[v,D.g[i]]),M=new Set(I.map(z=>z.join())),holes=C.filter(([p,q])=>!M.has(p+','+q)&&(p===1||M.has((p-1)+','+q))&&(q===1||M.has(p+','+(q-1))));if(!holes.length)return null;let BP=P.filter((_,i)=>!A.includes(i));if(!BP.length)return null;let cb=canonical(BP,0),oldH=calcH(P,R,BP,cb),BP4=BP.map(([a,y])=>[4*a,4*y]),cb4=canonical(BP4,0);
let L=[0,1,2].map(r=>{let p=(r+1)%3,q=(r+2)%3;return [...new Set([...Z.map(z=>z[r]),...Z.flatMap(x=>Z.map(y=>-x[p]-y[q]))])].sort((a,b)=>a-b)}),Vtx=new Set;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a of L[i])for(let b of L[j]){let z=[];z[i]=a;z[j]=b;z[3-i-j]=-a-b;Vtx.add(z[0]+','+z[1]);}
let best=Infinity,witness=null,seen=new Set,placements=0,records=[];
for(let h of holes){let [p,q]=h,ia=-1,ib=A.length,dlo=-Infinity,dhi=Infinity;for(let i=0;i<A.length;i++){let [u,v]=I[i];if(u>=p&&v>=q)ia=i;if(u<=p&&v<=q)ib=Math.min(ib,i);if(u<=p&&v>=q)dlo=Math.max(dlo,Z[A[i]][2]);if(u>=p&&v<=q)dhi=Math.min(dhi,Z[A[i]][2]);}
for(let x of Vtx){let [a,c]=x.split(',').map(Number);for(let [e,f] of [[1,1],[2,-1],[1,-2],[-1,-1],[-2,1],[-1,2]]){let aa=4*a+e,cc=4*c+f,dd=-aa-cc;if(dd<=4*dlo||dd>=4*dhi||aa<=4*Z[A[ia]][0]||aa>=4*Z[A[ib]][0])continue;
let i=A.findIndex(t=>4*Z[t][0]>aa)-1;if(i<ia||i>=ib||cc>=4*Z[A[i]][1]||cc<=4*Z[A[i+1]][1])continue;let key=aa+','+cc;if(seen.has(key))continue;seen.add(key);
let PP=P.map(p=>[4*p[0],4*p[1],0]);PP.push([aa,-dd,0]);let T=get(PP),cost=calcH(PP,T,BP4,cb4)-oldH;let At=A.slice();At.splice(i+1,0,P.length);let rr=ranks(At.map(x=>T.Z[x][2]));if(JSON.stringify(rr.H)!==JSON.stringify(D.H)||rr.b[i+1]!==p||rr.g[i+1]!==q||D.b.some((v,j)=>rr.b[j+(j>i?1:0)]!==v||rr.g[j+(j>i?1:0)]!==D.g[j]))throw Error('pure');let A2=T.O[0].filter(y=>!T.O[0].some(x=>T.I[0][x]<T.I[0][y]&&T.I[1][x]<T.I[1][y]));if(A2.join()!==At.join())throw Error('minimum');placements++;records.push([aa,cc,cost,T.slots.length,calcH(PP,T,BP4,cb4)]);if(cost<best){best=cost;witness=[aa,cc,p,q];}if(best<=0)return {best,witness,holes,placements,base:R.slots.length,A,D:D.N,rank:I,shape:D.H,oldH,records,thresholds:L.map(x=>x.length),vertices:Vtx.size};}}}
return {best,witness,holes,placements,base:R.slots.length,A,D:D.N,rank:I,shape:D.H,oldH,records,thresholds:L.map(x=>x.length),vertices:Vtx.size};}

let X=minHoleCost([[0,-3],[2,-6],[4,-9],[15,0],[6,-4],[5,1],[3,3]]),P=[[0,0],[2,-6],[4,-15],[18,-3],[20,-9],[22,-12],[21,-4],[6,-10],[1,9]].map(([a,y])=>[4*a,4*y]),R=get(P),A=R.O[0].filter(y=>!R.O[0].some(x=>R.I[0][x]<R.I[0][y]&&R.I[1][x]<R.I[1][y])),B=P.filter((_,x)=>!A.includes(x)),C=canonical(B,0),T=get([...P,[9,-58]]),oldH=calcH(P,R,B,C),newH=calcH([...P,[9,-58]],T,B,C);
if(X.best!==1||X.placements!==12||newH!==oldH)throw Error('scope');let Q={HNeutralFailure:X,fullCostMechanism:{B:C.R.slots.length,old:{H:oldH,G:R.slots.length-C.R.slots.length-oldH,V:R.slots.length},new:{H:newH,G:T.slots.length-C.R.slots.length-newH,V:T.slots.length}}};console.log(JSON.stringify(Q,null,2));
