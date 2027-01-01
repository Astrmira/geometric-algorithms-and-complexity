const SEED=JSON.parse(require("fs").readFileSync(process.argv[2]||"seed.json","utf8"));
function run(SEED){"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}

function faceCatalog(P,d){
 let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set;
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>[1,...P[i]]));if(!z)return null;sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)for(let A=F;A;A=(A-1)&F)faces.add(A)}
 ck(ids(N).every(i=>faces.has(1<<i)),"convex position");
 return {sg,faces};
}
function galeH(H,d){
 let n=H.length,ell=n-d-1,A=H[0].map((_,j)=>H.slice(0,d+1).map(row=>row[j])),D=det(A),Z=Array.from({length:n},()=>Array(ell).fill(0n)),sg=D>0n?1n:-1n;
 for(let j=0;j<ell;j++){for(let i=0;i<=d;i++)Z[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?H[d+1+j][k]:v)));Z[d+1+j][j]=sg*D}
 for(let c=0;c<ell;c++)for(let k=0;k<=d;k++)ck(H.reduce((s,row,i)=>s+row[k]*Z[i][c],0n)===0n,"kernel");
 return Z
}
function gale(P,d){return galeH(P.map(row=>[1n,...row.map(BigInt)]),d)}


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


let G=SEED.G.map(r=>r.map(BigInt)),W=SEED.W.map(BigInt),H=SEED.target.H.map(r=>r.map(BigInt)),J=galeH(H,6),V=H.map(r=>r[0]),r=3,n=10,N=(1<<n)-1,U=SEED.U.reduce((s,i)=>s|(1<<i),0),res={balanceChecks:0,physicalBasisChecks:0,parityChecks:0,vertexReconstruction:0};
ck(H.every(p=>p[0]**2n===p.slice(1).reduce((s,x)=>s+x*x,0n)),"target sphere");
checkBalance(G,r,res);checkBalance(J,r,res);
let a=getCh(G,r),b=getCh(J,r),ref=[...a.keys()].find(K=>(K&U)!==K),ori=a.get(ref)*b.get(ref),diff=[];for(let [K,s] of a){let changed=s!==ori*b.get(K);ck(changed===((K&U)===K));if(changed)diff.push(ids(K))}
let p=physical(G,W,res),q=physical(J,V,res),B=sub(N,7),L=N^U,ref2=B.find(K=>(K&L)!==L),o=p.chi[ref2]*q.chi[ref2];for(let K of B)ck((p.chi[K]!==o*q.chi[K])===((K&L)===L));
let outside=ids(N^U),C=SEED.core,ax=outside.map(i=>({i,s:G[i][2]>0n?1:-1,coord:G[i].map(v=>G[i][2]>0n?v:-v)}));ck(ax.every(p=>p.coord[0]>0n&&p.coord[1]>p.coord[0]&&p.coord[2]>p.coord[1]),"simplex");
let orders=[];for(let j=0;j<2;j++){let O=ax.slice().sort((a,b)=>{let z=a.coord[j]*b.coord[2]-b.coord[j]*a.coord[2];ck(z!==0n);return z<0n?-1:1});ck(O.every((p,i)=>p.s===(i%2?1:-1)));orders.push(O.map(p=>p.i))}
function line(i,j){let p=ax.find(v=>v.i===i).coord,q=ax.find(v=>v.i===j).coord;let z=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];if(z[2]>0n)z=z.map(v=>-v);ck(z[2]<0n);return z}
let l=line(1,7),m=line(0,9);ck(l.every((v,i)=>v===[-158n*500n,80n*500n,-4938n][i]),"first line");
ck(m.every((v,i)=>v===[143n*500n,-82n*500n,-193n][i]),"second line");
let obstruction=l.map((v,i)=>82n*v+80n*m[i]);ck(obstruction[0]<0n&&obstruction[1]===0n&&obstruction[2]<0n,"strict contradiction for X>0");
return {diff,res,orders,lines:[l.map(String),m.map(String)],obstruction:obstruction.map(String)};

}
console.log(JSON.stringify(run(SEED),null,2));
