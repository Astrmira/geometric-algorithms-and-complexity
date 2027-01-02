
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

function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function centers(K){let C=[];for(let s=0;s<K;s++)C.push(((1<<K)-1)^((1<<s)-1));return C.concat(C.map(x=>((1<<K)-1)^x))} 
function rays(K){let U=[];for(let s=0;s<K;s++)U.push([BigInt(K-2*s),1n]);return U.concat(U.map(u=>u.map(x=>-x)))}
function buildWords(W,C,U,K){
 let X=W.map(w=>Array.from({length:K},(_,i)=>(pc(w^C[i])+i-K)/2)),T=[];for(let s=0;s<K;s++){let lo=Math.min(...X.map(x=>x[s])),hi=Math.max(...X.map(x=>x[s])),m=hi-lo;for(let k=1;k<=m;k++)T.push({s,j:lo+k,v:U[s].map((u,t)=>BigInt(m+1-k)*u+BigInt(k)*U[s+1][t])});}
 for(let i=T.length-1;i>0;i--){let j=rand(i+1);[T[i],T[j]]=[T[j],T[i]];}let H=T.flatMap(t=>t.v).concat(U.flat()).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=10n*H*H;
 let p=1n;for(let t of T){t.w=t.v.map(x=>p*x);p*=B;}
 let P=X.map(x=>{let p=[0n,0n];for(let t of T)if(x[t.s]>=t.j)p=p.map((q,j)=>q+t.w[j]);return p;});assert(P.length===W.length&&gp(P),"band construction GP");return P;
}
function safeChi(P){let a=0n;for(;;){let Q=P.map(([x,y])=>[x+a*y,y]);if(new Set(Q.map(p=>String(p[0]))).size===Q.length)return chi(Q);a++;}}
function getDirs2(P){let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push(sub(P[j],P[i]));E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);let C=[[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)C.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);C.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);return C;}

function analyze(P,l,h,A,a,b,K){
 let n=P.length,E=[],L=Array(n).fill(0),R=L.slice(),maskL=L.slice(),maskR=L.slice();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=sub(P[j],P[i]),t=cmpSlope(u,l)<0?0:cmpSlope(u,h)>0?2:1;E.push({i,j,u,t});if(t===2)maskL[j]=1;if(t===0)maskR[i]=1;}
 E.sort((x,y)=>cmpSlope(x.u,y.u));for(let{i,j,t}of E)if(t>0)R[i]=Math.max(R[i],R[j]+1);for(let{i,j,t}of E.slice().reverse())if(t<2)L[j]=Math.max(L[j],L[i]+1);
 assert(Math.max(...L.map((x,i)=>x+maskL[i]))<=a&&Math.max(...R.map((x,i)=>x+maskR[i]))<=b,"direction ranks");
 let Z=[],C=[],X=[],M=new Map();for(let i=0;i<n;i++){if((L[i]<=1&&R[i]<=1)||L[i]===a||R[i]===b){Z.push(i);if(L[i]<=1&&R[i]<=1)C.push(i);else X.push(i)}else{let key=Math.max(1,L[i])+","+Math.max(1,R[i]);M.set(key,1+(M.get(key)||0));}}
 let max=0,outer=0;for(let[k,v]of M){let[i,j]=k.split(",").map(Number);if(i===1||j===1){assert(v<=A,"side");outer=Math.max(outer,v)}else{assert(v<=C2(A),"interior");max=Math.max(max,v)}}
 let ss=Array.from({length:a-2},(_,i)=>M.get((i+2)+",1")||0),tt=Array.from({length:b-2},(_,i)=>M.get("1,"+(i+2))||0),s=ss.at(-1),t=tt.at(-1),def=Z.length+Math.min(s,t)-(C2(A)+A+1),allStripDef=Z.length+Math.min(...ss,...tt)-(C2(A)+A+1);let Q=Z.map(i=>P[i]);let res={s,t,ss,tt,def,allStripDef,n,z:Z.length,c:C.length,x:X.length,zcup:rank(Q,[0n,1n]),zcap:rank(Q,[0n,-1n]),zchi:chi(Q),xcup:X.length?rank(X.map(i=>P[i]),[0n,1n]):0,xcap:X.length?rank(X.map(i=>P[i]),[0n,-1n]):0,vertex:Z.map(i=>[i,L[i],R[i]]),max,outer};return res;
}
function canonical(A,a,b){
 let K=A+a+b-4,C=centers(K),U=rays(K),s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],W=[];
 for(let w=0;w<1<<K;w++)if(pc(w)%2===0&&I.every((j,i)=>pc(w^C[j])<=R[i]))W.push(w);
 assert(W.length===C2(A)*(a-2)*(b-2)+A*(a+b-4)+C2(A)+1,"canonical");
 let P=buildWords(W,C,U,K);assert(safeChi(P)<=K);let r=I.map(i=>rank(P,U[i])),d=I.map(i=>I.map(j=>rank(P,U[i],U[j])));assert(r.every((x,i)=>x<=R[i])&&d[0][1]<=1&&d[0][2]<=1&&d[1][2]<=2);let u0=U[s0],Q=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 return {A,a,b,K,points:P.map(p=>p.map(String)),center:s0,dirs:I,...analyze(Q,uR,uL.map(x=>-x),A,a,b,K)};
}
function randomResearch(T){
 let bad=[],counts={},best=null,cases=0;for(let z=0;z<T;z++){let P=randStock(5+rand(16)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P);if(A<3)continue;let U=getDirs2(P),L=U.filter(u=>rank(P,u,[0n,1n])<=1),H=U.filter(u=>rank(P,u.map(x=>-x),[0n,1n])<=1);if(!L.length||!H.length)continue;
 for(let i=0;i<10;i++){let l=L[rand(L.length)],h=H[rand(H.length)];if(cmpSlope(l,h)>=0)continue;let v=h.map(x=>-x),a=rank(P,v),b=rank(P,l);if(rank(P,l,v)>2||a<3||b<3||a+b+A-4<K0)continue;
 let Q=analyze(P,l,h,A,a,b,a+b+A-4);cases++;
 if(Q.z>C2(A)+1||Q.zchi>A+2||Q.zcap>2){let key=[Q.z>C2(A)+1,Q.zchi>A+2,Q.zcap>2].join(",");counts[key]=(counts[key]||0)+1;if(!bad.find(e=>e.key===key))bad.push({key,A,a,b,K0,...Q,P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String)})}
 if(!best||Q.z-C2(A)>best.delta)best={delta:Q.z-C2(A),A,a,b,K0,...Q,P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String)};
 }
 }
 return {cases,counts,bad,best}
}

function structured(A,a,b){
 let l=[1n,1n],h=[1n,2n],P=Array.from({length:a},(_,i)=>[BigInt(i),-BigInt(i*i)]),Q=sloped(sharp(A-1,2),l,h);if(rank(Q,[0n,1n])!==A-1)Q=sloped(sharp(2,A-1),l,h);assert(rank(Q,[0n,1n])===A-1&&rank(Q,[0n,-1n])===2);let D=100n*(Q.flat().map(x=>x<0n?-x:x).concat([BigInt(a*a)]).reduce((a,b)=>a>b?a:b)+1n);Q=Q.map(([x,y])=>[x+D,y-D*BigInt(100*(a+1))]);P=P.concat(Q);let K=A+a+b-4;
 assert(gp(P)&&safeChi(P)<=K&&rank(P,[0n,1n])<=A&&rank(P,h.map(x=>-x))<=a&&rank(P,l)<=b&&rank(P,l,[0n,1n])<=1&&rank(P,h.map(x=>-x),[0n,1n])<=1&&rank(P,l,h.map(x=>-x))<=2);
 let v=analyze(P,l,h,A,a,b,K);assert(v.x===C2(A+1)&&v.c===2&&v.z===C2(A)+A+2&&v.tt.every(x=>x===0)&&v.allStripDef===1);return{A,a,b,K,chi:safeChi(P),...v,points:P.map(p=>p.map(String))}
}
function packet(mode){
 let bad=[],cases=0;outer:for(let A=3;A<=4;A++)for(let a=3;a<=4;a++)for(let b=3;b<=4;b++){for(let z=0;z<50;z++){let q=canonical(A,a,b);cases++;if(q.def>0){bad.push(q);if(bad.length===2)break outer;}}}assert(bad.length>=2);
 let banks=0,largest=0,examples=[];for(let A=3;A<=(mode==="small"?4:8);A++)for(let a=3;a<=(mode==="small"?4:8);a++)for(let b=4;b<=(mode==="small"?4:6);b++){let q=structured(A,a,b);banks++;largest=Math.max(largest,q.n);if(A===a&&b===4&&A<=4)examples.push(q);}
 return{mode,cases,bad:bad.slice(0,2),banks,largest,examples}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
