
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

function pairAreas(O,T){
 let n=O[0].length,A=[];for(let r=0;r<3;r++){let s=(r+1)%3,H=Array(T[r][0][n-1]+1).fill(0);for(let k=0;k<n;k++){let i=T[r][0][k],j=T[s][k][n-1];for(let a=1;a<=i;a++)H[a]=Math.max(H[a],j);}A[r]=H.reduce((x,y)=>x+y,0);}return A;
}
function dag(O,T,m){
 let n=O[0].length,G=Array.from({length:3*n},()=>[]),deg=Array(3*n).fill(0);function ed(a,b){G[a].push(b);deg[b]++;}
 for(let r=0;r<3;r++){let s=(r+1)%3;for(let a=0;a<n-1;a++)ed(r*n+a,r*n+a+1);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(T[r][a][b]>=m[r])ed(r*n+a,s*n+b);}
 let P=[];while(P.length<3*n){let a=deg.findIndex(x=>x===0);if(a<0)return null;P.push(a);deg[a]=-1;for(let b of G[a])deg[b]--;}return P;
}
function findCut(P,O,I,T,m,seq){
 let n=P.length,vals=P.map(p=>[p[0],p[1]-p[0],-p[1]]),M=1+Math.max(...vals.flat().map(Math.abs)),K=[0,0,0],found=null,Caps=null;
 function trial(){let Q=K.map((k,r)=>k<n&&K[(r+1)%3]>0?T[r][k][K[(r+1)%3]-1]:0);if(Q.some((x,r)=>x>=m[r]))throw Error("low sweep");Q_.sweepChecks++;
 let l=K.map((k,r)=>k?vals[O[r][k-1]][r]:-10*M),u=K.map((k,r)=>k<n?vals[O[r][k]][r]:10*M),a=l.reduce((p,q)=>p+q),b=u.reduce((p,q)=>p+q);if(a<0&&b>0&&!found){let num=K.map((k,r)=>l[r]*(b-a)-a*(u[r]-l[r]));if(num.reduce((p,q)=>p+q)!==0)throw Error("sum");found={K:K.slice(),num,den:b-a};Caps=Q;}
 }
 trial();for(let v of seq){K[Math.floor(v/n)]++;trial();}
 if(!found)throw Error("no plane cut");
 let X=[[],[],[]];for(let x of O[0]){
  let R=[0,1,2].filter(r=>I[r][x]>=found.K[r]&&I[(r+1)%3][x]<found.K[(r+1)%3]);
  if(R.length!==1)throw Error("sector");X[R[0]].push(x);
  for(let r=0;r<3;r++){let z=vals[x][r]*found.den-found.num[r];if(z===0||(z>0)!==(I[r][x]>=found.K[r]))throw Error("strict plane sign");}
  Q_.rootSectorChecks++;
 }
 return {X,Caps};
}
let Q_={stocks:0,unit:0,degreeTests:0,missing:0,present:0,sweepChecks:0,rootSectorChecks:0,sectorWeightChecks:0,strictMissingChecks:0,thin:0};
for(let test=0;test<1000;test++){
 let n=1+rand(9),P=stock(n),{O,I}=stage(P),W=[0,1,2].map(()=>O[0].map(()=>test<500?1:rand(4))),T=O.map((v,r)=>table(O,I,r,W[r])),g=T.map(L=>L[0][n-1]),A=pairAreas(O,T),N=O[0].reduce((s,x)=>s+W[0][x]*W[1][x]*W[2][x],0);
 for(let i=1;i<=g[0]+1;i++)for(let j=1;j<=g[1]+1;j++)for(let k=1;k<=g[2]+1;k++){
  let m=[i,j,k],has=false;for(let a=0;a<n&&!has;a++)for(let b=0;b<n&&!has;b++)for(let c=0;c<n&&!has;c++)if(T[0][a][b]>=i&&T[1][b][c]>=j&&T[2][c][a]>=k)has=true;
  let S=dag(O,T,m);if(has===(S!==null))throw Error("DAG equivalence");Q_.degreeTests++;
  if(has){Q_.present++;continue;}
  Q_.missing++;
  let z=findCut(P,O,I,T,m,S),R=0;for(let r=0;r<3;r++){let w=z.X[r].reduce((s,x)=>s+W[0][x]*W[1][x]*W[2][x],0);if(w>z.Caps[r]*A[(r+1)%3])throw Error("sector area");R+=z.Caps[r]*A[(r+1)%3];Q_.sectorWeightChecks++;}
  let bound=m.reduce((s,x,r)=>s+x*A[(r+1)%3],0);
  if(N>R||(N>0&&!(R<bound)))throw Error("strict sum");
  if(N>0)Q_.strictMissingChecks++;
  if(test<500&&i===2&&j===2&&k===2){Q_.thin++;if(N>A.reduce((a,b)=>a+b,0))throw Error("thin");}
 }
 Q_.stocks++;if(test<500)Q_.unit++;
}
console.log(JSON.stringify(Q_,null,2));
