
function area(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function abs(x){return x<0n?-x:x}
function maxBig(L){return L.reduce((a,b)=>a>b?a:b)}
function minBig(L){return L.reduce((a,b)=>a<b?a:b)}
function bounds(P){return {xmin:minBig(P.map(x=>x[0])),xmax:maxBig(P.map(x=>x[0])),ymin:minBig(P.map(x=>x[1])),ymax:maxBig(P.map(x=>x[1]))}}
function bank(depth){if(!depth)return [[0n,0n]];let A=bank(depth-1),B=bank(depth-1),X=bounds(A),Y=bounds(B),dx=X.xmax+1n-Y.xmin,w=Y.xmax+dx-X.xmin,H=maxBig([X.ymax-X.ymin,Y.ymax-Y.ymin]),dy=X.ymin-Y.ymax-(H+1n)*w;
 return A.concat(B.map(([x,y])=>[x+dx,y+dy]))}
function ranks(P){let n=P.length,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j,P[j][1]-P[i][1],P[j][0]-P[i][0]]);
 edges.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});
 let run=E=>{let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-1e6));for(let [i,j] of E)for(let k=0;k<=i;k++)if(M[k][i]>=0)M[k][j]=Math.max(M[k][j],M[k][i]+1);return M};
 let U=run(edges),C=run(edges.slice().reverse()),H=U.map((r,i)=>r.map((v,j)=>v+C[i][j])),u=U.map((r,j)=>Math.max(...U.map(r=>r[j]))),v=C.map(r=>Math.max(...r));return{U,C,H,u,v}
}
function score(G,J){if(!J.length)return 0;let r=G.u[J[0]]+G.v[J[J.length-1]];for(let k=1;k<J.length;k++)r+=G.H[J[k-1]][J[k]]-1;return r}
function maxD(G,t){let E=[],D=0;for(let i=0;i<t.length;i++){E[i]=G.u[i];for(let j=0;j<i;j++)E[i]=Math.max(E[i],E[j]-t[j]+G.H[j][i]-1);D=Math.max(D,E[i]-t[i]+G.v[i])}return D}
let seed=92332;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function random(n){while(true){let P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rand(100000))]),ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!area(P[i],P[j],P[k]))ok=false;if(ok)return P}}
function clone(P,t){
 let T=Math.max(...t),H=1n+bounds(P).ymax-bounds(P).ymin,C=P.map(([x,y])=>[x,y-H*x]),B=t.map(d=>bank(T-d).map(([x,y],_,U)=>{let M=1n+bounds(U).ymax-bounds(U).ymin;return[x,y+M*x]})),M=maxBig(B.flat().flat().map(abs)),L=maxBig(C.flat().map(abs)),S=64n*(M+L+1n)**2n;
 let Q=[],ids=[];for(let i=0;i<P.length;i++)for(let j=0;j<B[i].length;j++){Q.push([C[i][0]*S+B[i][j][0],C[i][1]*S+B[i][j][1]]);ids.push([i,j])}
 return{T,Q,B,ids}
}
function test(P,t){
 let G=ranks(P),{T,Q,B,ids}=clone(P,t),R=ranks(Q),L=B.map(ranks),n=Q.length,ctrl=0,paths=0,tri=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [a,x]=ids[i],[b,y]=ids[j];if(Q[j][0]<=Q[i][0])throw Error("order");if(a!==b&&(R.U[i][j]!==G.U[a][b]+L[b].u[y]||R.C[i][j]!==G.C[a][b]+L[a].v[x]))throw Error("cross identity");if(a===b&&(R.U[i][j]!==L[a].U[x][y]||R.C[i][j]!==L[a].C[x][y]))throw Error("local identity");ctrl+=2;
 for(let k=j+1;k<n;k++){let z=area(Q[i],Q[j],Q[k]);if(!z)throw Error("GP");let [c]=ids[k];if(a<b&&b<c&&((z>0n)!==(area(P[a],P[b],P[c])>0n)))throw Error("orientation");tri++}
 }
 for(let i=0;i<n;i++){let [a,x]=ids[i];if(L[a].u[x]+L[a].v[x]!==T-t[a]||R.u[i]!==G.u[a]+L[a].u[x]||R.v[i]!==G.v[a]+L[a].v[x])throw Error("ranks")}
 function path(J){let loc=Array.from({length:P.length},()=>[]),pr=[];for(let i of J){let [a,x]=ids[i];if(!loc[a].length)pr.push(a);loc[a].push(x)}let v=score(G,pr)+loc.reduce((s,x,i)=>s+score(L[i],x),0);if(score(R,J)!==v)throw Error("score");paths++}
 path([]);if(n<=12)for(let mask=1;mask<2**n;mask++)path(Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i)));else for(let k=0;k<250;k++)path(Array.from({length:n},(_,i)=>i).filter(i=>rand(2)));
 let D=maxD(G,t),Da=maxD(R,Array(n).fill(T));if(D!==Da||BigInt(n)!==t.reduce((s,x)=>s+(1n<<BigInt(T-x)),0n))throw Error("D identity");
 return{centers:P.length,T,clones:n,D,uniformD:Da,rankChecks:ctrl,subsequences:paths,triangleChecks:tri};
}
function run(){let out=[];out.push(test([[0n,0n]],[0]));out.push(test([[0n,0n]],[4]));for(let n=2;n<=8;n++)for(let r=0;r<5;r++)out.push(test(random(n),Array.from({length:n},()=>rand(5))));return{cases:out,totals:out.reduce((s,x)=>{for(let k of ["clones","rankChecks","subsequences","triangleChecks"])s[k]=(s[k]||0)+x[k];return s},{})}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
