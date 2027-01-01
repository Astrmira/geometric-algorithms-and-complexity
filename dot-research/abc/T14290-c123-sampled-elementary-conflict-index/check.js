// Packet 286: exact elementary conflict lists and finite-population sampling controls.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,bankCount=0,allSubsetChecks=0,finiteEqual=0,recSubset=0,exchangeChecks=0,splitChecks=0,splitBasis=0,avoidChecks=0,tailCounts=0,axisQueries=0,exactQueries=0,approxQueries=0,strictApprox=0,boundaryExact=0,scannedLabels=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vecadd=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a),dist2=(a,b)=>norm2(vecsub(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0));
const absR=a=>a[0]<0n?neg(a):a,lc=(a,b)=>a/gcd(a,b)*b;
function vecEq(a,b,m){a.forEach((x,i)=>ok(cmp(x,b[i])===0,m))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
function det(A){
 let M=A.map(r=>r.slice()),n=M.length,prev=1n,sgn=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sgn=-sgn}
  const p=M[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  for(let i=k+1;i<n;i++)M[i][k]=0n;prev=p;
 }
 return sgn*M[n-1][n-1];
}
function* choose(n,k,j=0,s=[]){if(k===0){yield s;return}for(let i=j;i<=n-k;i++)yield*choose(n,k-1,i+1,[...s,i]);}
function intRow(row,b){const X=[...row,b],D=X.reduce((a,v)=>lc(a,v[1]),1n);return X.map(v=>v[0]*(D/v[1]));}
function rref(A,d){
 let M=A.map(a=>a.slice()),piv=[],i=0;
 for(let j=0;j<d&&i<M.length;j++){
  let k=i;while(k<M.length&&cmp(M[k][j],z)===0)k++;
  if(k===M.length)continue;[M[k],M[i]]=[M[i],M[k]];
  M[i]=scale(M[i],div(one,M[i][j]));
  for(let l=0;l<M.length;l++)if(l!==i)M[l]=vecsub(M[l],scale(M[i],M[l][j]));
  piv.push(j);i++;
 }
 return {M,piv,rank:i};
}
function nullVec(A,d){const rr=rref(A,d),j=Array.from({length:d},(_,i)=>i).find(i=>!rr.piv.includes(i)),w=unit(d,j);rr.piv.forEach((k,i)=>w[k]=neg(rr.M[i][j]));return w;}
function fea(A,c){return A.every(([a,b])=>cmp(dot(a,c),b)<=0)}

function solveSquare(A,b){
 const rows=A.map((r,i)=>intRow(r,b[i])),d=b.length,M=rows.map(r=>r.slice(0,d)),rhs=rows.map(r=>r[d]),D=det(M);
 if(!D)return null;return Array.from({length:d},(_,j)=>R(det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))),D));
}


const quad=(w,a)=>sub(mul(R(2),sq(dot(w,a))),norm2(a)),Qop=(w,a)=>vecsub(scale(w,mul(R(2),dot(w,a))),a);
const polyPack=(...x)=>x; const zeroP=(n)=>Array(n).fill(z);
const ps=(p,q)=>{for(let i=Math.max(p.length,q.length)-1;i>=0;i--){const c=cmp(p[i]??z,q[i]??z);if(c)return c;}return 0;};
const sign=p=>ps(p,[]),peval=(p,T)=>p.reduceRight((s,x)=>add(x,mul(T,s)),z);
const afDot=(w,A)=>[dot(w,A[0]),dot(w,A[1])];
const afEval=(A,T)=>vecadd(A[0],scale(A[1],T));
function qPoly(w,A){return [quad(w,A[0]),mul(R(2),dot(A[0],Qop(w,A[1]))),quad(w,A[1])];}
function psub(p,q){return Array.from({length:Math.max(p.length,q.length)},(_,i)=>sub(p[i]??z,q[i]??z));}
function nullBasis(E,d){
 const rr=rref(E,d),out=[];
 for(let j=0;j<d;j++)if(!rr.piv.includes(j)){let h=unit(d,j);rr.piv.forEach((k,i)=>h[k]=neg(rr.M[i][j]));out.push(h);}
 return out;
}
function sSolve(H,w){
 const d=w.length;let best=null,bval=null;
 for(let l=0;l<=Math.min(H.length,d);l++)for(let ids of choose(H.length,l)){
  const E=ids.map(i=>H[i][0]);if(rref(E,d).rank!==l)continue;
  const M=[...E,...nullBasis(E,d).map(h=>Qop(w,h))];
  const A=[0,1].map(j=>solveSquare(M,[...ids.map(i=>H[i][1][j]??z),...Array(d-l).fill(z)]));candidates++;
  if(!A[0]||!A[1])continue;
  if(H.some(([h,b])=>sign(psub(afDot(h,A),b))>0))continue;
  const val=qPoly(w,A);if(sign(afDot(w,A))<=0||sign(val)<=0)continue;
  let c=best===null?1:ps(val,bval);
  if(c===0){vecEq(A[0],best[0],"unique affine optimizer intercept");vecEq(A[1],best[1],"unique affine optimizer slope");}
  if(c>0){best=A;bval=val;}
 }
 ok(best!==null,"symbolic positive feasible optimum");symbolicSolves++;
 return {A:best,val:bval};
}
function nSolve(H,w,T){
 const d=w.length,Q=w.map((x,i)=>w.map((y,j)=>sub(mul(R(2),mul(x,y)),R(i===j?1:0))));
 const Mx=H.map(([h,b])=>[h,peval(b,T)]);let best=null,bval=null;
 for(let l=0;l<=Math.min(H.length,d);l++)for(let ids of choose(H.length,l)){
  const E=ids.map(i=>Mx[i][0]);if(rref(E,d).rank!==l)continue;
  const K=[...Q.map((q,i)=>[...q,...E.map(h=>neg(h[i]))]),...E.map(h=>[...h,...Array(l).fill(z)])];
  const rhs=[...Array(d).fill(z),...ids.map(i=>Mx[i][1])],sol=solveSquare(K,rhs);
  if(!sol)continue;const a=sol.slice(0,d),val=quad(w,a);
  if(!fea(Mx,a)||cmp(dot(w,a),z)<=0||cmp(val,z)<=0)continue;
  if(best===null||cmp(val,bval)>0){best=a;bval=val;}
  else if(cmp(val,bval)===0)vecEq(a,best,"unique fixed numeric optimizer");
 }
 ok(best!==null,"positive bounded numerical optimum");numericSolves++;
 // Independent global support test over all actual vertices of the box-clipped cell.
 const nu=Qop(w,best),target=dot(nu,best);let ct=0;
 for(let ids of choose(Mx.length,d)){
  const a=solveSquare(ids.map(i=>Mx[i][0]),ids.map(i=>Mx[i][1]));
  if(a&&fea(Mx,a)){ok(cmp(dot(nu,a),target)<=0,"actual global supporting normal");ct++;}
 }
 ok(ct>0,"actual box-clipped vertices");verifiedSupports+=ct;
 return {a:best,val:bval};
}
const row=(n,b)=>[n,[b,z]],box=d=>Array.from({length:d},(_,i)=>[[unit(d,i),[z,one]],[scale(unit(d,i),R(-1)),[z,one]]]).flat();
const O=(a,b)=>[a.map(x=>R(x)),[R(b),z]];
function recCheck(H,w,out){
 const [a,v]=out.A;for(let [n,b] of H)ok(sign(psub(afDot(n,out.A),b))<=0,"eventual feasibility");
 ok(sign(out.val)>0&&sign(afDot(w,out.A))>0,"eventual positive cone");
 if(cmp(norm2(v),z)>0){
  rayOptima++;ok(cmp(dot(v,w),z)>0&&cmp(quad(w,v),z)>=0,"true positive or null recession slope");
  if(cmp(quad(w,v),z)===0)nullRays++;
  for(let [n,b] of H)if(cmp(b[1]??z,z)===0)ok(cmp(dot(v,n),z)<=0,"actual recession ray inequality");
 }else finiteOptima++;
}
function phys(C){
 for(let [n,b] of C){ok(cmp(b[0],z)>0&&cmp(b[1]??z,z)===0,"physical strict origin margin");
 const q=scale(n,div(mul(R(2),b[0]),norm2(n)));const t=div(mul(R(4),b[0]),norm2(n));
 vecEq(scale(q,R(2)),scale(n,t),"physical Voronoi normal");ok(cmp(norm2(q),mul(t,b[0]))===0,"physical Voronoi RHS");physicalRows++;
 }
}
function solveBank(w,C,K=[],subsets=true){
 const d=w.length,H0=[...box(d),...K];phys(C);
 if(!subsets){const H=[...H0,...C],a=sSolve(H,w);recCheck(H,w,a);
  const T=R(1n<<120n),b=nSolve(H,w,T);vecEq(afEval(a.A,T),b.a,"symbolic fixed crosscheck");ok(cmp(peval(a.val,T),b.val)===0,"symbolic objective crosscheck");return a;
 }
 const n=C.length,bank=[],count=1<<n;subsetBanks++;
 for(let mask=0;mask<count;mask++){
  const H=[...H0,...C.filter((_,i)=>mask>>i&1)],a=sSolve(H,w);
  recCheck(H,w,a);bank.push(a);
  if(mask===count-1||mask%11===0){
   const T=R(1n<<100n),b=nSolve(H,w,T);
   vecEq(afEval(a.A,T),b.a,"symbolic numerical optimum crosscheck");ok(cmp(peval(a.val,T),b.val)===0,"symbolic fixed objective");
  }
 }
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 for(let G=0;G<count;G++){
  let cert=false;
  for(let B=G;;B=(B-1)&G){
   const a=bank[B],b=bank[G],c=ps(a.val,b.val);ok(c>=0,"LP-type monotonicity");
   if(c===0){vecEq(a.A[0],b.A[0],"locality same optimizer intercept");vecEq(a.A[1],b.A[1],"locality same optimizer slope");
    if(pop(B)<=d)cert=true;
    for(let i=0;i<n;i++){const xx=ps(bank[B|1<<i].val,a.val),yy=ps(bank[G|1<<i].val,b.val);ok(xx===yy,"LP-type locality violation agreement");localityChecks++;}
    let minimal=true;for(let i=0;i<n;i++)if(B>>i&1&&ps(bank[B^(1<<i)].val,a.val)===0)minimal=false;
    if(minimal)ok(pop(B)<=d,"every minimal optional basis <=d");
   }
   if(B===0)break;
  }
  ok(cert,"small optional certificate");certificateChecks++;
  for(let i=0;i<n;i++){
   let vio=sign(psub(afDot(C[i][0],bank[G].A),C[i][1]))>0;
   ok(vio===(ps(bank[G|1<<i].val,bank[G].val)<0),"affine sign violation oracle");violatorChecks++;
  }
 }
 return bank[count-1];
}

const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},bit=(m,i)=>(m>>i)&1;
function binom(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t;}
function Vset(H,a){let m=0;H.forEach(([h,b],i)=>{if(sign(psub(afDot(h,a.A),b))>0)m|=1<<i;});return m;}
function conflicts(P,a){
 let ray=cmp(norm2(a.A[1]),z)>0,h=ray?a.A[1]:a.A[0],mask=0;
 P.forEach((q,i)=>{let sig=ray?cmp(dot(q,h),z):cmp(mul(R(2),dot(q,h)),norm2(q));if(sig>0)mask|=1<<i;});
 return {mask,ray,h};
}
function checkBank(P0,w,hard=[]){
 const P=P0.map(q=>q.map(x=>R(x))),d=w.length,M=P.length,all=(1<<M)-1,H=P.map(q=>row(scale(q,R(2)),norm2(q))),H0=[...box(d),...hard],B=[];
 for(let Rm=0;Rm<=all;Rm++){
  const a=sSolve([...H0,...H.filter((_,i)=>bit(Rm,i))],w),V=Vset(H,a),C=conflicts(P,a);
  ok((V&Rm)===0&&(C.mask&Rm)===0,"actual optional sample consistency and emptiness");
  if(C.ray){ok((C.mask&~V)===0,"true recession conflicts subset eventual violators");recSubset++;}
  else{ok(C.mask===V,"finite true conflicts exactly eventual violators");finiteEqual++;}
  B.push({a,V,C});allSubsetChecks++;
 }
 function basis(G){
  let b=G;for(let i=0;i<M;i++)if(bit(b,i)&&ps(B[b^(1<<i)].a.val,B[b].a.val)===0)b^=1<<i;
  ok(pop(b)<=d&&ps(B[b].a.val,B[G].a.val)===0,"physical symbolic basis");return b;
 }
 for(let r=0;r<=M;r++){
  let T=0n,count=0n;
  for(let G=0;G<=all;G++)if(pop(G)===r){T+=BigInt(pop(B[G].V));count++;}
  ok(count===binom(M,r),"uniform sample subset count");
  ok(T*BigInt(r+1)<=count*BigInt(d*(M-r)),"exact exchange expectation bound");
  if(r<M){
   let ext=0n;for(let Rm=0;Rm<=all;Rm++)if(pop(Rm)===r+1){let e=0;for(let i=0;i<M;i++)if(bit(Rm,i)&&ps(B[Rm].a.val,B[Rm^(1<<i)].a.val)!==0)e++;ok(e<=d,"extremes <= basis dimension");ext+=BigInt(e);}
   ok(ext===T,"exact sample-to-extreme bijection");
  }
  exchangeChecks++;
 }
 // All splits for selected sizes, preserving a basis, plus exact combinatorial tail event count.
 for(let r of Array.from(new Set([Math.min(M,4),Math.min(M,8),M])).filter(x=>x>=2)){
  const r1=Math.floor(r/2),r2=r-r1,totals=Array(M+1).fill(0n),good=Array(M+1).fill(0n),largeR=Array(M+1).fill(0n);
  for(let Rm=0;Rm<=all;Rm++)if(pop(Rm)===r){
   const b=basis(Rm),v=B[Rm].V,nv=pop(v);let ic=0n,splitNum=0n;
   for(let R1=Rm;;R1=(R1-1)&Rm){
    if(pop(R1)===r1){
     splitNum++;let R2=Rm^R1;
     const avoid=(B[R1].V&R2)===0;
     const nv1=pop(B[R1].V);
     if(avoid)for(let h=0;h<=nv1;h++)good[h]++;
     if((b&~R1)===0){
      ic++;ok(B[R1].V===v&&ps(B[R1].a.val,B[Rm].a.val)===0&&avoid,"basis-contained split same optimizer and R2 avoidance");
      splitBasis++;for(let h=0;h<=nv;h++)totals[h]++;
     }
     splitChecks++;
    }
    if(R1===0)break;
   }
   ok(splitNum===binom(r,r1)&&ic===binom(r-pop(b),r1-pop(b)),"uniform split exact basis-inclusion probability");
   if(r>=4*d)ok(ic*(4n**BigInt(d))>=splitNum,"uniform basis fraction >=4^-d");
   for(let h=0;h<=nv;h++)largeR[h]+=splitNum;
  }
  for(let h=0;h<=M;h++){
   ok(totals[h]<=good[h],"tail split implication");
   if(r>=4*d)ok(totals[h]*(4n**BigInt(d))>=largeR[h],"sample tail factor");
   let exact=0n;
   for(let R1=0;R1<=all;R1++)if(pop(R1)===r1&&pop(B[R1].V)>=h){
    const n= M-r1-pop(B[R1].V);exact+=binom(n,r2);
   }
   ok(exact===good[h],"conditional hypergeometric avoidance exact count");tailCounts++;
  }
 }
 bankCount++;
}
const w2=unit(2,0);
checkBank([[1,0],[2,1],[-1,0],[0,2],[0,-1],[2,-3],[-3,2],[1,4],[-2,-3]],w2);
checkBank([[1,1],[2,0],[0,2],[3,1],[1,3],[4,2]],w2);
checkBank([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[1,2,3]],unit(3,2));
function axisCone(w){const F=nullBasis([w],w.length);return [row(scale(w,R(-1)),z),...F.map(h=>row(h,z)),...F.map(h=>row(scale(h,R(-1)),z))];}
const eta=R(1,2);
function rawIndex(P,Q){
 const d=P[0].length,D=new Map();
 for(let i of Q)for(let j=0;j<d;j++)for(let s of [-1,1]){
  const w=scale(unit(d,j),R(s)),H=Q.filter(q=>q!==i).map(q=>{let u=vecsub(P[q],P[i]);return row(scale(u,R(2)),norm2(u));}),a=sSolve([...box(d),...axisCone(w),...H],w);
  const rel=P.map(q=>vecsub(q,P[i])),C=conflicts(rel,a);
  ok(Q.every(q=>!bit(C.mask,q)),"sample region physically empty");
  D.set([i,j,s].join(":"),C);
 }
 return D;
}
function covers(C,y,eta){
 const r2=norm2(y),a=C.h,dd=dot(a,y);
 if(C.ray)return cmp(dd,z)>0&&cmp(sq(dd),mul(sq(eta),mul(norm2(a),r2)))>=0;
 const A=norm2(a),gap=sub(mul(R(2),dd),mul(sub(one,sq(eta)),r2));
 return cmp(A,mul(sq(eta),r2))>=0&&cmp(gap,z)>=0&&cmp(sq(gap),mul(R(4),mul(sq(eta),mul(A,r2))))>=0;
}
function query(P,Q,D,i,j,s,y){
 let x=vecadd(P[i],y),ds=P.map(q=>dist2(q,x)),D2=ds[i];if(Q.some(q=>cmp(ds[q],D2)<0))return;
 const C=D.get([i,j,s].join(":"));if(!covers(C,y,eta))return;
 const thr=mul(sq(eta),D2);ok(P.every((_,q)=>cmp(ds[q],thr)>=0||bit(C.mask,q)),"all actual strict shrunk targets listed");
 let m=D2;for(let q=0;q<P.length;q++)if(bit(C.mask,q)){scannedLabels++;if(cmp(ds[q],m)<0)m=ds[q];}
 const mn=ds.reduce((a,b)=>cmp(a,b)<=0?a:b);axisQueries++;
 if(cmp(m,thr)<=0){ok(cmp(m,mn)===0,"certified exact nearest");exactQueries++;if(cmp(m,thr)===0)boundaryExact++;}
 else{ok(cmp(mul(sq(eta),m),mn)<=0,"certified ANN ratio");approxQueries++;if(cmp(m,mn)>0)strictApprox++;}
 return {m,mn,thr};
}
let P=[[0,0],[2,0],[0,2],[-2,0],[1,1],[0,-2],[1,3],[3,1],[-3,2]].map(q=>q.map(x=>R(x)));
for(let Q of [[0,1,2],[0,2,3,5],[1,3,4,6]]){
 let D=rawIndex(P,Q);for(let i of Q)for(let j=0;j<2;j++)for(let s of [-1,1])for(let t of [R(1,4),one,R(2),R(5)])query(P,Q,D,i,j,s,scale(unit(2,j),mul(R(s),t)));
}
P=[[z,z],[R(2),z],[z,R(4)],[z,R(1,2)]];let Q=[0,1,2],D=rawIndex(P,Q);
let a=query(P,Q,D,0,0,1,[R(7,10),R(3,10)]);ok(a&&cmp(a.m,a.mn)>0,"explicit genuinely approximate branch");
P=[[z,z],[R(2),z],[z,R(4)],[R(3,2),z]];D=rawIndex(P,Q);a=query(P,Q,D,0,0,1,[one,z]);ok(a&&cmp(a.m,a.thr)===0&&cmp(a.m,a.mn)===0,"exact at open target cutoff, ties allowed");
ok(strictApprox>0&&exactQueries>0&&boundaryExact>0&&recSubset>0,"controls span exact/approx/ray");
console.log(JSON.stringify({scope:"286 exact elementary conflict lists, exhaustive sampling-basis split and static sample search",bankCount,allSubsetChecks,symbolicSolves,candidates,finiteEqual,recSubset,exchangeChecks,splitChecks,splitBasis,tailCounts,axisQueries,exactQueries,approxQueries,strictApprox,boundaryExact,scannedLabels,assertions}));
