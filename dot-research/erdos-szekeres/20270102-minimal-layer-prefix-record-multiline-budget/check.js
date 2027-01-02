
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
let Q={stocks:0,roles:0,trimArcs:0,shrinks:0,lossCells:0,oldArcDecrease:0,overlap:0,rankChecks:0,chains:0,chainNonloss:0,shellCases:0,recordCases:0,recordRoots:0,hookCases:0,recordLowerTotal:0,scope:null,loopSurplusMin:null,wholeLayerSurplusMin:null,pointwiseFalse:null};
let SCOPE=[[-226707,-549959],[-937121,-227014],[-25807,-1056848],[258516,807519],[314121,341653],[451962,269982]].map(([a,c])=>[a,a+c]);let seeds=[SCOPE,[[18097,59123],[15940,56708],[57375,61520],[32671,27916],[9555,47625],[16492,80546],[33993,68990],[40138,83951],[84704,686],[81933,8500],[68450,47942]],[[4581,25770],[22729,57204],[7676,93922],[79930,5819],[57444,23054],[83177,5918],[24937,89216],[62708,21756],[39632,44218],[67471,94767]]];
for(let t=0;t<90;t++)seeds.push(stock(4+rand(8)));
for(let t=0;t<90;t++){let k=2+rand(5),Z=[];for(let i=0;i<k;i++)Z.push([1000*i,100000-3000*i]);let b=2+rand(7);for(let i=0;i<b;i++){let j=rand(k),a=Z[j][0]+1+rand(900),c=Z[j][1]+1+rand(2000);Z.push([a,c]);}let P=Z.map(([a,c])=>[a,a+c]);if([0,1,2].every(r=>new Set(P.map(p=>score(p)[r])).size===P.length))seeds.push(P);}
for(let P of seeds){let R=get(P),n=P.length;for(let r=0;r<3;r++){let p=(r+1)%3,q=(r+2)%3,A=minima(R,r),m=A.at(-1),U=P.filter((_,i)=>!A.includes(i)),RA=get(A.map(x=>P[x]));if(!U.length)continue;let B=get(U),loop=R.E[r].find(e=>e[2]===m&&e[3]===m);if(!loop||R.E[r].length!==B.E[r].length+1)throw Error('loop');let J=[],loss=new Set;
for(let e of B.E[r]){let f=R.E[r].find(f=>f[1]===e[1]);if(!f||f[0]>e[0])throw Error('trim');Q.trimArcs++;if(f[0]===e[0])continue;Q.shrinks++;J.push([f[0],e[0]]);
if(f[0]<R.Z[A[0]][r]||e[0]>R.Z[m][r]||A.some(x=>f[0]<R.Z[x][r]&&R.Z[x][r]<=e[0]))throw Error('A cross');
let X=partners(U,B,r,e),Y=partners(P,R,r,f);if(X.size>Y.size)Q.oldArcDecrease++;
for(let z of X)if(!Y.has(z)){if(loss.has(z))throw Error('duplicate loss');loss.add(z);}}
J.sort((a,b)=>a[0]-b[0]);for(let i=1;i<J.length;i++)if(J[i-1][1]>J[i][0])throw Error('overlap intervals');
let K=partners(P,R,r,loop),HA=new Set([...cells(RA.B)].filter(v=>Number(v.split(',')[r])===1).map(v=>{let z=v.split(',');return z[p]+','+z[q];}));if([...loss].some(z=>!K.has(z))||[...HA].some(z=>!K.has(z)))throw Error('loop contains');
let chain=A.every((x,i)=>i===0||R.Z[A[i-1]][q]<R.Z[x][q]);if(chain){let safe=[...K].filter(z=>Number(z.split(',')[0])===1&&!loss.has(z)).length;if(safe<A.length)throw Error('chain safe');Q.chains++;Q.chainNonloss+=safe;}
function shell(X){let g=X.E.map(A=>A.length),pairs=[0,1,2].map(j=>X.E[j].reduce((s,e)=>s+X.E[(j+1)%3].filter(f=>e[1]<=f[0]).length,0)),I=[...cells(X.B)].filter(v=>v.split(',').every(z=>Number(z)>=2)).length;if(pairs.reduce((a,b)=>a+b,0)-g.reduce((a,b)=>a+b,0)+1+I!==X.slots.length)throw Error('shell');return {g,pairs,I};}
let Ssh=shell(R),Bsh=shell(B),dg=Ssh.g.map((v,j)=>v-Bsh.g[j]),dp=Ssh.pairs.map((v,j)=>v-Bsh.pairs[j]),di=Ssh.I-Bsh.I,e01=dp[r]-Ssh.g[p],e02=dp[q]-1-dg[q],e12=dp[p]-dg[p]-dg[q];if(dg[r]!==1||Math.min(e01,e02,e12,di)<0||Ssh.g[p]+dg[q]+di+e01+e02+e12!==R.slots.length-B.slots.length)throw Error('shell increment');Q.shellCases++;
let D=A.map(x=>R.Z[x][q]),records=[],non=[],mx=-Infinity,H=[];for(let i=0;i<D.length;i++){let h=1;for(let j=0;j<i;j++)if(D[j]>D[i])h=Math.max(h,1+H[j]);H.push(h);if(D[i]>mx){mx=D[i];records.push(i);}else non.push(D[i]);}
let M=R.O[r].filter(x=>!R.O[r].some(y=>y!==x&&dom(R.Z,y,x,q)));if(M.length!==records.length||records.some(i=>!M.includes(A[i])))throw Error('records Fmax');
let bs=records.map(i=>R.E[p].filter(e=>e[0]>=R.Z[A[i]][p]&&e[1]<=R.Z[A[i]][q]).length),budget=R.E[p].length+bs.slice(0,-1).reduce((a,b)=>a+b,0),coarse=R.E[p].length+records.slice(0,-1).reduce((s,i)=>s+Math.max(...H.slice(0,i+1)),0);
if(bs.some((b,j)=>b<Math.max(...H.slice(0,records[j]+1))))throw Error('prefix LDS');
if(K.size-loss.size<budget||R.slots.length-B.slots.length<budget)throw Error('record budget');
if(non.every((v,i)=>i===0||non[i-1]>v)){if(budget<A.length)throw Error('hook');Q.hookCases++;}
Q.recordCases++;Q.recordRoots+=records.length;Q.recordLowerTotal+=budget;
if(Q.stocks===0){Q.scope=Q.scope||{g:R.E.map(A=>A.length),V:R.slots.length,min:[]};Q.scope.min.push({r,n:A.length,budget,coarse});}
Q.lossCells+=loss.size;Q.overlap+=[...loss].filter(z=>HA.has(z)).length;
let surplus=K.size-HA.size-loss.size,whole=R.slots.length-B.slots.length-HA.size;Q.loopSurplusMin=Q.loopSurplusMin===null?surplus:Math.min(Q.loopSurplusMin,surplus);Q.wholeLayerSurplusMin=Q.wholeLayerSurplusMin===null?whole:Math.min(Q.wholeLayerSurplusMin,whole);
if(Q.pointwiseFalse===null&&[...loss].some(z=>HA.has(z)))Q.pointwiseFalse={stock:Q.stocks,r,A,HA:[...HA],loss:[...loss],K:[...K]};
// Exact rank identity at all integer stage coordinates, and interval midpoints using doubled scores.
let xs=R.O[r].map(x=>R.Z[x][r]),ys=R.O[p].map(x=>R.Z[x][p]);let aa=[2*xs[0]-2, ...xs.flatMap((x,i)=>i+1<xs.length?[2*x,x+xs[i+1]]:[2*x,2*x+2])],cc=[2*ys[0]-2,...ys.flatMap((y,i)=>i+1<ys.length?[2*y,y+ys[i+1]]:[2*y,2*y+2])];
function rk(stock,r,a,c){return stock.E[r].filter(e=>2*e[0]>=a&&2*e[1]<=c).length;}
for(let a of aa)for(let c of cc){let b=rk(B,r,a,c),s=rk(R,r,a,c),mActive=a<=2*R.Z[m][r]&&c>=2*R.Z[m][p],next=A.find(x=>2*R.Z[x][r]>=a),v=mActive?Math.max(b,1+rk(B,r,2*R.Z[next][r],c)):b;if(s!==v)throw Error('rank trim');Q.rankChecks++;}
Q.roles++;}if(Q.stocks===0){Q.scope.max=[];for(let r=0;r<3;r++){let p=(r+1)%3,q=(r+2)%3,A=R.O[r].filter(y=>!R.O[r].some(x=>R.I[r][x]>R.I[r][y]&&R.I[p][x]>R.I[p][y])),D=A.map(x=>-R.Z[x][q]),records=[],H=[],mx=-Infinity;for(let i=0;i<D.length;i++){let h=1;for(let j=0;j<i;j++)if(D[j]>D[i])h=Math.max(h,1+H[j]);H.push(h);if(D[i]>mx){mx=D[i];records.push(i);}}let bs=records.map(i=>R.E[q].filter(e=>e[0]>=R.Z[A[i]][q]&&e[1]<=R.Z[A[i]][r]).length),budget=R.E[q].length+bs.slice(0,-1).reduce((a,b)=>a+b,0),coarse=R.E[q].length+records.slice(0,-1).reduce((s,i)=>s+Math.max(...H.slice(0,i+1)),0);Q.scope.max.push({r,n:A.length,budget,coarse});}}Q.stocks++;}
console.log(JSON.stringify(Q,null,2));
