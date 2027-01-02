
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

function hull(P){let S=P.map((_,i)=>i).sort((i,j)=>P[i][0]-P[j][0]||P[i][1]-P[j][1]);function cr(i,j,k){return(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);}function H(A){let B=[];for(let x of A){while(B.length>=2&&cr(B[B.length-2],B[B.length-1],x)<=0)B.pop();B.push(x);}B.pop();return B;}return [...H(S),...H(S.slice().reverse())].reverse();}
function ctrl(P,Q){let h=hull(P);if(h.length<3)return;P=h.map(i=>P[i]);let n=P.length,Z=P.map(score),W=P.map(()=>1);if([0,1,2].some(r=>new Set(Z.map(z=>z[r])).size!==n))return;let T=get(P),D=cells(T.B),A=[[],[],[],[],[],[]],edges=Array(6).fill(0);
let signs=["++-","+--","+-+","--+","-++","-+-"];for(let i=0;i<n;i++){let j=(i+1)%n,z=Z[j].map((v,r)=>v>Z[i][r]?"+":"-").join(""),k=signs.indexOf(z);if(k<0)throw Error("sign");A[k].push(i);edges[k]++;}
let ex={min:T.O.map(x=>x[0]),max:T.O.map(x=>x[n-1])},Pch=[],Qch=[],pEdges=[],qEdges=[],tmp=[["min",0,"max",1],["max",1,"min",2],["min",2,"max",0],["max",0,"min",1],["min",1,"max",2],["max",2,"min",0]];
function arc(start,end){let L=[start];for(let z=start;z!==end;){z=(z+1)%n;L.push(z);if(L.length>n+1)throw Error("arc");}return L;}
let C=tmp.map(([s,r,t,q])=>arc(ex[s][r],ex[t][q]));for(let j=0;j<6;j++){let B=C[j].slice(0,-1);if(B.length!==edges[j]||!B.every(x=>A[j].includes(x)))throw Error("sector arc");}
Pch=[C[0],C[4],C[2]];Qch=[C[3].slice().reverse(),C[1].slice().reverse(),C[5].slice().reverse()];let e=Pch.map(x=>x.length-1),f=Qch.map(x=>x.length-1);if(e.reduce((s,v)=>s+v,0)+f.reduce((s,v)=>s+v,0)!==n)throw Error("edges");for(let r=0;r<3;r++){let q=(r+1)%3;for(let G of [Pch[r],Qch[r]])for(let j=1;j<G.length;j++)if(!(Z[G[j-1]][r]<Z[G[j]][r]&&Z[G[j-1]][q]<Z[G[j]][q]))throw Error("chain");if(Z[Qch[r].at(-1)][q]>Z[Qch[q][0]][q])throw Error("Q shared");for(let a=1;a<=Qch[r].length;a++)for(let b=1;b<=Qch[q].length;b++){let c=[1,1,1];c[r]=a;c[q]=b;if(!D.has(c.join()))throw Error("pair");Q.qCells++;}}
let fN=f.filter(x=>x>0).length,lower=1+e.reduce((s,v,i)=>s+Math.max(v,f[i]),0)+f[0]*f[1]+f[1]*f[2]+f[2]*f[0];if(D.size<lower)throw Error("shell");Q.shellChecks++;if(fN>=2){if(lower<n)throw Error("bound");Q.regular++;}
else{let r=f.findIndex(x=>x>0);if(r<0)r=0;let U=new Set([...Pch[r],...Qch[r]]),PP=P.filter((_,i)=>U.has(i)),R=get(PP),q=(r+1)%3,k=(r+2)%3,g=R.E.map(x=>x.length);if(g[q]>2||g[k]>2)throw Error("width");if(R.slots.length<PP.length)throw Error("height theorem");let extra=Math.max(0,T.E[q].length-g[q])+Math.max(0,T.E[k].length-g[k]);if(extra<n-PP.length||R.slots.length+extra>D.size)throw Error("axis");if(!Pch[q].slice(1,-1).concat(Pch[k].slice(1,-1)).every(x=>!U.has(x))||n-U.size!==Math.max(0,e[q]-1)+Math.max(0,e[k]-1))throw Error("remaining");Q.special++;Q.specialRoots+=n;}
if(D.size<n)throw Error("convex count");Q.stocks++;Q.roots+=n;Q.zeroQ+=f.filter(x=>x===0).length;Q.coincidentExtrema+=6-new Set([...ex.min,...ex.max]).size;Q.maxn=Math.max(Q.maxn,n);
}
let Q={stocks:0,roots:0,maxn:0,regular:0,special:0,specialRoots:0,qCells:0,shellChecks:0,zeroQ:0,coincidentExtrema:0};for(let i=0;i<320;i++){let P=stock(7+rand(12));ctrl(P,Q);}for(let n=3;n<=18;n++){let P=[];for(let i=1;i<=n;i++)P.push([i,i*i]);ctrl(P,Q);let R=P.map(p=>[-p[0],-p[1]]);ctrl(R,Q);}
console.log(JSON.stringify(Q,null,2));
