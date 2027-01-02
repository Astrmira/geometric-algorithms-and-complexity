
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


const score=p=>[p[0],p[1]-p[0],-p[1]];
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=planeBoxes(P,O,T);let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}if(slots.length!==cells(B).size)throw Error('V');return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function v(P,E){let Z=P.map(score),A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),c=0;for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)c++;}return c;}
function crown(P,r){let n=P.length,Z=P.map(score),A=[],Z1=[],q=(r+1)%3,t=(r+2)%3;for(let x=0;x<n;x++){if(!Z.some((p,y)=>p[r]<Z[x][r]&&p[q]<Z[x][q]))A.push(x);if(!Z.some((p,y)=>p[q]>Z[x][q]&&p[t]>Z[x][t]))Z1.push(x);}let X=new Set([...A,...Z1]),W=[0,1,2].map(()=>P.map(()=>1)),M=W.map(x=>x.slice()),U=W.map(x=>x.map((_,i)=>X.has(i)?0:1));for(let x of A)M[r][x]=0;for(let x of Z1)M[q][x]=0;let vs=v(P,arcs(P,W).E),vm=v(P,arcs(P,M).E),vb=v(P,arcs(P,U).E);return{r,A,Z1,size:X.size,vs,vm,vb,mix:vs-vm-X.size,full:vs-vb-X.size};}

function profiles(P,r) {
 if(!P.length)return [];
 let W=P.map(()=>1),Z=P.map(score),{E}=arcs(P,[W,W,W]),q=(r+1)%3,p=(r+2)%3,F=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),K=[];
 for(let k=1;k<=F[p].length;k++){
  let u=[],v=[];
  for(let[a,c]of F[r]){let D=F[p].filter(e=>e[1]<=a).map(e=>e[0]).sort((a,b)=>b-a);if(D.length>=k)u.push(Math.max(c,-a-D[k-1]));}
  for(let[c,d]of F[q]){let A=F[p].filter(e=>e[0]>=d).map(e=>e[1]).sort((a,b)=>a-b);if(A.length>=k)v.push(Math.min(c,-d-A[k-1]));}
  let n=u.reduce((a,x)=>a+v.filter(y=>x<=y).length,0);
  K.push({u,v,n});
 }
 let Q=v(P,E);if(K.reduce((s,x)=>s+x.n,0)!==Q)throw Error("V");
 return K;
}

function events(P,r){let Z=P.map(score),{O}=stage(P),q=(r+1)%3,p=(r+2)%3,one=P.map(()=>1),E=arcs(P,[one,one,one]).E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),S=profiles(P,r),Q=[];
for(let k=1;k<=S.length;k++)for(let c of S[k-1].v){let a=E[p].map(([D,A])=>Math.max(A,-D-c)).sort((a,b)=>a-b)[k-1],L=O[r].filter(x=>Z[x][r]>=a&&Z[x][q]<=c),e=new Map,f=new Map;for(let x of L){let v=1;for(let[y,t]of e)if(Z[y][q]<Z[x][q])v=Math.max(v,t+1);e.set(x,v);}for(let x of L.slice().reverse()){let v=1;for(let[y,t]of f)if(Z[y][q]>Z[x][q])v=Math.max(v,t+1);f.set(x,v);}
let m=Math.max(0,...e.values());if(!m)continue;let A=Array(m).fill(0),B=Array(m).fill(0),I=[],D=Array(m).fill(0);for(let x of L){let p=e.get(x)-1,z=m-f.get(x);if(p>z)throw Error("E>F'");A[p]|=1<<x;B[z]|=1<<x;if(p===z)D[p]|=1<<x;else I.push([p,z]);}let masks=[];for(let z=0;z<(1<<m);z++)if(I.every(([p,q])=>!(z>>p&1)||(z>>q&1)))masks.push(z);if(!masks.length)throw Error("no masks");for(let z of masks)for(let x of L){let p=e.get(x)-1,t=m-f.get(x);if((z>>p&1)&&!(z>>t&1))throw Error("uncovered");}
Q.push({k,c,m,A,B,D,I,masks,L});}
if(Q.reduce((s,e)=>s+e.m,0)!==S.reduce((s,e)=>s+e.n,0))throw Error("slots");return Q;}
function minCut(A,B,I){let m=A.length,s=m,t=m+1,n=m+2,C=Array.from({length:n},()=>Array(n).fill(0)),M=1+A.reduce((a,b)=>a+b,0)+B.reduce((a,b)=>a+b,0);for(let i=0;i<m;i++){C[s][i]+=A[i];C[i][t]+=B[i];}for(let[p,q]of I)C[p][q]+=M;let ans=0;
for(;;){let P=Array(n).fill(-1),Q=[s];P[s]=s;for(let i=0;i<Q.length&&P[t]<0;i++)for(let y=0;y<n;y++)if(P[y]<0&&C[Q[i]][y]>0){P[y]=Q[i];Q.push(y);}if(P[t]<0)return{ans,mask:P.slice(0,m).reduce((s,v,i)=>s|(v>=0?1<<i:0),0)};let v=Infinity;for(let x=t;x!==s;x=P[x])v=Math.min(v,C[P[x]][x]);for(let x=t;x!==s;x=P[x]){C[P[x]][x]-=v;C[x][P[x]]+=v;}ans+=v;}}
let Q={stocks:0,roles:0,events:0,slots:0,implications:0,admissibleMasks:0,subsets:0,localChecks:0,globalChecks:0,cuts:0};
for(let i=0;i<100;i++){let P=stock(2+rand(7)),n=P.length,lim=1<<n;Q.stocks++;for(let r=0;r<3;r++){let E=events(P,r);Q.roles++;Q.events+=E.length;Q.slots+=E.reduce((a,e)=>a+e.m,0);Q.implications+=E.reduce((a,e)=>a+e.I.length,0);Q.admissibleMasks+=E.reduce((a,e)=>a+e.masks.length,0);for(let e of E)for(let t=0;t<4;t++){let A=e.A.map(()=>rand(20)),B=e.B.map(()=>rand(20)),m=e.m,cost=z=>A.reduce((s,v,p)=>s+(z>>p&1?B[p]:v),0),best=Math.min(...e.masks.map(cost)),got=minCut(A,B,e.I);if(best!==got.ans||!e.masks.includes(got.mask)||cost(got.mask)!==best)throw Error("cut");Q.cuts++;}
for(let z=0;z<lim;z++){let PP=P.filter((_,i)=>z>>i&1),F=profiles(PP,r),V=F.reduce((a,f)=>a+f.n,0),sum=0;Q.subsets++;for(let e of E){let u=F[e.k-1]?.u.filter(x=>x<=e.c).length||0,best=e.m;for(let b of e.masks){let k=0;for(let p=0;p<e.m;p++)k+=!!((b>>p&1?e.B[p]:e.A[p])&z);if(k<u)throw Error("local");best=Math.min(best,k);Q.localChecks++;}sum+=best;}if(sum<V)throw Error("global");Q.globalChecks++;}}}
console.log(JSON.stringify(Q,null,2));
