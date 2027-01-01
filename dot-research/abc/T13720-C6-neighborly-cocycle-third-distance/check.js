// Exact finite replay. Usage: node check.js seeds.json
const SEEDS=JSON.parse(require("fs").readFileSync(process.argv[2]||"seeds.json","utf8"));
function run(SEEDS){"use strict";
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

function catalogH(H,d){
 let n=H.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set,facets=[];
 ck(H.every(row=>row.length===d+1&&row[0]>0n),"affine row");
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>H[i]));ck(z!==0n,"actual GP");sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok){facets.push(F);for(let A=F;A;A=(A-1)&F)faces.add(A)}}
 ck(sub(N,d/2).every(F=>faces.has(F)),"actual neighborly");
 return {sg,faces,facets,H};
}
const mask=A=>A.reduce((s,i)=>s|(1<<i),0);
function difference(A,B,n,k){
 let FF=sub((1<<n)-1,k),same=FF.filter(F=>A[F]===B[F]).length,sameOrient=same>=FF.length/2;
 return new Set(FF.filter(F=>(A[F]!==B[F])===sameOrient));
}
function eqset(A,B,s){ck(A.size===B.size&&[...A].every(x=>B.has(x)),s)}
function distanceH(H,J,d){let A=catalogH(H,d),B=catalogH(J,d);return difference(A.sg,B.sg,H.length,d+1)}
function starDifference(H,J,L){let n=H.length,FF=sub((1<<n)-1,5),W=new Set(FF.filter(F=>(F&L)===L));eqset(distanceH(H,J,4),W,"single physical star")}
function commonEdge(banks,e){let n=banks[0].length,N=(1<<n)-1;for(let H of banks){let C=catalogH(H,4);ck(ids(N^e).every(i=>C.faces.has(e|(1<<i))),"universal edge: contraction all vertices")}}
function sewStep(banks,e,L1,L2,res){
 let n=banks[0].length,N=(1<<n)-1;commonEdge(banks,mask(e));
 ck(e.every(i=>!((L1|L2)&(1<<i))),"disjoint edge");
 let C=banks.map(H=>catalogH(H,4)),F=C[0].facets.find(F=>(F&mask(e))===mask(e));ck(C.every(c=>c.facets.includes(F)),"common universal flag");
 let I=[...e,...ids(F^mask(e)),ids(N^F)[0]],ss=[1,1,-1,-1,1];
 for(let H of banks){let p=lex(H,I,ss,res);ck(p.row[0]>0n,"positive affine denominator");H.push(p.row)}
 starDifference(banks[0],banks[1],L1);starDifference(banks[1],banks[2],L2);
 let en=[e[0],n];commonEdge(banks,mask(en));
 res.sew.push({n:n+1,edge:e,facet:ids(F),I,newUniversalEdge:en});return en
}
function liftPair(H,J,d,selectedFirst,levels,label,res){
 let n=H.length,r=n-d-1,G=galeH(H,d),B=galeH(J,d),W=H.map(x=>x[0]),V=J.map(x=>x[0]);
 let a=getCh(G,r),b=getCh(B,r),F0=sub((1<<n)-1,r).find(F=>F&(1<<selectedFirst));if(a.get(F0)!==b.get(F0))B=B.map(row=>row.map((x,j)=>j===0?-x:x));
 let D=new Set([...a].filter(([F,s])=>s!==b.get(F)).map(([F])=>F));
 ck([...D].every(F=>!(F&(1<<selectedFirst))),"fixed core anchor");let w=D.size;
 for(let m=0;m<=levels;m++){
  let nn=G.length,dd=nn-r-1,N=(1<<nn)-1;
  a=getCh(G,r);b=getCh(B,r);eqset(new Set([...a].filter(([F,s])=>s!==b.get(F)).map(([F])=>F)),D,"dual fixed difference");
  checkBalance(G,r,res);checkBalance(B,r,res);
  let p=physical(G,W,res),q=physical(B,V,res),X=new Set([...D].map(F=>N^F));eqset(difference(p.chi,q.chi,nn,dd+1),X,"real complementary sign difference");
  res.banks.push({label,ell:r,n:nn,d:dd,w,bases:sub(N,dd+1).length,anchor:selectedFirst,maxDigits:Math.max(...p.H.flat().concat(q.H.flat()).map(x=>absBig(x).toString().length))});
  if(m<levels){let I=[selectedFirst,...ids(N^(1<<selectedFirst)).slice(0,r-1)],ss=Array(r).fill(1);appendPair(G,W,I,ss,res);appendPair(B,V,I,ss,res)}
 }
}
function polygon(n,p=Array.from({length:n},(_,i)=>i)){return p.map(i=>[1n,BigInt(i),BigInt(i*i)])}
function rank2Witness(n,r){let G=[],W=[],H=[],V=[];let p=[2,1,0,5,4,3,...Array.from({length:n-6},(_,i)=>i+6)];for(let i=0;i<n;i++){let s=i%2?-1n:1n,w=BigInt(i%2?(n+1)/2:(n-1)/2);G.push([s,s*BigInt(i)]);H.push([s,s*BigInt(p[i])]);W.push(w);V.push(w)}
 checkBalance(G,2,r);checkBalance(H,2,r);let a=physical(G,W,r),b=physical(H,V,r),A=difference(a.chi,b.chi,n,n-2);ck(A.size===6,"rank-two exception actual sharp");return {n,d:n-3,w:A.size}
}
const res={banks:[],sew:[],balanceChecks:0,lexDeterminants:0,physicalBasisChecks:0,parityChecks:0,vertexReconstruction:0};
let small=SEEDS.small,seedStock=SEEDS.sew;
let p5=polygon(5),q5=polygon(5,[0,2,4,1,3]);ck(distanceH(p5,q5,2).size===5,"pentagon tie");res.pentagon=5;
res.rank2=[7,9,11].map(n=>rank2Witness(n,res));
for(let ell of [3,6,7]){let n=ell+3,p=polygon(n),q=polygon(n,[1,0,3,2,...Array.from({length:n-4},(_,i)=>i+4)]);let D=distanceH(p,q,2);ck(D.size===2*ell+2,"polygon disjoint swaps");res.banks.push({label:"polygon",ell,n,d:2,w:D.size})}
for(let ell of [4,5]){let n=ell+3,p=polygon(n),q=polygon(n,[3,0,1,2,...Array.from({length:n-4},(_,i)=>i+4)]);ck(distanceH(p,q,2).size===3*(ell-1),"block move");liftPair(p,q,2,0,2,"polygon3move",res)}
let H8=small.Hp.map(r=>r.map(BigInt)),J8=small.Hq.map(r=>r.map(BigInt));for(let H of [H8,J8])ck(H.every(p=>p[0]**2n===p.slice(1).reduce((s,x)=>s+x*x,0n)),"sphere seed");ck(distanceH(H8,J8,4).size===8);liftPair(H8,J8,4,7,2,"n8seed",res);
let banks=seedStock.banks.map(H=>H.map(r=>r.map(BigInt))),L1=mask(seedStock.L1),L2=mask(seedStock.L2),e=seedStock.e;
for(let H of banks)ck(H.every(p=>p[0]**2n===p.slice(1).reduce((s,x)=>s+x*x,0n)),"sphere seed");
starDifference(banks[0],banks[1],L1);starDifference(banks[1],banks[2],L2);commonEdge(banks,mask(e));
while(banks[0].length<12){e=sewStep(banks,e,L1,L2,res);let n=banks[0].length,ell=n-5;if(ell>=6)liftPair(banks[0],banks[2],4,1,ell===6?1:0,"universalEdgeSew",res)}
return res;

}
console.log(JSON.stringify(run(SEEDS),null,2));
