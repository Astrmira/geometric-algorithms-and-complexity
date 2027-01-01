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
function stock(k){let D=BigInt(100*k+1),M=BigInt(10*k+10),P=[[0n,0n,1n]],ids=["a"];for(let i=1;i<=k;i++){let j=BigInt(i),d=BigInt(k-i+1),C=M**j;P.push([(D-d)*C,1n,2n*D*C]);ids.push("p"+i)}for(let i=k;i>=1;i--){let j=BigInt(i),d=BigInt(k-i+1),C=M**j;P.push([(D+d)*C,1n,2n*D*C]);ids.push("q"+i)}P.push([1n,0n,1n]);ids.push("b");return{P,ids,D,M,t:ids.slice(1,-1).map(x=>{let i=Number(x.slice(1));return i===1?k-1:k-i+1})}}

function pinH(H,t){let n=t.length+2,d=Array(n).fill(-9999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+H[i][j]-1-(i?t[i-1]:0));return d.at(-1)-1}
function compWords(x,y){return x.startsWith(y)||y.startsWith(x)}
function match(P){let E=[],deg=Array(P.length-2).fill(0);for(let i=1;i<P.length-1;i++)for(let j=i+1;j<P.length-1;j++){let[x,y,w]=P[i],[u,v,z]=P[j];if(x*v<u*y&&(w-x)*v>(z-u)*y){E.push([i-1,j-1]);deg[i-1]++;deg[j-1]++}}return deg.every(x=>x===1)?E:null}
function test(P,t,S){let G=analyze(P),n=P.length-2,E=match(P);assert(G&&E&&E.length*2===n&&pinH(G.H,t)===2&&t.every(x=>x>=1));
 let s=E.map(e=>e[0]),q=E.map(e=>e[1]),W=G.WW,T=Math.max(...t);for(let A of [s,q]){assert(A.reduce((x,i)=>x+(1n<<BigInt(T-t[i])),0n)===(1n<<BigInt(T)));for(let i of A)for(let j of A)if(i<j)assert(!compWords(W[0][i],W[0][j])||!compWords(W[1][i],W[1][j]));}
 let active=0,degX=0,degY=0,nondeg=0;for(let[i,j]of E){assert(W[0][i].startsWith("0")&&W[1][j].startsWith("1"));assert(W[0][i].length+W[1][i].length===t[i]+1&&W[0][j].length+W[1][j].length===t[j]+1);let u=W[0][i].slice(1),v=W[1][i],x=W[0][j],y=W[1][j].slice(1),a=!v||v.startsWith("1"),b=!x||x.startsWith("0");assert(a===b);if(!a)continue;active++;assert(u===x.slice(1)&&v.slice(1)===y);assert(x||v);if(!x){degX++;assert(t[i]===t[j]+1)}else if(!v){degY++;assert(t[j]===t[i]+1)}else{nondeg++;assert(W[0][i]===W[0][j]&&W[1][i]===W[1][j]&&t[i]===t[j])}}
 assert(nondeg>=1&&!(degX&&degY));let prefix=Math.max(...s)<Math.min(...q),cheap=E.some(([i,j])=>W[0][i]==='0'&&W[1][i]==='1'&&W[0][j]==='0'&&W[1][j]==='1');assert(prefix===(active===1)&&prefix===cheap);if(prefix)S.prefix++;else S.nonprefix++;S.stocks++;S.labels+=n;S.active+=active;S.degX+=degX;S.degY+=degY;S.nondeg+=nondeg;S.inactive+=E.length-active;S.nMax=Math.max(S.nMax,n)
}

function perm(n){let P=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=rand(i+1);[P[i],P[j]]=[P[j],P[i]]}return P}
function randstock(k,z){let A=z%4<2?perm(k):Array.from({length:k},(_,i)=>k-i),B=z%4===0?perm(k):A.slice(),D=BigInt(100*k+1),M=BigInt(10*k+10),rs=[];if(z%4===3){let i=rand(k),j=rand(k);[A[i],A[j]]=[A[j],A[i]];[B[i],B[j]]=[B[j],B[i]]}
 for(let i=1;i<=k;i++){let C=M**BigInt(i),d=BigInt(A[i-1]),e=BigInt(B[i-1]);rs.push([(D-d)*C,(D+d)*C],[(D+e)*C,(D-e)*C])}return [[0n,0n,1n],...rs.map(([r,s])=>[r,1n,r+s]).sort((a,b)=>a[0]*b[2]<b[0]*a[2]?-1:1),[1n,0n,1n]]}
function run(mode){let S={mode,stocks:0,labels:0,active:0,degX:0,degY:0,nondeg:0,inactive:0,nMax:0,prefix:0,nonprefix:0,structured:0,random:0,diagnostic:null};let lim=mode==="small"?400:3500;for(let z=0;z<lim;z++){let k=2+rand(10),P=randstock(k,z);if(!gp(P)||!match(P))continue;let H=Hdata(P),n=2*k,t=Array.from({length:n},(_,i)=>H[0][i+1]+H[i+1][n+1]-5);if(t.some(x=>x<1))continue;let T=Math.max(...t);if(t.reduce((a,x)=>a+(1n<<BigInt(T-x)),0n)!==(2n<<BigInt(T))||pinH(H,t)!==2)continue;test(P,t,S);S.structured++}
 lim=mode==="small"?3000:30000;for(let z=0;z<lim;z++){let n=2+2*rand(5),P=sample(n);if(!gp(P)||!match(P))continue;let H=Hdata(P);if(H[0][n+1]!==4)continue;let t=Array.from({length:n},(_,i)=>H[0][i+1]+H[i+1][n+1]-5);if(t.some(x=>x<1))continue;let T=Math.max(...t);if(t.reduce((a,x)=>a+(1n<<BigInt(T-x)),0n)!==(2n<<BigInt(T))||pinH(H,t)!==2)continue;test(P,t,S);S.random++}
 let P=phys([[6,18],[143,97],[149,61],[89,36],[114,31],[113,14]]),t=[1,2,2,2,2,1],E=[],H=Hdata(P);for(let i=1;i<P.length-1;i++)for(let j=i+1;j<P.length-1;j++){let[x,y,w]=P[i],[u,v,z]=P[j];if(x*v<u*y&&(w-x)*v>(z-u)*y)E.push([i-1,j-1])}assert(JSON.stringify(E)==="[[0,5],[1,2],[3,4],[3,5]]");assert(pinH(H,t)===2&&t.reduce((a,x)=>a+2**(-x),0)===2&&Math.max(...E.map(e=>e[0]))>Math.min(...E.map(e=>e[1])));S.diagnostic={E,t,G:2};return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
