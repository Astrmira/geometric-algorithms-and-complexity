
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

function pinScore(R,J){let n=R.H.length,A=[0,...J,n-1],s=-1;for(let k=1;k<A.length;k++)s+=R.H[A[k-1]][A[k]]-1;return s}
function pinDP(R,t){let n=t.length+2,d=Array(n).fill(-99999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+R.H[i][j]-1-(i?t[i-1]:0));return d[n-1]-1}
function pinClone(P,t){let T=Math.max(...t),H=1n+bounds(P).ymax-bounds(P).ymin,C=P.map(([x,y])=>[x,y-H*x]),B=[[[0n,0n]],...t.map(d=>bank(T-d).map(([x,y],_,U)=>{let M=1n+bounds(U).ymax-bounds(U).ymin;return[x,y+M*x]})),[[0n,0n]]],M=maxBig(B.flat().flat().map(abs)),L=maxBig(C.flat().map(abs)),S=64n*(M+L+1n)**2n,Q=[],Z=[],ids=[];
 for(let i=0;i<P.length;i++)for(let j=0;j<B[i].length;j++){let x=C[i][0]*S+B[i][j][0],y=C[i][1]*S+B[i][j][1];Z.push([x,y]);Q.push([x,y+H*x]);ids.push([i,j])}
 return{T,Q,Z,B,ids,S}}
function middle(P,i,j){let a=P[i],b=P[j],w=P.at(-1)[0];if(a[1]===0n||b[1]===0n||((a[1]>0n)!==(b[1]>0n)))return false;let y=abs(a[1]),v=abs(b[1]);return a[0]*v<b[0]*y&&(w-a[0])*v>(w-b[0])*y}
function pinTest(P,t,S){let R=ranks(P),{T,Q,Z,B,ids,S:scale}=pinClone(P,t),X=ranks(Q),L=B.map(ranks),n=Q.length;function ok(v,m){if(!v)throw Error(m)}
 ok(Q[0][0]===0n&&Q[0][1]===0n&&Q.at(-1)[0]===P.at(-1)[0]*scale&&Q.at(-1)[1]===0n,"anchors");
 ok(X.U[0][n-1]===R.U[0][P.length-1]&&X.C[0][n-1]===R.C[0][P.length-1],"anchor rank");
 for(let i=0;i<n;i++){let [a,x]=ids[i];ok((Q[i][1]>0n)===(P[a][1]>0n)&&(Q[i][1]<0n)===(P[a][1]<0n),"side");if(a>0&&a<P.length-1)ok(L[a].u[x]+L[a].v[x]===T-t[a-1],"balanced rank");
 for(let j=i+1;j<n;j++){let[b,y]=ids[j];ok(Q[i][0]<Q[j][0],"order");if(a===b){ok(Z[j][1]>Z[i][1],"internal high");ok(X.U[i][j]===L[a].U[x][y]&&X.C[i][j]===L[a].C[x][y],"internal ranks")}else{ok(Z[j][1]<Z[i][1],"cross low");ok(X.U[i][j]===R.U[a][b]+L[b].u[y]&&X.C[i][j]===R.C[a][b]+L[a].v[x],"cross ranks")}S.rankChecks+=2;
 if(a>0&&a<P.length-1&&b>0&&b<P.length-1){ok(middle(Q,i,j)===(a!==b&&middle(P,a,b)),"middle twins");S.middleChecks++}
 for(let k=j+1;k<n;k++){let c=ids[k][0],z=area(Q[i],Q[j],Q[k]);ok(z!==0n,"GP");if(a<b&&b<c)ok((z>0n)===(area(P[a],P[b],P[c])>0n),"actual triple");S.triples++}}}
 function path(J){let loc=Array.from({length:P.length},()=>[]),pr=[];for(let i of J){let[a,x]=ids[i];if(!loc[a].length)pr.push(a);loc[a].push(x)}let v=pinScore(R,pr)+loc.reduce((s,x,i)=>s+score(L[i],x),0);ok(pinScore(X,J)===v,"pinned score");S.paths++}
 path([]);for(let i=1;i<n-1;i++)path([i]);if(n<=12)for(let mask=1;mask<2**(n-2);mask++)path(Array.from({length:n-2},(_,i)=>i+1).filter(i=>mask&(1<<(i-1))));else for(let k=0;k<160;k++)path(Array.from({length:n-2},(_,i)=>i+1).filter(i=>rand(2)));
 let G=pinDP(R,t),GG=pinDP(X,Array(n-2).fill(T));ok(G===GG&&BigInt(n-2)===t.reduce((s,x)=>s+(1n<<BigInt(T-x)),0n),"pinned opt/read count");S.G[G]=(S.G[G]||0)+1;S.stocks++;S.clones+=n-2;S.nMax=Math.max(S.nMax,n-2);if(P.slice(1,-1).some(p=>p[1]>0n)&&P.slice(1,-1).some(p=>p[1]<0n))S.mixed++;if(new Set(t).size>1)S.heterogeneous++
}
function randomPin(n,mixed){for(;;){let P=[[0n,0n],...Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(1+rand(100000))*(mixed&&rand(2)?-1n:1n)]),[BigInt(n+1),0n]],ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!area(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}
function runPin(mode){let S={stocks:0,clones:0,nMax:0,mixed:0,heterogeneous:0,rankChecks:0,middleChecks:0,triples:0,paths:0,G:{}};
 pinTest([[0n,0n],[1n,1n],[2n,0n]],[1],S);pinTest([[0n,0n],[1n,-2n],[2n,3n],[3n,0n]],[1,4],S);pinTest([[0n,0n],[1n,6n],[2n,5n],[3n,0n]],[2,3],S);
 for(let j=0;j<(mode==="small"?24:130);j++){let n=1+rand(mode==="small"?5:9),P=randomPin(n,j%2),t=Array.from({length:n},()=>1+rand(4));pinTest(P,t,S)}
 let g2=0,trials=0;while(g2<(mode==="small"?8:45)){trials++;let n=2+rand(7),P=randomPin(n,rand(2)),R=ranks(P);if(R.H[0][n+1]!==4)continue;let t=Array(n).fill(5);if(pinDP(R,t)>2)continue;for(let h=0;h<100*n;h++){let i=rand(n);if(t[i]>1){t[i]--;if(pinDP(R,t)>2)t[i]++}}pinTest(P,t,S);g2++}
 return{mode,g2,trials,...S}}

function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function runProfile(mode){let S={stocks:0,clones:0,nMax:0,TMax:0,anchorChecks:0,crossChecks:0,localChecks:0,distributionChecks:0,coefficientChecks:0};
 let tries=0;while(S.stocks<(mode==="small"?35:150)){tries++;let n=2+rand(mode==="small"?5:9),P=randomPin(n,rand(2)),R=ranks(P);if(R.H[0][n+1]>4)continue;let A=Array.from({length:n},(_,i)=>R.H[0][i+1]-2+rand(3)),B=A.map((x,i)=>Math.max(R.H[i+1][n+1]-2,2-x,...Array.from({length:n-i-1},(_,j)=>R.H[i+1][i+j+2]-A[i+j+1]))),t=A.map((x,i)=>x+B[i]-1),T=Math.max(...t),N=t.reduce((s,x)=>s+2**(T-x),0);if(N>160)continue;
 let {Q,ids,B:bank}=pinClone(P,t),X=ranks(Q),L=bank.map(ranks),m=Q.length-2,AA=[],BB=[],C=Array(T+2).fill(0n),D=C.slice(),per=Array.from({length:n},()=>[]);
 for(let i=1;i<=m;i++){let [a,r]=ids[i],u=L[a].u[r],v=L[a].v[r];AA[i]=A[a-1]+u;BB[i]=B[a-1]+v;if(AA[i]+BB[i]!==T+1||AA[i]<X.H[0][i]-2||BB[i]<X.H[i][m+1]-2)throw Error("anchor profile");per[a-1][u]=(per[a-1][u]||0)+1;C[AA[i]]++;S.anchorChecks+=2}
 for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++){if(BB[i]+AA[j]<X.H[i][j])throw Error("pair profile");if(ids[i][0]===ids[j][0])S.localChecks++;else S.crossChecks++}
 for(let i=0;i<n;i++){let d=T-t[i];for(let u=0;u<=d;u++){if(BigInt(per[i][u]||0)!==choose(d,u))throw Error("bank distribution");D[A[i]+u]+=choose(d,u);S.distributionChecks++}}
 for(let r=0;r<=T+1;r++){if(C[r]!==D[r])throw Error("profile convolution");S.coefficientChecks++}
 if(pinDP(X,Array(m).fill(T))!==pinDP(R,t))throw Error("G");S.stocks++;S.clones+=m;S.nMax=Math.max(S.nMax,m);S.TMax=Math.max(S.TMax,T)}
 return{mode,...S,tries}}
if(typeof process!=="undefined")console.log(JSON.stringify(runProfile(process.argv[2]||"default"),null,2));
