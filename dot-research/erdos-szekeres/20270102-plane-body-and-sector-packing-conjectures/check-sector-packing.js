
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


function check(O,I){let n=O[0].length,W=O[0].map(()=>1),T=O.map((v,r)=>table(O,I,r,W));for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)if(T[0][a][b]>=2&&T[1][b][c]>=2&&T[2][c][a]>=2)return null;
let E=[0,1,2].map(r=>rankVec(O,I,r,0)),S=[0,1,2].map(r=>rankVec(O,I,r,1)),g=E.map(a=>Math.max(...a)),v=O.map((o,r)=>new Set(o.map(x=>[E[r][x],S[(r+1)%3][x]].join())).size),d=v.reduce((a,b)=>a+b,0)-g.reduce((a,b)=>a+b,0)+1-n;return {E,S,g,v,d,D:countO(O,I)};}


function cut(O,I,P){
 let n=O[0].length,G=Array.from({length:3*n},()=>[]),deg=Array(3*n).fill(0);
 function edge(r,x,t,y){let a=r*n+x,b=t*n+y;G[a].push(b);deg[b]++;}
 for(let r=0;r<3;r++){let q=(r+1)%3;for(let i=1;i<n;i++)edge(r,O[r][i-1],r,O[r][i]);for(let x of O[r])for(let y of O[r])if(I[r][x]<I[r][y]&&I[q][x]<I[q][y])edge(r,x,q,y);}
 let seq=[];while(seq.length<3*n){let v=deg.findIndex(x=>x===0);if(v<0)throw Error("DAG");deg[v]=-1;seq.push(v);for(let w of G[v])deg[w]--;}
 let vals=P.map(p=>[p[0],p[1]-p[0],-p[1]]),M=1+Math.max(...vals.flat().map(Math.abs)),K=[0,0,0],selected=null;
 function trial(){let l=K.map((k,r)=>k?vals[O[r][k-1]][r]:-10*M),u=K.map((k,r)=>k<n?vals[O[r][k]][r]:10*M),a=l.reduce((p,q)=>p+q),b=u.reduce((p,q)=>p+q);if(a<0&&b>0){let c=K.map((k,r)=>l[r]*(b-a)-a*(u[r]-l[r]));if(c.reduce((p,q)=>p+q)!==0)throw Error("sum");return {K:K.slice(),num:c,den:b-a};}return null;}
 selected=trial();for(let v of seq){if(selected)break;K[Math.floor(v/n)]++;selected=trial();}
 if(!selected)throw Error("no cut");
 let X=Array.from({length:3},()=>[]);for(let x of O[0]){let r=[0,1,2].find(r=>I[r][x]>=selected.K[r]&&I[(r+1)%3][x]<selected.K[(r+1)%3]);if(r===undefined)throw Error("partition");X[r].push(x);}return {X,...selected};
}
function evalcut(O,I,P,z){
 let C=cut(O,I,P),{X}=C,{E,S,g}=z,used=new Map,axis=[0,0,0],origin=0;
 for(let r=0;r<3;r++)for(let x of X[r]){let a=(r+1)%3,b=(r+2)%3,t=[1,1,1];t[a]=E[a][x];t[b]=S[b][x];let k=t.join();let z=used.get(k)||[];z.push(x);used.set(k,z);
 if(t.every(x=>x===1))origin++;else if(t.filter(x=>x>1).length===1)axis[t.findIndex(x=>x>1)]++;}
 return {C,used:[...used],axis,origin,axisExcess:axis.reduce((n,v,r)=>n+Math.max(0,v-(g[r]-1)),0)+Math.max(0,origin-1)};
}

function pairAreaX(O,I,X,r){
 let n=X.length;if(!n)return 0;let mp=[];X.slice().sort((x,y)=>I[0][x]-I[0][y]).forEach((x,i)=>mp[x]=i);let P=O.map(v=>v.filter(x=>mp[x]!==undefined).map(x=>mp[x])),J=qual(P),T=[0,1,2].map(q=>table(P,J,q,P[0].map(()=>1))),a=(r+1)%3,b=(r+2)%3,H=Array(T[a][0][n-1]+1).fill(0);for(let k=0;k<n;k++){let i=T[a][0][k],j=T[b][k][n-1];for(let p=1;p<=i;p++)H[p]=Math.max(H[p],j);}return H.reduce((a,b)=>a+b,0);
}
let Q={tested:0,bad:null};for(let t=0;t<30000;t++){
 let n=3+rand(14),P=stock(n),{O,I}=stage(P),V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),D=countO(O,I);
 let p=[rand(100001),rand(200001)-100000];p.push(-p[0]-p[1]);if(V.some(z=>z.some((v,r)=>v===p[r])))continue;
 let X=[[],[],[]];for(let x=0;x<n;x++){let r=V[x].findIndex((v,r)=>v>p[r]&&V[x][(r+1)%3]<p[(r+1)%3]);if(r<0)throw Error("sector");X[r].push(x);}
 let A=X.map((v,r)=>pairAreaX(O,I,v,r));Q.tested++;if(A.reduce((a,b)=>a+b)>D){Q.bad={P,O,p,D,X,A};console.log(JSON.stringify(Q,null,2));process.exit(1);}
}console.log(JSON.stringify(Q,null,2));
