// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}

function construct(pi){let n=pi.length,M=BigInt(2*n+4),C=BigInt(2*n+1)*M**BigInt(n);return [[0n,0n,1n],...pi.map((k,i)=>{let r=BigInt(i+1),v=M**BigInt(k);return[r,1n,r+C-v]}),[1n,0n,1n]]}

function arbitrary(n){for(;;){let P=[[0n,0n,BigInt(n+1)],...Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(1+rand(50000)),BigInt(n+1)]),[BigInt(n+1),0n,BigInt(n+1)]],ok=true;outer:for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){ok=false;break outer}if(ok)return P}}

function phys(rs){return [[0n,0n,1n],...rs.map(([r,s])=>[BigInt(r),1n,BigInt(r+s)]).sort((p,q)=>p[0]*q[2]<q[0]*p[2]?-1:1),[1n,0n,1n]]}
function sample(n){let A=new Set(),B=new Set();while(A.size<n)A.add(1+rand(150));while(B.size<n)B.add(1+rand(150));let a=[...A],b=[...B];return phys(a.map((x,i)=>[x,b[i]]))}
function scan(P){let Q=P.slice(1,-1),n=Q.length,views=[Q.map(([x,y,w])=>[y,x,w-x]),Q.map(([x,y,w])=>[y,w-x,x])],cmp=(p,q)=>{let z=p[0]*q[2]-q[0]*p[2];return z<0n?-1:z>0n?1:0},cp=(i,j)=>cmp(views[0][i],views[0][j])===cmp(views[1][i],views[1][j]);
 let WW=[];for(let p=0;p<2;p++){let X=Array(n).fill(0),Y=X.slice(),W=Array(n).fill(""),S=views[p],E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i,b=j;if(cmp(S[a],S[b])>0)[a,b]=[b,a];let u=S[b][1]*S[a][2]-S[a][1]*S[b][2],v=S[b][0]*S[a][2]-S[a][0]*S[b][2];if(u>0n)E.push([a,b,u,v])}
 E.sort((a,b)=>{let z=b[2]*a[3]-a[2]*b[3];return z>0n?1:z<0n?-1:b[0]-a[0]||b[1]-a[1]});for(let[i,j]of E){if(p===0){let d=Math.max(0,Y[j]+1-Y[i]);Y[i]+=d;W[i]+="0".repeat(d);if(cp(i,j)){d=Math.max(0,X[i]+1-X[j]);X[j]+=d;W[j]+="1".repeat(d)}}else{let d=Math.max(0,X[j]+1-X[i]);X[i]+=d;W[i]+="1".repeat(d);if(cp(i,j)){d=Math.max(0,Y[i]+1-Y[j]);Y[j]+=d;W[j]+="0".repeat(d)}}}WW.push(W)}
 return {WW,cp}
}
function Hdata(P){let G=geom(P),H=G.U.map((r,i)=>r.map((v,j)=>v+G.C[i][j]));return H}
function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][0]*P[j][2]>=P[j][0]*P[i][2])return false;for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k]))return false}return true}
function analyze(P){let H=Hdata(P),n=P.length-2;if(H[0][n+1]>4)return null;let {WW,cp}=scan(P),a=[],b=[],U=[],V=[];for(let i=0;i<n;i++){let heads=WW[0][i].slice(0,1)+WW[1][i].slice(0,1);a[i]=heads.split("1").length-1;b[i]=heads.split("0").length-1;let x=[],y=[];for(let p=0;p<2;p++)for(let j=1;j<WW[p][i].length;j++)(WW[p][i][j]==="1"?x:y).push(p+":"+j);U.push(x);V.push(y);assert(a[i]+x.length===H[0][i+1]-2&&b[i]+y.length===H[i+1][n+1]-2,"actual head rank")}
 let E=[],D=[],adj=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!V[i].some(q=>U[j].includes(q))){assert(b[i]>=1&&a[j]>=1);E.push([i,j]);if(b[i]===1&&a[j]===1){D.push([i,j]);adj[i].push(j);adj[j].push(i)}}
 let parent=Array.from({length:2*n},(_,i)=>i),root=x=>parent[x]===x?x:parent[x]=root(parent[x]);for(let[i,j]of D)parent[root(n+i)]=root(j);let ok=true;for(let i=0;i<n;i++)if(a[i]===1&&b[i]===1&&root(i)===root(n+i))ok=false;
 let color=Array(n).fill(-1),bip=true;for(let i=0;i<n;i++)if(color[i]<0){color[i]=0;let q=[i];for(let u of q)for(let v of adj[u])if(color[v]<0){color[v]=1-color[u];q.push(v)}else if(color[v]===color[u])bip=false}
 assert(!bip||ok);
 let R=Array.from({length:2*n},(_,i)=>root(i));if(ok){let dim=(role,c)=>c===0?[]:c===1?[[1,R[role]+1]]:[[1,0],[0,1]],det2=(p,q)=>p[0]*q[1]-p[1]*q[0],meet=(A,B)=>{if(!A.length||!B.length)return false;if(A.length===2||B.length===2)return true;return det2(A[0],B[0])===0};for(let i=0;i<n;i++){assert(!meet(dim(i,a[i]),dim(n+i,b[i])));for(let j=i+1;j<n;j++)assert(V[i].some(q=>U[j].includes(q))||meet(dim(n+i,b[i]),dim(j,a[j])))}}
 return {H,a,b,U,V,E,D,bip,ok,R,WW}
}

function transOrient(G,n,comp=false){let S=new Set(G.D.map(([i,j])=>i*n+j)),edge=(i,j)=>S.has(Math.min(i,j)*n+Math.max(i,j))!==comp,E=[],index=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(edge(i,j)){index[i][j]=index[j][i]=E.length;E.push([i,j])}
 let p=E.map((_,i)=>i),par=E.map(()=>0),find=x=>{if(p[x]===x)return[x,0];let[r,v]=find(p[x]);return[p[x]=r,par[x]^=v]};function join(x,y,d){let[i,a]=find(x),[j,b]=find(y);if(i===j)return(a^b)===d;p[i]=j;par[i]=a^b^d;return true}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)if(i!==j&&k!==j&&edge(i,j)&&edge(k,j)&&!edge(i,k)){if(!join(index[i][j],index[k][j],+(i<j)^+(k<j)))return{ok:false,parity:true}}
 let R=[...new Set(p.map((_,i)=>find(i)[0]))],L=R.map(()=>-1),pos=new Map(R.map((r,i)=>[r,i])),C=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(edge(i,j)&&edge(i,k)&&edge(j,k)){let es=[index[i][j],index[j][k],index[i][k]].map(x=>find(x));C.push(es.map(([r,v])=>[pos.get(r),v]))}
 let tested=0,model=null;function go(i){if(model)return;for(let [x,y,z]of C)if(L[x[0]]>=0&&L[y[0]]>=0&&L[z[0]]>=0){let a=L[x[0]]^x[1],b=L[y[0]]^y[1],c=L[z[0]]^z[1];if(a===b&&a!==c)return}if(i===L.length){tested++;model=L.slice();return}for(let b=0;b<=1;b++){L[i]=b;go(i+1);L[i]=-1;if(model)return}}
 go(0);if(model){let O=Array.from({length:n},()=>Array(n).fill(false));for(let z=0;z<E.length;z++){let[r,v]=find(z),[i,j]=E[z];if((model[pos.get(r)]^v)===1)O[i][j]=true;else O[j][i]=true}for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(O[i][j]&&O[j][k])assert(O[i][k],"actual transitive orientation")}return{ok:!!model,R:R.length,E:E.length,parity:false}
}

function perm(n){let A=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=rand(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function choose(n,k){if(k<0||k>n||n<0)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function abstract(){let W=[["1000","1"],["0","00"],["10","1"],["011",""],["00101","011110"]],n=W.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!W[i].some((word,p)=>[...word].some((x,k)=>x==="0"&&W[j][p][k]==="1")))E.push([i,j]);assert(JSON.stringify(E)==="[[0,1],[0,2],[1,3],[2,4],[3,4]]");let P=Array.from({length:2*n},(_,i)=>i),root=x=>P[x]===x?x:P[x]=root(P[x]);for(let[i,j]of E)P[root(n+i)]=root(j);assert(P.every((v,i)=>i>=n||root(i)!==root(n+i)));let R=P.map((x,i)=>root(i)),a=W.map(w=>1+w.join("").split("1").length-1),b=W.map(w=>1+w.join("").split("0").length-1);for(let A=0;A<=8;A++)for(let B=0;B<=8;B++)assert(a.reduce((s,x,i)=>s+(x<=A&&b[i]<=B?choose(A+B-x-b[i],A-x):0n),0n)<=choose(A+B,A));return{W,E,R,a,b}}
function run(mode){let limit=mode==="small"?1200:14000,S={mode,trials:limit,actual:0,odd:0,triangles:0,rolePass:0,roleBeyondTwo:0,roleFail:0,compVerified:0,compFail:0,DOrientation:0,DOrientationFail:0,coeff:0,pairs:0,nMax:0,nontrans:0,abstract:abstract()};
 for(let z=0;z<limit;z++){let n=3+rand(mode==="small"?8:11),P=z%2?sample(n):construct(perm(n));if(!gp(P))continue;let G=analyze(P);if(!G)continue;S.actual++;S.nMax=Math.max(S.nMax,n);S.pairs+=n*(n-1)/2;let F=new Set(G.D.map(([i,j])=>i+":"+j)),tri=false;for(let[i,j]of G.D)for(let[k,l]of G.D)if(j===k){if(F.has(i+":"+l))tri=true;else S.nontrans++}
 if(tri)S.triangles++;if(!G.bip)S.odd++;if(G.ok){S.rolePass++;if(!G.bip)S.roleBeyondTwo++;let a=G.a.map((x,i)=>x+G.U[i].length),b=G.b.map((x,i)=>x+G.V[i].length);for(let A=0;A<=Math.max(...a)+2;A++)for(let B=0;B<=Math.max(...b)+2;B++){assert(a.reduce((s,x,i)=>s+(x<=A&&b[i]<=B?choose(A+B-x-b[i],A-x):0n),0n)<=choose(A+B,A));S.coeff++}}else S.roleFail++;
 if(transOrient(G,n,true).ok)S.compVerified++;else S.compFail++;
 if(transOrient(G,n,false).ok)S.DOrientation++;else S.DOrientationFail++;
 }
 return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
