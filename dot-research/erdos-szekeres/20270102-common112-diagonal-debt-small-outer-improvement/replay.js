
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



function split(P,l,h){
 let n=P.length,U=Array.from({length:n},()=>Array(n).fill(false)),V=U.map(r=>r.slice()),R=U.map(r=>r.slice()),T=Array.from({length:n},()=>Array(n).fill(-1)),E=[],alpha=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;T[i][j]=t;E.push({i,j,e,t});if(t===0)U[i][j]=true}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(T[i][j]===1)for(let k=j+1;k<n;k++)if(T[j][k]===1&&cross(sub(P[j],P[i]),sub(P[k],P[j]))<0n)U[j][k]=true;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){V[i][j]=U[i][j];for(let g=0;g<i;g++)if(U[g][j]&&cross(sub(P[i],P[g]),sub(P[j],P[i]))<0n)V[i][j]=true;}
 for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++){R[i][j]=V[i][j];for(let g=i+1;g<j;g++)if(V[i][g]&&R[g][j])R[i][j]=true;}
 E.sort((a,b)=>cmpSlope(a.e,b.e)).reverse();for(let{i,j,t}of E)if(t<2)alpha[j]=Math.max(alpha[j],alpha[i]+1);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(R[i][j])assert(T[i][j]!==2&&(T[i][j]!==1||alpha[j]>=2));for(let k=j+1;k<n;k++){assert((!R[i][j]||!R[j][k]||R[i][k])&&(!R[i][k]||R[i][j]||R[j][k]));if(T[i][j]===1&&T[j][k]===1&&cross(sub(P[j],P[i]),sub(P[k],P[j]))<0n)assert(!R[i][j]&&R[j][k]);}}
 return {R,T,U,V,alpha};
}
function dual(P,l,h){
 let n=P.length,Q=P.slice().reverse().map(([x,y])=>[-x,y]),g=split(P,l,h),d=split(Q,[h[0],-h[1]],[l[0],-l[1]]),bad=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g.T[i][j]===1&&g.R[i][j]&&d.R[n-1-j][n-1-i])bad.push([i,j]);return{ok:!bad.length,bad}
}

function labels(P,l,h,A,a,b){
 let n=P.length,g=split(P,l,h),Q=P.slice().reverse().map(([x,y])=>[-x,y]),d=split(Q,[h[0],-h[1]],[l[0],-l[1]]),alpha=g.alpha,beta=d.alpha.slice().reverse(),hi=Array.from({length:n},()=>Array(n).fill(false)),lo=hi.map(r=>r.slice()),dead=[];
 for(let p=0;p<n;p++)if(alpha[p]===0&&beta[p]===0)dead.push(p);assert(dead.length<=1);let live=Array.from({length:n},(_,i)=>i).filter(i=>!dead.includes(i)),S=new Set(live);
 let free=0,forcedHigh=0,forcedLow=0;
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
 let t=g.T[p][q],x=g.R[p][q],y=d.R[n-1-q][n-1-p];assert(!(x&&y));
 if(t===1){if(x)forcedHigh++;else if(y)forcedLow++;else free++;hi[p][q]=!y;lo[p][q]=!x;}
 if(t===2&&beta[p]<=1){assert(beta[q]===0);hi[p][q]=true;}
 if(t===0&&alpha[q]<=1){assert(alpha[p]===0);lo[p][q]=true;}
 }
 let I=alpha.map(x=>+(x>=2)),J=beta.map(x=>A-+(x>=2));for(let q of live)for(let p of live)if(p<q&&hi[p][q])I[q]=Math.max(I[q],I[p]+1);for(let p of live.slice().reverse())for(let q of live)if(q>p&&lo[p][q])J[p]=Math.min(J[p],J[q]-1);
 let caps=new Map(),ex=new Map(),M=0,upper=0;for(let p of live){assert(I[p]>=0&&I[p]<=J[p]&&J[p]<=A,"labels");if(alpha[p]>=2&&beta[p]>=2){upper++;let k=I[p]+","+J[p];if(alpha[p]===a||beta[p]===b)ex.set(k,1+(ex.get(k)||0));else{let key=k+","+alpha[p]+","+beta[p];caps.set(key,1+(caps.get(key)||0));}}}
 assert([...caps.values(),...ex.values()].every(x=>x<=1)&&upper<=C2(A)*((a-2)*(b-2)+1),"upper rank-pair bound");
 for(let p of live)for(let q of live)if(p<q){if(hi[p][q])assert(I[p]<I[q]);if(lo[p][q])assert(J[p]<J[q]);if(g.T[p][q]===1)assert(I[p]!==I[q]||J[p]!==J[q]);if(beta[p]<=1&&alpha[q]<=1){assert(I[p]<J[q]);M++;}if(beta[p]<=1&&beta[q]<=1&&I[p]===I[q])assert(g.T[p][q]===0);if(alpha[p]<=1&&alpha[q]<=1&&J[p]===J[q])assert(g.T[p][q]===2);}
 return{I,J,alpha,beta,live,deadPoints:dead,n:live.length,dead:dead.length,forcedHigh,forcedLow,free,cross:M,upper,slots:caps.size,exception:ex.size};
}
function canonical2(A,a,b,shuffle){
 let K=A+a+b-4,C=centers(K),U=rays(K),s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],W=[];
 for(let w=0;w<1<<K;w++)if(pc(w)%2===0&&I.every((j,i)=>pc(w^C[j])<=R[i]))W.push(w);
 let P=buildWords(W,C,U,K);let u0=U[s0],B=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 let l=uR,h=uL.map(x=>-x);assert(safeChi(B)<=K&&rank(B,[0n,1n])<=A&&rank(B,h.map(x=>-x))<=a&&rank(B,l)<=b&&rank(B,l,[0n,1n])<=1&&rank(B,h.map(x=>-x),[0n,1n])<=1&&rank(B,l,h.map(x=>-x))<=2);
 return{A,a,b,K,original:B.length,P:B.map(p=>p.map(String)),l:l.map(String),h:h.map(String),...labels(B,l,h,A,a,b)};
}
function controls2(T,broad){
 let cases=0,forcedHigh=0,forcedLow=0,free=0,crossing=0,upper=0,dead=0;
 for(let z=0;z<T;z++){let P=randStock(5+rand(12)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P);if(A<3)continue;let U=getDirs2(P),Ls=broad?U:U.filter(u=>rank(P,u,[0n,1n])<=1),Hs=broad?U:U.filter(u=>rank(P,u.map(x=>-x),[0n,1n])<=1);if(!Ls.length||!Hs.length)continue;
 for(let i=0;i<5;i++){let l=Ls[rand(Ls.length)],h=Hs[rand(Hs.length)];if(cmpSlope(l,h)>=0)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l);if(rank(P,l,h.map(x=>-x))>2)continue;if(broad){assert(dual(P,l,h).ok,"dual closure");cases++;continue;}if(a<3||b<3||a+b+A-4<K0)continue;
 let q=labels(P,l,h,A,a,b);cases++;forcedHigh+=q.forcedHigh;forcedLow+=q.forcedLow;free+=q.free;crossing+=q.cross;upper+=q.upper;dead+=q.dead;}
 }
 return{cases,forcedHigh,forcedLow,free,crossing,upper,dead};
}
function incidentControl(){
 let P=[[2559,9470],[2649,4717],[2890,5600],[2894,2617],[3362,6830],[3491,4645],[4125,1975],[6849,4341],[8588,8428]].map(p=>p.map(BigInt)),l=[4n,-2987n],h=[15522314n,29462048n],A=5,a=3,b=3;
 assert(rank(P,[0n,1n])===A&&rank(P,h.map(x=>-x))===a&&rank(P,l)===b&&rank(P,l,[0n,1n])<=1&&rank(P,h.map(x=>-x),[0n,1n])<=1&&rank(P,l,h.map(x=>-x))<=2&&chi(P)<=7);
 let G=split(P,l,h),n=P.length,low=Array.from({length:n},()=>Array(n).fill(false)),high=low.map(r=>r.slice()),E=[];
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)if(G.T[p][q]===1){E.push({p,q,e:sub(P[q],P[p])});for(let r=q+1;r<n;r++)if(G.T[q][r]===1&&cross(sub(P[q],P[p]),sub(P[r],P[q]))<0n){low[p][q]=true;high[q][r]=true;}}
 E.sort((a,b)=>cmpSlope(a.e,b.e));let seen=Array(n).fill(null),fail=null;
 for(let{p,q}of E){let z=low[p][q]?[]:seen[p]||seen[q];if(z){let path=z.concat([[p,q]]);if(high[p][q]){fail=path;break;}seen[p]=seen[q]=path;}}
 assert(fail,"incident-order obstruction");assert(dual(P,l,h).ok);return{P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),A,a,b,K:7,chi:chi(P),failureChain:fail,...labels(P,l,h,A,a,b)}
}
function packet(mode){
 let max=mode==="small"?4:5,bank=0,free=0,forcedHigh=0,forcedLow=0,examples=[];
 for(let A=3;A<=max;A++)for(let a=3;a<=max;a++)for(let b=3;b<=max;b++){let z=canonical2(A,a,b,false);bank++;free+=z.free;forcedHigh+=z.forcedHigh;forcedLow+=z.forcedLow;if(A===a&&a===b)examples.push(z);}
 return{mode,bank,free,forcedHigh,forcedLow,examples,random:controls2(mode==="small"?100:800,false),broad:controls2(mode==="small"?100:1200,true),incident:incidentControl()};
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));


function diagonal(Q){
 let {P,l,h,A,a,b,K,I:Junk,J,alpha,beta,live}=Q,I=Junk,P0=P.map(p=>p.map(BigInt)),out=[];let E=live.filter(p=>alpha[p]===a||beta[p]===b),col=live.filter(p=>alpha[p]<=1&&beta[p]>=2&&beta[p]<b),row=live.filter(p=>beta[p]<=1&&alpha[p]>=2&&alpha[p]<a),C=live.filter(p=>alpha[p]<=1&&beta[p]<=1);
 for(let r=1;r<A;r++){let ep=E.find(p=>alpha[p]<=1&&I[p]===0&&J[p]===r),es=E.find(p=>beta[p]<=1&&I[p]===r&&J[p]===A);if(ep==null||es==null)continue;let t=col.filter(p=>J[p]===r),s=row.filter(p=>I[p]===r),c=C.filter(p=>I[p]===r&&J[p]===r),G=E.filter(p=>alpha[p]>=2&&beta[p]>=2&&((J[p]===r&&I[p]<=r)||(I[p]===r&&J[p]>=r)));
 let L=[ep,...G.sort((p,q)=>p-q),es],U=[ep,...t.sort((p,q)=>p-q),...c,...s.sort((p,q)=>p-q),es];assert(c.length<=1&&L.every((p,i)=>!i||L[i-1]<p)&&U.every((p,i)=>!i||U[i-1]<p),"endpoint order");
 assert(L.every((p,i)=>i<2||cross(sub(P0[L[i-1]],P0[L[i-2]]),sub(P0[p],P0[L[i-1]]))>0n)&&U.every((p,i)=>i<2||cross(sub(P0[U[i-1]],P0[U[i-2]]),sub(P0[p],P0[U[i-1]]))<0n),"real chains");
 assert(new Set([...L,...U]).size===L.length+U.length-2&&L.length+U.length-2<=K);let m=A-1-G.length,slack=m+(a-2-s.length)+(b-2-t.length)-1-c.length;assert(slack>=0);
 out.push({r,m,t:t.length,s:s.length,c:c.length,slack,L,U});}
 return out;
}
function randomDiagonal(T){
 let cases=0,found=0,example=[],tight=0;for(let z=0;z<T;z++){let P=randStock(5+rand(14)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P);if(A<3)continue;let U=getDirs2(P),Ls=U.filter(u=>rank(P,u,[0n,1n])<=1),Hs=U.filter(u=>rank(P,u.map(x=>-x),[0n,1n])<=1);if(!Ls.length||!Hs.length)continue;
 for(let i=0;i<10;i++){let l=Ls[rand(Ls.length)],h=Hs[rand(Hs.length)];if(cmpSlope(l,h)>=0)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l),K=A+a+b-4;if(rank(P,l,h.map(x=>-x))>2||a<3||b<3||K0>K)continue;
 let Q={P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),A,a,b,K,...labels(P,l,h,A,a,b)},v=diagonal(Q);cases++;for(let o of v){found++;if(o.slack===0)tight++;if(example.length<3||o.slack===0)example.push({A,a,b,K,P:Q.P,l:Q.l,h:Q.h,...o});}if(example.length>=4&&tight>=1)return{cases,found,tight,example};}
 }return{cases,found,tight,example}
}

function refined(Q){
 let {P,l,h,A,a,b,K,I,J,alpha,beta,live,deadPoints}=Q;if(a!==3||b!==3)return null;
 let E=live.filter(p=>alpha[p]===a||beta[p]===b),C=live.filter(p=>alpha[p]<=1&&beta[p]<=1).length+deadPoints.length,S=live.filter(p=>alpha[p]===2&&beta[p]<=1),T=live.filter(p=>beta[p]===2&&alpha[p]<=1),xs=new Set(S.map(p=>I[p])),xt=new Set(T.map(p=>J[p]));assert(xs.size===S.length&&xt.size===T.length);
 let remove=E.filter(p=>alpha[p]<=1&&!xt.has(J[p])||beta[p]<=1&&!xs.has(I[p])),R=E.filter(p=>!remove.includes(p)),def=2*A-S.length-T.length;
 assert(remove.length<=def);let PE=R.map(p=>P[p].map(BigInt));if(R.length)assert(rank(PE,[0n,1n])<=A-1&&rank(PE,[0n,-1n])<=2,"refined E");let B0=C2(A),W=2*B0+2*A+1;assert(E.length<=B0+A+def&&C<=A+2&&P.length<=W+2*A+1);
 return{A,n:P.length,W,e:E.length,c:C,t:T.length,s:S.length,def,removed:remove.length,remainder:R.length};
}
function diagnostics(o){
 let P=o.P.map(p=>p.map(BigInt)),l=o.l.map(BigInt),h=o.h.map(BigInt),A=o.A,a=o.a,b=o.b,K=o.K;let Q={P:o.P,l:o.l,h:o.h,A,a,b,K,...labels(P,l,h,A,a,b)};return{D:diagonal(Q),R:refined(Q)};
}
function packet(mode){
 let examples=[{"P":[["1101","5016"],["1288","9199"],["1517","7633"],["2654","8657"],["5288","7785"],["5434","2457"],["6212","9772"],["8105","-115"]],"l":["23051760","-44447960"],"h":["2869944","6450095"],"A":3,"a":3,"b":3,"K":5},{"P":[["793","3029"],["868","2384"],["970","2970"],["3729","4549"],["4166","9354"],["6135","388"],["7073","7641"],["8092","7163"],["8601","8803"],["9459","1989"],["9959","8499"],["11159","1789"]],"l":["55182860","-27433809"],"h":["43664582","33209328"],"A":4,"a":3,"b":4,"K":7},{"P":[["-2750","6181"],["348","8678"],["3553","6387"],["4233","7501"],["7532","8081"],["8377","5022"],["8385","1387"],["9355","5107"]],"l":["13648","-3154207"],"h":["6452844","847655"],"A":3,"a":3,"b":3,"K":5}];
 let checks=examples.map(diagnostics),canonical=[],cases=0,diagonals=0,refinedCases=0,maxn=0;
 for(let A=3;A<=(mode==="small"?4:6);A++){let Q=canonical2(A,3,3,true),R=refined(Q);canonical.push(R);maxn=Math.max(maxn,R.n);}
 for(let z=0;z<(mode==="small"?200:1500);z++){let P=randStock(5+rand(14)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P);if(A<3)continue;let U=getDirs2(P),Ls=U.filter(u=>rank(P,u,[0n,1n])<=1),Hs=U.filter(u=>rank(P,u.map(x=>-x),[0n,1n])<=1);if(!Ls.length||!Hs.length)continue;
 for(let i=0;i<10;i++){let l=Ls[rand(Ls.length)],h=Hs[rand(Hs.length)];if(cmpSlope(l,h)>=0)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l),K=A+a+b-4;if(rank(P,l,h.map(x=>-x))>2||a<3||b<3||K0>K)continue;
 let Q={P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),A,a,b,K,...labels(P,l,h,A,a,b)},D=diagonal(Q),R=refined(Q);cases++;diagonals+=D.length;if(R)refinedCases++;}
 }
 return{mode,cases,diagonals,refinedCases,maxn,canonical,checks,examples}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
