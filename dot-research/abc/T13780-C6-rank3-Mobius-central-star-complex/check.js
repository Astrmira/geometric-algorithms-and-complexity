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


let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function choose(n,k){let p=1n;for(let j=1;j<=k;j++)p=p*BigInt(n-j+1)/BigInt(j);return p}
function galeSign(G){let n=G.length,N=(1<<n)-1,a=new Int8Array(N+1);for(let K of sub(N,3)){let z=det(ids(K).map(i=>G[i]));ck(z!==0n,"GP Gale");a[K]=z>0n?1:-1}return a}
function ordered(S,A){let p=0,K=0;for(let i=0;i<A.length;i++){K|=1<<A[i];for(let j=i+1;j<A.length;j++)if(A[i]>A[j])p^=1}return p?-S[K]:S[K]}
function localOrder(S,n,v){let A=ids(((1<<n)-1)^(1<<v)),m=(A.length-1)/2,outs=new Map;
 for(let i of A){let O=A.filter(j=>j!==i&&ordered(S,[v,i,j])>0);ck(O.length===m,"rank2 balance");outs.set(i,new Set(O))}
 let p=[A[0]],u=A[0];while(p.length<A.length){let ne=[...outs.get(u)].filter(j=>[...outs.get(j)].filter(k=>outs.get(u).has(k)).length===m-1);ck(ne.length===1,"carousel");u=ne[0];ck(!p.includes(u));p.push(u)}
 let T=new Map,edge=new Map,link=new Map;for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],c=p[(i+m+1)%p.length],U=(1<<a)|(1<<b)|(1<<c);T.set(U,c);for(let E of sub(U,2))edge.set(E,(edge.get(E)||0)+1);
 for(let v of ids(U)){if(!link.has(v))link.set(v,[]);link.get(v).push(U^(1<<v))}}
 ck(T.size===A.length&&edge.size===2*A.length,"Mobius Euler");ck([...edge.values()].filter(x=>x===1).length===A.length&&[...edge.values()].every(x=>x===1||x===2),"boundary");
 for(let i=0;i<p.length;i++)ck(edge.get((1<<p[i])|(1<<p[(i+1)%p.length]))===1,"actual circular boundary");
 for(let L of link.values()){let D=new Map;for(let E of L)for(let i of ids(E))D.set(i,(D.get(i)||0)+1);ck(L.length===3&&D.size===4&&[...D.values()].sort().join(",")==="1,1,2,2","vertex link path")}
 return {p,T}
}
function abstractValid(S,n,U,res){let T=S.slice();for(let F of sub(U,3))T[F]*=-1;for(let v=0;v<n;v++)for(let i=0;i<n;i++)if(i!==v){
 let p=0;for(let j=0;j<n;j++)if(j!==i&&j!==v&&ordered(T,[v,i,j])>0)p++;
 if(p!==(n-2)/2)return false
 }
 for(let v=0;v<n;v++)for(let F of sub(((1<<n)-1)^(1<<v),4)){let [a,b,c,d]=ids(F),x=ordered(T,[v,a,b])*ordered(T,[v,c,d]),y=-ordered(T,[v,a,c])*ordered(T,[v,b,d]),z=ordered(T,[v,a,d])*ordered(T,[v,b,c]);res.gpChecks++;if(x===y&&y===z)return false}
 return true
}
function insideCone(G,I,x,res){let A=I.map(i=>G[i]),s=det(A);ck(s!==0n);res.coneChecks++;return A.every((_,j)=>det(A.map((r,k)=>k===j?G[x]:r))*s>0n)}
function catalogue(G,W,res,allGP=false){let n=G.length,N=(1<<n)-1,S=galeSign(G);ck(W.length===n&&W.every(w=>w>0n)&&G[0].every((_,k)=>G.reduce((s,g,i)=>s+W[i]*g[k],0n)===0n),"actual positive Gale dependence");
 let local=G.map((_,v)=>localOrder(S,n,v)),tetra=[],roles=new Map,pairs=[];
 for(let U of sub(N,4)){let valid=ids(U).every(v=>local[v].T.has(U^(1<<v)));if(allGP||valid){ck(abstractValid(S,n,U,res)===valid,"local iff GP+balance");res.abstractChecks++}
 if(!valid)continue;tetra.push(U);
 let A=ids(U),r=A.map(v=>local[v].T.get(U^(1<<v))),R=[...new Set(r)],B=A.filter(v=>!R.includes(v));ck(R.length===2&&B.length===2);
 let cs=A.map((v,i)=>ordered(S,A.filter(u=>u!==v))*(i%2?-1:1));ck(cs.every(x=>x===cs[0]),"positive circuit");
 ck(r[A.indexOf(R[0])]===R[1]&&r[A.indexOf(R[1])]===R[0],"central reciprocal roles");
 ck(r[A.indexOf(B[0])]!==r[A.indexOf(B[1])],"split leaf roles");roles.set(U,r);pairs.push(R);
 let counts=A.map(()=>0);for(let x of ids(N^U)){let C=A.map(v=>insideCone(G,A.filter(u=>u!==v),x,res));ck(C.filter(Boolean).length===1,"complete GP tetra fan");counts[C.indexOf(true)]++}
 ck(A.every((v,i)=>counts[i]===(R.includes(v)?0:(n-4)/2)),"two empty opposite-cone centers")
 }
 let F=new Map,E=new Map;for(let i=0;i<tetra.length;i++){for(let f of sub(tetra[i],3)){if(!F.has(f))F.set(f,[]);F.get(f).push(i)}for(let e of sub(tetra[i],2))E.set(e,(E.get(e)||0)+1)}
 ck([...F.values()].every(a=>a.length<=2)&&[...E.values()].every(d=>d<=3),"triangle/edge codegree");
 let dual=tetra.map(()=>new Set);for(let a of F.values())if(a.length===2){dual[a[0]].add(a[1]);dual[a[1]].add(a[0]);let C=pairs[a[0]].filter(v=>pairs[a[1]].includes(v));ck(C.length===1,"adjacent central-edge pivot")}
 ck(dual.every(a=>a.size<=2),"dual paths/cycles");
 ck(tetra.every((U,i)=>dual[i].size<2||[...dual[i]].map(j=>pairs[i].find(v=>pairs[j].includes(v))).filter((v,k,a)=>a.indexOf(v)===k).length===2),"degree2 uses opposite endpoints");
 ck(pairs.every((a,i)=>!pairs.slice(0,i).some(b=>a.every(v=>b.includes(v)))),"central edge injective");
 let comps=[],seen=new Set;for(let i=0;i<tetra.length;i++)if(!seen.has(i)){let Q=[i];seen.add(i);for(let h=0;h<Q.length;h++)for(let j of dual[Q[h]])if(!seen.has(j)){Q.push(j);seen.add(j)}comps.push({length:Q.length,cycle:Q.every(i=>dual[i].size===2)})}
 ck(tetra.length<=Math.floor(n*(n-1)/4),"incidence bound");
 return {n,total:tetra.length,comps,stars:tetra.map((U,i)=>({U:ids(U),central:pairs[i],roles:roles.get(U)}))}
}
let res={counts:{},cyclic:[],lexDeterminants:0,abstractChecks:0,gpChecks:0,coneChecks:0};
for(let n=6;n<=16;n+=2){let G=Array.from({length:n},(_,i)=>[1n,BigInt(i),BigInt(i*i)].map(x=>i%2?-x:x)),W=Array.from({length:n},(_,i)=>choose(n-1,i)),R=catalogue(G,W,res);ck(R.total===n&&R.comps.length===1&&R.comps[0].cycle,"cyclic full ribbon");res.cyclic.push(R)}
let G0=gale(Array.from({length:6},(_,i)=>[i,i*i]),2);
for(let it=0;it<150;it++){let G=G0.map(v=>v.slice()),W=Array(6).fill(1n);while(G.length<=14){let R=catalogue(G,W,res);res.counts[G.length]??={banks:0,total:0,paths:0,cycles:0,maxStars:0,maxPath:0,maxCycle:0};let C=res.counts[G.length];C.banks++;C.total+=R.total;C.maxStars=Math.max(C.maxStars,R.total);for(let P of R.comps){C[P.cycle?"cycles":"paths"]++;let k=P.cycle?"maxCycle":"maxPath";C[k]=Math.max(C[k],P.length)}
 if(G.length===14)break;let I=[];while(I.length<3){let y=rnd(G.length);if(!I.includes(y))I.push(y)}let ss=Array.from({length:3},()=>rnd(2)?1:-1);appendPair(G,W,I,ss,res)}}
let H=SEED.H.map(r=>r.map(BigInt)),G=galeH(H,6),W=H.map(p=>p[0]);res.theta=catalogue(G,W,res,true);ck(res.theta.total===11,"actual 11-star theta");return res;

}
console.log(JSON.stringify(run(SEED),null,2));
