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

const stats={stocks:0,barycentricSigns:0,basisTests:0,chamberCompletions:0,projectiveChambers:0,coherentBases:0,simplicialChambers:0,oneSided:0,twoSided:0,oneSidedRepairChecks:0,actualLinkChecks:0,twoSidedNonfaceChecks:0,incidenceChecks:0,oddNeighborly:0,evenNeighborly:0,rows:[]};
function bank(P,tag,strict=true){let n=P.length,N=(1<<n)-1,d=P[0].length,ell=n-d-1,H=P.map(row=>[1,...row]),fc=faceCatalog(P,d);if(!fc){if(strict)throw Error("GP");return false}if(ell<2){stats.stocks++;return true}
 const {sg,faces}=fc,G=gale(P,d),ch=new Map;
 for(let Z of sub(N,ell-1)){let pos=0;for(let j of ids(N^Z)){const z=det([...ids(Z),j].map(i=>G[i]));ck(z!==0n);if(z>0n)pos|=1<<j}
  for(let X=Z;;X=(X-1)&Z){let y=pos|X,u=Math.min(y,N^y);if(!ch.has(u))ch.set(u,new Set);ch.get(u).add(Z);stats.chamberCompletions++;if(!X)break}
 }
 let S=new Map;
 for(let [T,zeros] of ch)if(zeros.size===ell){let E=Array.from(zeros).reduce((s,x)=>s|x,0);ck(pc(E)===ell,"simplex facet count");let K=N^E;ck(!S.has(K),"one chamber per basis");S.set(K,{T,E})}
 let total=0,one=0,two=0,inc=Array(n).fill(0),m=Math.floor(d/2)+1,neighbor=sub(N,Math.floor(d/2)).every(F=>faces.has(F));
 if(neighbor){if(d%2)stats.oddNeighborly++;else stats.evenNeighborly++}
 for(let K of sub(N,d+1)){
   const E=N^K,kk=ids(K);let first=0,types=new Set,co=true,signs=new Map;stats.basisTests++;
   for(let w of ids(E)){
    let pos=0;for(let j=0;j<kk.length;j++){let z=det(kk.map((i,k)=>H[k===j?w:i]));ck(z!==0n);stats.barycentricSigns++;if((z>0n?1:-1)===sg[K])pos|=1<<kk[j]}
    ck(pos!==0&&pos!==K,"true extrema");
    if(!first)first=Math.min(pos,K^pos);if(Math.min(pos,K^pos)!==first)co=false;
    types.add(pos);signs.set(w,pos)
   }
   ck(co===S.has(K),"coherence iff simplicial chamber");
   if(!co)continue;
   total++;ids(K).forEach(i=>inc[i]++);let {T}=S.get(K),A=statesign(first,T,K);ck(A,"coherent partition sign");
   // Directly verify the complete chamber sign vector by choosing signs of dual basis directions.
   const k0=kk[0],tauK=T&K;
   for(let w of ids(E)){let pos=signs.get(w),tauW=!!(T&(1<<w));let actual=tauW?(K^pos):pos;ck(actual===tauK,"exact original tope signs")}
   if(types.size===1){one++;stats.oneSided++;const A=[...types][0],R=K^A;ck(!faces.has(A)&&faces.has(R),"one-sided actual missing/face");
    for(let a of ids(A))ck(faces.has(A^(1<<a))||pc(A)===1,"minimal nonface");
    let nearby=0;for(let i of ids(N^R))if(faces.has(R|(1<<i)))nearby|=1<<i;ck(nearby===A,"exact actual minimum link");stats.actualLinkChecks++;
    let q=d-pc(A)+1,C=[];
    for(let F of sub(N^A,q+1)){let U=A|F,ss=0,ok=true;for(let j of ids(F)){let s=sg[U^(1<<j)]*(pc(U&((1<<j)-1))%2?-1:1);if(ss&&s!==ss){ok=false;break}ss=s}if(ok)C.push(F)}
    ck(C.length===pc(E)&&ids(E).every(w=>C.includes(R|(1<<w))),"actual saturated catalog");stats.oneSidedRepairChecks+=C.length;
    if(neighbor){if(d%2)ck((pc(A)===m&&pc(R)===m)||(pc(A)===m+1&&pc(R)===m-1),"odd one-side types");else ck(pc(A)===m&&pc(R)===m-1,"even type")}
   }else{two++;stats.twoSided++;ck(types.size===2&&types.has(first)&&types.has(K^first),"two signs");
    ck(!faces.has(first)&&!faces.has(K^first),"two disjoint nonfaces");stats.twoSidedNonfaceChecks+=2;
    if(neighbor){ck(d%2===1&&pc(first)===m&&pc(K^first)===m,"neighborly two-sided parity")}
   }
 }
 ck(total===S.size&&total>=n,"Shannon total");
 for(let v of inc){ck(v>=d+1&&total-v>=ell,"Shannon incidence");stats.incidenceChecks++}
 stats.stocks++;stats.projectiveChambers+=ch.size;stats.coherentBases+=total;stats.simplicialChambers+=S.size;
 stats.rows.push({tag,n,d,chambers:ch.size,total,one,two,neighbor,minInc:Math.min(...inc)});
 return true;
}
function statesign(first,T,K){return (T&K)===first||(T&K)===(K^first)}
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

for(let d of [3,5,7])for(let n=d+3;n<=d+5;n++){let P=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>BigInt(i)**BigInt(j+1)));bank(P,"odd-cyclic-"+d+"-"+n)}
console.log(JSON.stringify(stats,null,2))
