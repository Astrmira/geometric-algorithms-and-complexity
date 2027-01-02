console.log(JSON.stringify((function(){
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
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


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function compareSet(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function compress(T,r){let M=new Map;for(let s of T){let v=s.split(",").map(Number),j=v.map((x,i)=>i===r?0:x).join();M.set(j,(M.get(j)||0)+1);}let Z=new Set;for(let [j,k] of M){let v=j.split(",").map(Number);for(let x=1;x<=k;x++){v[r]=x;Z.add(v.join());}}return Z;}
function ferrers(H,Q){let K=Math.max(0,...H.flat());for(let h=1;h<=K;h++){let N=H.map(R=>R.map((x,i)=>x>=h?i:-1).filter(i=>i>=0));Q.thresholds++;for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){if(N[i].some(x=>!N[j].includes(x))&&N[j].some(x=>!N[i].includes(x)))throw Error("Ferrers");Q.rowTests++;}}}
function run(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),T=[],Q={slots:0,coarse:0,compressionChecks:0,thresholds:0,rowTests:0,inclusionChecks:0,ampleChecks:0,connectChecks:0};
for(let e0 of E[0])for(let e1 of E[1])for(let e2 of E[2]){let A=[e0,e1,e2],lo=A.map((_,r)=>S[A[(r+2)%3][4]][r]),hi=A.map((_,r)=>S[A[r][3]][r]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((x,y)=>x+y)<=0&&hi.reduce((x,y)=>x+y)>=0)T.push(A.map((e,r)=>E[r].indexOf(e)));}
Q.slots=T.length;let comp=(V,sizes)=>{let X=new Set(V.map(x=>x.join())),seen=new Set,front=[V[0]];if(!V.length)return;seen.add(V[0].join());for(let h=0;h<front.length;h++){let x=front[h];for(let r=0;r<3;r++)for(let y=0;y<sizes[r];y++){let z=x.slice();z[r]=y;let k=z.join();if(X.has(k)&&!seen.has(k)){seen.add(k);front.push(z);}}}if(seen.size!==V.length||V.length< sizes.reduce((s,x)=>s+x,0)-2)throw Error("Hamming connected");Q.connectChecks++;};
comp(T,E.map(H=>H.length));let M=[0,1,2].map(r=>P.map((_,x)=>x).filter(x=>!P.some((_,y)=>y!==x&&I[r][y]>I[r][x]&&I[(r+1)%3][y]<I[(r+1)%3][x]))),F=E.map((H,r)=>H.map((e,i)=>e[3]===e[4]&&M[r].includes(e[3])?i:-1).filter(i=>i>=0)),TM=T.filter(t=>t.every((v,r)=>F[r].includes(v))).map(t=>t.map((v,r)=>F[r].indexOf(v)));comp(TM,F.map(x=>x.length));
for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3,H=Array.from({length:E[u].length},()=>Array.from({length:E[v].length},()=>new Set));for(let t of T)H[t[u]][t[v]].add(t[r]);let sub=(A,B)=>[...A].every(x=>B.has(x));for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)for(let k=0;k<H[i].length;k++)for(let l=k+1;l<H[i].length;l++){let a=H[i][k],b=H[i][l],c=H[j][k],d=H[j][l];if(!(sub(a,b)||sub(a,c)||sub(d,b)||sub(d,c))||!(sub(b,a)||sub(b,d)||sub(c,a)||sub(c,d)))throw Error("set inclusions");Q.inclusionChecks++;}
for(let it=0;it<8;it++){let w=E[r].map(()=>rand(5)),A=H.map(R=>R.map(F=>[...F].reduce((s,x)=>s+w[x],0)));ferrers(A,Q);}}
let R=O.map((O,r)=>{let A=[];for(let i=0;i<n;i++){A.push({p:S[O[i]][r],q:S[O[i]][r],L:i,U:i,op:0});A.push({p:i?S[O[i-1]][r]:-Infinity,q:S[O[i]][r],L:i,U:i-1,op:1});}A.push({p:S[O[n-1]][r],q:Infinity,L:n,U:n-1,op:1});return A;}),cells0=[];
for(let a of R[0])for(let b of R[1])for(let c of R[2]){let A=[a,b,c],op=A.reduce((x,y)=>x+y.op,0),lo=A.reduce((x,y)=>x+y.p,0),hi=A.reduce((x,y)=>x+y.q,0);if(op?!(lo<0&&hi>0):lo!==0)continue;let L=E.map((H,r)=>H.map((e,i)=>e[0]>=A[r].L&&e[1]<=A[(r+1)%3].U?i:-1).filter(i=>i>=0));if(L.every(A=>A.length))cells0.push(L);}
for(let it=0;it<8;it++){let G=E.map(H=>H.map(()=>rand(4)-1)),Z=new Set(T.filter(t=>t.every((v,r)=>G[r][v]>=0)).map(t=>t.map((v,r)=>G[r][v]+1).join())),D=new Set,allBlocks=G.map(A=>new Set(A.filter(x=>x>=0)).size);let Hfull=false;for(let A of cells0){let c=A.map((R,r)=>new Set(R.map(i=>G[r][i]).filter(x=>x>=0)).size);if(c.every((x,r)=>x===allBlocks[r]))Hfull=true;for(let i=1;i<=c[0];i++)for(let j=1;j<=c[1];j++)for(let h=1;h<=c[2];h++)D.add([i,j,h].join());}
if(Z.size!==D.size)throw Error("coarse size equality");if(Z.size&&Z.size===allBlocks.reduce((a,b)=>a*b,1)){Q.ampleChecks++;if(!Hfull)throw Error("strong shatter");}
for(let p of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){let A=Z;for(let r of p)A=compress(A,r);if(!compareSet(A,D))throw Error("coarse compression");Q.compressionChecks++;}Q.coarse++;}
return Q;}
let Q={banks:0,roots:0};for(let i=0;i<500;i++){let P=stock(2+rand(11)),R=run(P);Q.banks++;Q.roots+=P.length;for(let k in R)Q[k]=(Q[k]||0)+R[k];}return Q;})(),null,2));
