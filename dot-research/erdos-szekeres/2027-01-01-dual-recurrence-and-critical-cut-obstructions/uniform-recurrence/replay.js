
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

function criticalWitness(G,t){let E=[],prev=[],D=0,end=-1;for(let i=0;i<t.length;i++){E[i]=G.u[i];prev[i]=-1;for(let j=0;j<i;j++){let w=E[j]-t[j]+G.H[j][i]-1;if(w>E[i]){E[i]=w;prev[i]=j}}
 let v=E[i]-t[i]+G.v[i];if(v>D){D=v;end=i}}let J=[];for(let i=end;i>=0;i=prev[i])J.push(i);J.reverse();return{D,J,L:score(G,J)}}
function recurrence(P,t){
 let b=test(P,t),G=ranks(P),{T,Q,ids}=clone(P,t),H=ranks(Q),N=Q.length;
 let A=criticalWitness(G,t),B=criticalWitness(G,t.map(x=>x-1)),C=criticalWitness(H,Array(N).fill(T)),V=criticalWitness(H,Array(N).fill(T-1));
 if(A.D!==C.D||B.D!==V.D||B.D<=2*A.D+1)throw Error("uniform recurrence not refuted");
 let projected=V.J.map(i=>ids[i][0]),old=projected.filter((x,i)=>!i||x!==projected[i-1]);if(score(G,old)-old.reduce((z,x)=>z+t[x]-1,0)!==V.D)throw Error("lower path");
 if(N>2**T*(C.D+1)||N>2**(T-1)*(V.D+1))throw Error("unintended weighted violation");
 return{P:P.map(p=>p.map(String)),t,T,N,GPcheck:b.triangleChecks,rankChecks:b.rankChecks,scores:b.subsequences,originalTop:A,originalDown:B,uniformTop:C,uniformDown:V,oldProjection:old,weightedInequality:{massTop:N/2**T,boundTop:C.D+1,massDown:N/2**(T-1),boundDown:V.D+1},cloneCoordinates:Q.map(p=>p.map(String)),cloneCenter:ids.map(x=>x[0])}
}

function independentSmall(){
 let P=[[0n,0n],[1n,1n],[28n,-28n],[56n,-196n],[57n,-195n],[84n,-420n],[112n,-504n],[113n,-503n],[140n,-672n],[168n,-784n],[169n,-783n]],n=P.length,G=ranks(P),tri=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(!area(P[i],P[j],P[k]))throw Error("not GP");tri++}
 let direct=(sgn)=>{let R=Array.from({length:n},()=>Array(n).fill(-1e6));for(let i=0;i<n;i++){R[i][i]=0;let A=Array.from({length:n},()=>Array(n).fill(-1e6));for(let j=i+1;j<n;j++){A[i][j]=1;for(let h=i+1;h<j;h++)for(let k=i;k<h;k++)if(area(P[k],P[h],P[j])*BigInt(sgn)>0n)A[h][j]=Math.max(A[h][j],A[k][h]+1);R[i][j]=Math.max(...A.map(r=>r[j]))}}return R};
 let U=direct(1),C=direct(-1),u=U.map((r,i)=>Math.max(...U.map(r=>r[i]))),v=C.map(r=>Math.max(...r)),H=U.map((r,i)=>r.map((x,j)=>x+C[i][j])),D={u,v,H};
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(U[i][j]!==G.U[i][j]||C[i][j]!==G.C[i][j])throw Error("direct ranks");
 let out=[];for(let s=0;s<5;s++){let best=0,Jbest=[],Lbest=0,ways=0;for(let mask=0;mask<(1<<n);mask++){let J=Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i)),L=score(D,J),z=L-J.length*s;if(z>best){best=z;Jbest=J;Lbest=L;ways=1}else if(z===best)ways++}let z=criticalWitness(G,Array(n).fill(s));if(z.D!==best)throw Error("exhaustive D");out.push({cost:s,D:best,exhaustiveMaximizers:ways,example:Jbest,L:Lbest})}
 if(out[1].D!==6||out[2].D!==2)throw Error("small recurrence");
 return{P:P.map(q=>q.map(String)),triples:tri,U,C,u,v,exhaustiveSubsequences:5*(1<<n),D:out}
}
function run(){return{cases:[recurrence([[0n,-59n],[1n,78n],[2n,49n],[3n,-88n],[4n,54n],[5n,82n],[6n,11n],[7n,-57n],[8n,1n]],[2,4,5,2,3,3,1,2,1]),recurrence([[0n,239553n],[1n,799097n],[2n,954867n],[3n,434131n],[4n,319959n],[5n,16237n]],[1,3,1,3,1,0]),recurrence([[0n,0n],[1n,4n],[2n,3n],[3n,0n],[4n,2n],[5n,1n],[6n,2n]],[1,2,1,2,1,2,1])],independentSmall:independentSmall()}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
