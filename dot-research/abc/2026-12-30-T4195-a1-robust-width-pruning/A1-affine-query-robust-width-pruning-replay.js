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
let banks=[];
let P1=Array.from({length:34},(_,i)=>[BigInt(i*2-34),BigInt(i%5-2)]).concat([[-1000n,0n],[1000n,0n],[1002n,1n],[3000n,0n],[3001n,1n],[3002n,0n]]);
let P2=[[0n,0n,0n],[8n,0n,1n],[16n,0n,0n],[0n,8n,2n],[8n,8n,-1n],[16n,8n,2n],[0n,16n,0n],[8n,16n,1n],[16n,16n,-2n],[10n,11n,3n],[-200n,-200n,0n],[200n,0n,0n],[201n,0n,1n],[0n,400n,0n],[1n,400n,1n],[0n,401n,2n]];
for(let [P,d,hs,eps] of [[P1,1,[1,2,3],Q(1,50)],[P2,2,[1,2,3],Q(1,5)]]){let delta=div(eps,Q(2));
 let A=coeff(P,d),qs=[];
 if(d===1)for(let i=-45;i<=45;i++)qs.push([BigInt(i),0n]);
 else for(let i=-4;i<=20;i+=2)for(let j=-4;j<=20;j+=2)qs.push([BigInt(i),BigInt(j),0n]);if(d===1)for(let c of [-1000,1001,3001])for(let j=-3;j<=3;j++)qs.push([BigInt(c+j),0n]);else qs.push([-200n,-200n,0n],[200n,0n,0n],[0n,400n,0n],[-500n,-500n,0n],[500n,0n,0n],[0n,700n,0n]);
 for(let h of hs){let S=peel(A,delta,h),set=new Set(S),stable=0,widthChecks=0;
   for(let q of qs){let F=evals(P,q),O=order(F),width=F[O.at(-1)]-F[O[0]],gap=F[O[h]]-F[O[h-1]];if(width>0n&&cmp(Q(gap,width),eps)>=0n){stable++;ck(O.slice(0,h).every(i=>set.has(i)))}
    let L=S.map(i=>F[i]),lo=L.reduce((a,b)=>a<b?a:b),hi=L.reduce((a,b)=>a>b?a:b);ck(cmp(Q(lo-F[O[0]]),mul(delta,Q(width)))<=0n&&cmp(Q(F[O.at(-1)]-hi),mul(delta,Q(width)))<=0n);widthChecks++;
   }banks.push({d,n:P.length,h,eps:eps.map(String).join('/'),retained:S.length,stable,widthChecks,labels:S});
 }
}
let sharp=[];
for(let d of [1,2,3])for(let t of [2,3,5])for(let h of [1,2,4]){let centers=[],a=[];function rec(k){if(k===d){centers.push(a.map(BigInt));return}for(let i=1;i<=t;i++){a.push(i);rec(k+1);a.pop()}}rec(0);let P=[];for(let c of centers)for(let j=1;j<=h;j++)P.push(c.map((x,k)=>x*BigInt(10*h)+(k===0?BigInt(j):0n)));
 for(let [i,c] of centers.entries()){let F=evals(P,c.map(x=>x*BigInt(10*h))),O=order(F),width=F[O.at(-1)]-F[O[0]],gap=F[O[h]]-F[O[h-1]];ck(O.slice(0,h).every(j=>Math.floor(j/h)===i));ck(cmp(Q(gap,width),Q(2,5*d*t*t))>=0n)}
 sharp.push({d,t,h,sites:P.length,queries:centers.length,margin:'2/'+(5*d*t*t)});
}
let paths=[],eps=Q(1,20),delta=Q(1,40);const PG=Array.from({length:12},(_,i)=>[BigInt(5*i),BigInt((i*7)%5-2)]),adj=PG.map((_,i)=>PG.map((_,j)=>j).filter(j=>j!==i&&Math.abs(j-i)<=4)),A=coeff(PG,1);
let lists=adj.map((L,i)=>{let R=[i,...L],K=kernel(R.map(j=>A[j]),delta).map(j=>R[j]);if(!K.includes(i))K.push(i);return K});
const run=(q,L)=>{let F=evals(PG,q),cur=0,path=[],robust=true;for(let t=0;t<=PG.length;t++){path.push(cur);let R=L[cur],O=R.slice().sort((i,j)=>F[i]===F[j]?i-j:sg(F[i]-F[j]));if(O.length>1){let width=F[O.at(-1)]-F[O[0]],gap=F[O[1]]-F[O[0]];if(!width||cmp(Q(gap,width),eps)<0n)robust=false}let v=O[0];if(v===cur)return {path,robust};cur=v}throw Error('loop')};
for(let i=-5;i<=62;i++){let q=[BigInt(i),0n],a=run(q,adj.map((L,i)=>[i,...L])),b=run(q,lists);if(a.robust)ck(JSON.stringify(a.path)===JSON.stringify(b.path));paths.push({q:i,robust:a.robust,matched:JSON.stringify(a.path)===JSON.stringify(b.path),steps:a.path.length})}
console.log(JSON.stringify({assertions,kernelCalls,gridPoints,projectionChecks,simplexCandidates,exactFallbacks,banks,sharp,paths,prunedDegree:lists.map(L=>L.length),originalDegree:adj.map(L=>L.length+1)}));
