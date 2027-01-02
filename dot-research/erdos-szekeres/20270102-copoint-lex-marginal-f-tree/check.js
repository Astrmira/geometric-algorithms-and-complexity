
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

function groups(P){let {O}=stage(P),Z=P.map(score),one=P.map(()=>1),E=arcs(P,[one,one,one]).E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),M=new Map;
for(let r=0;r<3;r++){let q=(r+1)%3,k=(r+2)%3,S=profiles(P,r);for(let d=1;d<=S.length;d++){let f=S[d-1],v=f.v.slice().sort((a,b)=>b-a);for(let t=1;t<=v.length;t++){let c=v[t-1],a=E[k].map(([D,A])=>Math.max(A,-D-c)).sort((a,b)=>a-b)[d-1],L=O[r].filter(x=>Z[x][r]>=a&&Z[x][q]<=c),h=new Map,j=new Map;for(let x of L){let b=1;for(let[y,z]of h)if(Z[y][q]<Z[x][q])b=Math.max(b,z+1);h.set(x,b);}for(let x of L.slice().reverse()){let b=1;for(let[y,z]of j)if(Z[y][q]>Z[x][q])b=Math.max(b,z+1);j.set(x,b);}let m=Math.max(0,...h.values());if(m!==f.u.filter(x=>x<=c).length)throw Error("m");
for(let p=1;p<=m;p++){let key=[0,0,0];key[r]=p;key[q]=t;key[k]=d;key=key.join();let N=M.get(key)||[];for(let b=1;b<=p;b++){let mask=0;for(let x of L)if(h.get(x)>=b&&j.get(x)>=p-b+1)mask|=1<<x;if(!mask)throw Error("empty");let brute=0;for(let bb=0;bb<(1<<L.length);bb++){let Y=L.filter((_,i)=>bb>>i&1);if(Y.length!==p)continue;if(Y.slice(1).every((x,i)=>Z[Y[i]][q]<Z[x][q]))brute|=1<<Y[b-1];}if(brute!==mask)throw Error("chain position");let H=new Map;for(let x of L)if(mask>>x&1){let zz=1;for(let[y,v]of H)if(Z[y][q]<Z[x][q])zz=Math.max(zz,v+1);H.set(x,zz);}let hC=Math.max(...H.values());if(m<p+hC-1)throw Error("chain extension");N.push({r,p,b,t,d,c,mask,m,hC});}M.set(key,N);}
}}}return M;}
function deg(P){if(!P.length)return new Set;let one=P.map(()=>1),A=arcs(P,[one,one,one]);return cells(planeBoxes(P,A.O,A.T));}

let Q={stocks:0,roleSchemes:0,families:0,rays:0,rayHeights:0,components:0,componentHeightChecks:0,tailCellChecks:0,marginalTotals:0,extremeChoices:0};
for(let trial=0;trial<70;trial++){let P=stock(3+rand(6)),n=P.length,lim=1<<n,{O}=stage(P),Z=P.map(score),M=groups(P),D=new Set(M.keys()),N=[...D];Q.stocks++;for(let ord of [[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]]){Q.roleSchemes++;let T=new Map;for(let k of N){let a=k.split(",").map(Number),r=ord.find(x=>a[x]>=2)??ord[2],p=a[r],j=1+rand(p),g=M.get(k).find(g=>g.r===r&&g.b===j);if(!g)throw Error("group");T.set(k,g);}
for(let test=0;test<8;test++){let JK=N.filter(k=>test===0||rand(2)),U=0,ds=Array.from({length:n},(_,i)=>i),R=new Map;if(!JK.length)continue;function find(x){while(ds[x]!==x)x=ds[x];return x;}function join(x,y){x=find(x);y=find(y);if(x!==y)ds[x]=y;}
for(let t of JK){let g=T.get(t),r=g.r,q=(r+1)%3;U|=g.mask;for(let i=0;i<n;i++)if(g.mask>>i&1)for(let j=i+1;j<n;j++)if((g.mask>>j&1)&&(Z[i][r]-Z[j][r])*(Z[i][q]-Z[j][q])<0)join(i,j);
let a=t.split(",").map(Number);a[r]=0;let key=r+":"+a.join();let e=R.get(key);if(!e||e.g.p>g.p)R.set(key,{g,a});}
let C=new Map;for(let i=0;i<n;i++)if(U>>i&1){let d=find(i);C.set(d,(C.get(d)||0)|(1<<i));}let parts=[...C.values()],B=parts.map(v=>deg(P.filter((_,i)=>!(v>>i&1)))),ray=new Set,dH=0;Q.families++;Q.components+=parts.length;
function height(mask,r){let q=(r+1)%3,L=new Map;for(let x of O[r])if(mask>>x&1){let v=1;for(let[y,z]of L)if(Z[y][q]<Z[x][q])v=Math.max(v,z+1);L.set(x,v);}return Math.max(0,...L.values());}
for(let {g,a}of R.values()){let r=g.r,L=g.m-g.p+1,h=height(g.mask,r);if(h!==L||g.hC!==L)throw Error("exact middle height");Q.rays++;Q.rayHeights++;let H=parts.map(v=>height(g.mask&v,r));if(H.reduce((a,b)=>a+b,0)!==h)throw Error("sum");Q.componentHeightChecks+=parts.length;
for(let p=g.p;p<=g.m;p++){a[r]=p;let t=a.join(),r0=ord.find(x=>a[x]>=2)??ord[2];if(r0!==r||!D.has(t)||ray.has(t))throw Error("ray disjoint");ray.add(t);}
for(let i=0;i<parts.length;i++){for(let p=g.m-H[i]+1;p<=g.m;p++){a[r]=p;if(B[i].has(a.join()))throw Error("component deletion tail");Q.tailCellChecks++;}}
}
let total=B.reduce((s,F)=>s+D.size-F.size,0);if(total<ray.size||ray.size<JK.length)throw Error("total");Q.marginalTotals++;}
let extreme=[...new Set(O.flatMap(v=>[v[0],v[n-1]]))];for(let x of extreme)for(let t of N)if(t!=="1,1,1"){let a=t.split(",").map(Number),r=ord.find(x=>a[x]>=2);if(!M.get(t).some(g=>g.r===r&&!(g.mask>>x&1)))throw Error("extreme leaf");Q.extremeChoices++;}
}}
console.log(JSON.stringify(Q,null,2));
