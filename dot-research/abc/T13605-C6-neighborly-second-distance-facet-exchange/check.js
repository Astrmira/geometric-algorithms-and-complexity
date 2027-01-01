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


function getCh(G,r){let n=G.length,sg=new Map;for(let F of sub((1<<n)-1,r)){let z=det(ids(F).map(i=>G[i]));ck(z!==0n,"uniform G");sg.set(F,z>0n?1:-1)}return sg}
function checkBalance(G,r,res){let n=G.length,N=(1<<n)-1;for(let Z of sub(N,r-1)){let p=0;for(let i of ids(N^Z)){let z=det([...ids(Z),i].map(j=>G[j]));ck(z!==0n,"rank");if(z>0n)p++}ck(p===(n-r+1)/2,"perfect balance");res.balanceChecks++}}
function lex(G,I,ss,res){let r=G[0].length,n=G.length,FF=sub((1<<n)-1,r-1),targets=FF.map(F=>{let a=0n;for(let j=0;j<r&&!a;j++)a=BigInt(ss[j])*det([...ids(F),I[j]].map(i=>G[i]));ck(a!==0n);return a>0n?1n:-1n});
 let M=2n,row;
 for(;;M*=2n){row=Array.from({length:r},(_,k)=>I.reduce((s,i,j)=>s+BigInt(ss[j])*G[i][k]*M**BigInt(r-1-j),0n));let ok=true;
   for(let k=0;k<FF.length;k++){res.lexDeterminants++;if(det([...ids(FF[k]).map(i=>G[i]),row])*targets[k]<=0n){ok=false;break}}
   if(ok)break
 }
 return {row,M}
}
function appendPair(G,W,I,ss,res){let r=G[0].length,n=G.length,P=lex(G,I,ss,res);G.push(P.row);let Q=lex(G,[n,...I.slice(0,-1)],Array(r).fill(-1),res);G.push(Q.row);
 for(let j=0;j<r-1;j++)W[I[j]]+=Q.M**BigInt(r-2-j);W.push(Q.M**BigInt(r-1),1n);
}
function physical(G,W,res){let n=G.length,r=G[0].length,d=n-r-1,N=(1<<n)-1,X=G.map((row,i)=>row.map(x=>x*W[i]));
 for(let j=0;j<r;j++)ck(X.reduce((s,row)=>s+row[j],0n)===0n,"sum-zero normalization");
 let A=X[0].map((_,j)=>X.slice(0,r).map(row=>row[j])),D=det(A),sg=D>0n?1n:-1n,H=Array.from({length:n},()=>Array(d).fill(0n));
 for(let j=0;j<d;j++){for(let i=0;i<r;i++)H[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?X[r+j][k]:v)));H[r+j][j]=sg*D}
 for(let j=0;j<d;j++)for(let k=0;k<r;k++)ck(X.reduce((s,row,i)=>s+row[k]*H[i][j],0n)===0n,"affine kernel");
 let F=faceCatalog(H,d);ck(F&&sub(N,d/2).every(A=>F.faces.has(A)),"physical GP neighborly");
 let chi=F.sg;res.physicalBasisChecks+=sub(N,d+1).length;
 // Check exact parity code and one-vertex reconstruction (all vertices, all bases).
 for(let U of sub(N,d+2)){let p=1;for(let i of ids(U))p*=chi[U^(1<<i)];ck(p===1,"cocycle parity");res.parityChecks++}
 for(let v=0;v<n;v++){let V=1<<v;for(let K of sub(N^V,d+1)){let p=1;for(let i of ids(K))p*=chi[(K^(1<<i))|V];ck(p===chi[K],"fixed vertex contraction reconstruction");res.vertexReconstruction++}}
 return {H,chi,faces:F.faces}
}
const res={banks:[],balanceChecks:0,lexDeterminants:0,galeComparisons:0,physicalBasisChecks:0,physicalComparisons:0,parityChecks:0,vertexReconstruction:0};

res.secondBanks=[];delete res.banks;
for(let r=2;r<=5;r++){
 let n=r+3,P0=Array.from({length:n},(_,i)=>[i,i*i]),P1=P0.slice(),P2=P0.slice();[P1[0],P1[1]]=[P1[1],P1[0]];P2=P1.slice();[P2[0],P2[2]]=[P2[2],P2[0]];
 let G=[gale(P0,2),gale(P1,2),gale(P2,2)],W=G.map(()=>Array(n).fill(1n)),U1=((1<<n)-1)^3,U2=((1<<n)-1)^5,U=U1|U2;
 let aa=getCh(G[0],r),F=sub((1<<n)-1,r).find(F=>(F&U)!==F);
 for(let j of [1,2]){let bb=getCh(G[j],r);if(aa.get(F)!==bb.get(F))G[j]=G[j].map(row=>row.map((x,k)=>k===0?-x:x))}
 for(let m=1;m<=(r===5?2:4);m++){
   n=G[0].length;let N=(1<<n)-1,d=2*m,L1=N^U1,L2=N^U2,C=G.map(g=>getCh(g,r));
   for(let [F,s] of C[0]){
     let u1=(F&U1)===F,u2=(F&U2)===F;ck((s!==C[1].get(F))===u1&&((C[1].get(F)!==C[2].get(F))===u2),"dual two steps");ck((s!==C[2].get(F))===(u1!==u2),"dual xor");res.galeComparisons+=3
   }
   G.forEach(g=>checkBalance(g,r,res));let p=G.map((g,j)=>physical(g,W[j],res)),SS=sub(N,d+1),K0=SS.find(K=>(K&L1)!==L1&&(K&L2)!==L2),or=[1,p[0].chi[K0]*p[1].chi[K0],p[0].chi[K0]*p[2].chi[K0]],dd=[0,0,0];
   for(let K of SS){let b=p.map((a,j)=>a.chi[K]*or[j]),u1=(K&L1)===L1,u2=(K&L2)===L2;ck((b[0]!==b[1])===u1&&(b[1]!==b[2])===u2&&(b[0]!==b[2])===(u1!==u2),"physical two steps");if(b[0]!==b[1])dd[0]++;if(b[1]!==b[2])dd[1]++;if(b[0]!==b[2])dd[2]++;res.physicalComparisons+=3}
   ck(dd[0]===r+1&&dd[1]===r+1&&dd[2]===2*r,"exact second distance");
   ck(p[0].faces.has(L1)&&p[1].faces.has(L1)&&p[1].faces.has(L2)&&p[2].faces.has(L2)&&!p[0].faces.has(L2)&&!p[2].faces.has(L1),"facet transition");
   res.secondBanks.push({r,m,d,n,L1:ids(L1),L2:ids(L2),distance:dd,bases:SS.length});
   if(m<(r===5?2:4)){
     let I=[0,...Array.from({length:r-1},(_,j)=>1+((j+m-1)%(r+2)))],ss=Array.from({length:r},(_,j)=>(j+m)%2?-1:1);
     for(let j=0;j<3;j++)appendPair(G[j],W[j],I,ss,res)
   }
 }
}
console.log(JSON.stringify(res,null,2));
