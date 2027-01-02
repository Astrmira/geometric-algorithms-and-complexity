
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

function motifs(O,I){let n=O[0].length,A=[];for(let x of O[0])for(let y of O[0])for(let z of O[0])if(I[0][x]<I[0][y]&&I[0][y]<I[0][z]&&I[1][y]<I[1][z]&&I[1][z]<I[1][x]&&I[2][z]<I[2][x]&&I[2][x]<I[2][y])A.push([x,y,z]);return A;}
function modules(O,I){let n=O[0].length,R=[];for(let a=0;a<n-1;a++)for(let b=a+1;b<n;b++){if(a===0&&b===n-1)continue;let X=O[0].slice(a,b+1);if([1,2].every(r=>Math.max(...X.map(x=>I[r][x]))-Math.min(...X.map(x=>I[r][x]))===b-a))R.push(X);}return R;}
function canon(O){let best=null;for(let f of [false,true])for(let r=0;r<3;r++){let Z=[0,1,2].map(i=>O[(r+(f?3-i:i))%3].slice());if(f)Z=Z.map(v=>v.reverse());let I=[];Z[0].forEach((x,i)=>I[x]=i);let k=Z.slice(1).map(v=>v.map(x=>I[x]).join()).join(':');if(best===null||k<best)best=k;}return best;}

function patterns(O,M,signs){
 let I=qual(O),n=O[0].length,C=[0,1,2].map(r=>{let P=O[r],q=(r+1)%3,T=[];for(let m=1;m<1<<n;m++){let A=P.filter(x=>m>>x&1);if(A.every((x,i)=>!i||I[q][A[i-1]]<I[q][x]))T.push(A);}return T;}),V=[];
 let S=new Map,E=new Map;for(let i=0;i<M.length;i++){let [a,b,c]=M[i];S.set([b,c,a].join(),signs[i]);E.set([c,a,b].join(),signs[i]);}
 for(let a of C[0])for(let b of C[1])for(let c of C[2]){let Z=[a,b,c],x=Z.map(q=>q[0]),y=Z.map(q=>q[q.length-1]);if([0,1,2].some(r=>I[r][y[(r+2)%3]]>I[r][x[r]]))continue;if(new Set(Z.flat()).size===1)continue;
 if(S.get(x.join())===-1||E.get(y.join())===1)continue;
 let m=Array(n).fill(0);Z.forEach((q,r)=>q.forEach(x=>m[x]|=1<<r));V.push(m);}
 let U=[...new Map(V.map(m=>[m.join(),m])).values()];return U.filter(m=>!U.some(q=>q!==m&&m.every((v,i)=>(v&q[i])===v)&&m.some((v,i)=>v!==q[i])));
}

function downset(){let K=new Set;for(let j=0;j<1+rand(6);j++){let a=1+rand(7),b=1+rand(7),c=1+rand(7);for(let x=1;x<=a;x++)for(let y=1;y<=b;y++)for(let z=1;z<=c;z++)K.add([x,y,z].join());}return K;}
function info(K){let W=[0,0,0],P=[new Map,new Map,new Map];for(let k of K){let a=k.split(',').map(Number);for(let r=0;r<3;r++)W[r]=Math.max(W[r],a[r]);for(let r=0;r<3;r++){let t=a.slice();t[r]=0;P[r].set(t.join(),t);}}return {W,P:P.map(m=>[...m.values()])};}

function maxB(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function corners(K){return maxB([...K].map(k=>k.split(',').map(Number)));}
function op(F,pat){let H=F.flat();for(let m of pat){let U=[[0,0,0]];for(let i=0;i<F.length;i++)if(m[i]){let P=maxB(F[i].map(a=>a.map((v,r)=>m[i]>>r&1?v:0)));U=maxB(U.flatMap(a=>P.map(b=>a.map((v,r)=>v+b[r]))));}H.push(...U);}return maxB(H).map(a=>a.join()).sort();}
function restrict(O,X){let m=[];X.forEach((x,i)=>m[x]=i);return O.map(v=>v.filter(x=>m[x]!==undefined).map(x=>m[x]));}
let all=new Map,states=0;for(let c of perms(4))for(let d of perms(4)){let O=[[0,1,2,3],c,d],I=qual(O);if(!I)continue;states++;let k=canon(O);if(!all.has(k))all.set(k,{O,M:motifs(O,I),modules:modules(O,I),count:0});all.get(k).count++;}
let Q={states,classes:all.size,motifClasses:0,primeClasses:0,signPatterns:0,assocCases:0,assocTests:0,cornerComparisons:0,records:[]};
for(let p of all.values()){
 let {O,M}=p;let patCount=[];for(let s=0;s<2**M.length;s++){let signs=M.map((_,i)=>s>>i&1?1:-1),P=patterns(O,M,signs);Q.signPatterns++;patCount.push({signs,mixed:P.length});}
 if(!M.length)continue;Q.motifClasses++;let rec={O,M,modules:p.modules,patCount};if(!p.modules.length){Q.primeClasses++;Q.records.push(rec);continue;}
 let R=p.modules[0],others=O[0].filter(x=>!R.includes(x)),rep=R[0],X=[rep,...others].sort((a,b)=>a-b),IR=restrict(O,R),IQ=restrict(O,X),MR=motifs(IR,qual(IR)),MQ=motifs(IQ,qual(IQ));
 if(M.some(m=>m.filter(x=>R.includes(x)).length===2))throw Error("cross twice");rec.internal={IR,MR};rec.quotient={IQ,MQ};rec.assoc=[];
 for(let sign of [-1,1]){
 let P=patterns(O,M,M.map(()=>sign)),PI=patterns(IR,MR,MR.map(()=>sign)),PQ=patterns(IQ,MQ,MQ.map(()=>sign));Q.assocCases++;
 let local=0;for(let t=0;t<500;t++){let F=O[0].map(()=>corners(downset())),a=op(F,P),K=op(R.map(x=>F[x]),PI).map(k=>k.split(',').map(Number)),G=X.map(x=>x===rep?K:F[x]),b=op(G,PQ);
 if(JSON.stringify(a)!==JSON.stringify(b))throw Error("module equality");Q.assocTests++;Q.cornerComparisons+=a.length;local++;}
 rec.assoc.push({sign,tests:local});
 }Q.records.push(rec);
}
console.log(JSON.stringify(Q,null,2));
