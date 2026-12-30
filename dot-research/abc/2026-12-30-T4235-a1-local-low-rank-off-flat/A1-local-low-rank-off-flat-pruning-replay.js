'use strict';
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b),Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero');let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],abs=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0,N=x=>Number(x[0])/Number(x[1]);
const dots=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Q(0)),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,v)=>A.map(r=>dots(r,v)),mm=(A,B)=>A.map(r=>tr(B).map(c=>dots(r,c)));
let assertions=0;const ck=x=>{if(!x)throw Error('assert '+assertions);assertions++};
function comb(A,k,fn,s=0,V=[]){if(!k){fn(V.slice());return}for(let i=s;i<=A.length-k;i++){V.push(A[i]);comb(A,k-1,fn,i+1,V);V.pop()}}
function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function inv(A){let n=A.length,B=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>Q(i===j?1:0))]);for(let i=0;i<n;i++){let j=i;while(j<n&&B[j][i][0]===0n)j++;if(j===n)return null;if(j!==i)[B[i],B[j]]=[B[j],B[i]];let p=B[i][i];B[i]=B[i].map(x=>div(x,p));for(j=0;j<n;j++)if(j!==i){let c=B[j][i];B[j]=B[j].map((x,k)=>sub(x,mul(c,B[i][k])))}}return B.map(r=>r.slice(n))}
function dimAndProjection(P){let ambient=P[0].length,A=P.map((_,i)=>i),coords=Array.from({length:ambient},(_,i)=>i);
 for(let D=Math.min(ambient,P.length-1);D>=1;D--){let best=0n,L=null,C=null;comb(coords,D,cols=>{comb(A,D+1,ids=>{let B=ids.slice(1).map(i=>cols.map(j=>P[i][j]-P[ids[0]][j])),v=abs(det(B));if(v>best){best=v;L=ids;C=cols}})});if(best>0n)return {D,ids:L,cols:C}}
 return {D:0};
}
let gridPoints=0,projectionChecks=0,kernelCalls=0,exactFallbacks=0,simplexCandidates=0;
function kernel(P,delta){kernelCalls++;if(P.length<=1)return P.map((_,i)=>i);let {D,ids,cols}=dimAndProjection(P);if(!D)return [0];
 let v0=cols.map(j=>P[ids[0]][j]),B=tr(ids.slice(1).map(i=>cols.map((j,t)=>Q(P[i][j]-v0[t])))),Bi=inv(B);ck(Bi!==null);
 let V=P.map(r=>mv(Bi,cols.map((j,t)=>Q(r[j]-v0[t]))).map(x=>sub(x,Q(1,D+1))));for(let r of V)for(let x of r)ck(cmp(x,Q(-2))>0n&&cmp(x,Q(2))<0n);
 // Verify max-volume barycentric bounds explicitly.
 for(let r of V){let l=r.map(x=>add(x,Q(1,D+1)));l.push(sub(Q(1),l.reduce(add,Q(0))));ck(l.every(x=>cmp(x,Q(-1))>=0n&&cmp(x,Q(1))<=0n))}
 let S=[],A=P.map((_,i)=>i);
 for(let k=1;k<=D;k++)comb(A,k,W=>{let v=V[W[0]],diff=W.slice(1).map(i=>vecsub(V[i],v)),G=diff.map(a=>diff.map(b=>dots(a,b))),Gi=k===1?[]:inv(G);if(Gi!==null){let vf=v.map(N),df=diff.map(r=>r.map(N)),If=Gi.map(r=>r.map(N));S.push({W,v,diff,Gi,vf,df,If});simplexCandidates++}});
 function approx(C,x){let e=x.map((v,i)=>v-C.vf[i]),rhs=C.df.map(r=>r.reduce((s,v,i)=>s+v*e[i],0)),beta=C.If.map(r=>r.reduce((s,v,i)=>s+v*rhs[i],0)),l=1-beta.reduce((s,v)=>s+v,0);if(l< -1e-9||beta.some(v=>v< -1e-9))return Infinity;let p=C.vf.map((v,i)=>v+beta.reduce((s,b,j)=>s+b*C.df[j][i],0));return p.reduce((s,v,i)=>s+(v-x[i])**2,0)}
 function exact(C,x){let e=vecsub(x,C.v),rhs=C.diff.map(r=>dots(r,e)),beta=mv(C.Gi,rhs),l=sub(Q(1),beta.reduce(add,Q(0)));if(l[0]<0n||beta.some(b=>b[0]<0n))return false;let p=C.v.map((v,i)=>beta.reduce((s,b,j)=>add(s,mul(b,C.diff[j][i])),v)),dir=vecsub(x,p);
 for(let v of V){projectionChecks++;if(dots(dir,vecsub(v,p))[0]>0n)return false}
 return true
 }
 // D=1 cube endpoints; D>1 exact rational check grid spacing condition, using r_D >= 1/(D(D+1)).
 let M=1;
 if(D>1){while(cmp(Q(36*(D-1)*D*(D+1),16*M*M),delta)>0n)M++}
 ck(D===1||cmp(Q(36*(D-1)*D*(D+1),16*M*M),delta)<=0n);
 let chosen=new Set(),idx=[];
 function grid(j,edge){if(j===D){if(!edge)return;gridPoints++;let x=idx.map(v=>Q(-3*M+6*v,M)),xf=x.map(N),best=Infinity,C0=null;
   for(let C of S){let z=approx(C,xf);if(z<best){best=z;C0=C}}
   if(C0===null||!exact(C0,x)){exactFallbacks++;C0=S.find(C=>exact(C,x));}
   ck(C0!==undefined&&C0!==null);C0.W.forEach(i=>chosen.add(i));return}
  for(let i=0;i<=M;i++){idx.push(i);grid(j+1,edge||i===0||i===M);idx.pop()}}
 grid(0,false);ck(chosen.size>0);return [...chosen].sort((a,b)=>a-b)
}
function coeff(P,d){return P.map(p=>[...p.slice(0,d).map(x=>-2n*x),p.reduce((s,x)=>s+x*x,0n)])}
function evals(P,q){return P.map(p=>p.reduce((s,x,i)=>s+(x-q[i])*(x-q[i]),0n))}
function peel(A,delta,h){let R=A.map((_,i)=>i),S=[];for(let k=0;k<h&&R.length;k++){let W=kernel(R.map(i=>A[i]),delta).map(i=>R[i]);S.push(...W);let set=new Set(W);R=R.filter(i=>!set.has(i))}return S}
function order(F){return F.map((_,i)=>i).sort((i,j)=>F[i]===F[j]?i-j:sg(F[i]-F[j]))}

const normB=a=>a.reduce((s,x)=>s+x*x,0n),diffB=(a,b)=>a.map((x,i)=>x-b[i]),maxB=(a,b)=>a>b?a:b,absB=x=>x<0n?-x:x;
function leRoot(a,c,E2){if(a[0]<=0n)return true;return cmp(mul(a,a),mul(mul(c,c),Q(E2)))<=0n}
function geRoot(a,c,E2){if(a[0]<0n)return false;return cmp(mul(a,a),mul(mul(c,c),Q(E2)))>=0n}
function gtRoot(a,c,E2){if(a[0]<=0n)return false;return cmp(mul(a,a),mul(mul(c,c),Q(E2)))>0n}
const A1=Array.from({length:24},(_,i)=>[BigInt(i*3-36),BigInt(i%3-1),BigInt(i%5-2)]).concat([[0n,0n,0n],[-1000n,0n,1n],[1000n,-1n,0n],[1002n,0n,1n],[3000n,1n,0n],[3001n,0n,0n],[3002n,-1n,0n]]),A2=[[0n,0n,0n,0n],[7n,1n,1n,0n],[14n,0n,0n,-1n],[0n,8n,1n,-1n],[8n,8n,0n,1n],[16n,8n,-1n,1n],[0n,16n,1n,1n],[8n,16n,-1n,0n],[16n,16n,0n,0n],[-200n,-200n,0n,1n],[200n,0n,0n,0n],[201n,0n,1n,0n],[0n,400n,-1n,0n],[1n,400n,1n,0n],[0n,401n,0n,0n]];
let banks=[],pairChecks=0,widthChecks=0,lossChecks=0,progressChecks=0,robustCount=0,strictCount=0;
for(let [d,P,eps] of [[1,A1,Q(1,50)],[2,A2,Q(1,5)]]){let delta=div(eps,Q(2)),D=P[0].length,A=P.map(p=>[...p.slice(0,d).map(x=>-2n*x),normB(p)]),R2=0n;
 for(let a of P)for(let b of P)R2=maxB(R2,normB(diffB(a.slice(d),b.slice(d))));
 let qs=[];if(d===1){for(let i=-40;i<=40;i+=4)for(let w of [0n,1n,7n,40n])qs.push([BigInt(i),w,0n]);for(let t of [-1000,1001,3001])for(let w of [0n,1n,7n,40n,200n])qs.push([BigInt(t),w,w])}
 else{for(let i=-2;i<=20;i+=5)for(let j=-2;j<=20;j+=5)for(let w of [0n,1n,8n,50n])qs.push([BigInt(i),BigInt(j),w,-w]);for(let [x,y] of [[-200,-200],[200,0],[0,400],[-500,-500],[500,0],[0,700]])for(let w of [0n,1n,10n,100n])qs.push([BigInt(x),BigInt(y),w,w])}
 const data=qs.map(q=>{let F=P.map(p=>normB(diffB(q,p))-normB(q)),G=P.map(p=>normB(p)-2n*p.slice(0,d).reduce((s,x,i)=>s+x*q[i],0n)),E2=4n*normB(q.slice(d))*R2;
   let O=order(F),OG=order(G),WF=F[O.at(-1)]-F[O[0]],WG=G[OG.at(-1)]-G[OG[0]];ck((WF-WG)*(WF-WG)<=E2);widthChecks++;
   for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let diff=F[i]-F[j]-G[i]+G[j];ck(diff*diff<=E2);pairChecks++}
   return {q,F,G,E2,O,OG,WF,WG}});
 for(let h of [1,2,3]){let S=peel(A,delta,h),set=new Set(S),robust=0,strict=0,maxLoss=0n;
   for(let {F,G,E2,O,OG,WF,WG} of data){let T=S.slice().sort((i,j)=>sg(F[i]-F[j])||i-j),U=S.slice().sort((i,j)=>sg(G[i]-G[j])||i-j);ck(S.length>=h);let loss=F[T[h-1]]-F[O[h-1]];maxLoss=maxB(maxLoss,loss);ck(leRoot(sub(Q(loss),mul(delta,Q(WF))),add(Q(1),delta),E2));lossChecks++;
     let gap=F[O[h]]-F[O[h-1]];if(gap>0n&&geRoot(sub(Q(gap),mul(eps,Q(WF))),add(Q(1),eps),E2)){robust++;robustCount++;ck(O.slice(0,h).every(i=>set.has(i)))}
     if(h===1){let approxLoss=F[U[0]]-F[O[0]];ck(leRoot(sub(Q(approxLoss),mul(delta,Q(WF))),add(Q(1),delta),E2));lossChecks++;let improvement=-F[O[0]];if(gtRoot(sub(Q(improvement),mul(delta,Q(WF))),add(Q(1),delta),E2)){strict++;strictCount++;ck(F[U[0]]<0n&&F[T[0]]<0n)}progressChecks++}
   }
   banks.push({d,ambient:D,sites:P.length,queries:qs.length,h,retained:S.length,robust,strict,maxLoss:String(maxLoss),R2:String(R2)});
 }
}
// Deliberate off-flat failure: two equal surrogate coefficient labels, opposite normal residuals.
let P=[[0n,0n],[0n,1n],[0n,-1n]],A=P.map(p=>[-2n*p[0],normB(p)]),S=peel(A,Q(1,10),1);ck(S.includes(0)&&S.includes(1)&&!S.includes(2));let q=[0n,-100n],F=P.map(p=>normB(diffB(q,p))),O=order(F);ck(O[0]===2&&!S.includes(O[0]));
let fail={retained:S,trueBest:O[0],retainedBest:order(S.map(i=>F[i])).map(j=>S[j])[0],scores:F.map(String),E:400};
console.log(JSON.stringify({assertions,kernelCalls,gridPoints,projectionChecks,simplexCandidates,exactFallbacks,pairChecks,widthChecks,lossChecks,progressChecks,robustCount,strictCount,banks,fail}));
