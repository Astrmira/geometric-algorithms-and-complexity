// standalone exact replay: node check.js
function run(){"use strict";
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
function ord(S,A){let p=0,K=0;for(let i=0;i<A.length;i++){K|=1<<A[i];for(let j=i+1;j<A.length;j++)if(A[i]>A[j])p^=1}return p?-S[K]:S[K]}
function cat(G,W,res){let n=G.length,r=G[0].length,N=(1<<n)-1,d=n-r-1,t=(d+2)/2,Sgn=new Int8Array(N+1);ck(d>=2&&d%2===0&&W.every(w=>w>0n));
 for(let j=0;j<r;j++)ck(G.reduce((s,row,i)=>s+W[i]*row[j],0n)===0n,"positive Gale weights");
 for(let K of sub(N,r)){let z=det(ids(K).map(i=>G[i]));ck(z!==0n,"uniform");Sgn[K]=z>0n?1:-1;res.bases++}
 for(let Z of sub(N,r-1)){let a=ids(Z),p=ids(N^Z).filter(i=>ord(Sgn,[...a,i])>0).length;ck(p===t,"balanced")}
 let pre=r===2?[0]:sub(N,r-2),Local=new Map;
 for(let P of pre){let A=ids(N^P),B=ids(P),m=(A.length-1)/2,outs=new Map;
  for(let i of A){let O=A.filter(j=>j!==i&&ord(Sgn,[...B,i,j])>0);ck(O.length===m,"contraction balanced");outs.set(i,new Set(O))}
  let p=[A[0]],u=A[0];while(p.length<A.length){let ne=[...outs.get(u)].filter(j=>[...outs.get(j)].filter(k=>outs.get(u).has(k)).length===m-1);ck(ne.length===1);u=ne[0];ck(!p.includes(u));p.push(u)}
  let T=new Map;for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length],c=p[(i+m+1)%p.length];T.set((1<<a)|(1<<b)|(1<<c),c)}Local.set(P,T)
 }
 let U=[],C=[],cores=new Set;for(let F of sub(N,r+1)){let P=r===2?[0]:sub(F,r-2);if(!P.every(P=>Local.get(P).has(F^P)))continue;
  let role=new Set(P.map(P=>Local.get(P).get(F^P))),A=ids(F),cof=A.map((_,i)=>ord(Sgn,A.filter((_,j)=>j!==i))*(i%2?-1:1));ck(cof.every(x=>x===cof[0]),"positive circuit");
  let cnt=Array(r+1).fill(0);for(let x of ids(N^F)){let B=A.map((v,i)=>{let H=A.filter(u=>u!==v).map(u=>G[u]),z=det(H);ck(z!==0n);res.coneChecks++;return H.every((row,j)=>det(H.map((q,k)=>k===j?G[x]:q))*z>0n)});ck(B.filter(Boolean).length===1);cnt[B.indexOf(true)]++}
  let c=A.reduce((s,v,i)=>s|(cnt[i]===0?1<<v:0),0);ck(pc(c)===r-1&&cnt.every(x=>x===0||x===d/2),"exactly two occupied cones");ck([...role].every(v=>c&(1<<v))&&role.size===r-1,"all cores are roles");ck(!cores.has(c),"core injective");cores.add(c);U.push(F);C.push(c);
  let T=Sgn.slice();for(let K of sub(F,r))T[K]*=-1;for(let Z of sub(N,r-1)){let L=ids(Z);ck(ids(N^Z).filter(i=>ord(T,[...L,i])>0).length===t)}
  for(let P of pre){let B=ids(P);for(let K of sub(N^P,4)){let [a,b,c,d]=ids(K),x=ord(T,[...B,a,b])*ord(T,[...B,c,d]),y=-ord(T,[...B,a,c])*ord(T,[...B,b,d]),z=ord(T,[...B,a,d])*ord(T,[...B,b,c]);ck(x!==y||y!==z,"GP exact");res.gpChecks++}}
 }
 let fil=new Map;for(let i=0;i<U.length;i++)for(let F of sub(U[i],r)){if(!fil.has(F))fil.set(F,[]);fil.get(F).push(i)}let D=U.map(()=>[]);for(let [F,A] of fil){ck(A.length<=2);if(A.length===2){let [i,j]=A;ck((C[i]&F)===C[i]&&(C[j]&F)===C[j]&&pc(C[i]&C[j])===r-2,"shared leaf only, one core exchange");D[i].push(j);D[j].push(i)}}
 ck(D.every(a=>a.length<=2));for(let i=0;i<U.length;i++)if(r>=3&&D[i].length===2)ck((C[i]&~C[D[i][0]])!==(C[i]&~C[D[i][1]]),"distinct core drops");
 let vis=new Set,paths=0,cycles=[];for(let i=0;i<U.length;i++)if(!vis.has(i)){let Q=[i];vis.add(i);for(let h=0;h<Q.length;h++)for(let j of D[Q[h]])if(!vis.has(j)){Q.push(j);vis.add(j)}if(!Q.every(i=>D[i].length===2)){paths++;continue}
  if(r>=3)ck(Q.length>=6,"cycle girth");let cycle=[i],last=-1;while(cycle.length<Q.length){let cur=cycle[cycle.length-1],next=D[cur].find(x=>x!==last);cycle.push(next);last=cur}ck(new Set(cycle).size===Q.length&&D[cycle[0]].includes(cycle[cycle.length-1]));
  let A=ids(C[cycle[0]]),A0=A.slice();for(let k=0;k<cycle.length;k++){let x=cycle[k],y=cycle[(k+1)%cycle.length],a=ids(C[x]&~C[y])[0],b=ids(C[y]&~C[x])[0];A[A.indexOf(a)]=b}
  let parity=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(A[i]>A[j])parity^=1;ck(parity===0,"even core holonomy");cycles.push({length:Q.length,holonomy:A.map(v=>A0.indexOf(v))})
 }
 let B=Number(choose(n,r-1))*6/(r*(r+1));ck(U.length<=Math.floor(B+1e-9));
 return {n,r,d,total:U.length,paths,cycles,maxDegree:Math.max(0,...D.map(a=>a.length))}
}
let res={cyclic:[],samples:[],bases:0,coneChecks:0,gpChecks:0,lexDeterminants:0};
for(let r=2;r<=7;r++)for(let d of [2,4]){let n=r+d+1,G=Array.from({length:n},(_,i)=>Array.from({length:r},(_,j)=>(i%2?-1n:1n)*BigInt(i)**BigInt(j))),W=Array.from({length:n},(_,i)=>choose(n-1,i)),R=cat(G,W,res);ck(R.total===n&&R.cycles.length===1&&R.cycles[0].length===n,"cyclic exact full ribbon");res.cyclic.push(R)}
for(let r=3;r<=6;r++)for(let it=0;it<12;it++){let n=r+3,G=gale(Array.from({length:n},(_,i)=>[i,i*i]),2),W=Array(n).fill(1n);for(let k=0;k<2;k++){let I=[];while(I.length<r){let y=rnd(G.length);if(!I.includes(y))I.push(y)}let ss=Array.from({length:r},()=>rnd(2)?1:-1);appendPair(G,W,I,ss,res);res.samples.push(cat(G,W,res))}}
return res;

}
console.log(JSON.stringify(run(),null,2));
