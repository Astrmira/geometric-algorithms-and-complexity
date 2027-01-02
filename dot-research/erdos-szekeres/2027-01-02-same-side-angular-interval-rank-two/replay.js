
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

function sideTriple(P,U,K){
 P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let n=P.length,N=K-1,r=U.map(u=>rank(P,u)),d=U.map(u=>rank(P,u,[0n,1n])),D=U.map(u=>U.map(v=>rank(P,u,v)));
 assert(rank(P,[0n,1n])===2&&r.every(x=>x>=2&&x<N)&&d.every(x=>x===1)&&r[0]<=r[1]&&r[1]<=r[2]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)assert(cmpSlope(U[i],U[j])>0&&D[i][j]===r[i]-1);
 let v=r.map(x=>N-1-x),Q1=sharp(2,v[0]),Q2=Array.from({length:v[1]+1},(_,i)=>[BigInt(i),-BigInt(i*i)]),Q3=[[0n,0n]],S=P.concat(Q1,Q2,Q3),ends=[n,n+Q1.length,n+Q1.length+Q2.length],group=i=>i<ends[0]?0:i<ends[1]?1:i<ends[2]?2:3;
 let W=weakMax(S.length,(i,j,k)=>{let a=group(i),b=group(j),c=group(k);if(a===c)return cross(sub(S[j],S[i]),sub(S[k],S[j]))>0n?1:-1;
  if(a===0&&b===0)return cmpSlope(sub(S[j],S[i]),U[c-1])<0?1:-1;
  if(a===1&&b===2&&(c===2||c===3))return 1;
  return -1;});
 assert(W.maxCup<=2&&W.maxWeakH<=K&&S.length<=F2(N));let bound=F2(N)-T(v[0])-v[1]-2;assert(P.length<=bound);
 return{K,N,r,d,D,v,n,full:S.length,...W,bound};
}
const Base=[[-1082,-9326],[2122,2549],[2369,8062],[4661,555],[4967,11596],[5319,13289],[6790,-8583],[7903,9172],[8848,4561],[9506,5071]].map(p=>p.map(BigInt)),U0=[[9717344n,5425316n],[26653008n,-30159936n],[32946744n,-80027132n],[4023810n,-18452229n]];
function buildSide(m){
 let M=BigInt(m),D=1000000000000n*1471n*M*M;return Base.flatMap((p,i)=>i===6||i===8?Array.from({length:m},(_,j0)=>{let j=BigInt(j0);return [p[0]*D+1471n*M*j,p[1]*D-23343n*M*j-1471n*j*j];}):[p.map(z=>z*D)]);
}
function physicalSide(mode){
 let trials=0,random=0,first=null,last=null,rich=0;
 for(let m=1;m<=(mode==="small"?4:9);m++){let P=buildSide(m),K0=chi(P);for(let skip=0;skip<4;skip++){let U=U0.filter((_,i)=>i!==skip);for(let K=K0;K<=K0+1;K++){let Q=sideTriple(P,U,K);trials++;if(Q.v[0]>0&&Q.v[1]>0)rich++;if(!first)first={m,skip,Q};last={m,skip,Q};}}}
 for(let z=0;z<(mode==="small"?500:5000);z++){let P=randStock(6+rand(8)),K=chi(P);if(rank(P,[0n,1n])!==2||K<5||K>9)continue;let U=getDirs(P).filter(u=>rank(P,u,[0n,1n])===1&&rank(P,u)>=2&&rank(P,u)<K-1);
 for(let l=0;l<6&&U.length>=3;l++){let I=new Set();while(I.size<3)I.add(rand(U.length));let V=[...I].sort((a,b)=>b-a).map(i=>U[i]),r=V.map(u=>rank(P,u)),D=V.map(u=>V.map(v=>rank(P,u,v)));
 if(r[0]<=r[1]&&r[1]<=r[2]&&D[0][1]===r[0]-1&&D[0][2]===r[0]-1&&D[1][2]===r[1]-1){let Q=sideTriple(P,V,K);random++;if(Q.v[0]>0&&Q.v[1]>0)rich++;}}
 }
 return{trials,random,rich,first,last};
}
function pop(x){let k=0;while(x){x&=x-1;k++}return k}
function cover(C,S){return S.every(x=>(C&x)!==0);}
function intervalControl(N,S,e){
 let r=S.map(x=>pop(x)+e),M=S.length;assert(r.every(x=>x>=2&&x<N));
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)assert(r[i]<=r[j]&&pop(S[i]^S[j])<=r[j]-r[i]+2);
 for(let b=0;b<N;b++){let on=false,closed=false;for(let x of S){let y=!!(x>>b&1);if(y){assert(!closed,"interval");on=true;}else if(on)closed=true;}}
 let A=S[0],Z=S.at(-1),drop=A&~Z,J=S.findIndex(x=>(x&drop)!==drop);assert(pop(drop)<=1);let idx=J<0?[0]:J===M-1?[0,M-1]:[0,J,M-1],Q=idx.map(i=>S[i]),R=idx.slice(0,2).map(i=>S[i]);
 let full=0,reduced=0,two=0,max=F2(N);
 function ok(w,i0){let k=pop(w);return k===0||k===1&&e===1||cover(w,i0)}
 function tally(w){full+=+ok(w,S);reduced+=+ok(w,Q);two+=+ok(w,R);}tally(0);for(let i=0;i<N;i++){tally(1<<i);for(let j=i+1;j<N;j++)tally((1<<i)|(1<<j));}
 assert(full===reduced&&two-full<=1);if(J>=0){let bnd=F2(N)-T(N-1-r[0])-(N-r[J])-1;assert(full>=bnd);}
 return{full,reduced,loss:two-full,drop:!!drop,idx};
}
function intervalTests(mode){
 let cases=0,loss=0,drops=0,large=0,maxLen=0,mono=0,down=0,up=0;
 // build directly from first support, common core, one disappearing bit x;
 // at critical support add a pool of fresh bits, later lose at most one from that pool.
 for(let N=4;N<=(mode==="small"?10:14);N++)for(let e=0;e<=1;e++)for(let z=0;z<(mode==="small"?1000:3000);z++){
  let b=2+rand(N-2),w=b-e;if(w>=N-1)continue;let A=(1<<w)-1,x=1<<(w-1),core=A^x,pool=[];for(let i=w;i<N;i++)pool.push(1<<i);
  let S=[A],mask=A,used=0,L=1+rand(pool.length);
  // optional increasing earlier supports retaining x
  let pre=rand(Math.min(3,pool.length));for(let j=0;j<pre;j++){if(pop(mask)+e>=N-1||used>=pool.length)break;mask|=pool[used++];S.push(mask)}
  if(rand(5)===0&&S.length>=2){let Q=intervalControl(N,S,e),M=monoControl(N,S,1,1+rand(S.length-1));if(M){mono++;up++;}cases++;maxLen=Math.max(maxLen,S.length);continue;}
  if(used>=pool.length)continue;
  // first drop x, add a fresh coordinate to maintain support size, maybe add more
  mask=(mask^x)|pool[used++];S.push(mask);let prev=mask;
  let lost=0;for(let j=0;j<L;j++){
   if(!lost&&rand(3)===0&&used<pool.length){let choices=[];for(let k=w;k<N;k++)if(mask>>k&1&&!(A>>k&1))choices.push(1<<k);
    // can lose a bit only if it wasn't in any pre-drop support (otherwise first-pre cap may restrict).
    choices=choices.filter(t=>S.slice(0,S.findIndex(x=>!(x&(1<<(w-1))))).every(q=>!(q&t)));
    if(choices.length){let t=choices[rand(choices.length)];mask=(mask^t)|pool[used++];lost=t;S.push(mask);continue;}}
   if(used>=pool.length||pop(mask)+e>=N-1)break;mask|=pool[used++];S.push(mask);
  }
  if(S.length<2||S.some(x=>pop(x)+e>=N))continue;
  // keep only sequences meeting all support caps
  let good=S.every((x,i)=>S.every((y,j)=>i<=j?pop(x)<=pop(y)&&pop(x^y)<=pop(y)-pop(x)+2:true));if(!good)continue;
  let Q=intervalControl(N,S,e);let M=monoControl(N,S,rand(2),1+rand(S.length-1));if(M){mono++;if(M.order)up++;else down++;}cases++;if(Q.loss)loss++;if(Q.drop)drops++;if(S.length>=4)large++;maxLen=Math.max(maxLen,S.length);
 }
 for(let N=5;N<=(mode==="small"?10:14);N++)for(let z=0;z<(mode==="small"?500:2000);z++){
 let w=1+rand(N-3),mask=(1<<w)-1,S=[mask],used=w;
 let pre=rand(Math.min(3,N-w-2));for(let i=0;i<pre&&used<N-2;i++){mask|=1<<used++;S.push(mask);}
 let cut=S.length;if(used>=N-1)continue;
 let fresh=1<<used++;mask|=fresh;S.push(mask);if(used<N&&rand(2)){mask=(mask^fresh)|(1<<used++);S.push(mask);}
 while(used<N-1&&rand(2)){mask|=1<<used++;S.push(mask);}
 let Q=monoControl(N,S,1,cut);if(Q){mono++;up++;}
 }
 return{cases,loss,drops,large,maxLen,mono,down,up};
}

function monoControl(N,S,order,cut){
 let e=S.map((_,i)=>order?(i<cut?1:0):(i<cut?0:1)),r=S.map((x,i)=>pop(x)+e[i]),M=S.length;
 if(r.some(x=>x<2||x>=N)||!S.every((x,i)=>S.every((y,j)=>i<=j?r[i]<=r[j]&&pop(x^y)<=r[j]-r[i]+2:true)))return null;
 let A=S[0],drop=A&~S.at(-1),J=S.findIndex(x=>(x&drop)!==drop),idx;
 if(order){assert(S.every(x=>(x&A)===A));idx=[0,cut,M-1];}
 else idx=J<0?[0]:J===M-1?[0,J]:[0,J,M-1];
 idx=[...new Set(idx)];
 let all=S.map((_,i)=>i),full=0,sub=0,two=0;
 function ok(w,I){return I.every(i=>!w||pop(w)===1&&e[i]===1||!!(w&S[i]));}
 function tally(w){full+=+ok(w,all);sub+=+ok(w,idx);two+=+ok(w,idx.slice(0,2));}
 tally(0);for(let i=0;i<N;i++){tally(1<<i);for(let j=i+1;j<N;j++)tally((1<<i)|(1<<j));}
 assert(full===sub,"monotone parity reduction");
 if(order){let bnd=F2(N)-T(N-1-r[0])-(N-r[cut])-(cut<M-1?1:0);assert(full>=bnd,"minor->full");}
 else {assert(two-full<=1,"full->minor");if(J>=0)assert(full>=F2(N)-T(N-1-r[0])-(N-r[J])-1);}
 return{order,idx,full};
}

function finalPacket(mode){return{mode,actual:physicalSide(mode),support:intervalTests(mode)}}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(finalPacket(process.argv[2]||"default")));
