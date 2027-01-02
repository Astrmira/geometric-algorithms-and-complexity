
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=Math.max(0,...P.map(p=>p[0])),Y=Math.max(0,...P.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...P.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}

const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function width(D,k){return Math.max(0,...D.map(p=>p[k]));}
function inside(D,p){return D.some(q=>q.every((x,i)=>x>=p[i]));}
function child(k=5){return maxima(Array.from({length:1+rand(5)},()=>[rand(k+1),rand(k+1),rand(k+1)]));}
function stock(n){let p;do{p=Array.from({length:n},()=>[rand(50001),rand(50001),0]);}while(!matrix(p));return p;}
function rankStage(P){let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),O=[],I=[];for(let r=0;r<3;r++){let a=Array.from({length:n},(_,i)=>i).sort((i,j)=>V[i][r]-V[j][r]),b=new Int32Array(n);a.forEach((x,i)=>b[x]=i);O.push(a);I.push(b);}return {O,I};}
function chain(n,O,I,r,list,required,W,Q){let v=(r+1)%3,has=new Uint8Array(n);for(let x of list)if(required.every(y=>(I[r][x]-I[r][y])*(I[v][x]-I[v][y])>0))has[x]=1;
 for(let i=0;i<required.length;i++)for(let j=0;j<i;j++)if((I[r][required[i]]-I[r][required[j]])*(I[v][required[i]]-I[v][required[j]])<=0)return -1;
 let F=new Int32Array(n+1),m=0;for(let x of O[r])if(has[x]){let j=I[v][x]+1,d=0;for(let p=j-1;p>0;p-=p&-p)d=Math.max(d,F[p]);d+=W[x][r];m=Math.max(m,d);for(let p=j;p<=n;p+=p&-p)F[p]=Math.max(F[p],d);}Q.lcs++;return m;}
function threshold(P,D,Q){let n=P.length,{O,I}=rankStage(P),W=D.map(p=>[0,1,2].map(r=>width(p,r))),M=W.reduce((s,p)=>s.map((x,r)=>x+p[r]),[0,0,0]),K=M[1]+1,H=new Int32Array((M[0]+1)*K).fill(-1);
 let F=D.map(V=>Array.from({length:8},(_,k)=>maxima(V.map(p=>p.map((x,r)=>k>>r&1?x:0)))));
 function put(x,y,z){let q=x*K+y;H[q]=Math.max(H[q],z);Q.boxes++;}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){let x=[a,b,c],L=[[],[],[]],B=[],E=[];for(let i=0;i<n;i++){let m=0;for(let r=0;r<3;r++)if(I[r][i]>=x[r]&&I[(r+1)%3][i]<=x[(r+1)%3])m|=1<<r;
 if(m&&(m&(m-1))===0)L[31-Math.clz32(m)].push(i);else if(m){B.push(i);E.push(m);}}A(B.length<=3);Q.cuts++;Q.maxBoundary=Math.max(Q.maxBoundary,B.length);
 let Z=Array.from({length:3},(_,r)=>new Int32Array(1<<B.length).fill(-2));
 function axial(r,k){if(Z[r][k]!==-2)return Z[r][k];let R=B.filter((x,j)=>k>>j&1);return Z[r][k]=chain(n,O,I,r,L[r],R,W,Q);}
 let masks=[];function rec(j){if(j===B.length){let U=[0,0,0];for(let r=0;r<3;r++)for(let i=0;i<B.length;i++)if(masks[i]>>r&1)U[r]|=1<<i;let V=U.map((s,r)=>axial(r,s));if(V.some(z=>z<0))return;Q.patterns++;
 function f(k,v){if(k===B.length){put(v[0],v[1],v[2]);return;}for(let q of F[B[k]][masks[k]])f(k+1,v.map((x,r)=>x+q[r]));}f(0,V);return;}
 for(let k=E[j];;k=(k-1)&E[j]){masks.push(k);rec(j+1);masks.pop();if(k===0)break;}}rec(0);}
 for(let a=M[0];a>=0;a--)for(let b=M[1];b>=0;b--){let i=a*K+b;if(a<M[0])H[i]=Math.max(H[i],H[i+K]);if(b<M[1])H[i]=Math.max(H[i],H[i+1]);}
 let V=[];for(let a=0;a<=M[0];a++)for(let b=0;b<=M[1];b++){let i=a*K+b,z=H[i];if(z>=0&&(a===M[0]||H[i+K]<z)&&(b===M[1]||H[i+1]<z))V.push([a,b,z]);}return V;}
function canon(V){return V.map(p=>p.join()).sort().join(';');}
let Q={stocks:0,larger:0,cuts:0,maxBoundary:0,lcs:0,patterns:0,boxes:0,parentMaxima:0,largerMinSurplus:null,erosionChecks:0};
for(let n=1;n<=10;n++)for(let t=0;t<(n<=7?80:20);t++){let P=stock(n),D=Array.from({length:n},()=>child()),C=matrix(P),R=threshold(P,D,Q),S=compose(C,D);A(canon(R)===canon(S),'exact subset mismatch');Q.stocks++;Q.parentMaxima+=R.length;}
for(let n of [12,15,20,25,30,35])for(let t=0;t<4;t++){let P=stock(n),D=Array.from({length:n},()=>child(3)),X=threshold(P,D,Q),W=D.map(p=>[[0,1,2].map(r=>width(p,r))]),Y=threshold(P,W,Q),M=[0,1,2].map(r=>Math.max(...W.map(p=>p[0][r])));for(let p of Y){A(inside(X,p.map((x,r)=>Math.max(0,x-M[r]))));Q.erosionChecks++;}let z=count(X)-D.reduce((s,p)=>s+count(p),0);Q.largerMinSurplus=Q.largerMinSurplus===null?z:Math.min(Q.largerMinSurplus,z);Q.larger++;}
console.log(JSON.stringify(Q,null,2));