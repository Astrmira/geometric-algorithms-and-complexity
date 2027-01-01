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

const res={banks:[],attempts:0,cocircuits:0,localSignCompletions:0,projectiveChambers:0,simplicialChambers:0,saturations:0,linkChecks:0,incidenceChecks:0,interiorSignChecks:0};
function check(P,d,tag){let n=P.length,N=(1<<n)-1,m=d/2,ell=n-d-1,F=faceCatalog(P,d);if(!F||!sub(N,m).every(A=>F.faces.has(A)))return false;
 let G=gale(P,d),ch=new Map;
 for(let Z of sub(N,ell-1)){
  let pos=0;for(let i of ids(N^Z)){let z=det([...ids(Z),i].map(i=>G[i]));ck(z!==0n,"simple arrangement");if(z>0n)pos|=1<<i}
  ck(pc(pos)===m+1,"balanced cocircuit");res.cocircuits++;
  for(let X=Z;;X=(X-1)&Z){let T=pos|X,k=Math.min(T,N^T);if(!ch.has(k))ch.set(k,new Set);ch.get(k).add(Z);res.localSignCompletions++;if(!X)break}
 }
 let sp=[],classes=[],aa=Array(n).fill(0),rr=Array(n).fill(0),ee=Array(n).fill(0);
 for(let [T,S] of ch){if(S.size!==ell)continue;
  let E=Array.from(S).reduce((s,z)=>s|z,0);ck(pc(E)===ell,"simplex facet labels");ck(E===(E&T)||!(E&T),"balance forces monochromatic facets");
  let A=E&T?N^T:T,R=(N^A)&~E;
  ck(pc(A)===m+1&&pc(R)===m,"extremal signs");sp.push(A);classes.push({A,R,E});
  for(let Z of S){ck((Z&E)===Z&&pc(Z)===ell-1,"simple ray contact");res.interiorSignChecks++}
  ids(A).forEach(i=>aa[i]++);ids(R).forEach(i=>rr[i]++);ids(E).forEach(i=>ee[i]++);
 }
 let sat=new Map;
 for(let A of sub(N,m+1)){if(F.faces.has(A))continue;
  let R=N^A,c=0;
  for(let C of sub(N^A,m+1)){let U=A|C,sign=0,ok=true;for(let j of ids(C)){let s=F.sg[U^(1<<j)]*(pc(U&((1<<j)-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok){R&=C;c++}}
  if(pc(R)===m){ck(c===n-d-1,"minimum circuit count");sat.set(A,R)}
 }
 ck(sat.size===sp.length&&classes.every(({A,R})=>sat.get(A)===R),"complete tope-to-saturation");
 let minlink=0;
 for(let R of sub(N,m)){let vertices=0;for(let i of ids(N^R))if(F.faces.has(R|(1<<i)))vertices|=1<<i;
   if(pc(vertices)===m+1){ck(sat.get(vertices)===R,"actual minimal link");minlink++;res.linkChecks++}
 }
 ck(minlink===sat.size&&sat.size>=n,"Shannon lower");
 for(let i=0;i<n;i++){ck(aa[i]+rr[i]>=2*m+1&&ee[i]>=ell,"Shannon incidence");res.incidenceChecks++}
 res.projectiveChambers+=ch.size;res.simplicialChambers+=sp.length;res.saturations+=sat.size;
 res.banks.push({tag,d,n,cells:ch.size,s:sp.length,aa,rr,ee,diff:aa.map((a,i)=>a-rr[i])});return true;
}
for(let d of [4,6,8])for(let n=d+3;n<=Math.min(d+6,13);n++){
 let P=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i)**BigInt(j+1)));
 ck(check(P,d,"cyclic-"+d+"-"+n))
}
function randomSphere(d,n){
 let H=[];for(let j=0;j<n;j++){let x=Array.from({length:d-1},()=>BigInt(rnd(101)-50)),D=50n,s=x.reduce((a,b)=>a+b*b,0n);H.push([D*D+s,(j%2?-1n:1n)*(D*D-s),...x.map(v=>2n*D*v)])}
 let L=H.reduce((s,row)=>s*row[0],1n);return H.map(row=>row.slice(1).map(v=>v*(L/row[0])));
}
// Reproduce the exact deterministic accepted source banks from the bounded
// exploratory search; skipped rejected candidates need no hull enumeration.
// Draw counts preserve the original fixed PRNG state at each selected stock.
for(const [d,n,draws,keep] of [[4,7,75,[39,53,63,64,72,74]],[4,8,2000,[945,1672,1710]],[4,9,10000,[]],[6,9,143,[70,72,115,142]],[6,10,10000,[]]]){
 for(let trial=0;trial<draws;trial++){res.attempts++;let P=randomSphere(d,n);if(keep.includes(trial))ck(check(P,d,"sphere-"+d+"-"+n+"-"+trial),"fixed selected GP neighborly stock")}
}
console.log(JSON.stringify(res,null,2))

