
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
function macroPatterns(P,O,I){let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),C=[0,1,2].map(r=>{let P=O[r],q=(r+1)%3,R=[];for(let m=1;m<1<<n;m++){let A=P.filter(x=>m>>x&1);if(A.every((x,i)=>!i||I[q][A[i-1]]<I[q][x]))R.push(A);}return R;}),M=new Map,zero=false,all=0,admitted=0;
 for(let a of C[0])for(let b of C[1])for(let c of C[2]){let Z=[a,b,c],l=Z.map((v,r)=>{let p=Z[(r+2)%3];return V[p[p.length-1]][r];}),u=Z.map((v,r)=>V[v[0]][r]);if(l.some((x,r)=>x>u[r]))continue;let U=new Set(Z.flat());if(U.size===1)continue;all++;let L=l.reduce((a,b)=>a+b),H=u.reduce((a,b)=>a+b);if(L===0||H===0)zero=true;if(L<0&&H>0){admitted++;let mask=Array(n).fill(0);Z.forEach((v,r)=>v.forEach(x=>mask[x]|=1<<r));if(mask.some(v=>v===7))throw Error("mixed all roles");M.set(mask.join(),mask);}}
 return {M:[...M.values()],zero,all,admitted};
}
let Q={pairStocks:0,pairChecks:0,pairCells:0,axisChecks:0,macroStocks:0,macroCenters:0,mixedPatterns:0,admittedPatterns:0,distinctMasks:0,globalCells:0,motifFree:0,withMotif:0};
for(let t=0;t<2500;t++){let n=1+rand(10),P=stock(n),{O,I}=stage(P),W=O.map(v=>v.map(()=>rand(5))),T=O.map((v,r)=>table(O,I,r,W[r])),D=planeBoxes(P,O,T);
 for(let r=0;r<3;r++){let m=(1<<r)|(1<<((r+1)%3)),A=cells(project(D,m),m),B=cells(pairB(O,T,r),m);if(!equal(A,B))throw Error("pair projection");Q.pairChecks++;Q.pairCells+=A.size;if(Math.max(...D.map(v=>v[r]))!==T[r][0][n-1])throw Error("axis");Q.axisChecks++;}
 Q.pairStocks++;
}
for(let t=0;t<450;t++){
 let m=2+rand(4),P,OI,F;
 for(;;){P=stock(m).map(p=>[Math.floor(p[0]/1000),Math.floor(p[1]/1000)]);if(![0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===m))continue;OI=stage(P);F=macroPatterns(P,OI.O,OI.I);if(F.zero)continue;break;}
 let motif=false,I=OI.I;for(let x of OI.O[0])for(let y of OI.O[0])for(let z of OI.O[0])if(I[0][x]<I[0][y]&&I[0][y]<I[0][z]&&I[1][y]<I[1][z]&&I[1][z]<I[1][x]&&I[2][z]<I[2][x]&&I[2][x]<I[2][y])motif=true;
 if(motif)Q.withMotif++;else{Q.motifFree++;if(F.admitted!==F.all)throw Error("motif-free mixed");}
 let X=[],W=[[],[],[]],K=[];
 for(let j=0;j<m;j++){let n=1+rand(3),A;
  for(;;){A=stock(n).map(p=>[Math.floor(p[0]/1000),Math.floor(p[1]/1000)]);if([0,1,2].every(r=>new Set(A.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))break;}
  A=A.map(p=>[p[0]+100000*P[j][0],p[1]+100000*P[j][1]]);let {O,I}=stage(A),U=O.map(v=>v.map(()=>rand(4))),T=O.map((v,r)=>table(O,I,r,U[r]));K.push(planeBoxes(A,O,T));X.push(...A);for(let r=0;r<3;r++)W[r].push(...U[r]);
 }
 let {O,I:II}=stage(X),T=O.map((v,r)=>table(O,II,r,W[r])),actual=planeBoxes(X,O,T),H=K.flat();
 for(let mask of F.M){let R=[[0,0,0]];for(let j=0;j<m;j++)if(mask[j]){let P=project(K[j],mask[j]);R=maximal(R.flatMap(x=>P.map(y=>x.map((v,i)=>v+y[i]))));}H.push(...R);}
 H=maximal(H);
 if(JSON.stringify(H.map(x=>x.join()).sort())!==JSON.stringify(actual.map(x=>x.join()).sort()))throw Error("exact macro boxes");
 Q.macroStocks++;Q.macroCenters+=m;Q.mixedPatterns+=F.all;Q.admittedPatterns+=F.admitted;Q.distinctMasks+=F.M.length;Q.globalCells+=cells(actual).size;
}
console.log(JSON.stringify(Q,null,2));
