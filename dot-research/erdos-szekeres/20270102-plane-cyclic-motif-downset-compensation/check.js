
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

function planeBody(P,O,I,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),D=new Set;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){
  let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;
  let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);
  for(let i=1;i<=g[0];i++)for(let j=1;j<=g[1];j++)for(let k=1;k<=g[2];k++)D.add([i,j,k].join());
 }
 return D;
}

function downset(){let K=new Set;for(let j=0;j<1+rand(6);j++){let a=1+rand(7),b=1+rand(7),c=1+rand(7);for(let x=1;x<=a;x++)for(let y=1;y<=b;y++)for(let z=1;z<=c;z++)K.add([x,y,z].join());}return K;}
function info(K){let W=[0,0,0],P=[new Map,new Map,new Map];for(let k of K){let a=k.split(',').map(Number);for(let r=0;r<3;r++)W[r]=Math.max(W[r],a[r]);for(let r=0;r<3;r++){let t=a.slice();t[r]=0;P[r].set(t.join(),t);}}return {W,P:P.map(m=>[...m.values()])};}
function mix(P,Q,axis,n){let R=new Set,max=A=>A.filter(x=>!A.some(y=>y!==x&&y.every((v,i)=>v>=x[i])));for(let p of max(P))for(let q of max(Q)){let a=p.map((v,i)=>v+q[i]);a[axis]+=n;for(let x=1;x<=a[0];x++)for(let y=1;y<=a[1];y++)for(let z=1;z<=a[2];z++)R.add([x,y,z].join());}return R;}
function check(K,sign){
 let F=K.map(info),[a,b,c]=F.map(x=>x.W),I=b[0]+c[0],J=a[1]+c[1],L=a[2]+b[2],central=[I,J,L],A=F[0].P[0],B=F[1].P[1],C=F[2].P[2],M=sign<0?[mix(A,B,0,c[0]),mix(B,C,1,a[1]),mix(C,A,2,b[2])]:[mix(A,B,1,c[1]),mix(B,C,2,a[2]),mix(C,A,0,b[0])],R=new Set;
 for(let q of K)for(let x of q)R.add(x);for(let q of M)for(let x of q)R.add(x);
 let slab=[new Set,new Set,new Set],quota=[b[0]*A.length+a[1]*B.length,c[1]*B.length+b[2]*C.length,a[2]*C.length+c[0]*A.length];
 for(let j=0;j<3;j++)for(let k of M[j]){let [x,y,z]=k.split(',').map(Number),ok=sign<0?[x>c[0]&&y<=a[1],y>a[1]&&z<=b[2],z>b[2]&&x<=c[0]][j]:[y>c[1]&&x<=b[0],z>a[2]&&y<=c[1],x>b[0]&&z<=a[2]][j];if(ok)slab[j].add(k);}
 let used=new Set;for(let j=0;j<3;j++){if(slab[j].size<quota[j])throw Error("slab quota");for(let x of slab[j]){if(used.has(x))throw Error("slab overlap");used.add(x);}}
 let tails=0,trunc=0;for(let j=0;j<3;j++)for(let k of K[j]){let a=k.split(',').map(Number);if(a[j]>central[j]){if(used.has(k))throw Error("tail overlap");used.add(k);tails++;}else trunc++;}
 if(quota.reduce((a,b)=>a+b)<trunc||R.size<K.reduce((s,q)=>s+q.size,0))throw Error("packing");
 return {R,slab:slab.reduce((s,q)=>s+q.size,0),tails,trunc};
}
let Q={arbitrary:0,signs:0,own:0,union:0,slab:0,tails:0,physical:0,physicalCells:0,physicalOwn:0};
for(let t=0;t<3000;t++){let K=[downset(),downset(),downset()];for(let s of [-1,1]){let a=check(K,s);Q.signs++;Q.own+=K.reduce((n,k)=>n+k.size,0);Q.union+=a.R.size;Q.slab+=a.slab;Q.tails+=a.tails;}Q.arbitrary++;}

for(let t=0;t<320;t++){
 let sign=t%2?1:-1,centers=sign<0?[[0,3],[1,0],[4,4]]:[[0,3],[3,-1],[4,5]],P=[],W=[[],[],[]],K=[];
 for(let j=0;j<3;j++){let n=1+rand(4),Q=stock(n).map(p=>[Math.floor(p[0]/1000),Math.floor(p[1]/1000)]),good=false;
  while(!good){let {O,I}=stage(Q);good=[0,1,2].every(r=>new Set(Q.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n);if(!good)Q=Q.map(()=>[rand(1000),rand(1000)]);}
  let X=Q.map(p=>[p[0]+100000*centers[j][0],p[1]+100000*centers[j][1]]),{O,I}=stage(X),Z=O.map(v=>v.map(()=>1+rand(3))),T=O.map((v,r)=>table(O,I,r,Z[r]));K.push(planeBody(X,O,I,T));P.push(...X);for(let r=0;r<3;r++)W[r].push(...Z[r]);
 }
 let {O,I}=stage(P),T=O.map((v,r)=>table(O,I,r,W[r])),D=planeBody(P,O,I,T),a=check(K,sign);
 if([...a.R].some(k=>!D.has(k)))throw Error("physical inclusion");
 Q.physical++;Q.physicalCells+=D.size;Q.physicalOwn+=K.reduce((s,q)=>s+q.size,0);
}
console.log(JSON.stringify(Q,null,2));
