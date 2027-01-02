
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


function gen(n){
 let ch=Array.from({length:n+1},()=>[]);for(let x=1;x<=n;x++){let p=rand(x);ch[p].push(x-1);} // labels 0..n-1, parent p root 0 artificial, real p index+1, children stored maybe p inconsistent
 function make(p){let kids=ch[p].map(k=>make(k+1)),d=p?[p-1]:[],c=[],a=[];
 for(let K of kids){d.push(...K.d);c.push(...K.c);}if(p)c.push(p-1);
 for(let K of kids.slice().reverse())a.push(...K.a);if(p)a.splice(rand(a.length+1),0,p-1);
 return {a,c,d};}
 let q=make(0);return [q.a,q.c,q.d];
}

function audit(O,I) {
 let n=O[0].length,W=O[0].map(()=>1),T=[0,1,2].map(r=>table(O,I,r,W));if(!O[0].every(x=>T[1][I[1][x]][I[2][x]]===1))return false;
 let d=I[2],a=I[0],c=I[1],rel=(x,y,r)=>(I[r][x]<I[r][y])===(I[(r+1)%3][x]<I[(r+1)%3][y]),R=[],L=[],leaves=[];
 for(let x of O[0]){let X=O[2].filter(y=>x===y||d[y]>d[x]&&!rel(x,y,1));R[x]=X[X.length-1];if(X.length===1)leaves.push(x);}
 leaves.sort((x,y)=>d[x]-d[y]);for(let x of O[0]){L[x]=leaves.findIndex(y=>d[y]>=d[x]&&d[y]<=d[R[x]]);R[x]=leaves.indexOf(R[x]);}
 for(let p of O[0])for(let q of O[0]){
  let b=T[1][c[p]][d[q]];
  if(R[p]<L[q]){if(b!==L[q]-R[p]+1)throw Error("exact rect");}
  else if(b>1)throw Error("nonsep rect");
  Q.rectChecks++;
 }
 let S=rankVec(O,I,0,1),E=rankVec(O,I,2,0),A=rankVec(O,I,0,0),B=rankVec(O,I,2,1),cap=[],groups=new Map,jobs=[];
 for(let x of O[2]){let k=[S[x],E[x]].join(),g=groups.get(k)||[];g.push(x);groups.set(k,g);}
 for(let g of groups.values())for(let j=1;j<g.length;j++){let x=g[j-1],y=g[j];if(R[x]>=L[y])throw Error("duplicate comparable");jobs.push([R[x],L[y]-1,x,y]);Q.jobs++;}
 let pmax=Math.max(...A),qmax=Math.max(...B),D20=new Set;
 for(let b=0;b<n;b++){let i=T[0][b][n-1],k=T[2][0][b];for(let h=1;h<=i;h++)for(let l=1;l<=k;l++)D20.add(h+','+l);}
 for(let k of groups.keys())if(!D20.has(k))throw Error("pair");
 let exact=0;for(let t=0;t+1<leaves.length;t++){
  let Left=O[0].filter(x=>R[x]<=t),Right=O[0].filter(x=>L[x]>t),X=O[2].filter(x=>R[x]===t),C=O[2].filter(x=>L[x]<=t&&t<R[x]),At=Math.max(...Left.map(x=>A[x])),Bt=Math.max(...Right.map(x=>B[x]));
  cap.push(At*Bt);exact+=At*Bt;Q.leafCuts++;
  let m=Math.min(...X.map(x=>a[x])),Cy=C.filter(x=>a[x]<m);
  function localRanks(P,r,rev){let pp=P.slice().sort((x,y)=>I[r][x]-I[r][y]);if(rev)pp.reverse();let D=new Map;for(let x of pp){let z=1;for(let [y,k] of D)if((I[(r+1)%3][y]<I[(r+1)%3][x])!==!!rev)z=Math.max(z,k+1);D.set(x,z);}return D;}
  let cc=Math.max(0,...localRanks(Cy,2,0).values()),PX=localRanks(X,0,0),EX=localRanks(X,2,0),seen=new Set;
  for(let x of X){if(E[x]<cc+EX.get(x)||PX.get(x)>At)throw Error("left local");Q.leftChecks++;}
  for(let y of Right){if(E[y]>cc+Bt||a[y]>=m)throw Error("right local");Q.rightChecks++;}
  for(let job of jobs.filter(x=>x[0]===t)){let x=job[2],y=job[3],p=PX.get(x),q=EX.get(x),key=p+','+q;if(E[x]!==E[y]||q>Bt||seen.has(key))throw Error("charge");seen.add(key);}
  if(seen.size>At*Bt)throw Error("cap");
 }
 // Independent direct count, and the per-(i,k) height formula on bounded small stock.
 let N=countO(O,I);if(N!==D20.size+exact||N<n)throw Error("direct count");
 if(n<=12){for(let i=1;i<=pmax;i++)for(let k=1;k<=qmax;k++){
  let r=Math.min(...O[0].filter(x=>A[x]>=i).map(x=>R[x])),l=Math.max(...O[0].filter(x=>B[x]>=k).map(x=>L[x])),pred=(D20.has(i+','+k)?1:0)+Math.max(0,l-r),h=0;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(T[0][a][b]>=i)for(let c=0;c<n;c++)if(T[2][c][a]>=k)h=Math.max(h,T[1][b][c]);
  if(h!==pred)throw Error("height");Q.heightChecks++;
 }}
 Q.stocks++;Q.totalDegree+=N;return true;
}
let Q={stocks:0,weak:0,random:0,rectChecks:0,leafCuts:0,jobs:0,leftChecks:0,rightChecks:0,heightChecks:0,totalDegree:0};
for(let n=1;n<=6;n++){let O0=Array.from({length:n},(_,i)=>i);for(let a of perms(n))for(let b of perms(n)){let O=[O0,a,b],I=qual(O);if(I&&audit(O,I))Q.weak++;}}
for(let t=0;t<15000;t++){let n=5+rand(26),O=gen(n),I=qual(O);if(!I||!audit(O,I))throw Error("random forest");Q.random++;}
console.log(JSON.stringify(Q,null,2));