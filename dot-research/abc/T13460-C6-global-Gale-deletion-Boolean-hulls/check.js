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

function makeStock(t,p,kind){
 let H=kind==="cyclic"?cyclic(t,p):stacked(t,p),n0=H.length;
 // Strictly convex-combination interior labels; use cyclic source for GP, or perturb
 // stacked hull by tiny integer coordinates before adding interiors.
 if(!sub((1<<H.length)-1,t+1).every(F=>det(ids(F).map(i=>H[i])))){
   let target=facets(H,t);
   for(let scale=1024n;;scale*=32n){
     let J=H.map(row=>[row[0]*scale,...row.slice(1).map(x=>x*scale+BigInt(rnd(997)))]);
     if(eq(facets(J,t),target)&&sub((1<<J.length)-1,t+1).every(F=>det(ids(F).map(i=>J[i])))){H=J;break}
   }
 }
 while(H.length<t+4){
   let W=H.slice(0,n0).map(row=>BigInt(1+rnd(100003))),L=H.slice(0,n0).reduce((s,row)=>lcm(s,row[0]),1n);
   let Q=prim([W.reduce((s,x)=>s+x,0n)*L,...H[0].slice(1).map((_,j)=>W.reduce((s,w,i)=>s+w*H[i][j+1]*(L/H[i][0]),0n))]);
   let J=[...H,Q];if(sub((1<<J.length)-1,t+1).every(F=>det(ids(F).map(i=>J[i]))))H=J;
 }
 return H
}
function exactSphere(B,res){
 const C=[[3n,0n,0n],[0n,3n,0n],[0n,0n,3n],[-1n,-2n,-2n]],al=[1n,2n,2n,3n],H=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]];
 let rays=[];
 for(let i=0;i<B.length;i++){
   const b=B[i],x=C[0].map((_,k)=>-C.reduce((s,row,j)=>s+al[j]*b[j]*row[k],0n)),D0=64n*x.reduce((s,z)=>s+absBig(z),1n),S=x.reduce((s,z)=>s+z*z,0n);
   for(let k=0n;;k++){const D=D0+k,row=[D*D+S,(i%2?-1n:1n)*(D*D-S),...x.map(z=>2n*D*z)];
     let J=[...H,row],ok=true;
     for(let F of sub((1<<H.length)-1,4)){res.gpTrials++;if(!det([...ids(F),H.length].map(a=>J[a]))){ok=false;break}}
     if(ok){H.push(row);rays.push([6n*D,D*D+S]);break}
     ck(k<100000n,"no radial choice");
   }
 }
 // An explicit rational kernel for the projected matrix (all site coords scaled positively):
 // extras k has coefficient 1 for its own parameter, seed c_i coefficient alpha_i*s_k*b_ki.
 // seed t+1 parameter column is alpha_i. Check in common denominators.
 for(let k=0;k<B.length;k++){
   let [a,b]=rays[k];
   for(let z=0;z<3;z++){
     let sum=H[6+k][2+z]*3n;
     sum+=a*C.reduce((s,row,j)=>s+al[j]*B[k][j]*row[z],0n);
     ck(sum===0n,"exact projective kernel");
     res.kernelEntries++;
   }
 }
 H.forEach(row=>{ck(row.slice(1).reduce((s,x)=>s+x*x,0n)===row[0]**2n);res.spherePoints++});
 return H;
}
const res={banks:[],gpTrials:0,kernelEntries:0,spherePoints:0,galeOrderTypes:0,deletedStocks:0,radonTests:0,facetMatches:0,repairMatches:0,repairedByDropping:0,newlyExposed:0};
for(let t=2;t<=5;t++)for(let p=1;p<=4;p++)for(let kind of ["cyclic","stacked"]){
 const K=makeStock(t,p,kind),F=facets(K,t),{Z,H}=inverse(K,t,F[(t+p)%F.length]),N=(1<<(t+4))-1,P=exactSphere(Z,res);
 const map=Array.from({length:t+4},(_,j)=>j<t?6+j:2+j-t),K2=auxiliary(Z,[0,1,2,3]);let s0=0;
 for(let D of sub(N,t+1)){
  let s=det(ids(D).map(i=>H[i]))*det(ids(D).map(i=>K2[i]));
  ck(s!==0n,"input GP preserved");let u=s>0n?1:-1;if(!s0)s0=u;ck(s0===u,"exact projective oriented matroid");
  res.galeOrderTypes++;
 }
 const PN=(1<<P.length)-1,asPhys=F=>ids(F).reduce((s,j)=>s|(1<<map[j]),0);
 const base=facets(K2,t),baseExtreme=base.reduce((s,F)=>s|F,0),baseRepair=N^baseExtreme;
 let bank={t,p,kind,baseFacets:base.length,deletions:0,facetMatches:0,repairMatches:0};
 ck(pc(baseRepair)===4-p,"initial repair count");
 for(let D=0;D<=N;D++)if(pc(D)<=2){
   let keep=ids(N^D),small=keep.map(i=>K2[i]),fac=facets(small,t).map(F=>ids(F).reduce((s,i)=>s|(1<<keep[i]),0));
   let A=3|asPhys(D),q=3-pc(D),C=[];
   for(let F of sub(PN^A,q+1)){let U=A|F,sign=0,ok=true;res.radonTests++;
     for(let j of ids(F)){let x=det(ids(U^(1<<j)).map(i=>P[i]))*(pc(U&((1<<j)-1))%2?-1n:1n),s=x>0n?1:-1;
       if(sign&&s!==sign){ok=false;break}sign=s}
     if(ok)C.push(F)
   }
   ck(C.length>0,"upward nonface");
   let expected=fac.map(F=>asPhys(N^D^F)).sort((a,b)=>a-b);C.sort((a,b)=>a-b);
   ck(eq(C,expected),"all physical positive circuit masks in nested nonface");
   const repair=C.reduce((s,F)=>s&F,PN^A),actualEx=fac.reduce((s,F)=>s|F,0),repairK=(N^D)&~actualEx;
   ck(repair===asPhys(repairK),"all repair masks");
   ck((repairK&~baseRepair)===0,"repair monotonicity");
   if(!(D&baseExtreme)){ck(eq(fac.slice().sort((a,b)=>a-b),base.slice().sort((a,b)=>a-b)),"delete only interior");res.repairedByDropping++}
   res.newlyExposed+=pc(actualEx&baseRepair);bank.deletions++;res.deletedStocks++;bank.facetMatches+=C.length;res.facetMatches+=C.length;bank.repairMatches++;res.repairMatches++;
 }
 res.banks.push(bank);
}
console.log(JSON.stringify(res,null,2));

