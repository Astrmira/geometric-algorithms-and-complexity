"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}

function facets(H,d){
  const N=(1<<H.length)-1,out=[];
  for(const F of sub(N,d)){
    let side=0,good=true;
    for(let z=N^F;z;z&=z-1){let w=z&-z,D=det([...ids(F),ids(w)[0]].map(i=>H[i]));
      if(D===0n){good=false;break}
      const s=D>0n?1:-1;if(side&&s!==side){good=false;break}side=s;
    }
    if(good)out.push(F);
  }
  return out.sort((a,b)=>a-b);
}
function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function binom(n,k){if(k<0||k>n)return 0;let c=1;for(let i=1;i<=k;i++)c=c*(n+1-i)/i;return Math.round(c)}
function gcd(a,b){a=absBig(a);b=absBig(b);while(b){[a,b]=[b,a%b]}return a}
function prim(a){let g=a.reduce((s,x)=>gcd(s,x),0n);return a.map(x=>x/g)}
function frac(a,b){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const lcm=(a,b)=>a/gcd(a,b)*b;
function plus([a,b],[c,d]){return frac(a*d+c*b,b*d)}
function minus([a,b],[c,d]){return frac(a*d-c*b,b*d)}
function less([a,b],[c,d]){return a*d<c*b}
function homSum(rows){let L=rows.reduce((s,x)=>lcm(s,x[0]),1n);return prim([L*BigInt(rows.length),...rows[0].slice(1).map((_,j)=>rows.reduce((s,x)=>s+x[j+1]*(L/x[0]),0n))])}
function cyclic(t,p){return Array.from({length:t+p},(_,k)=>[1n,...Array.from({length:t},(_,j)=>BigInt(k)**BigInt(j+1))])}
function stacked(t,p){
 let H=Array.from({length:t+1},(_,k)=>[1n,...Array.from({length:t},(_,j)=>k===j+1?1n:0n)]),center=homSum(H);
 for(let k=1;k<p;k++){
  let old=facets(H,t),F=old[(k*13+t)%old.length],u=homSum(ids(F).map(i=>H[i]));let Q;
  for(let m=2n;;m*=2n){
    // u + (u-center)/m
    let L=lcm(u[0],center[0]);
    Q=prim([m*L,...u.slice(1).map((v,j)=>(m+1n)*v*(L/u[0])-center[j+1]*(L/center[0]))]);
    let J=facets([...H,Q],t),want=old.filter(x=>x!==F).concat(ids(F).map(i=>(F^(1<<i))|(1<<H.length))).sort((a,b)=>a-b);
    if(eq(J,want))break;
  }
  H.push(Q);
 }
 return H
}
function auxiliary(B,active){
 const t=B.length,H=[];
 for(let j=0;j<t;j++)H.push([1n,...Array.from({length:t},(_,i)=>i===j?1n:0n)]);
 for(let k of active){let a=B.map(row=>row[k]);H.push([1n+a.reduce((s,x)=>s+x,0n),...a])}
 return H
}
function envelopeFacets(B,active){
 const t=B.length,p=B[0].length,N=(1<<t)-1,Kall=(1<<p)-1,ans=[N];
 for(let X=1;X<=N;X++){
 let h=pc(X),xx=ids(X);if(h>p)continue;
 for(let K of sub(Kall,h)){
 let kk=ids(K),M=[Array(h).fill(1n),...kk.slice(1).map(k=>xx.map(j=>B[j][k]-B[j][kk[0]]))],de=det(M);if(!de)continue;
 let lam=xx.map((_,j)=>det(M.map((row,i)=>row.map((v,k)=>k===j?(i===0?1n:0n):v)))*(de>0n?1n:-1n));
 if(lam.some(x=>x<=0n))continue;
 let g=Array.from({length:p},(_,k)=>xx.reduce((s,j,i)=>s+lam[i]*B[j][k],0n)),mn=g.reduce((a,b)=>a<b?a:b),K0=g.reduce((s,x,k)=>x===mn?s|(1<<k):s,0);
 if(K!==K0)continue;
 ck(kk.every(k=>active.includes(k)),"inactive envelope");
 let F=(N^X)|kk.reduce((s,k)=>s|(1<<(t+active.indexOf(k))),0);ans.push(F)
 }
 }
 return ans.sort((a,b)=>a-b)
}
function inverse(K,t,S){
 const ord=ids(S).concat(ids(((1<<K.length)-1)^S)),H=ord.map(i=>K[i]);
 let M=H[0].map((_,k)=>H.slice(0,t+1).map(row=>row[k])),D=det(M);ck(D!==0n);
 let cols=H.slice(t).map(row=>Array.from({length:t+1},(_,j)=>det(M.map((r,i)=>r.map((v,k)=>k===j?row[i]:v)))));
 let F=cols.map(row=>{ck(row[t]*D>0n,"positive outsider chart");return row.slice(0,t).map(x=>frac(x,row[t]))});
 let B=Array.from({length:t},(_,j)=>{let a=F.map(row=>row[j]),m=a.reduce((u,v)=>less(u,v)?u:v);return a.map(x=>minus(x,m))});
 ck(B.every(row=>row.filter(x=>x[0]===0n).length===1),"unique corner");
 let L=B.flat().reduce((s,x)=>lcm(s,x[1]),1n),Z=B.map(row=>row.map(([x,y])=>x*L/y));return {Z,H,ord}
}
function sphere(B){
 const C=[[3n,0n,0n],[0n,3n,0n],[0n,0n,3n],[-1n,-2n,-2n]],al=[1n,2n,2n,3n],H=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]];
 for(let i=0;i<B.length;i++){
   const b=B[i],x=C[0].map((_,k)=>-C.reduce((s,row,j)=>s+al[j]*b[j]*row[k],0n)),D=64n*(x.reduce((s,z)=>s+absBig(z),1n)),S=x.reduce((s,z)=>s+z*z,0n);
   H.push([D*D+S,(i%2?-1n:1n)*(D*D-S),...x.map(z=>2n*D*z)]);
 }
 return H;
}
const res={banks:[],auxiliaryFacets:0,physicalRadons:0,gpTests:0,spherePoints:0,boundTests:0};
for(let t=2;t<=6;t++)for(let p=1;p<=4;p++)for(let kind of ["cyclic","stacked"]){
 const K=kind==="cyclic"?cyclic(t,p):stacked(t,p),kf=facets(K,t),{Z,H,ord}=inverse(K,t,kf[(t+p)%kf.length]);
 const target=facets(H,t),active=Array.from({length:p},(_,j)=>j);
 ck(target.length===kf.length,"label permutation");
 ck(eq(target,facets(auxiliary(Z,active),t)),"projective inverse exact facet masks");
 let L=Z.flat().reduce((s,x)=>s+x,1n),B0=Z.map(row=>row.concat(Array(4-p).fill(2n*L))),B,P,trial=0;
 for(let scale=1024n;;scale*=32n){
   trial++;
   B=B0.map(row=>row.map(x=>x?x*scale+BigInt(rnd(1021)):0n));
   if(!eq(target,facets(auxiliary(B,active),t)))continue;
   if(!eq(target,envelopeFacets(B,active)))continue;
   P=sphere(B);let N=(1<<P.length)-1,ok=true;
   for(let F of sub(N,5)){res.gpTests++;if(!det(ids(F).map(i=>P[i]))){ok=false;break}}
   if(ok)break;
   ck(trial<=80,"perturbation failure");
 }
 for(const row of P){ck(row.slice(1).reduce((s,x)=>s+x*x,0n)===row[0]**2n,"true unit sphere");res.spherePoints++}
 let q=3,n=P.length,N=(1<<n)-1,Cmask=60,Raw=[];
 for(let F of sub(N^3,4)){let U=F|3,sign=0,ok=true;for(let j of ids(F)){let z=det(ids(U^(1<<j)).map(i=>P[i]))*(pc(U&((1<<j)-1))%2?-1n:1n);
 let s=z>0n?1:-1;if(sign&&s!==sign){ok=false;break}sign=s}if(ok)Raw.push(F);res.physicalRadons++}
 ck(Raw.includes(Cmask),"seed circuit");
 const predicted=target.map(F=>{if(F===(1<<t)-1)return Cmask;
 let old=active.reduce((s,k)=>F&(1<<(t+k))?s:s|(1<<(2+k)),0)|Array.from({length:4-p},(_,j)=>1<<(2+p+j)).reduce((s,v)=>s|v,0);
 let extras=Array.from({length:t},(_,j)=>F&(1<<j)?0:1<<(6+j)).reduce((s,v)=>s|v,0);
 return old|extras;}).sort((a,b)=>a-b);
 Raw.sort((a,b)=>a-b);ck(eq(Raw,predicted),"all facet-labelled physical positive circuits");
 let repair=Raw.reduce((s,x)=>s&x,N^3);ck(pc(repair)===4-p,"repair cardinality");
 let m=Math.floor(t/2),v=t+p,min=2+(t-1)*p,max=t%2?2*binom(v-m-1,m):binom(v-m,m)+binom(v-m-1,m-1);
 ck(target.length>=min&&target.length<=max,"LBT/UBT");ck(target.length===(kind==="stacked"?min:max),"sharp");
 res.boundTests++;res.auxiliaryFacets+=target.length;res.banks.push({t,p,kind,circuits:Raw.length,repair:pc(repair),min,max,trial});
}
console.log(JSON.stringify(res,null,2));

