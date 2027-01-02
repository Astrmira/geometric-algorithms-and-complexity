
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}


const A=(x,m)=>{if(!x)throw Error(m||'assert')};const MOD=1000003;function pow(a,k){let r=1;while(k){if(k&1)r=r*a%MOD;a=a*a%MOD;k>>=1;}return r;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function powers(O,I,r,W,bit,Q,cap=O[0].length){let n=O[0].length,next=(r+1)%3,F=Array.from({length:cap+1},()=>Array.from({length:n},()=>new Int32Array(n))),M=Array.from({length:cap+1},()=>Array.from({length:n},()=>Array(n).fill(-1n))),max=0;
 for(let i=0;i<n;i++){let d=Array(n).fill(0),v=Array(n).fill(-1n),x=O[r][i];d[i]=W[3*x+r];v[i]=bit[3*x+r];
 for(let l=1;l<=cap;l++){let any=false;for(let j=i;j<n;j++)if(v[j]>=0n){let k=I[next][O[r][j]];F[l][i][k]=d[j];M[l][i][k]=v[j];any=true;}if(!any)break;max=Math.max(max,l);
 for(let j=1;j<n;j++){F[l][i][j]=(F[l][i][j]+F[l][i][j-1])%MOD;if(M[l][i][j-1]>M[l][i][j])M[l][i][j]=M[l][i][j-1];}
 let D=new Int32Array(n+1),T=Array(n+1).fill(-1n),e=Array(n).fill(0),z=Array(n).fill(-1n);
 for(let j=i;j<n;j++){let y=O[r][j],k=I[next][y]+1,s=0,m=-1n;for(let u=k-1;u;u-=u&-u){s=(s+D[u])%MOD;if(T[u]>m)m=T[u];}if(m>=0n){e[j]=s*W[3*y+r]%MOD;z[j]=m|bit[3*y+r];}if(v[j]>=0n)for(let u=k;u<=n;u+=u&-u){D[u]=(D[u]+d[j])%MOD;if(v[j]>T[u])T[u]=v[j];}Q.pathUpdates++;}
 d=e;v=z;}}return {F,M,max};}
function trace(P,W,order,Q){let n=P.length,{O,I}=stage(P),bit=Array(3*n);order.forEach((v,i)=>bit[v]=1n<<BigInt(3*n-1-i));let D=[0,1,2].map(r=>powers(O,I,r,W,bit,Q)),R=new Map;for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){for(let i=1;i<=D[0].max&&D[0].M[i][a][b]>=0n;i++)for(let j=1;j<=D[1].max&&D[1].M[j][b][c]>=0n;j++)for(let k=1;k<=D[2].max&&D[2].M[k][c][a]>=0n;k++){let x=i+','+j+','+k,v=D[0].F[i][a][b]*D[1].F[j][b][c]%MOD*D[2].F[k][c][a]%MOD,m=D[0].M[i][a][b]|D[1].M[j][b][c]|D[2].M[k][c][a],p=R.get(x);if(!p){p=[0,-1n];R.set(x,p);}p[0]=(p[0]+v)%MOD;if(m>p[1])p[1]=m;Q.traceTerms++;}}return {R,bit};}
function subset(C,W,bit){let n=C.length,R=new Map;for(let S=1;S<1<<n;S++){let V=[];for(let i=0;i<n;i++)if(S>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(S>>j&1))E|=1<<C[i][j];let L=[];for(let k=1;k<8;k++)if(!(k&E))L.push(k);if(!L.length){V=null;break;}V.push([i,L]);}if(!V)continue;let ac=[0,0,0];function rec(j,v,m){if(j===V.length){if(ac.every(x=>x>0)){let k=ac.join(),p=R.get(k);if(!p){p=[0,-1n];R.set(k,p);}p[0]=(p[0]+v)%MOD;if(m>p[1])p[1]=m;}return;}let [x,L]=V[j];for(let k of L){let q=v,z=m;for(let r=0;r<3;r++)if(k>>r&1){ac[r]++;q=q*W[3*x+r]%MOD;z|=bit[3*x+r];}rec(j+1,q,z);for(let r=0;r<3;r++)if(k>>r&1)ac[r]--;}}rec(0,1,0n);}return R;}
function rank(M,bit){let V=[...M.values()].map(p=>bit.map(q=>p[1]&q?1:0)),n=bit.length,r=0;for(let i=0;i<n&&r<V.length;i++){let j=r;while(j<V.length&&!V[j][i])j++;if(j===V.length)continue;[V[r],V[j]]=[V[j],V[r]];let a=pow(V[r][i],MOD-2);for(let k=i;k<n;k++)V[r][k]=V[r][k]*a%MOD;for(let j=r+1;j<V.length;j++){let m=V[j][i];for(let k=i;k<n;k++)V[j][k]=(V[j][k]-m*V[r][k]%MOD+MOD)%MOD;}r++;}return r;}
function stock(n){let p;do{p=Array.from({length:n},()=>[rand(100001),rand(100001),0]);}while(!matrix(p));return p;}

function make(k){let m=10*(k+1),L=100*k*m*m,V=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++)for(let l=0;l<k;l++){let a=i*m*m-2*j*m+l,b=2*i*m*m-j*m-l;V.push([a,b,0]);}let P=V.concat(V.map(p=>[p[0]+L,p[1]+2*L,0]));return {V,P,m,L};}
function fullMatrices(P,W,cap,Q){let {O,I}=stage(P),n=P.length,order=O.flatMap((a,r)=>a.map(x=>3*x+r)),bit=Array(3*n);order.forEach((v,i)=>bit[v]=1n<<BigInt(3*n-1-i));return [0,1,2].map(r=>powers(O,I,r,W,bit,Q,cap[r]));}
function positive(D,n,Q){let R=new Map;for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let i=1;i<=D[0].max&&D[0].M[i][a][b]>=0n;i++)for(let j=1;j<=D[1].max&&D[1].M[j][b][c]>=0n;j++)for(let k=1;k<=D[2].max&&D[2].M[k][c][a]>=0n;k++){let z=i+','+j+','+k,v=D[0].F[i][a][b]*D[1].F[j][b][c]%MOD*D[2].F[k][c][a]%MOD;R.set(z,((R.get(z)||0)+v)%MOD);Q.traceTerms++;}return R;}
function face(D,n,omit){let R=new Map,[r,s]=[(omit+1)%3,(omit+2)%3];let a0=[0,0,0];for(let v of [r,s])for(let i=1;i<=D[v].max;i++){let q=a0.slice();q[v]=i;let z=0,ok=false;for(let a=0;a<n;a++)if(D[v].M[i][a][n-1]>=0n){z=(z+D[v].F[i][a][n-1])%MOD;ok=true;}if(ok)R.set(q.join(),z);}
for(let i=1;i<=D[r].max;i++)for(let j=1;j<=D[s].max;j++){let z=0,ok=false;for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(D[r].M[i][a][b]>=0n&&D[s].M[j][b][n-1]>=0n){z=(z+D[r].F[i][a][b]*D[s].F[j][b][n-1]%MOD)%MOD;ok=true;}if(ok){let q=a0.slice();q[r]=i;q[s]=j;R.set(q.join(),z);}}return R;}
function median(a,b){let d=b.map((x,r)=>x-a[r]),r=[0,1,2].sort((r,s)=>d[r]-d[s]);A(d[r[0]]<d[r[1]]&&d[r[1]]<d[r[2]]);return r;}

let Q={pathUpdates:0,traceTerms:0,classChecks:0,coefficientChecks:0,banks:[]};
for(let [k,m] of [[1,2],[2,2],[3,2],[4,2],[2,3],[3,3],[3,4]]){let {V,L}=make(k),N=V.length,P=[];for(let h=0;h<m;h++)P.push(...V.map(p=>[p[0]+h*L,p[1]+2*h*L,0]));let n=P.length,C=matrix(P);A(C);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i%N,b=j%N,da=i/N|0,db=j/N|0,r;if(da!==db)r=0;else{let x=[a/(k*k)|0,a/k%k|0,a%k],y=[b/(k*k)|0,b/k%k|0,b%k];r=x.findIndex((v,p)=>v!==y[p]);}let [mn,md,mx]=median(P[i],P[j]);A(md===r&&C[i][j]===mx&&C[j][i]===mn);Q.classChecks++;}
let W=Array.from({length:3*n},()=>1+rand(MOD-1)),F=[],U=[],V0=[],A0=[];for(let j=0;j<m;j++){let D=fullMatrices(V,W.slice(3*j*N,3*(j+1)*N),[k,k,k],Q);A(D.every(x=>x.max===k));F[j]=positive(D,N,Q);U[j]=face(D,N,1);V0[j]=face(D,N,2);A0[j]=new Map([...U[j]].filter(([z])=>z.split(',')[2]==='0'));A(F[j].size===N&&U[j].size===(k+1)**2-1&&V0[j].size===(k+1)**2-1&&A0[j].size===k);}
let X=fullMatrices(P,W,[m*k,k,k],Q),Y=positive(X,n,Q),R=new Map;A(X[0].max===m*k&&X[1].max===k&&X[2].max===k&&Y.size===m*N);
function put(a,b){R.set(a,((R.get(a)||0)+b)%MOD);}for(let D of F)for(let[a,b]of D)put(a,b);
function prod(A,B){let M=new Map;for(let[a,b]of A)for(let[c,d]of B){let p=a.split(',').map(Number),q=c.split(',').map(Number),z=p.map((x,i)=>x+q[i]).join(),e=b*d%MOD;M.set(z,((M.get(z)||0)+e)%MOD);}return M;}
for(let bits=1;bits<1<<m;bits++){let a=[];for(let j=0;j<m;j++)if(bits>>j&1)a.push(j);if(a.length<2)continue;let Z=U[a[0]];for(let j=1;j<a.length-1;j++)Z=prod(Z,A0[a[j]]);Z=prod(Z,V0[a.at(-1)]);for(let[z,v]of Z)if(z.split(',').every(x=>+x>0))put(z,v);}
A(R.size===Y.size);for(let[a,b]of Y){A(R.has(a)&&R.get(a)===b);Q.coefficientChecks++;}
let p1=(k+1)**2-1,bound=N+2*p1+(m-2)*(2*p1-k);Q.banks.push({k,m,N,n,childBox:Dims(F[0]),parentBox:Dims(Y),positive:Y.size,faceOnly:p1,facePairUnion:2*p1-k,rankHeightBound:bound,strictDeficit:n-bound,coords:k===4?P:undefined});}
function Dims(F){let M=[0,0,0];for(let z of F.keys())z.split(',').forEach((x,i)=>M[i]=Math.max(M[i],+x));return M;}
console.log(JSON.stringify(Q,null,2));