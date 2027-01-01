"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}

function faceCatalog(P,d){
 let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set;
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>[1,...P[i]]));if(!z)return null;sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)for(let A=F;A;A=(A-1)&F)faces.add(A)}
 ck(ids(N).every(i=>faces.has(1<<i)),"convex position");
 return {sg,faces};
}
function gale(P,d){
 let n=P.length,ell=n-d-1,H=P.map(row=>[1n,...row.map(BigInt)]),A=H[0].map((_,j)=>H.slice(0,d+1).map(row=>row[j])),D=det(A),Z=Array.from({length:n},()=>Array(ell).fill(0n)),sg=D>0n?1n:-1n;
 for(let j=0;j<ell;j++){for(let i=0;i<=d;i++)Z[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?H[d+1+j][k]:v)));Z[d+1+j][j]=sg*D}
 for(let c=0;c<ell;c++)for(let k=0;k<=d;k++)ck(H.reduce((s,row,i)=>s+row[k]*Z[i][c],0n)===0n,"kernel");
 return Z
}
const stats={stocks:0,galeMinors:0,conicContainmentTests:0,nonfaces:0,booleanClasses:0,intervalElements:0,repairMembershipChecks:0,maskCatalogChecks:0,facePolynomialRows:0,facetCountInvariant:0,intervalTypes:{},rows:[]};
function bank(P,tag,strict=true){
 const n=P.length,d=P[0].length,N=(1<<n)-1,t=n-d-2,ell=t+1,fc=faceCatalog(P,d);
 if(!fc){if(strict)throw Error("GP");return false}if(t<1){stats.stocks++;return true}
 const {sg,faces}=fc,G=gale(P,d),mins=new Map,contains=Array.from({length:n},()=>[]);
 for(let F of sub(N,ell)){
  let ii=ids(F),D=det(ii.map(i=>G[i]));ck(D!==0n,"Gale GP");mins.set(F,D);stats.galeMinors++;
  for(let j of ids(N^F)){let ok=true;for(let i=0;i<ell;i++){stats.conicContainmentTests++;let z=det(ii.map((u,k)=>G[k===i?j:u]));if(z*D<=0n){ok=false;break}}
   if(ok)contains[j].push(F);
  }
 }
 function inCone(i,S){return !!(S&(1<<i))||contains[i].some(F=>(F&S)===F)}
 const all=new Map,classes=new Map,byCount=new Map;
 for(let r=2;r<=d+1;r++)for(let A of sub(N,r)){
  let q=d-r+1,outs=N^A,C=[];
  if(!q){C=ids(outs).map(i=>1<<i)}
  else for(let F of sub(outs,q+1)){
    let U=A|F,sign=0,ok=true;for(let j of ids(F)){let s=sg[U^(1<<j)]*(pc(U&((1<<j)-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)C.push(F)
  }
  ck(!!C.length===(r===d+1||!faces.has(A)),"nonface catalog");
  if(!C.length)continue;
  stats.nonfaces++;let R=C.reduce((s,F)=>s&F,outs),E=0,M=0;
  for(let i of ids(outs)){if(!inCone(i,outs^(1<<i)))E|=1<<i;stats.repairMembershipChecks++}
  ck(R===(outs^E),"Gale extreme iff not repair");
  for(let i of ids(A))if(!inCone(i,outs))M|=1<<i;
  let L=N^E;
  ck((M&A)===M&&(A&L)===A&&pc(M)>=2&&pc(L)<=d+1,"Boolean endpoints");
  ck((R|A)===L,"upper endpoint");
  const norm=C.map(F=>outs^F).sort((a,b)=>a-b),key=M+","+L;
  let old=classes.get(key);
  if(old){ck(eq(old.catalog,norm),"same cone facet masks");stats.facetCountInvariant++;stats.maskCatalogChecks+=norm.length;old.members.push(A)}
  else classes.set(key,{M,L,catalog:norm,members:[A]});
  all.set(A,key);const rs=r+","+pc(R);byCount.set(rs,(byCount.get(rs)||0)+1);
 }
 let predicted=new Map,seen=new Set;
 for(let [key,Z] of classes){let {M,L,members}=Z,K=L^M,u=pc(M),k=pc(K),uk=u+","+k;stats.booleanClasses++;stats.intervalTypes[uk]=(stats.intervalTypes[uk]||0)+1;
  ck(members.length===(1<<k),"full interval length");
  for(let X=K;;X=(X-1)&K){let A=M|X;ck(!seen.has(A)&&all.get(A)===key,"full disjoint Boolean interval");seen.add(A);stats.intervalElements++;
   let rs=pc(A)+","+pc(L^A);predicted.set(rs,(predicted.get(rs)||0)+1);
   if(!X)break
  }
 }
 ck(seen.size===all.size&&predicted.size===byCount.size&&Array.from(byCount).every(([k,v])=>predicted.get(k)===v),"global bivariate polynomial");stats.facePolynomialRows+=byCount.size;
 stats.rows.push({tag,d,n,nonfaces:all.size,classes:classes.size});stats.stocks++;return true
}
function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
for(let d=2;d<=6;d++)for(let j=0;j<7;j++){let n=d+2+(j%4);for(;;){let P=[];for(let i=0;i<n;i++){let x=Array.from({length:d-1},()=>rnd(2001)-1000);P.push([...x,x.reduce((a,b)=>a+b*b,0)])}if(bank(P,"paraboloid-"+d+"-"+j,false))break}}
let P6=[[2,0,0,0],[-2,0,0,0],[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]];bank(P6,"sharp-six");
let P7=P6.map(p=>p.map(x=>4010*x));P7.push([401,3590,4390,4010]);bank(P7,"sharp-seven");
for(let n=6;n<=11;n++){let P=Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]);bank(P,"cyclic-"+n)}

function twoSector(n){let H=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]];
for(let i=6;i<n;i++){let k=i===6?1:2;for(;;){let z=Array.from({length:4},(_,j)=>j===k?0n:BigInt(rnd(41)-20));let D=10000n,s=z.reduce((a,b)=>a+b*b,0n),row=[D*D+s,...z.map((x,j)=>j===k?D*D-s:2n*D*x)],A=[...H,row],N=(1<<A.length)-1;if(!sub(N,5).every(t=>det(ids(t).map(j=>A[j]))!==0n))continue;H=A;break}}
let D=H.reduce((a,p)=>a*p[0],1n);for(let p of H)ck(p.slice(1).reduce((a,b)=>a+b*b,0n)===p[0]*p[0],"sphere");return H.map(p=>p.slice(1).map(x=>D/p[0]*x))}
for(let n=8;n<=11;n++)bank(twoSector(n),"two-sector-"+n);

function t2bank(p){let H0=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]],C=[[3n,0n,0n],[0n,3n,0n],[0n,0n,3n],[-1n,-2n,-2n]],al=[1n,2n,2n,3n];for(;;){let H=H0.slice(),aa,bb;
if(p===1){aa=[0,1,2,3];bb=[0,2,1,3]}else {aa=Array.from({length:4},(_,k)=>k<p?p-1-k:100);bb=Array.from({length:4},(_,k)=>k<p?k*(k+1)/2:100)}
for(let j=0;j<2;j++){let c=(j?bb:aa).map((v,k)=>v?al[k]*(10000n*BigInt(v)+BigInt(rnd(101))):0n),x=C[0].map((_,k)=>-C.reduce((s,row,i)=>s+c[i]*row[k],0n)),D=10n**10n,S=x.reduce((s,v)=>s+v*v,0n);H.push([D*D+S,(j?-1n:1n)*(D*D-S),...x.map(v=>2n*D*v)])}
if(sub(255,5).some(t=>det(ids(t).map(i=>H[i]))===0n))continue;
let D=H.reduce((a,p)=>a*p[0],1n);for(let a of H)ck(a.slice(1).reduce((s,v)=>s+v*v,0n)===a[0]*a[0],"sphere");return H.map(a=>a.slice(1).map(v=>D/a[0]*v))}}
for(let p=1;p<=4;p++)bank(t2bank(p),"t2p-"+p);
console.log(JSON.stringify(stats,null,2));
