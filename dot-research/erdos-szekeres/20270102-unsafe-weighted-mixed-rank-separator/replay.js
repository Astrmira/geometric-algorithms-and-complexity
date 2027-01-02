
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
function safety(P,l,h,A,d,alpha,beta){
 let n=P.length,E=[],inr=Array(n).fill(0),outr=inr.slice(),U=inr.slice(),V=inr.slice();for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let e=sub(P[q],P[p]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({p,q,e,t})}E.sort((a,b)=>cmpSlope(a.e,b.e));for(let{p,q,t}of E){let z=inr[p]+1;inr[q]=Math.max(inr[q],z);if(t!==2)V[q]=Math.max(V[q],z)}for(let{p,q,t}of E.slice().reverse()){let z=outr[q]+1;outr[p]=Math.max(outr[p],z);if(t!==0)U[p]=Math.max(U[p],z)}
 assert(Math.max(...U,...V)<=A);for(let p=0;p<n;p++){if(alpha[p]>=d)assert(U[p]<A);if(beta[p]>=d)assert(V[p]<A);if(d===2)for(let q=p+1;q<n;q++)assert(!(V[p]===A&&U[q]===A),"unsafe cut");}
 return{safeL:U.map(v=>v<A),safeH:V.map(v=>v<A),unsafeL:U.filter(v=>v===A).length,unsafeH:V.filter(v=>v===A).length};
}
function original(A,a,b,d){
 let K=A+a+b-d-2,C=centers(K),U=rays(K),s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],W=[];
 for(let w=0;w<1<<K;w++)if(pc(w)%2===0&&I.every((j,i)=>pc(w^C[j])<=R[i]))W.push(w);let P=buildWords(W,C,U,K),u0=U[s0],B=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}return{P:B,l:uR,h:uL.map(x=>-x),A,a,b,d,K};
}
function splitD(P,l,h,d){
 let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),V=U.map(r=>r.slice()),R=U.map(r=>r.slice()),T=U.map(r=>r.map(()=>-1)),E=[],alpha=Array(n).fill(0),M=alpha.slice();
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let e=sub(P[q],P[p]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;T[p][q]=t;E.push({p,q,e,t});if(t===0)U[p][q]=d+1;}
 E.sort((a,b)=>cmpSlope(b.e,a.e));for(let{p,q,t}of E){if(t!==2)alpha[q]=Math.max(alpha[q],alpha[p]+1);if(t===1){U[p][q]=M[p]+1;M[q]=Math.max(M[q],U[p][q]);assert(U[p][q]<=d,"middle cap");}}
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){V[p][q]=U[p][q];for(let g=0;g<p;g++)if(cross(sub(P[p],P[g]),sub(P[q],P[p]))<0n)V[p][q]=Math.max(V[p][q],U[g][q]);}
 for(let p=n-1;p>=0;p--)for(let q=p+1;q<n;q++){R[p][q]=V[p][q];for(let g=p+1;g<q;g++)R[p][q]=Math.max(R[p][q],Math.min(V[p][g],R[g][q]));}
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){assert(T[p][q]!==2||R[p][q]===0);assert(T[p][q]!==0||R[p][q]===d+1);assert(T[p][q]!==1||R[p][q]>=1&&R[p][q]<=d&&R[p][q]<=alpha[q]);for(let r=q+1;r<n;r++){assert(Math.min(R[p][q],R[q][r])<=R[p][r]&&R[p][r]<=Math.max(R[p][q],R[q][r]),"threshold complement");if(T[p][q]===1&&T[q][r]===1&&cross(sub(P[q],P[p]),sub(P[r],P[q]))<0n)assert(R[p][q]<R[q][r],"cap layers");}}
 return{R,T,U,V,alpha};
}

function mixed(P,l,h,A,a,b){
 let n=P.length,d=2,g=splitD(P,l,h,d),Q=P.slice().reverse().map(([x,y])=>[-x,y]),g2=splitD(Q,[h[0],-h[1]],[l[0],-l[1]],d),alpha=g.alpha,beta=g2.alpha.slice().reverse(),S=safety(P,l,h,A,d,alpha,beta),U=S.safeL.map(v=>!v),V=S.safeH.map(v=>!v),w=P.map(()=>1),ell=V.map(v=>+v),up=U.map(u=>2-+u),F=closeWeighted(P,l,h,w,ell,up),G=closeWeighted(Q,[h[0],-h[1]],[l[0],-l[1]],w.slice().reverse(),up.map(x=>-x-1).reverse(),ell.map(x=>-x-1).reverse());
 let maxU=-1,minV=n,common=[];for(let p=0;p<n;p++){if(U[p])maxU=p;if(V[p])minV=Math.min(minV,p);if(U[p]&&V[p])common.push(p);}assert(maxU<=minV&&common.length<=1);
 let side=Array.from({length:n},(_,i)=>common.includes(i)?0:(i<=maxU?-1:1)); // if common, i<common is left, i>common right; if no U left empty. Any cut between maxU,minV would do.
 for(let p=0;p<n;p++){if(side[p]<0)assert(!V[p]);if(side[p]>0)assert(!U[p]);}
 let ranks=Array.from({length:n},()=>Array(n).fill(0)),H=Array.from({length:n},()=>Array(n).fill(false)),L=H.map(r=>r.slice()),R=F.R;
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let t=g.T[p][q];if(t===1){let lo=R[p][q],hi=-G.R[n-1-q][n-1-p];assert(lo<=hi&&lo>=1&&hi<=2);let r=side[q]<0?lo:hi;ranks[p][q]=r;if(r===1)L[p][q]=true;else H[p][q]=true;
 if(side[q]<0&&alpha[q]<=1)assert(r===1,"left low alpha");if(side[p]>0&&beta[p]<=1)assert(r===2,"right low beta");}
 if(t===0&&side[q]<0&&alpha[q]<=1){assert(alpha[p]===0);L[p][q]=true;}
 if(t===2&&side[p]>0&&beta[p]<=1){assert(beta[q]===0);H[p][q]=true;}
 }
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)for(let r=q+1;r<n;r++)if(g.T[p][q]===1&&g.T[q][r]===1&&cross(sub(P[q],P[p]),sub(P[r],P[q]))<0n)assert(ranks[p][q]<ranks[q][r],"cut cap layer");
 let e=alpha.map((x,i)=>+(x>=2||side[i]>0)),tau=beta.map((x,i)=>+(x>=2||side[i]<0)),F1=e.slice(),F2=e.slice(),G1=tau.map(x=>A-x),G2=G1.slice();
 for(let q=0;q<n;q++)for(let p=0;p<q;p++)if(H[p][q])F2[q]=Math.max(F2[q],F2[p]+1);
 F1=F2.slice();for(let q=0;q<n;q++)for(let p=0;p<q;p++)if(L[p][q])F1[q]=Math.max(F1[q],F1[p]+1);
 for(let p=n-1;p>=0;p--)for(let q=p+1;q<n;q++)if(L[p][q])G1[p]=Math.min(G1[p],G1[q]-1);
 G2=G1.slice();for(let p=n-1;p>=0;p--)for(let q=p+1;q<n;q++)if(H[p][q])G2[p]=Math.min(G2[p],G2[q]-1);
 let I=[],J=[],counts=[0,0,0,0,0],crossings=0;
 for(let p=0;p<n;p++){assert(F2[p]<=F1[p]&&G2[p]<=G1[p]&&F2[p]<=G2[p]&&F1[p]<=G1[p]&&F2[p]>=0&&G1[p]<=A,"F/G interval");let i=side[p]<0?F2[p]:side[p]>0?G2[p]:0,j=side[p]<0?F1[p]:side[p]>0?G1[p]:A;I.push(i);J.push(j);assert(F2[p]<=i&&i<=G2[p]&&F1[p]<=j&&j<=G1[p]&&i<=j);if(side[p]<0){assert(j<A&&((i===0)===(alpha[p]<=1)));counts[i===0?0:1]++;}else if(side[p]>0){assert(i>=1&&((j===A)===(beta[p]<=1)));counts[j===A?2:3]++;}else counts[4]++;}
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(H[p][q])assert(I[p]<I[q],"i strict");if(L[p][q])assert(J[p]<J[q],"j strict");if(g.T[p][q]===1){assert(I[p]!==I[q]||J[p]!==J[q]);if(side[p]!==side[q])crossings++;}}
 return{n,counts,crossings,U:U.filter(Boolean).length,V:V.filter(Boolean).length,common:common.length};
}
function packet(mode){
 let examples=[],banks=0,cases=0,crossings=0,common=0,counts=[0,0,0,0,0],witnesses=[];function add(q){crossings+=q.crossings;common+=q.common;for(let i=0;i<5;i++)counts[i]+=q.counts[i];}
 for(let A=3;A<=(mode==="small"?4:5);A++)for(let a=3;a<=4;a++)for(let b=3;b<=4;b++){let o=original(A,a,b,2),q=mixed(o.P,o.l,o.h,A,o.a,o.b);banks++;add(q);if(A===a&&a===b)examples.push({A,a,b,...q});}
 for(let z=0;z<(mode==="small"?200:1500);z++){let P=randStock(5+rand(14)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P);if(A<3)continue;let U=getDirs2(P),L=U.filter(u=>rank(P,u,[0n,1n])<=1),H=U.filter(u=>rank(P,u.map(x=>-x),[0n,1n])<=1);if(!L.length||!H.length)continue;for(let i=0;i<8;i++){let l=L[rand(L.length)],h=H[rand(H.length)];if(cmpSlope(l,h)>=0)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l);if(rank(P,l,h.map(x=>-x))>2||a<3||b<3||K0>A+a+b-4)continue;let q=mixed(P,l,h,A,a,b);cases++;add(q);if(q.common&&witnesses.length<3)witnesses.push({A,a,b,K:A+a+b-4,P:P.map(p=>p.map(String)),l:l.map(String),h:h.map(String),...q});}}
 return{mode,banks,cases,crossings,common,counts,examples,witnesses}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
