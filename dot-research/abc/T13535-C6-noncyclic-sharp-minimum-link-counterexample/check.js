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


function lex(G,I,ss){let r=G[0].length,n=G.length,max=0n;
 for(let F of sub((1<<n)-1,r-1))for(let i of I){let z=absBig(det([...ids(F),i].map(j=>G[j])));if(z>max)max=z}
 let M=2n,row;
 for(;;M++){
  row=Array.from({length:r},(_,k)=>I.reduce((s,i,j)=>s+BigInt(ss[j])*G[i][k]*M**BigInt(r-1-j),0n));
  let good=true;
  for(let F of sub((1<<n)-1,r-1)){let a=0n;for(let j=0;j<r&&!a;j++)a=BigInt(ss[j])*det([...ids(F),I[j]].map(i=>G[i]));let b=det([...ids(F).map(i=>G[i]),row]);if(a*b<=0n){good=false;break}}
  if(good)break;
 }
 return {row,M}
}
let G=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n],[-1n,-1n,-1n]],W=[1n,1n,1n,1n],steps=[];
for(let [I,ss] of [[[2,3,1],[-1,1,-1]],[[0,2,5],[-1,-1,1]]]){
 let n=G.length,P=lex(G,I,ss);G.push(P.row);let Q=lex(G,[n,...I.slice(0,2)],[-1,-1,-1]);G.push(Q.row);
 W[I[0]]+=Q.M;W[I[1]]+=1n;W.push(Q.M**2n,1n);steps.push({I,ss,Mp:String(P.M),Mq:String(Q.M)});
}
const raw=G.map(row=>row.map(String));G=G.map((row,i)=>row.map(x=>x*W[i]));const n=G.length,r=3,d=4,N=(1<<n)-1;
for(let j=0;j<r;j++)ck(G.reduce((s,row)=>s+row[j],0n)===0n,"balanced affine Gale normalization");
let A=G[0].map((_,j)=>G.slice(0,r).map(row=>row[j])),D=det(A),sg=D>0n?1n:-1n,H=Array.from({length:n},()=>Array(d).fill(0n));
for(let j=0;j<d;j++){for(let i=0;i<r;i++)H[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?G[r+j][k]:v)));H[r+j][j]=sg*D}
for(let j=0;j<d;j++)for(let k=0;k<r;k++)ck(G.reduce((s,row,i)=>s+row[k]*H[i][j],0n)===0n,"true affine Gale kernel");
let Y=faceCatalog(H,d);ck(Y&&sub(N,2).every(E=>Y.faces.has(E)),"actual GP neighborly");
let F=sub(N,4).filter(A=>Y.faces.has(A)),E=sub(N,2).map(A=>({edge:ids(A),deg:F.filter(B=>(A&B)===A).length}));
let min=E.filter(x=>x.deg===3).map(x=>x.edge),hist={};for(let e of E)hist[e.deg]=(hist[e.deg]||0)+1;
const C=Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]),Z=faceCatalog(C,d),Fcyc=sub(N,4).filter(A=>Z.faces.has(A)),HC={};for(let A of sub(N,2)){let v=Fcyc.filter(f=>(f&A)===A).length;HC[v]=(HC[v]||0)+1}
ck(min.length===n&&JSON.stringify(hist)!==JSON.stringify(HC),"sharp noncyclic");
function gcd(a,b){a=absBig(a);b=absBig(b);while(b){[a,b]=[b,a%b]}return a}
const gg=H.flat().reduce((s,x)=>gcd(s,x),0n),P=H.map(row=>row.map(x=>String(x/gg)));
console.log(JSON.stringify({steps,rawGale:raw,weights:W.map(String),physicalIntegerCoordinates:P,facets:F.map(ids),minLinks:min,edgeHistogram:hist,cyclicEdgeHistogram:HC},null,2));

