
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

function downset(){let K=new Set;for(let j=0;j<1+rand(6);j++){let a=1+rand(7),b=1+rand(7),c=1+rand(7);for(let x=1;x<=a;x++)for(let y=1;y<=b;y++)for(let z=1;z<=c;z++)K.add([x,y,z].join());}return K;}
function info(K){let W=[0,0,0],P=[new Map,new Map,new Map];for(let k of K){let a=k.split(',').map(Number);for(let r=0;r<3;r++)W[r]=Math.max(W[r],a[r]);for(let r=0;r<3;r++){let t=a.slice();t[r]=0;P[r].set(t.join(),t);}}return {W,P:P.map(m=>[...m.values()])};}
function mix(P,Q,axis,n){let R=new Set,max=A=>A.filter(x=>!A.some(y=>y!==x&&y.every((v,i)=>v>=x[i])));for(let p of max(P))for(let q of max(Q)){let a=p.map((v,i)=>v+q[i]);a[axis]+=n;for(let x=1;x<=a[0];x++)for(let y=1;y<=a[1];y++)for(let z=1;z<=a[2];z++)R.add([x,y,z].join());}return R;}

function f(P,r,s,t){return Math.max(0,...P.filter(q=>q[r]===t).map(q=>q[s]));}
function mh(K,r,s,t,u,v){let z=0;for(let k of K){let q=k.split(',').map(Number);if(q[s]===u&&q[t]===v)z=Math.max(z,q[r]);}return z;}
function maxB(A){let U=[...new Map(A.map(x=>[x.join(),x])).values()];return U.filter(x=>!U.some(y=>y!==x&&y.every((v,i)=>v>=x[i])));}
function macroBody(K,pat){let F=K.map(q=>maxB([...q].map(x=>x.split(',').map(Number)))),R=new Set(K.flatMap(q=>[...q]));for(let m of pat){let T=[[0,0,0]];for(let j=0;j<4;j++)if(m[j]){let P=maxB(F[j].map(x=>x.map((v,r)=>m[j]>>r&1?v:0)));T=maxB(T.flatMap(x=>P.map(y=>x.map((v,i)=>v+y[i]))));}for(let a of T)for(let x=1;x<=a[0];x++)for(let y=1;y<=a[1];y++)for(let z=1;z<=a[2];z++)R.add([x,y,z].join());}return R;}
function add(S,x,y,z){S.add([x,y,z].join());}


function test(K,sgn){
 let F=K.map(info),[a,b,c,d]=F.map(q=>q.W),A=F[0].P[0],Bxy=F[1].P[2],Bxz=F[1].P[1],Cxy=F[2].P[2],Cxz=F[2].P[1],Dxy=F[3].P[2],Dxz=F[3].P[1],I=b[0]+c[0],R=[new Set,new Set,new Set,new Set(K[3])];
 for(let k of K[1]){let [x,y,z]=k.split(',').map(Number);add(R[1],x,y+(x<=d[0]?f(Dxy,0,1,x):0),z);}
 for(let k of K[2]){let [x,y,z]=k.split(',').map(Number);add(R[2],x,y,z+(x<=d[0]?f(Dxz,0,2,x):0));}
 for(let k of K[0]){
  let [x,y,z]=k.split(',').map(Number);if(x<=d[0])add(R[0],x,y+Math.max(c[1],f(Dxy,0,1,x)),z+b[2]);
  else if(x>I)add(R[0],x,y,z);
  else if(sgn>0){if(x<=b[0])add(R[0],x,y+c[1],z+f(Bxz,0,2,x));else add(R[0],x,y+f(Cxy,0,1,x-b[0]),z);}
  else{if(x<=c[0])add(R[0],x,y+f(Cxy,0,1,x),z+b[2]);else add(R[0],x,y,z+f(Bxz,0,2,x-c[0]));}
 }
 if(R.some((q,i)=>q.size!==K[i].size))throw Error("volume preservation");
 for(let i of [0,3])for(let j=0;j<4;j++)if(i!==j&&[...R[i]].some(k=>R[j].has(k)))throw Error("A,D overlap");
 let dup=new Map;for(let k of R[1])if(R[2].has(k)){let [x,y,z]=k.split(',').map(Number),key=[y,z].join();dup.set(key,(dup.get(key)||0)+1);}
 let U=new Set(R.flatMap(q=>[...q])),repaired=0;
 for(let [k,num]of dup){let [y,z]=k.split(',').map(Number),h=f(Bxz,2,0,z)+f(Cxy,1,0,y);for(let x=h-num+1;x<=h;x++){let w=[x,y,z].join();if(U.has(w))throw Error("repair overlap");U.add(w);repaired++;}}
 let M=sgn<0?[[6,4,3,0],[6,5,1,0],[2,5,3,0],[0,0,6,5],[6,4,2,1],[6,4,0,3],[0,6,0,3]]:[[6,5,2,0],[4,5,3,0],[6,1,3,0],[0,0,6,5],[6,4,2,1],[6,4,0,3],[0,6,0,3]];
 let V=macroBody(K,M);
 if(U.size!==K.reduce((s,q)=>s+q.size,0)||[...U].some(k=>!V.has(k)))throw Error("body or count");
 return {used:U.size,repair:repaired,own:K.reduce((s,q)=>s+q.size,0)};
}
let Q={banks:0,signs:0,own:0,used:0,repair:0};for(let t=0;t<3000;t++){let K=[downset(),downset(),downset(),downset()];for(let s of [-1,1]){let a=test(K,s);Q.signs++;for(let k of Object.keys(a))Q[k]+=a[k];}Q.banks++;}console.log(JSON.stringify(Q,null,2));
