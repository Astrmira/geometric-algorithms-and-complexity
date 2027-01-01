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


function choice(n){return rand(n)}
function rawGP(C){let P=C.map(x=>[...x,1n]);return gp(P)}
function slopeInt(a,b){return[b[1]-a[1],b[0]-a[0]]}
function scmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function edges(C){let E=[];for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){let v=slopeInt(C[i],C[j]);E.push([i,j,...v])}E.sort((a,b)=>-scmp(a.slice(2),b.slice(2)));return E}
function distinctSec(C){let E=edges(C);for(let i=1;i<E.length;i++)if(!scmp(E[i-1].slice(2),E[i].slice(2)))return false;return true}
function prepare(C){assert(rawGP(C));let n=C.length; // normalize horizontal positive
 let dx=1n-C[0][0];C=C.map(([x,y])=>[x+dx,y]);let O=C.map(p=>[...p,1n]),Q=1000000000n*(C.at(-1)[0]+1n)**2n;
 if(!distinctSec(C)){let old=edges(C);for(let h=0;;h++){let V=C.map(([x,y])=>[x,Q*y+BigInt(rand(1000000))]);if(!rawGP(V)||!distinctSec(V))continue;let ok=true;for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++){let a=old[i],b=old[j],c=scmp(a.slice(2),b.slice(2));if(c!==0&&scmp(slopeInt(V[a[0]],V[a[1]]),slopeInt(V[b[0]],V[b[1]]))!==c)ok=false}if(ok){C=V;break}}}
 let ymin=C.map(p=>p[1]).reduce((a,b)=>a<b?a:b),ymax=C.map(p=>p[1]).reduce((a,b)=>a>b?a:b),shear=ymax-ymin+1n;C=C.map(([x,y])=>[x,y+shear*x]);let a=C.map(p=>p[1]).reduce((x,y)=>x<y?x:y),b=C.map(p=>p[1]).reduce((x,y)=>x>y?x:y),height=100n*(b-a+shear+1n)*(C.at(-1)[0]+1n)**2n-a;C=C.map(([x,y])=>[x,y+height]);assert(C[0][1]>0n&&distinctSec(C));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(C[i][1]<C[j][1]&&C[i][1]*C[j][0]>C[j][1]*C[i][0])}return C}
function scanCenter(C){let E=edges(C),n=C.length,X=Array(n).fill(0),Y=X.slice(),W=Array(n).fill("");for(let[i,j]of E){let a=Math.max(0,X[j]+1-X[i]),b=Math.max(0,Y[i]+1-Y[j]);X[i]+=a;Y[j]+=b;W[i]+="1".repeat(a);W[j]+="0".repeat(b)}
 let G=geom(C.map(p=>[...p,1n]));for(let i=0;i<n;i++)assert(X[i]===Math.max(...G.U[i])&&Y[i]===Math.max(...G.C.map(r=>r[i])));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(!W[i].startsWith(W[j])&&!W[j].startsWith(W[i]),"ordinary prefix-free");return{X,Y,W,E}}
function build(C){let n=C.length,U=C.at(-1)[0],V=C.map(p=>p[1]).reduce((a,b)=>a>b?a:b),E=edges(C),maxs=E.length?E[0][2]/E[0][3]+1n:1n,T=1000n*(V+1n)*(U+1n),L=1000000n*T*(2n*U)*(U+1n)**4n;for(let[x,y]of C)L*=x;
 let pR=L/T,pS=L*(maxs+1n),qR=L/(2n*U),qS=pR,Q=[[0n,0n,1n],[pR,1n,pR+pS]];
 for(let j=n-1;j>=0;j--){let[u,v]=C[j],R=L/u,S=L*v/u;Q.push([R-1n,1n,R+S],[R+1n,1n,R+S])}Q.push([qR,1n,qR+qS],[1n,0n,1n]);return Q}
function av(P){return[P[1],P[2]-P[0],P[0]]}
function aslope(p,q){let a=av(p),b=av(q),x=b[1]*a[2]-a[1]*b[2],y=b[0]*a[2]-a[0]*b[2];return y>0n?[x,y]:[-x,-y]}
function checkBlocks(C,P,E){let n=C.length,L=null,maxSlope=null;for(let[i,j]of E){let A=2+2*(n-1-i),B=2+2*(n-1-j),sl=[];for(let x of [A,A+1])for(let y of [B,B+1])sl.push(aslope(P[x],P[y]));sl.sort(scmp);assert(sl[0][0]>0n);if(L)assert(scmp(L,sl[3])>0,"distinct center pair secant blocks");L=sl[0];if(!maxSlope)maxSlope=sl[3]}
 if(maxSlope)for(let j=2;j<P.length-2;j++)assert(scmp(aslope(P[1],P[j]),maxSlope)>0,"wrapper high-edge block")}
function test(raw,S){let C=prepare(raw),n=C.length,F=scanCenter(C),Q=build(C),m=2*n+2;assert(gp(Q),"wrapped GP");checkBlocks(C,Q,F.E);let G=analyze(Q),a=[],b=[],t=[],over=0;
 for(let i=0;i<m;i++){a[i]=G.H[0][i+1]-2;b[i]=G.H[i+1][m+1]-2;t[i]=a[i]+b[i]-1;let j=n-1-((i-1)>>1),W1=i===m-1?"1":"0",W2=i===0?"0":i===m-1?"1":"1"+F.W[j];assert(G.WW[0][i]===W1&&G.WW[1][i]===W2,"actual lifted word");if(i>0&&i<m-1)assert(a[i]===F.X[j]+1&&b[i]===F.Y[j]+1);}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){assert(b[i]+a[j]>=G.H[i+1][j+1]);let[x,y,w]=Q[i+1],[u,v,z]=Q[j+1],M=x*v<u*y&&(w-x)*v>(z-u)*y,expected=i===0?j===m-1:i%2===1&&j===i+1;assert(M===expected);if(M&&G.WW.every(W=>W[i].startsWith(W[j])||W[j].startsWith(W[i])))over++;S.potentials++}
 let T=Math.max(...t),mass=t.reduce((s,x)=>s+(1n<<BigInt(T-x)),0n),center=F.W.reduce((s,w)=>s+(1n<<BigInt(T-w.length)),0n);assert(mass===(1n<<BigInt(T))+center&&pin(G.H,t)===2&&over===n);if(center===1n<<BigInt(T))S.equality++;S.banks++;S.centers+=n;S.labels+=m;S.over+=over;S.words+=2*m;S.nMax=Math.max(S.nMax,n);S.blocks+=F.E.length}
function randomcenter(n){for(;;){let C=Array.from({length:n},(_,i)=>[BigInt(i+1),BigInt(rand(10000))]);if(rawGP(C))return C}}
function high(A,B){let max=q=>q.map(x=>x[1]).reduce((x,y)=>x>y?x:y),min=q=>q.map(x=>x[1]).reduce((x,y)=>x<y?x:y),dx=A.at(-1)[0]+1n-B[0][0],w=B.at(-1)[0]+dx-A[0][0],dy=max(A)-min(B)+(1n+max(A)-min(A)+max(B)-min(B))*w;return A.concat(B.map(([x,y])=>[x+dx,y+dy]))}
function bal(d){if(!d)return[[1n,0n]];let A=bal(d-1);return high(A,A)}
function run(mode){let S={mode,banks:0,centers:0,labels:0,equality:0,over:0,words:0,nMax:0,blocks:0,potentials:0,random:0,curves:0,balanced:0};let R=mode==="small"?60:500;for(let i=0;i<R;i++){let n=2+rand(mode==="small"?5:9);test(randomcenter(n),S);S.random++}
 for(let n=1;n<=(mode==="small"?6:16);n++)for(let v of [1n,-1n]){let C=Array.from({length:n},(_,i)=>[BigInt(i+1),v*BigInt(i+1)**2n]);test(C,S);S.curves++}
 for(let d=1;d<=(mode==="small"?3:4);d++){test(bal(d),S);S.balanced++}return S}
function pin(H,t){let n=t.length+2,d=Array(n).fill(-9999);d[0]=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)d[j]=Math.max(d[j],d[i]+H[i][j]-1-(i?t[i-1]:0));return d.at(-1)-1}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
