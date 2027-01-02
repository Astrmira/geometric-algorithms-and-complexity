
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function family(P,u,v){let n=P.length,{O,I}=stage(P),L1=table(O,I,1,u),L2=table(O,I,2,v),U=u.reduce((a,b)=>a+b,0),V=v.reduce((a,b)=>a+b,0),B=Array.from({length:U*V},()=>[]);
for(let mask=1;mask<(1<<n);mask++){let q=O[0].filter(x=>mask>>x&1),a=I[0][q[0]],c=I[1][q[q.length-1]];if(q.some((x,i)=>i&&I[1][x]<=I[1][q[i-1]]))continue;
let y=0;for(let b=0;b<n;b++){let yy=L1[c][b],zz=L2[b][a];for(let j=y;j<yy;j++)for(let k=0;k<zz;k++)B[j*V+k].push(mask);y=Math.max(yy,y);}}
let G=new Map;for(let g of B){let f=g.filter(x=>!g.some(y=>y!==x&&(x&y)===x));f.sort((a,b)=>a-b);if(f.length){let k=f.join(),p=G.get(k);if(p)p.mult++;else G.set(k,{f,mult:1});}}
return {G:[...G.values()],B,U,V,O,I};}
function volume(F,w){let n=w.length,S=new Float64Array(1<<n);for(let i=1;i<S.length;i++){let b=i&-i;S[i]=S[i-b]+w[31-Math.clz32(b)];}let t=0;for(let {f,mult}of F.G)t+=mult*Math.max(0,...f.map(x=>S[x]));return t;}
function body(P,W){let n=P.length,{O,I}=stage(P),L=[0,1,2].map(r=>table(O,I,r,W[r])),Q=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)Q.push([L[0][a][b],L[1][b][c],L[2][c][a]]);
let X=Math.max(0,...Q.map(p=>p[0])),Y=Math.max(0,...Q.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...Q.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
// Simplex max c*x, A*x<=b, x>=0, all b>=0. Degenerate pivots use Bland order.
function simplex(A,b,c){let m=b.length,n=c.length,N=n+m+1,D=Array.from({length:m+1},()=>new Float64Array(N)),B=Array(m);for(let i=0;i<m;i++){for(let j=0;j<n;j++)D[i][j]=A[i][j];D[i][n+i]=1;D[i][N-1]=b[i];B[i]=n+i;}for(let j=0;j<n;j++)D[m][j]=-c[j];let cnt=0;const eps=1e-8;
for(;;){if(++cnt>20000)return {status:'limit'};let e=-1;for(let j=0;j<N-1;j++)if(D[m][j]<-eps){e=j;break;}if(e<0){let x=Array(n).fill(0);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][N-1];return {status:'optimal',x,value:D[m][N-1],cnt,dual:Array.from(D[m].slice(n,n+m))};}let l=-1,t=Infinity;for(let i=0;i<m;i++)if(D[i][e]>eps){let r=D[i][N-1]/D[i][e];if(r<t-eps||Math.abs(r-t)<=eps&&(l<0||B[i]<B[l])){t=r;l=i;}}if(l<0)return{status:'unbounded'};let z=D[l][e];for(let j=0;j<N;j++)D[l][j]/=z;for(let i=0;i<=m;i++)if(i!==l){let z=D[i][e];if(Math.abs(z)>eps)for(let j=0;j<N;j++)D[i][j]-=z*D[l][j];D[i][e]=0;}B[l]=e;}}
function lp(F,u,v){let n=u.length,H=F.G.length,N=n+H,A=[],b=[],d=u.map((x,i)=>x*v[i]),c=d.concat(F.G.map(q=>-q.mult));A.push(d.concat(Array(H).fill(0)));b.push(1);for(let h=0;h<H;h++)for(let mask of F.G[h].f){let a=Array(N).fill(0);for(let i=0;i<n;i++)a[i]=mask>>i&1;a[n+h]=-1;A.push(a);b.push(0);}let p=simplex(A,b,c);return {...p,d,A,b,c};}
function comp(P,W){let n=P.length,Q=[];for(let S=1;S<1<<n;S++){let a=[0,0,0];for(let i=0;i<n;i++)if(S>>i&1){let mask=0;for(let j=0;j<n;j++)if(i!==j&&(S>>j&1)){let d=P[j].map((x,k)=>x-P[i][k]);mask|=1<<d.indexOf(Math.max(...d));}for(let r=0;r<3;r++)if(!(mask>>r&1))a[r]+=W[r][i];}Q.push(a);}let X=Math.max(0,...Q.map(p=>p[0])),Y=Math.max(0,...Q.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...Q.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}

function perms(n){if(!n)return [[]];return perms(n-1).flatMap(q=>Array.from({length:n},(_,i)=>q.slice(0,i).concat([n-1],q.slice(i))));}
function qual(O){let n=O[0].length,I=O.map(o=>{let a=[];o.forEach((x,i)=>a[x]=i);return a;});for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(I[0][x]<I[0][y]&&I[1][x]<I[1][y]&&I[2][x]<I[2][y]||I[0][x]>I[0][y]&&I[1][x]>I[1][y]&&I[2][x]>I[2][y])return null;return I;}
function countO(O,I){let n=O[0].length,W=Array(n).fill(1),L=[0,1,2].map(r=>table(O,I,r,W)),J=L[1][0][n-1],K=L[2][0][n-1],N=0;for(let j=1;j<=J;j++)for(let k=1;k<=K;k++){let h=0;for(let b=0;b<n;b++){let c=-1,a=-1;for(let i=0;i<n;i++){if(L[1][i][b]>=j)c=i;if(a<0&&L[2][b][i]>=k)a=i;}if(a>=0&&c>=0)h=Math.max(h,L[0][a][c]);}N+=h;}return N;}
function key(O){let I=[];O[0].forEach((x,i)=>I[x]=i);return O[1].map(x=>I[x]).join('')+':'+O[2].map(x=>I[x]).join('');}

function rankVec(O,I,r,rev){let n=O[0].length,a=Array(n).fill(1),p=O[r];if(rev)p=p.slice().reverse();for(let i=0;i<n;i++)for(let j=0;j<i;j++)if((I[(r+1)%3][p[j]]<I[(r+1)%3][p[i]])!==!!rev)a[p[i]]=Math.max(a[p[i]],a[p[j]]+1);return a;}

function two(O,I){let n=O[0].length,L=[1,2].map(r=>table(O,I,r,Array(n).fill(1)));return O[0].every(x=>L[0][I[1][x]][I[2][x]]===1&&L[1][I[2][x]][I[0][x]]===1);}
let allow=new Set;for(let a of perms(3))for(let b of perms(3)){let O=[[0,1,2],a,b],I=qual(O);if(I&&two(O,I))allow.add(a.join('')+':'+b.join(''));}
function newOK(a,b,n){let I=[a,b].map(o=>{let q=[];o.forEach((x,i)=>q[x]=i);return q;});for(let x=0;x<n;x++)if(I[0][x]<I[0][n]&&I[1][x]<I[1][n])return false;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){let X=[x,y,n],S=I.map(q=>[0,1,2].sort((i,j)=>q[X[i]]-q[X[j]]).join('')).join(':');if(!allow.has(S))return false;}return true;}
function graph(O,I){let n=O[0].length,E0=rankVec(O,I,0,0),S0=rankVec(O,I,0,1),S1=rankVec(O,I,1,1),E2=rankVec(O,I,2,0),V=new Map,edges=[];function id(k){if(!V.has(k))V.set(k,V.size);return V.get(k);}for(let x of O[0])edges.push([id('a'+E0[x]+','+S1[x]),id('b'+E2[x]+','+S0[x])]);let p=Array.from({length:V.size},(_,i)=>i);function f(x){while(p[x]!==x)x=p[x];return x;}let c=V.size,cyc=0;for(let [x,y]of edges){x=f(x);y=f(y);if(x===y)cyc++;else{p[x]=y;c--;}}let bad=[];for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(f(edges[x][0])===f(edges[y][0])&&(I[0][x]<I[0][y])===(I[1][x]<I[1][y]))bad.push([x,y]);return {E0,S0,S1,E2,edges,c,cyc,bad};}

function checkDirect(O,I,z){
 let n=O[0].length,d=I[2],R=Array(n),L=Array(n),rel=(x,y,r)=>((I[r][x]<I[r][y])===(I[(r+1)%3][x]<I[(r+1)%3][y]));
 let leaf1=[],leaf2=[],g=Math.max(...z.E0);
 for(let x of O[0]){
  let A=O[2].filter(y=>x===y||d[y]>d[x]&&!rel(x,y,1)).map(y=>d[y]);
  let B=O[2].filter(y=>x===y||d[y]<d[x]&&!rel(x,y,2)).map(y=>d[y]);
  R[x]=Math.max(...A);L[x]=Math.min(...B);
  if(A.length!==R[x]-d[x]+1||B.length!==d[x]-L[x]+1)throw Error("subtree interval");
  if(R[x]===d[x])leaf1.push(d[x]);if(L[x]===d[x])leaf2.push(d[x]);
 }
 for(let x of O[0]){
  if(!leaf1.includes(R[x])||!leaf2.includes(L[x]))throw Error("leaf");
  if(z.S1[x]!==1+leaf1.filter(i=>i>R[x]).length||z.E2[x]!==1+leaf2.filter(i=>i<L[x]).length)throw Error("rank");
  for(let y of O[0])if(d[x]<d[y]){
   ++Q.rootPairChecks;
   if(rel(x,y,0)!==(L[x]>=L[y]&&R[x]>=R[y]))throw Error("role0 equivalence");
  }
 }
 let J=new Set,K=new Set,D=new Set,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1)));
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
  let u=T[0][a][b],v=T[1][b][c],w=T[2][c][a];if(!u||!v||!w)continue;
  for(let i=1;i<=u;i++)for(let j=1;j<=v;j++)for(let k=1;k<=w;k++){
   if(j>1&&k>1)throw Error("slab");D.add([i,j,k].join());J.add([i,j].join());K.add([k,i].join());
  }
 }
 if(D.size!==J.size+K.size-g||D.size<n||D.size!==countO(O,I))throw Error("direct");
 let A=new Set,B=new Set;
 for(let x of O[0]){
  let a=[z.E0[x],z.S1[x]].join(),b=[z.E2[x],z.S0[x]].join();
  if(!J.has(a)||!K.has(b))throw Error("pair degree");
  A.add(a);B.add(b);
 }
 if(A.size+B.size!==n+z.c||A.size+B.size<n+g)throw Error("graph count");
 Q.exactStocks++;Q.degreeCount+=D.size;
}
let S=[[[0],[0]]],Q={counts:[],bad:null,exactStocks:0,rootPairChecks:0,degreeCount:0};for(let n=1;n<=9;n++){let N=[],A={n,total:S.length,cyclic:0,compBad:0,minDiff:null};for(let [a,b]of S){let O=[Array.from({length:n},(_,i)=>i),a,b],I=qual(O),z=graph(O,I),g=Math.max(...z.E0);if(n<=7)checkDirect(O,I,z);if(z.cyc)A.cyclic++;if(z.bad.length)A.compBad++;A.minDiff=A.minDiff===null?z.c-g:Math.min(A.minDiff,z.c-g);if((z.cyc||z.bad.length||z.c<g)&&!Q.bad){Q.bad={O,z};console.log(JSON.stringify(Q,null,2));process.exit(1);}if(n<9)for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){let u=a.slice();u.splice(i,0,n);let v=b.slice();v.splice(j,0,n);if(newOK(u,v,n))N.push([u,v]);}}Q.counts.push(A);S=N;}console.log(JSON.stringify(Q,null,2));