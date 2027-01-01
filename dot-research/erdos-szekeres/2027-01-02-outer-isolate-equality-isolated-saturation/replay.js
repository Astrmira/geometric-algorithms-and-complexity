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


function F(a,b=1n){assert(b>0n);return[a,b]}
function sub(a,b){return[a[0]*b[1]-b[0]*a[1],a[1]*b[1]]}
function add(a,b){return[a[0]*b[1]+b[0]*a[1],a[1]*b[1]]}
function mul(a,b){return[a[0]*b[0],a[1]*b[1]]}
function div(a,b){assert(b[0]>0n);return[a[0]*b[1],a[1]*b[0]]}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function mx(a,b){return cmp(a,b)>0?a:b}function mn(a,b){return cmp(a,b)<0?a:b}
function r(P){return[P[0],P[1]]}function s(P){return[P[2]-P[0],P[1]]}
function au(P){return[P[1],P[0]]}function av(P){return[P[2]-P[0],P[0]]}
function old(k){let P=make(k),n=2*k,G=analyze(P),t=Array.from({length:n},(_,i)=>G.H[0][i+1]+G.H[i+1][n+1]-5),R=(P[1][0]+P[2][0])/2n,Z=[R,1000000n,P[1][2]],Q=[P[0],P[1],Z,...P.slice(2)],tt=[t[0],2,...t.slice(1)],H=Hdata(Q);assert(pin(H,tt)===2);let U=P.slice(1,-1).map(au),V=P.slice(1,-1).map(av),range=sub(U.reduce(mx),U.reduce(mn)),bound=div(sub(av(Z),V.reduce(mn)),sub(au(Z),U.reduce(mx)));for(let j=2;j<=k;j++)assert(cmp(bound,div(sub(av(P[2*j-2]),av(P[2*j-1])),range))<0,"far isolate secant condition");return{P,Q,tt,H,Z}}
function coordsForGap(P,Z,j,d,which){let A=P[2*j-1],B=P[2*j],R=(A[0]+B[0])/2n,W=A[2],rx=F(2n*R+BigInt(d),2n),sx=F(2n*W-2n*R-BigInt(d),2n),previous=j===1?[Z]:[P[2*j-3],P[2*j-2]],next=[A,B];let lo=F(0n),hi=F(1000n);for(let x of previous){lo=mx(lo,mx(div(r(x),rx),div(s(x),sx)))}for(let x of next)hi=mn(hi,mn(div(r(x),rx),div(s(x),sx)));if(cmp(lo,hi)>=0)return null;let weight=which===0?F(1n,2n):which===1?F(1n,10n):which===2?F(9n,10n):which===3?F(R-1n,R):which===4?F(R*R-1n,R*R):F(1n,R),lambda=add(lo,mul(sub(hi,lo),weight)),x=mul(rx,lambda),y=mul(sx,lambda);let den=x[1]*y[1];return[x[0]*y[1],den,x[0]*y[1]+y[0]*x[1]]}
function insert(Q,tt,H,w,S){let rows=Q.map((p,i)=>({p,fee:i&&i<Q.length-1?tt[i-1]:0,id:i})),n=Q.length+2;rows.push({p:w,fee:n,id:-1});rows.sort((a,b)=>a.p[0]*b.p[2]<b.p[0]*a.p[2]?-1:1);let P=rows.map(x=>x.p);if(!gp(P)){S.degenerate++;return}let i=rows.findIndex(x=>x.id===-1);assert(i>0&&i<rows.length-1);for(let j=1;j<rows.length-1;j++)if(j!==i){let x=r(P[j]),y=s(P[j]);assert((cmp(x,r(w))<0)===(cmp(y,s(w))<0),"actual isolate")}
 let G=Hdata(P),t=rows.slice(1,-1).map(x=>x.fee),v=pin(G,t);assert(v===3,"isolated saturation rank DP");let changed=false,paidPair=false;for(let j=1;j<rows.length-1;j++)if(j!==i){let z=rows[j].id,old=H[0][z]+H[z].at(-1),newh=G[0][j]+G[j].at(-1);if(newh>old)changed=true}
 if(!changed){for(let j=1;j<rows.length-1;j++)for(let k=j+1;k<rows.length-1;k++)if(j!==i&&k!==i){let score=G[0][j]+G[j][k]+G[k].at(-1)-4-t[j-1]-t[k-1];if(score===3)paidPair=true}assert(paidPair,"paid pair when singleton unchanged");S.pairWitness++}else S.singletonRise++;S.insertions++}
function run(mode){let S={mode,banks:0,insertions:0,singletonRise:0,pairWitness:0,degenerate:0,maxK:0,attempts:0},ks=mode==="small"?[2,3,4]:[2,3,4,5,6,8,10,12];for(let k of ks){let{P,Q,tt,H,Z}=old(k);S.banks++;S.maxK=Math.max(S.maxK,k);for(let j=1;j<=k;j++)for(let d of [-3,-1,1,3])for(let mode=0;mode<6;mode++){let w=coordsForGap(P,Z,j,d,mode);if(w){S.attempts++;insert(Q,tt,H,w,S)}}
 // a still-outer isolate near z and a still-inner isolate near final pair
 for(let z of [[2n*Z[0]-1n,4n*Z[1],2n*Z[2]],[2n*Z[0]+1n,4n*Z[1],2n*Z[2]],[P[2*k-1][0]*4n,1n,P[2*k-1][2]*4n+1n],[P[2*k][0]*4n,1n,P[2*k][2]*4n+1n]]){S.attempts++;insert(Q,tt,H,z,S)}
 }return S}
if(typeof process!=="undefined")console.log(JSON.stringify(run(process.argv[2]||"default"),null,2));
