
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

function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function det3(A){return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);}
function rays(){let H=[];for(let t=0;t<81;t++){let a=Array.from({length:4},(_,i)=>Math.floor(t/3**i)%3-1);if(a.find(x=>x!==0)>0)H.push(a);}
 if(H.length!==40)throw Error("hyperplanes");
 let M=new Set;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)for(let k=j+1;k<H.length;k++){let A=[H[i],H[j],H[k]],v=[0,1,2,3].map(r=>(r%2?-1:1)*det3(A.map(q=>q.filter((x,i)=>i!==r))));if(v.every(x=>x===0))continue;if(v.every(x=>x<=0))v=v.map(x=>-x);if(v.some(x=>x<0))continue;let g=v.reduce(gcd,0);M.add(v.map(x=>x/g).join());}return [...M].map(k=>k.split(',').map(Number));}
function patterns(O,M,signs){
 let I=qual(O),n=O[0].length,C=[0,1,2].map(r=>{let P=O[r],q=(r+1)%3,T=[];for(let m=1;m<1<<n;m++){let A=P.filter(x=>m>>x&1);if(A.every((x,i)=>!i||I[q][A[i-1]]<I[q][x]))T.push(A);}return T;}),V=[];
 let S=new Map,E=new Map;for(let i=0;i<M.length;i++){let [a,b,c]=M[i];S.set([b,c,a].join(),signs[i]);E.set([c,a,b].join(),signs[i]);}
 for(let a of C[0])for(let b of C[1])for(let c of C[2]){let Z=[a,b,c],x=Z.map(q=>q[0]),y=Z.map(q=>q[q.length-1]);if([0,1,2].some(r=>I[r][y[(r+2)%3]]>I[r][x[r]]))continue;if(new Set(Z.flat()).size===1)continue;
 if(S.get(x.join())===-1||E.get(y.join())===1)continue;
 let m=Array(n).fill(0);Z.forEach((q,r)=>q.forEach(x=>m[x]|=1<<r));V.push(m);}
 let U=[...new Map(V.map(m=>[m.join(),m])).values()];return U.filter(m=>!U.some(q=>q!==m&&m.every((v,i)=>(v&q[i])===v)&&m.some((v,i)=>v!==q[i])));
}

function test(P,R){
 let B=P.concat(Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?7:0))),nb=B.length,N=1<<nb;
 let S=[0,1,2].map(r=>R.map(w=>B.map(q=>q.reduce((s,m,i)=>s+((m>>r&1)?w[i]:0),0))));
 let X=[0,1].map(r=>S[r].map(a=>{let b=[0,...new Set(a.filter(v=>v>0))].sort((x,y)=>x-y),R=[];for(let i=1;i<b.length;i++){let mask=0;for(let j=0;j<nb;j++)if(a[j]>=b[i])mask|=1<<j;R.push([mask,b[i]-b[i-1]]);}return R;}));
 let H=S[2].map(a=>{let d=new Uint8Array(N);for(let m=1;m<N;m++){let bit=m&-m,k=31-Math.clz32(bit);d[m]=Math.max(d[m^bit],a[k]);}return d;});
 let tested=0,min=Infinity,minPos=Infinity,at=null,area=new Uint16Array(N),list=[];
 for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
  list.length=0;for(let [u,dx]of X[0][i])for(let [v,dy]of X[1][j]){let mask=u&v;if(!mask)continue;if(area[mask]===0)list.push(mask);area[mask]+=dx*dy;}
  let a=R[i],b=R[j];
  for(let k=0;k<R.length;k++){let V=0,h=H[k],c=R[k];for(let m of list)V+=area[m]*h[m];let dem=a[0]*b[0]*c[0]+a[1]*b[1]*c[1]+a[2]*b[2]*c[2]+a[3]*b[3]*c[3],d=V-dem;tested++;if(d<min){min=d;at={a,b,c,V,dem};}if(a.every(x=>x>0)&&b.every(x=>x>0)&&c.every(x=>x>0))minPos=Math.min(minPos,d);if(d<0)return {tested,min,minPos,at,nb};}
  for(let m of list)area[m]=0;
 }
 return {tested,min,minPos,at,nb};
}

let all=new Map,states=0;for(let c of perms(4))for(let d of perms(4)){let O=[[0,1,2,3],c,d],I=qual(O);if(!I)continue;states++;let k=canon(O);if(!all.has(k))all.set(k,{O,M:motifs(O,I),modules:modules(O,I),count:0});all.get(k).count++;}
let P=[...all.values()],R=rays();if(states!==151||P.length!==29||R.length!==101||Math.max(...R.flat())!==4)throw Error("census");

let special=P.filter(p=>p.M.length&&p.modules.length===0);
if(special.length!==3||special.reduce((n,p)=>n+p.count,0)!==14)throw Error("prime census");
let actual=[
 {neg:[[-8,-2],[-5,0],[-4,-4],[-2,-1]],pos:[[-9,-3],[-5,0],[-4,-4],[-3,-1]]},
 {pos:[[-9,-4],[-6,-3],[-5,-5],[-4,0]]},
 {neg:[[-6,-2],[-5,-4],[-2,0],[-1,-1]],pos:[[-6,-2],[-4,-3],[-3,0],[-1,-1]]}
];
for(let i=0;i<3;i++){let q=special[i],[a,b,c]=q.M[0];for(let s of Object.keys(actual[i])){let A=actual[i][s],{O}=stage(A),T=A[b][0]+A[c][1]-A[c][0]-A[a][1];if(JSON.stringify(O)!==JSON.stringify(q.O)||![0,1,2].every(r=>new Set(A.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===4)||(s==='pos'?T<=0:T>=0))throw Error("actual sign");}}
let Q={classes:P.length,cases:[],tested:0,bad:null};for(let i=0;i<P.length;i++){let p=P[i];for(let b=0;b<2**p.M.length;b++){let signs=p.M.map((_,i)=>b>>i&1?1:-1),V=patterns(p.O,p.M,signs),nb=V.length+4;if(nb>19)throw Error("too many boxes "+nb);let c=test(V,R);Q.tested+=c.tested;Q.cases.push({i,signs,min:c.min,minPos:c.minPos,nb:c.nb});if(c.min<0){Q.bad={i,p,signs,c};console.log(JSON.stringify(Q,null,2));process.exit(1);}}}console.log(JSON.stringify(Q,null,2));
