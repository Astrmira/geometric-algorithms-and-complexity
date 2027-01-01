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

function make(k){let L=1000000n*BigInt(k)**6n,K=10n*BigInt(k)**2n;for(let j=1;j<=k;j++)L*=BigInt(j);let Q=[];for(let i=1;i<=k;i++){let u=BigInt(k-i+1),R=L/u,S=L*(K+u*u)/u;Q.push([R-1n,1n,R+S],[R+1n,1n,R+S])}return[[0n,0n,1n],...Q,[1n,0n,1n]]}
function pin(H,t){let n=t.length+2,d=Array(n).fill(-9999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+H[i][j]-1-(i?t[i-1]:0));return d.at(-1)-1}

function wrap(k){let P=make(k),L=1000000n*BigInt(k)**6n;for(let j=1;j<=k;j++)L*=BigInt(j);let r=L/(100n*BigInt(k*k)),s=5n*BigInt(k)*L,u=L/(2n*BigInt(k)),v=r;return[P[0],[r,1n,r+s],...P.slice(1,-1),[u,1n,u+v],P.at(-1)]}
function av(P){return[P[1],P[2]-P[0],P[0]]}
function slope(p,q){let a=av(p),b=av(q),x=b[1]*a[2]-a[1]*b[2],y=b[0]*a[2]-a[0]*b[2];return y>0n?[x,y]:[-x,-y]}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function test(P,k,S){assert(gp(P));let G=analyze(P),n=2*k+2,H=G.H,a=[],b=[],t=[],E=[],over=[],oldMax=[0n,1n],outerMin=null;assert(H[0][n+1]===4);
 for(let i=2;i<=n-1;i++)for(let j=i+1;j<=n-1;j++)if(((i-2)>>1)!==((j-2)>>1)){let v=slope(P[i],P[j]);assert(v[0]>0n);if(cmp(oldMax,v)<0)oldMax=v;}
 for(let i=2;i<=n-1;i++){let v=slope(P[i],P[1]);assert(v[0]>0n);if(outerMin===null||cmp(v,outerMin)<0)outerMin=v;}assert(cmp(outerMin,oldMax)>0,"wrapper cross secants");S.secant++;
 for(let i=0;i<n;i++){a[i]=H[0][i+1]-2;b[i]=H[i+1][n+1]-2;t[i]=a[i]+b[i]-1;let j=1+((i-1)>>1),W1=i===n-1?"1":"0",W2=i===0?"0":i===n-1?"1":"1".repeat(j)+(j===k?"":"0");assert(G.WW[0][i]===W1&&G.WW[1][i]===W2);assert(t[i]===((i===0||i===n-1)?1:j===k?k:j+1))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let[x,y,w]=P[i+1],[u,v,z]=P[j+1];if(x*v<u*y&&(w-x)*v>(z-u)*y){E.push([i,j]);assert(i===0?j===n-1:(i%2===1&&j===i+1));let ov=G.WW.every(W=>W[i].startsWith(W[j])||W[j].startsWith(W[i]));if(ov)over.push([i,j]);assert(ov===(i>0));}assert(b[i]+a[j]>=H[i+1][j+1]);S.potential++}
 let T=Math.max(...t),mass=t.reduce((x,y)=>x+(1n<<BigInt(T-y)),0n);assert(E.length===k+1&&over.length===k&&mass===(2n<<BigInt(T))&&pin(H,t)===2);
 S.banks++;S.labels+=n;S.middle+=E.length;S.over+=over.length;S.maxK=Math.max(S.maxK,k);S.profile.push([k,k+1,k,2,2]);}
function run(mode){let S={mode,banks:0,labels:0,middle:0,over:0,maxK:0,potential:0,secant:0,profile:[]};let ks=mode==="small"?[2,3,4,6,10]:[...Array.from({length:19},(_,i)=>i+2),25,30,40,50];for(let k of ks)test(wrap(k),k,S);
 let P=[[0n,0n,1n],[50n,1n,200050n],[9999n,1n,430000n],[10001n,1n,430000n],[19999n,1n,840000n],[20001n,1n,840000n],[5000n,1n,5050n],[1n,0n,1n]];test(P,2,S);return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
