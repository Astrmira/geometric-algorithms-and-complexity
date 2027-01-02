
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


function splitD(P,l,h,d){
 let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),V=U.map(r=>r.slice()),R=U.map(r=>r.slice()),T=U.map(r=>r.map(()=>-1)),E=[],alpha=Array(n).fill(0),M=alpha.slice();
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let e=sub(P[q],P[p]),t=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;T[p][q]=t;E.push({p,q,e,t});if(t===0)U[p][q]=d+1;}
 E.sort((a,b)=>cmpSlope(b.e,a.e));for(let{p,q,t}of E){if(t!==2)alpha[q]=Math.max(alpha[q],alpha[p]+1);if(t===1){U[p][q]=M[p]+1;M[q]=Math.max(M[q],U[p][q]);assert(U[p][q]<=d,"middle cap");}}
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){V[p][q]=U[p][q];for(let g=0;g<p;g++)if(cross(sub(P[p],P[g]),sub(P[q],P[p]))<0n)V[p][q]=Math.max(V[p][q],U[g][q]);}
 for(let p=n-1;p>=0;p--)for(let q=p+1;q<n;q++){R[p][q]=V[p][q];for(let g=p+1;g<q;g++)R[p][q]=Math.max(R[p][q],Math.min(V[p][g],R[g][q]));}
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){assert(T[p][q]!==2||R[p][q]===0);assert(T[p][q]!==0||R[p][q]===d+1);assert(T[p][q]!==1||R[p][q]>=1&&R[p][q]<=d&&R[p][q]<=alpha[q]);for(let r=q+1;r<n;r++){assert(Math.min(R[p][q],R[q][r])<=R[p][r]&&R[p][r]<=Math.max(R[p][q],R[q][r]),"threshold complement");if(T[p][q]===1&&T[q][r]===1&&cross(sub(P[q],P[p]),sub(P[r],P[q]))<0n)assert(R[p][q]<R[q][r],"cap layers");}}
 return{R,T,U,V,alpha};
}
function certify(P,l,h,d,A=null,a=null,b=null){
 let n=P.length,g=splitD(P,l,h,d),Q=P.slice().reverse().map(([x,y])=>[-x,y]),g2=splitD(Q,[h[0],-h[1]],[l[0],-l[1]],d),alpha=g.alpha,beta=g2.alpha.slice().reverse(),M=0,ambiguity=0,upper=null;
 for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){let r=g.R[p][q],s=d+1-g2.R[n-1-q][n-1-p];assert(r<=s,"nested interval");if(g.T[p][q]===1){M++;ambiguity+=s-r;assert(s>=d+1-beta[p]);}}
 if(A!==null){
 let B0=Number(choose(A+d-2,d)),B1=Number(choose(A+d-2,d-1)),B2=Number(choose(A+d-2,d-2)),W=B0*((a-d)*(b-d)+1)+B1*(a+b-2*d)+B2;
 let C=[],E=[],I=new Map(),S=new Map(),T=new Map(),X=Array.from({length:n},(_,p)=>Array(d+2).fill(+(alpha[p]>=d))),ex=new Map(),labels=new Map(),high=0;
 for(let p=0;p<n;p++)for(let t=d;t>=1;t--){X[p][t]=X[p][t+1];for(let q=0;q<p;q++)if(g.T[q][p]===1&&g.R[q][p]===t)X[p][t]=Math.max(X[p][t],X[q][t]+1);assert(X[p][t]<=A-+(beta[p]>=d),"layer vector bound");}
 for(let p=0;p<n;p++){let x=alpha[p],y=beta[p],label=X[p].slice(1,d+1).join(",");
 assert(x<=a&&y<=b);if(x>=d&&y>=d){high++;let k=label+(x===a||y===b?"!":","+x+","+y);assert(!labels.has(k),"both-high collision");labels.set(k,1);}if(x===a||y===b)E.push(p);else if(x<d&&y<d)C.push(p);else if(x<d)T.set(y,(T.get(y)||0)+1);else if(y<d)S.set(x,(S.get(x)||0)+1);else I.set(x+","+y,(I.get(x+","+y)||0)+1);}
 assert(high<=B0*((a-d)*(b-d)+1));assert([...I.values()].every(v=>v<=B0)&&[...S.values(),...T.values()].every(v=>v<=B1),"local capacities");
 assert(E.length<=Number(choose(A+d,d))&&C.length<=d*Number(choose(A+d-1,d-1))&&n<=W+(d+2)*B1+d*B2,"additive");
 let B3=Number(choose(A+d-2,d-3)),gap=d>=2?3*B1+4*B2+3*B3-2:0;
 if(d>=2){for(let k=2;k<=d;k++){let Ck=Array.from({length:n},(_,p)=>p).filter(p=>alpha[p]<k&&beta[p]<k);let max=Number(choose(A+k-1,k-1))+3*Number(choose(A+k-1,k-2))-2;assert(Ck.length<=max,"corner shell");{let top=Ck.filter(p=>alpha[p]===k-1&&beta[p]===k-1),side1=Ck.filter(p=>alpha[p]===k-1&&beta[p]<k-1),side2=Ck.filter(p=>beta[p]===k-1&&alpha[p]<k-1);assert(top.length<=Number(choose(A+k-1,k-1))&&side1.length<=Number(choose(A+k-2,k-2))&&side2.length<=Number(choose(A+k-2,k-2)));}}assert(n<=W+gap,"refined additive");}
 upper={n,A,a,b,d,W,high,corner:C.length,exception:E.length,B0,B1,B2,B3,gap};
 }
 return{M,ambiguity,upper};
}
function canonicalD(A,a,b,d){
 let K=A+a+b-d-2,C=centers(K),U=rays(K),s0=(K-A)&1,dl=A+a-2,dr=A+b-2,sL=(s0+dl)%(2*K),sR=(s0-dr+2*K)%(2*K),I=[s0,sL,sR],R=[A,a,b],W=[];
 for(let w=0;w<1<<K;w++)if(pc(w)%2===0&&I.every((j,i)=>pc(w^C[j])<=R[i]))W.push(w);
 let P=buildWords(W,C,U,K);let u0=U[s0],B=P.map(p=>[cross(p,u0),dot(p,u0)]).sort((a,b)=>a[0]<b[0]?-1:1),uL=[cross(U[sL],u0),dot(U[sL],u0)],uR=[cross(U[sR],u0),dot(U[sR],u0)];if(uL[0]>0n){[uL,uR]=[uR,uL];[a,b]=[b,a]}
 let l=uR,h=uL.map(x=>-x);assert(safeChi(B)<=K&&rank(B,[0n,1n])<=A&&rank(B,h.map(x=>-x))<=a&&rank(B,l)<=b&&rank(B,l,[0n,1n])<=1&&rank(B,h.map(x=>-x),[0n,1n])<=1&&rank(B,l,h.map(x=>-x))<=d);
 let Q=certify(B,l,h,d,A,a,b);assert(Q.upper.W===W.length,"canonical count");return{K,...Q};
}
function randomD(T){
 let cases=0,strict=0,full=0,edges=0,ambiguity=0,by={};
 for(let z=0;z<T;z++){let P=randStock(5+rand(11)).sort((a,b)=>a[0]<b[0]?-1:1),A=rank(P,[0n,1n]),K0=chi(P),U=getDirs2(P);
 for(let i=0;i<8;i++){let x=rand(U.length),y=rand(U.length);if(x===y)continue;let l=U[Math.min(x,y)],h=U[Math.max(x,y)],cap=rank(P,l,h.map(x=>-x)),d=Math.max(1,cap+rand(2));if(d>7)continue;let a=rank(P,h.map(x=>-x)),b=rank(P,l),valid=A>=3&&a>=d+1&&b>=d+1&&K0<=A+a+b-d-2&&rank(P,l,[0n,1n])<=1&&rank(P,h.map(x=>-x),[0n,1n])<=1;
 let q=certify(P,l,h,d,valid?A:null,a,b);cases++;if(valid)full++;if(d===cap)strict++;edges+=q.M;ambiguity+=q.ambiguity;by[d]=(by[d]||0)+1;
 }
 }
 return{cases,strict,full,edges,ambiguity,by}
}
function packet(mode){let max=mode==="small"?3:4,bank=0,maxn=0,edges=0,ambiguity=0,examples=[];
 for(let d=1;d<=max;d++)for(let A=3;A<=max;A++)for(let x=1;x<=2;x++)for(let y=1;y<=2;y++){let z=canonicalD(A,d+x,d+y,d);bank++;maxn=Math.max(maxn,z.upper.n);edges+=z.M;ambiguity+=z.ambiguity;if(A===max&&x===y)examples.push(z);}
 return{mode,bank,maxn,edges,ambiguity,examples,random:randomD(mode==="small"?200:1000)}
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
