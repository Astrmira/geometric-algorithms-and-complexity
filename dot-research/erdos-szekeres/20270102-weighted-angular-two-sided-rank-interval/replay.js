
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
 let H=T.flatMap(t=>t.v).concat(U.flat()).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b)+1n,B=10n*H*H;
 let p=1n;for(let t of T){t.w=t.v.map(x=>p*x);p*=B;}
 let P=X.map(x=>{let p=[0n,0n];for(let t of T)if(x[t.s]>=t.j)p=p.map((q,j)=>q+t.w[j]);return p;});assert(P.length===W.length&&gp(P),"band construction GP");return P;
}
function safeChi(P){let a=0n;for(;;){let Q=P.map(([x,y])=>[x+a*y,y]);if(new Set(Q.map(p=>String(p[0]))).size===Q.length)return chi(Q);a++;}}
function getDirs2(P){let E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)E.push(sub(P[j],P[i]));E.sort(cmpSlope);E=E.filter((e,i)=>!i||cmpSlope(e,E[i-1])!==0);let C=[[E[0][0],E[0][1]-E[0][0]]];for(let i=0;i+1<E.length;i++)C.push([2n*E[i][0]*E[i+1][0],E[i][1]*E[i+1][0]+E[i+1][1]*E[i][0]]);C.push([E.at(-1)[0],E.at(-1)[1]+E.at(-1)[0]]);return C;}



const INF=1e9;
function baseWeighted(P,l,h,w,ell){
 let n=P.length,T=Array.from({length:n},()=>Array(n).fill(-1)),U=T.map(r=>r.map(()=>-INF)),E=[],D=ell.slice(),wit=ell.map((_,i)=>[i]),path=T.map(r=>r.map(()=>null));
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let e=sub(P[q],P[p]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;T[p][q]=t;E.push({p,q,e,t});if(t===0)U[p][q]=INF;}
 E.sort((a,b)=>cmpSlope(b.e,a.e));for(let{p,q,t}of E)if(t===1){U[p][q]=D[p]+w[p];path[p][q]=wit[p].concat(q);if(U[p][q]>D[q]){D[q]=U[p][q];wit[q]=path[p][q];}}
 return{T,U,D,wit,E,path};
}
function closeWeighted(P,l,h,w,ell,up){
 let n=P.length,{T,U,D,wit,E,path}=baseWeighted(P,l,h,w,ell),V=U.map(r=>r.slice()),R=U.map(r=>r.slice());
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)for(let g=0;g<p;g++)if(cross(sub(P[p],P[g]),sub(P[q],P[p]))<0n)V[p][q]=Math.max(V[p][q],U[g][q]);
 R=V.map(r=>r.slice());for(let p=n-1;p>=0;p--)for(let q=p+1;q<n;q++)for(let g=p+1;g<q;g++)R[p][q]=Math.max(R[p][q],Math.min(V[p][g],R[g][q]));
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){assert(T[p][q]!==2||R[p][q]===-INF);assert(T[p][q]!==0||R[p][q]===INF);if(T[p][q]===1&&up)assert(ell[p]+w[p]<=R[p][q]&&R[p][q]<=up[q],"weighted bound");for(let r=q+1;r<n;r++){assert(Math.min(R[p][q],R[q][r])<=R[p][r]&&R[p][r]<=Math.max(R[p][q],R[q][r]),"permutation thresholds");if(T[p][q]===1&&T[q][r]===1&&cross(sub(P[q],P[p]),sub(P[r],P[q]))<0n)assert(R[p][q]+w[q]<=R[q][r],"weighted cap");}}
 return{T,R,U,V,D,wit,E,path};
}
function exhaustive(P,l,h,w,ell){
 let n=P.length,D=ell.slice(),M=0;
 for(let mask=1;mask<1<<n;mask++){let Q=[];for(let i=0;i<n;i++)if(mask>>i&1)Q.push(i);let e=[];for(let t=1;t<Q.length;t++)e.push(sub(P[Q[t]],P[Q[t-1]]));if(e.some(u=>cmpSlope(u,l)<=0||cmpSlope(u,h)>=0))continue;if(e.some((u,i)=>i>0&&cmpSlope(e[i-1],u)<=0))continue;let cost=ell[Q[0]]+Q.slice(0,-1).reduce((a,p)=>a+w[p],0);D[Q.at(-1)]=Math.max(D[Q.at(-1)],cost);M++;}
 return{D,M};
}
function verify(P,l,h,w,ell,ex){
 let n=P.length,g=baseWeighted(P,l,h,w,ell),up=g.D.map(x=>x+rand(6)),Q=P.slice().reverse().map(([x,y])=>[-x,y]),w2=w.slice().reverse(),el2=up.map((x,i)=>-x-w[i]).reverse(),up2=ell.map((x,i)=>-x-w[i]).reverse(),F=closeWeighted(P,l,h,w,ell,up),G=closeWeighted(Q,[h[0],-h[1]],[l[0],-l[1]],w2,el2,up2),M=0,amb=0,T=0,enumerated=0;
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let r=F.R[p][q],s=-G.R[n-1-q][n-1-p];assert(r<=s,"two-sided weighted interval");if(F.T[p][q]===1){M++;amb+=s-r;assert(s<=up[q]&&s>=ell[p]+w[p]);}}
 if(ex){let q=exhaustive(P,l,h,w,ell);assert(q.D.every((x,i)=>x===g.D[i]),"exhaustive weighted cap DP");enumerated=q.M}
 let v=g.wit.findIndex(p=>p.length>1);if(v>=0){let bad=up.slice();bad[v]=g.D[v]-1;let pr=g.wit[v],sum=ell[pr[0]]+pr.slice(0,-1).reduce((x,p)=>x+w[p],0);assert(sum>bad[v]&&sum===g.D[v]);T++;}
 return{M,amb,enumerated,infeasible:T};
}
function packet(mode){
 let cases=0,edges=0,amb=0,enumerated=0,infeasible=0,checks=mode==="small"?300:1800;
 for(let z=0;z<checks;z++){let n=4+rand(11),P=randStock(n).sort((a,b)=>a[0]<b[0]?-1:1),U=getDirs2(P);for(let j=0;j<3;j++){let x=rand(U.length),y=rand(U.length);if(x===y)continue;let l=U[Math.min(x,y)],h=U[Math.max(x,y)],w=P.map(()=>rand(7)),ell=P.map(()=>rand(21)-10),q=verify(P,l,h,w,ell,n<=8);cases++;edges+=q.M;amb+=q.amb;enumerated+=q.enumerated;infeasible+=q.infeasible;}}
 return{mode,cases,edges,amb,enumerated,infeasible}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
