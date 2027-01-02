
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

function mixedConstruct(P,l,t1,t2,K){
 P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let N=K-1,U=[[0n,1n],l.map(x=>-x),t1,t2],r=U.map(u=>rank(P,u)),d=U.map(u=>U.map(v=>rank(P,u,v))),[_,a,b,c]=r;
 assert(r[0]===2&&d[0][1]===1&&d[0][2]===1&&d[0][3]===1&&d[2][3]===b-1&&c>=b&&r.every(x=>x<N));assert(a+b>=N+3);
 let vL=N-1-a,v1=N-1-b,v2=N-1-c,S=labelSplit(P,l,t1,b-2);assert(S.L<=a&&S.R<=b);
 let n=P.length,Z=Array.from({length:n},()=>Array(n).fill(-1)),Y=Z.map(x=>x.slice()),H=Array(n).fill(0),mark=H.slice(),H1=H.slice();
 for(let[i,j,t]of S.labels){Z[i][j]=t;Y[i][j]=+(t===1||cmpSlope(sub(P[j],P[i]),t2)>0);if(Y[i][j]===0)mark[i]=1;}
 for(let [i,j,t] of S.labels.slice().reverse()){if(Z[i][j]===1)H1[i]=Math.max(H1[i],H1[j]+1);if(Y[i][j]===1)H[i]=Math.max(H[i],H[j]+1)}
 assert(Math.max(...H.map((x,i)=>x+mark[i]))<=c,"effective second");assert(Math.max(...H1.map((x,i)=>x+mark[i]))<=b-1,"effective common");
 let L=sharp(2,vL),R1=sharp(2,v1),R2=Array.from({length:v2+1},(_,i)=>[BigInt(i),-BigInt(i*i)]),Pfull=L.concat(P,R1,R2),ends=[L.length,L.length+P.length,L.length+P.length+R1.length],group=i=>i<ends[0]?0:i<ends[1]?1:i<ends[2]?2:3;
 let M=weakMax(Pfull.length,(i,j,k)=>{let a0=group(i),b0=group(j),c0=group(k);
 if(a0===c0)return cross(sub(Pfull[j],Pfull[i]),sub(Pfull[k],Pfull[j]))>0n?1:-1;
 if(a0===0&&b0===1&&c0===1)return Z[j-ends[0]][k-ends[0]]===1?1:-1;
 if(a0===1&&b0===1&&c0===2)return Z[i-ends[0]][j-ends[0]]===0?1:-1;
 if(a0===1&&b0===1&&c0===3)return Y[i-ends[0]][j-ends[0]]===0?1:-1;
 if(a0===2&&b0===3&&c0===3)return 1;
 return -1;});
 assert(M.maxCup<=2&&M.maxWeakH<=K&&Pfull.length<=F2(N),"full mixed weak construct");return{K,N,r,d,n:P.length,full:Pfull.length,maxCup:M.maxCup,maxWeakH:M.maxWeakH,v:[vL,v1,v2]};
}
function richFamily(x,y,z,m){
 let M=BigInt(Math.max(x,y,z,m)+1),D=1000000000n*M*M;
 let stock=[[0n,0n]];
 for(let [n,xx,yy,num]of [[x,100,990,-4],[y,101,989,-16],[z,102,993,11]])for(let i=0;i<n;i++){let j=BigInt(i);stock.push([BigInt(xx)*D+8000n*M*j,BigInt(yy)*D+1000n*BigInt(num)*M*j-j*j]);}
 stock.push([110n*D,1003n*D],[111n*D,5018n*D/5n],[112n*D,1004n*D]);
 for(let i=0;i<m;i++){let j=BigInt(i);stock.push([113n*D+1000n*M*j,10043n*D/10n-3n*M*j-j*j]);}
 stock.push([200n*D,100n*D]);assert(gp(stock));return stock;
}
function richControls(max){
 let total=0,rich=0,first=null,last=null,smallest=999,all=0;
 for(let x=1;x<=max;x++)for(let y=1;y<=max;y++)for(let z=1;z<=max;z++)for(let m=1;m<=3;m++){
 let P=richFamily(x,y,z,m),K0=chi(P),l=[100n,-1n],t1=[1n,1n],t2=[1n,0n],r=[rank(P,l.map(q=>-q)),rank(P,t1),rank(P,t2)];assert(JSON.stringify(r)===JSON.stringify([x+y+1,z+3,z+5]),"family rank");assert(rank(P,[0n,1n])===2);all++;
 for(let K=Math.max(K0,...r.map(q=>q+2));K<=K0+4;K++){if(r[0]+r[1]<K+2)continue;let Q=mixedConstruct(P,l,t1,t2,K);total++;if(Q.v.every(q=>q>0))rich++;if(!first)first={x,y,z,m,K0,Q};last={x,y,z,m,K0,Q};smallest=Math.min(smallest,Q.N);}
 }
 return{all,total,rich,smallest,first,last};
}
function cap4(N,a,b,c,d,corrected){
 let r=[a,b,c],q=[1,d,b-1],best=1e9,pat=null;
 for(let mask=0;mask<8;mask++){
 let e=r.map((_,i)=>(mask>>i)&1),z=r.map((x,i)=>x-e[i]),lo=q.map((x,i)=>x-Math.floor((i===0?e[0]+e[1]:i===1?e[0]+e[2]:e[1]+e[2])/2));
 // pair intersections x=01 (left-high), y=02 (left-low), w=12
 for(let x=Math.max(0,lo[0]);x<=Math.min(z[0],z[1]);x++)for(let y=Math.max(0,lo[1]);y<=Math.min(z[0],z[2]);y++)for(let w=Math.max(0,lo[2]);w<=Math.min(z[1],z[2]);w++)for(let h=Math.max(0,x+y-z[0],x+w-z[1],y+w-z[2]);h<=Math.min(x,y,w);h++){
 let union=z[0]+z[1]+z[2]-x-y-w+h;if(union>N)continue;
 if(corrected&&d===1&&mask!==7&&h===0)continue;
 let pairs=C2(N)-z.reduce((t,x)=>t+C2(N-x),0)+C2(N-z[0]-z[1]+x)+C2(N-z[0]-z[2]+y)+C2(N-z[1]-z[2]+w)-C2(N-union);
 let single=mask===7?N:mask===3?z[2]:mask===5?z[1]:mask===6?z[0]:mask===1?w:mask===2?y:mask===4?x:h;
 let val=1+pairs+single;if(val<best){best=val;pat={e,z,x,y,w,h,pairs,single}}
 }
 }
 return{best,pat};
}

function abstractControl(max){
 let checked=0,d0=0,d1=0,high=0;
 for(let N=4;N<=max;N++)for(let a=2;a<N;a++)for(let b=2;b<N;b++)for(let c=b;c<N;c++)for(let d=0;d<=1;d++){
  if(a+b<=N+2){let Q=cap4(N,a,b,c,d,true),bound=(d?N+1:Math.min(N+1,c+a))+(a-1)*(b-2);assert(Q.best>=bound,"low support bound");checked++;if(d)d1++;else d0++;}
  else {let Q=cap4(N,a,b,c,d,false),bound=F2(N)-T(N-1-a)-T(N-1-b)-(N-c);assert(Q.best>=bound,"high union bound");high++;}
 }
 return{checked,d0,d1,high};
}
function actualAxis(max){
 let cases=0,first=null,last=null,counterBound=0;
 for(let x=1;x<=max;x++)for(let y=1;y<=max;y++)for(let z=1;z<=max;z++)for(let m=1;m<=4;m++){
  let P=richFamily(x,y,z,m),K0=chi(P),l=[100n,-1n],t1=[1n,1n],t2=[1n,0n],U=[[0n,1n],l.map(x=>-x),t1,t2],r=U.map(u=>rank(P,u)),d=U.map(u=>U.map(v=>rank(P,u,v))),[_,a,b,c]=r;
  let DD=d[1][3];assert(d[0].slice(1).every(x=>x===1)&&d[2][3]===b-1&&d[1][2]===1);
  for(let K=Math.max(K0,...r.map(q=>q+2),a+b-1);K<=Math.max(K0,...r.map(q=>q+2),a+b-1)+1;K++){let N=K-1;assert(a+b<=N+2);let W=ranksLR(P,l,t1);assert(W.RL===a&&W.RR===b);
   let A=W.a,B=W.b;assert(A.every(x=>x<=a-1)&&B.every((x,i)=>!i?x===b-1:x<=b-2));
   let Z=P.filter((_,i)=>A[i]===0||B[i]===0),I=P.map((_,i)=>A[i]&&B[i]?A[i]+","+B[i]:null).filter(x=>x!==null);assert(chi(Z)===Z.length&&new Set(I).size===I.length);
   let axes=DD?K:Math.min(K,c+a),bound=axes+(a-1)*(b-2);assert(Z.length<=axes&&P.length<=bound);
   let Q=cap4(N,a,b,c,DD,true);assert(P.length<=Q.best&&bound<=Q.best);cases++;if(!first)first={x,y,z,m,K0,K,r,d,P:P.length,bound,min:Q.best};last={x,y,z,m,K0,K,r,d,P:P.length,bound,min:Q.best};
  }
 }
 return{cases,first,last};
}
function structuralRandom(count){
 let stocks=0,tested=0,rPairs=0,lPairs=0,crossChecked=0;
 for(let z=0;z<count+24;z++){
  let P=z<count?randStock(4+rand(9)):richFamily(1+z%3,1+(z>>2)%3,1+(z>>1)%4,2+z%2).map(([x,y])=>z%2?[-x,y]:[x,y]),K=chi(P);if(rank(P,[0n,1n])!==2||K<4)continue;P.sort((a,b)=>a[0]<b[0]?-1:1);
  let C=getDirs(P),M=P.at(-1)[0]-P[0][0]+1n,N=K+1,L=[],R=[];stocks++;
  for(let u of C){let l=[M*u[0],M*u[1]-1n],r=[M*u[0],M*u[1]+1n],v=l.map(x=>-x);
   let a=rank(P,v),b=rank(P,r);if(a>=2&&a<N&&rank(P,v,[0n,1n])===1)L.push({u:v,t:l,r:a});if(b>=2&&b<N&&rank(P,r,[0n,1n])===1)R.push({u:r,t:r,r:b});}
  let leftPairs=[],rightPairs=[];
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let x=L[i],y=L[j],d=rank(P,x.u,y.u);if(d<Math.min(x.r,y.r)&&R.some(z=>cmpSlope(y.t,z.t)<0)){leftPairs.push([i,j]);lPairs++;}}
  for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let x=R[i],y=R[j],d=rank(P,x.u,y.u);if(d<Math.min(x.r,y.r)&&L.some(z=>cmpSlope(z.t,x.t)<0)){rightPairs.push([i,j]);rPairs++;}}
  let Lset=new Set(leftPairs.map(p=>p.join(","))),Rset=new Set(rightPairs.map(p=>p.join(",")));
  for(let [i,j]of leftPairs)for(let k=j+1;k<L.length;k++)if(R.some(z=>cmpSlope(L[k].t,z.t)<0))assert(!(Lset.has(i+","+k)&&Lset.has(j+","+k)),"left width");
  for(let [i,j]of rightPairs)for(let k=j+1;k<R.length;k++)if(L.some(z=>cmpSlope(z.t,R[i].t)<0))assert(!(Rset.has(i+","+k)&&Rset.has(j+","+k)),"right width");
  for(let[i,j]of leftPairs)for(let[k,q]of rightPairs){crossChecked++;assert(cmpSlope(L[j].t,R[k].t)>=0,"both width2");}
  if(L.length&&R.length)tested++;
 }
 return{stocks,tested,rPairs,lPairs,crossChecked};
}
function finalPacket(mode){return {mode,abstract:abstractControl(mode==="small"?10:18),high:richControls(mode==="small"?3:5),low:actualAxis(mode==="small"?3:5),structure:structuralRandom(mode==="small"?500:5000)}}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(finalPacket(process.argv[2]||"default")));
