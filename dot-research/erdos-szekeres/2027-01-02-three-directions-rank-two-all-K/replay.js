
let seed=0x5acfe31;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
function rank(P,U,V=null){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),x=cross(e,U),y=dot(e,U);if(x===0n)return -1;let a=i,b=j;if(x<0n){x=-x;y=-y;[a,b]=[b,a];e=e.map(z=>-z)}if(V&&cross(e,V)<=0n)continue;E.push([a,b,y,x])}
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});let d=Array(n).fill(0);for(let[i,j]of E)d[j]=Math.max(d[j],d[i]+1);return Math.max(...d)
}
function chi(P){let n=P.length;if(n<=1)return n;P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]);if(e[0]===0n)return -1;E.push([i,j,e[1],e[0]])}E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:0});
 let out=(R)=>{let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let[i,j]of R)for(let k=0;k<=i;k++)if(d[k][i]>=0)d[k][j]=Math.max(d[k][j],d[k][i]+1);return d};let A=out(E),B=out(E.slice().reverse());let best=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)best=Math.max(best,A[i][j]+B[i][j]);return best
}
function randStock(n){
 for(;;){let P=Array.from({length:n},()=>[BigInt(rand(10000)),BigInt(rand(10000))]);let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(P[i][0]===P[j][0])ok=false;for(let k=j+1;k<n;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)ok=false}if(ok)return P;}
}

function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)return false;return true}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function ball(n,a){let z=0n;for(let i=0;i<=Math.min(n,a);i++)z+=choose(n,i);return z}
function lowjoin(L,R){
 let dy=L.at(-1)[1]-R[0][1]+1n;R=R.map(([x,y])=>[x,y+dy]);let Y=R.at(-1)[1]-L[0][1],W=(L.at(-1)[0]-L[0][0])>(R.at(-1)[0]-R[0][0])?L.at(-1)[0]-L[0][0]:R.at(-1)[0]-R[0][0];
 let dx=L.at(-1)[0]-R[0][0]+(Y+1n)*(W+1n)+1n;return L.concat(R.map(([x,y])=>[x+dx,y]))
}
function sharp(a,b){if(!a||!b)return [[0n,0n]];return lowjoin(sharp(a,b-1),sharp(a-1,b))}
function cmpSlope(a,b){let z=a[1]*b[0]-b[1]*a[0];return z<0n?-1:z>0n?1:0}
function sloped(Q,lo,hi){
 assert(cmpSlope(lo,hi)<0);let den=2n*lo[0]*hi[0],num=lo[1]*hi[0]+hi[1]*lo[0],span=Q.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*den*span*lo[0]*hi[0];return Q.map(([x,y])=>[M*x,(M/den)*num*x+y]);
}

function ranksLR(P,l,r){
 P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let n=P.length,a=Array(n).fill(0),b=a.slice(),h=a.slice(),g=a.slice(),E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=sub(P[j],P[i]),t=cmpSlope(u,l)<0?0:cmpSlope(u,r)>0?2:1;E.push([i,j,t]);if(t===0)a[j]=Math.max(a[j],a[i]+1);if(t!==0)h[j]=1;if(t!==2)g[i]=1;}
 for(let [i,j,t] of E.slice().reverse())if(t===2)b[i]=Math.max(b[i],b[j]+1);
 let RL=Math.max(...a.map((x,i)=>x+h[i])),RR=Math.max(...b.map((x,i)=>x+g[i]));
 return{P,a,b,h,g,E,RL,RR};
}

const C2=x=>x*(x-1)/2,F2=N=>1+N+C2(N),T=v=>C2(v+2);
function minCube(N,r,d) {
 let caps=[Math.min(N,r[0]+r[1]-2*d[0]),Math.min(N,r[0]+r[2]-2*d[1]),Math.min(N,r[1]+r[2]-2*d[2])],best=1e12,pat=null;
 let bit=[[0,0],[0,1],[1,0],[1,1]];
 for(let z0=0;z0<=N;z0++)for(let z1=0;z1<=N-z0;z1++)for(let z2=0;z2<=N-z0-z1;z2++){
  let z3=N-z0-z1-z2,w=[z0,z1,z2,z3],s=z2+z3,t=z1+z3;
  if(s>caps[0]||t>caps[1]||z1+z2>caps[2])continue;
  let cnt=+(s<=r[1]&&t<=r[2]);
  if(r[0]>=1)for(let j=0;j<4;j++){if(s+1-2*bit[j][0]<=r[1]&&t+1-2*bit[j][1]<=r[2])cnt+=w[j];}
  if(r[0]>=2)for(let j=0;j<4;j++)for(let k=j;k<4;k++){
   if(s+2-2*(bit[j][0]+bit[k][0])<=r[1]&&t+2-2*(bit[j][1]+bit[k][1])<=r[2])cnt+=j===k?C2(w[j]):w[j]*w[k];
  }
  if(cnt<best){best=cnt;pat=w;}
 }
 return{best,pat,caps}
}
function labelSplit(P,l,r,T0){
 let n=P.length,{E}=ranksLR(P,l,r),A=Array(n).fill(0),H0=A.slice(),B=A.slice(),L0=A.slice();
 for(let[i,j,t]of E){if(t===2){H0[j]=Math.max(H0[j],H0[i]+1);A[j]=Math.max(A[j],H0[j])}else if(t===1)A[j]=Math.max(A[j],A[i]+1)}
 for(let[i,j,t]of E.slice().reverse()){if(t===0){L0[i]=Math.max(L0[i],L0[j]+1);B[i]=Math.max(B[i],L0[i])}else if(t===1)B[i]=Math.max(B[i],B[j]+1);}
 assert(A.every((a,i)=>a+B[i]<=chi(P)-1),"cap concatenate");
 let labels=E.map(([i,j,t])=>[i,j,t===2||t===1&&A[j]<=T0?1:0]),h=Array(n).fill(0),b=h.slice(),f=h.slice(),g=h.slice();
 for(let[i,j,t]of labels){if(t===0){b[j]=Math.max(b[j],b[i]+1);f[i]=1}else g[j]=1}
 for(let[i,j,t]of labels.slice().reverse())if(t===1)h[i]=Math.max(h[i],h[j]+1);
 let R=Math.max(...h.map((x,i)=>x+f[i])),L=Math.max(...b.map((x,i)=>x+g[i]));
 let m=Array.from({length:n},()=>Array(n).fill(-1));for(let[i,j,t]of labels)m[i][j]=t;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let c=cross(sub(P[j],P[i]),sub(P[k],P[j]));if(c>0n)assert(m[i][j]===0&&m[j][k]===1);else assert(m[i][j]>=m[j][k]);}
 return{R,L,A,B,labels}
}
function weakMax(n,sign){
 let U=Array.from({length:n},()=>Array(n).fill(0)),C=U.map(r=>r.slice()),mxU=0,mxH=1;
 let signArray=new Int8Array(n*n*n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)signArray[(i*n+j)*n+k]=sign(i,j,k);
 function dp(start,kind,out){let D=Array.from({length:n},()=>Array(n).fill(-999));for(let j=start+1;j<n;j++){D[start][j]=1;out[start][j]=1;}
 for(let j=start+1;j<n;j++)for(let i=start;i<j;i++)if(D[i][j]>=1)for(let k=j+1;k<n;k++)if(signArray[(i*n+j)*n+k]===kind){let z=D[i][j]+1;if(z>D[j][k])D[j][k]=z;if(z>out[start][k])out[start][k]=z}
 }
 for(let i=0;i<n;i++){dp(i,1,U);dp(i,-1,C)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){mxU=Math.max(mxU,U[i][j]);mxH=Math.max(mxH,U[i][j]+C[i][j])}
 return{maxCup:mxU,maxWeakH:mxH};
}
function abstractMax(P,labels,vL,vR){
 let A=sharp(2,vL),B=sharp(2,vR),Q=A.concat(P,B),n=Q.length,L=A.length,R=L+P.length,Z=Array.from({length:P.length},()=>Array(P.length).fill(-1));for(let[i,j,t]of labels)Z[i][j]=t;
 let group=i=>i<L?0:i<R?1:2;
 let dim=weakMax(n,(i,j,k)=>{let a=group(i),b=group(j),c=group(k);
  if(a===c)return cross(sub(Q[j],Q[i]),sub(Q[k],Q[j]))>0n?1:-1;
  if(a===b&&a===1)return Z[i-L][j-L]===0?1:-1;
  if(b===c&&b===1)return Z[j-L][k-L]===1?1:-1;
  return -1;
 });
 return{n,...dim}
}
function physicalComplete(P,l,r,vL,vR){
 // positive x vectors l,r; actual far centers -l,0,r; middle secant s_c
 let c=[l[0]+r[0],l[1]+r[1]],lo=[c[0],c[1]-c[0]],hi=[c[0],c[1]+c[0]];
 let A=sloped(sharp(2,vL),c,hi),B=sloped(sharp(2,vR),lo,c),G=[A,P,B],C=[l.map(z=>-z),[0n,0n],r];
 let H=G.flat(2).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,J=C.flat().map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,M=100n*H*H*J,Q;
 do{M++;Q=G.flatMap((Q,i)=>Q.map(([x,y])=>[x+M*C[i][0],y+M*C[i][1]]));}while(!gp(Q));
 Q.sort((a,b)=>a[0]<b[0]?-1:1);assert(Q.every((q,i)=>!i||q[0]>Q[i-1][0]),"all x distinct");
 let z=weakMax(Q.length,(i,j,k)=>cross(sub(Q[j],Q[i]),sub(Q[k],Q[j]))>0n?1:-1);
 assert(z.maxWeakH===chi(Q));return{n:Q.length,...z};
}
function axisCheck(P,l,r,RL,RR,stats){
 let F=ranksLR(P,l,r);assert(F.RL===RL&&F.RR===RR,"directional decomposition");let Z=F.a.map((x,i)=>x===0||F.b[i]===0?i:-1).filter(i=>i>=0);
 let ex=F.a.map((x,i)=>x===RL||F.b[i]===RR?i:-1).filter(i=>i>=0);assert(ex.length<=1,"cup bottom");if(ex.length){if(!Z.includes(ex[0]))Z.push(ex[0]);stats.exceptional++;}
 let S=new Set();for(let i=0;i<P.length;i++)if(!Z.includes(i)){let a=F.a[i],b=F.b[i];assert(a>=1&&a<RL&&b>=1&&b<RR);let k=a+","+b;assert(!S.has(k));S.add(k);}
 let Q=Z.map(i=>F.P[i]);assert(chi(Q)===Q.length,"actual convex axes");stats.axes+=Z.length;stats.interiors+=S.size;
 return P.length<=chi(P)+(RL-1)*(RR-1);
}
function middle(P,l,r,K,stats){
 P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let U=[[0n,1n],l.map(z=>-z),r],ranks=U.map(u=>rank(P,u)),d=[rank(P,U[0],U[1]),rank(P,U[0],U[2]),rank(P,U[1],U[2])],N=K-1;
 if(ranks[0]!==2||ranks.some(x=>x<2||x>N)||ranks[1]===N||ranks[2]===N||d[0]!==1||d[1]!==1)return null;
 let [_,RL,RR]=ranks,vL=N-1-RL,vR=N-1-RR,dd=Math.max(0,N+2-RL-RR);assert(d[2]===0||d[2]===1);
 let exact=minCube(N,ranks,d),want=F2(N)-T(vL)-T(vR)+C2(d[2]===1?dd:Math.max(0,N+1-RL-RR));assert(exact.best===want,"Hamming exact");
 assert(axisCheck(P,l,r,RL,RR,stats),"axes bound");let type,data;
 if(d[2]===0){if(RL+RR<K){type="nogap-low";assert(want===RL*RR+1);let F=ranksLR(P,l,r),Q=new Set(F.a.map((x,i)=>x+","+F.b[i]));assert(Q.size===P.length&&P.length<=RL*RR+1);}else{type="nogap-physical";data=physicalComplete(P,l,r,vL,vR);assert(data.maxCup<=2&&data.maxWeakH<=K&&data.n<=F2(N),"physical");}
 }else if(RL+RR<=N+2){type="axes";assert(want===K+(RL-1)*(RR-1));if(RL+RR===N+2)stats.boundary++;}
 else{type="abstract";let S=labelSplit(P,l,r,RR-1);assert(S.L<=RL&&S.R<=RR);data=abstractMax(P,S.labels,vL,vR);assert(data.maxCup<=2&&data.maxWeakH<=K&&data.n<=F2(N),"abstract");}
 assert(P.length<=want,"geometric bound");
 return{type,K,ranks,d,exact,want,data:data??null};
}

function sameZero(P,u1,u2,K){
 let U=[[0n,1n],u1,u2],r=U.map(u=>rank(P,u)),d=[rank(P,U[0],U[1]),rank(P,U[0],U[2]),rank(P,U[1],U[2])],N=K-1;
 if(r[0]!==2||r.some(x=>x<2||x>N)||r[1]>=N||r[2]>=N||d[0]!==1||d[1]!==0||r[2]<r[1]||d[2]!==r[1]-1)return null;
 let v1=N-1-r[1],v2=N-1-r[2],C=F2(N)-T(v1)-1-v2*r[1],Z=minCube(N,r,d);
 assert(Z.best===C&&P.length<=C,"same-side d2=0");
 assert(C===r[1]*(2*r[2]+3-r[1])/2&&chi(P)<=r[2]+2,"tightened K");
 return{K,r,d,C,Z};
}
function getDirs(P){
 let E=[];P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push(sub(P[j],P[i]));E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);
 let C=[[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)C.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);C.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);
 return C;
}
function encode(P,l,r,Q){return{P:P.map(x=>x.map(String)),l:l.map(String),r:r.map(String),Q}}
function packet(mode){
 let s={stocks:0,cases:0,axes:0,interiors:0,exceptional:0,boundary:0,types:{},origK:0,looseK:0,allSameZero:0,sameZeroLoose:0,wideAbstract:0,examples:{}};
 let n=mode==="small"?3000:30000;
 for(let z=0;z<n;z++){
  let P=randStock(4+rand(12)),K0=chi(P),a=rank(P,[0n,1n]);if(a!==2||K0<4||K0>12)continue;P.sort((a,b)=>a[0]<b[0]?-1:1);s.stocks++;
  let C=getDirs(P),L=[],R=[],Z=[];for(let u of C){if(rank(P,u.map(x=>-x),[0n,1n])===1)L.push(u);let d=rank(P,u,[0n,1n]);if(d===1)R.push(u);if(d===0)Z.push(u)}
  if(R.length&&Z.length)for(let q=0;q<2;q++){let u1=R[rand(R.length)],u2=Z[rand(Z.length)];for(let K=K0;K<=K0+2;K++){let Q=sameZero(P,u1,u2,K);if(Q){s.allSameZero++;if(K>K0)s.sameZeroLoose++;if(!s.examples.sameZero||K>K0&&Q.r[1]<Q.r[2])s.examples.sameZero=encode(P,u2,u1,Q);}}}
  if(!L.length||!R.length)continue;
  for(let q=0;q<7;q++){let l=L[rand(L.length)],r=R[rand(R.length)];
   if(q>=5){let J=L.filter(u=>R.includes(u));if(!J.length)continue;l=J[rand(J.length)];let M=1n+P.at(-1)[0]-P[0][0];r=[l[0]*M,l[1]*M+1n];}
   if(cmpSlope(l,r)>=0)continue;
   for(let K=K0;K<=K0+2;K++){let Q=middle(P,l,r,K,s);if(!Q)continue;s.cases++;s.types[Q.type]=(s.types[Q.type]||0)+1;if(K===K0)s.origK++;else s.looseK++;
    if(Q.type==="abstract"&&Q.ranks[1]<K-2&&Q.ranks[2]<K-2){s.wideAbstract++;if(!s.examples.wideAbstract)s.examples.wideAbstract=encode(P,l,r,Q);}
    if(!s.examples[Q.type])s.examples[Q.type]=encode(P,l,r,Q);
   }
  }
 }
 return{mode,...s};
}

function highFamily(m,n) {
 let A=Array.from({length:m},(_,i)=>[BigInt(i),-10n*BigInt(i)-BigInt(i*i)]),B=Array.from({length:n},(_,i)=>[BigInt(i+m+1),1000n*BigInt(m+n)+10n*BigInt(i)-BigInt(i*i)]);
 // ensure all B slopes > 1 by using larger linear coefficient
 B=Array.from({length:n},(_,i)=>[BigInt(i+m+1),1000n*BigInt(m+n)**2n+100n*BigInt(n*i)-BigInt(i*i)]);
 let Q=A.concat(B),M=100n*BigInt(m+n)**3n*1000n,shift=M*10n;Q=Q.map(([x,y])=>[x,y-shift]);
 let R=100n*M,Q0;
 do{R++;Q0=[[-R,0n],...Q,[R,0n]];}while(!gp(Q0));
 return{P:Q0,l:[100n,-1n],r:[100n,1n]};
}
function runFam(mode){
 let z=[],stats={axes:0,interiors:0,exceptional:0,boundary:0},rich=0;
 for(let m=3;m<=(mode==="small"?8:16);m++)for(let n=3;n<=(mode==="small"?8:16);n++){let{P,l,r}=highFamily(m,n),K0=chi(P),U=[[0n,1n],l.map(x=>-x),r],ranks=U.map(u=>rank(P,u)),d=[rank(P,U[0],U[1]),rank(P,U[0],U[2]),rank(P,U[1],U[2])];
 if(d[0]!==1||d[1]!==1||d[2]!==1||ranks[0]!==2)throw Error(JSON.stringify({m,n,K0,ranks,d}));
 let K=Math.max(K0,ranks[1]+2,ranks[2]+2);if(ranks[1]+ranks[2]<=K+1)continue;
 for(let k=K;k<=K+1;k++){if(ranks[1]+ranks[2]<=k+1)continue;let Q=middle(P,l,r,k,stats);if(Q.type==="abstract"&&Q.ranks[1]<k-2&&Q.ranks[2]<k-2)rich++;z.push({m,n,K0,ranks,d,K:k,Q});}
 }
 return {count:z.length,rich,stats,first:z[0],last:z.at(-1)};
}

function formulaControl(mode){
 let checked=0,same=0,N0=mode==="small"?10:20;
 for(let N=3;N<=N0;N++)for(let a=2;a<N;a++)for(let b=2;b<N;b++){
  let v=N-1-a,w=N-1-b;
  for(let d=0;d<=1;d++){let z=minCube(N,[2,a,b],[1,1,d]),B=F2(N)-T(v)-T(w)+C2(Math.max(0,N+1+d-a-b));assert(z.best===B,"matrix closed form");checked++;}
  if(a<=b){let z=minCube(N,[2,a,b],[1,0,a-1]),B=F2(N)-T(v)-1-w*a;assert(z.best===B,"same-zero formula");same++;}
 }
 // Rank-one anchor with all other common ranks either zero (reverse all old edges) or one.
 let convex=0;for(let n=2;n<=N0;n++)for(let N=n-1;N<=N0;N++){
  let z=minCube(N,[1,n-1,n-1],[0,0,n-1]);assert(z.best===n);convex++;
 }
 return{checked,same,convex};
}
function finalPacket(mode){return{mode,random:packet(mode),family:runFam(mode),formula:formulaControl(mode)};}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(finalPacket(process.argv[2]||"default")));
