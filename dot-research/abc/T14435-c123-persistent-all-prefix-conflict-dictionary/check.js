// Packet 292: exact persistent prefix epoch and immutable conflict-suffix controls.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,bankCount=0,allSubsetChecks=0,finiteEqual=0,recSubset=0,exchangeChecks=0,splitChecks=0,splitBasis=0,avoidChecks=0,tailCounts=0,axisQueries=0,exactQueries=0,approxQueries=0,strictApprox=0,boundaryExact=0,scannedLabels=0,stockBanks=0,finalStates=0,unorderedPairs=0,conditionalEvents=0,extremeChecks=0,conditionalIncidence=0,expectationChecks=0,actualEpochs=0,actualEntries=0,suffixChecks=0,suffixRemoved=0,countOnly=0,rankQueries=0,rankExact=0,rankApprox=0,rankTie=0,scanLabels=0;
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

function* subs(G){for(let s=G;;s=(s-1)&G){yield s;if(s===0)break;}}
function axisCone(w){const F=nullBasis([w],w.length);return [row(scale(w,R(-1)),z),...F.map(h=>row(h,z)),...F.map(h=>row(scale(h,R(-1)),z))];}
function cmpA(a,b){let c=-ps(a.val,b.val);if(c)return c;for(let i=0;i<a.A[0].length;i++){c=cmp(a.A[1][i],b.A[1][i])||cmp(a.A[0][i],b.A[0][i]);if(c)return c;}return 0;}
const eta=R(1,2);
function covers(C,y,eta){
 const r2=norm2(y),a=C.h,dd=dot(a,y);
 if(C.ray)return cmp(dd,z)>0&&cmp(sq(dd),mul(sq(eta),mul(norm2(a),r2)))>=0;
 const A=norm2(a),gap=sub(mul(R(2),dd),mul(sub(one,sq(eta)),r2));
 return cmp(A,mul(sq(eta),r2))>=0&&cmp(gap,z)>=0&&cmp(sq(gap),mul(R(4),mul(sq(eta),mul(A,r2))))>=0;
}
function make(P,p,w,K){
 const n=P.length,rel=P.map(q=>vecsub(q,P[p])),H=rel.map(q=>row(scale(q,R(2)),norm2(q))),H0=[...box(w.length),...axisCone(w)],O=new Map(),B=new Map();
 function ordinary(G){if(!O.has(G))O.set(G,sSolve([...H0,...H.filter((_,i)=>bit(G,i))],w));return O.get(G);}
 function best(G){
  if(B.has(G))return B.get(G);
  let a=null;
  for(let D of subs(G))if(pop(D)<=K-1){let b=ordinary(G^D);if(a===null||cmpA(b,a)<0)a=b;}
  let V=Vset(H,a),C=conflicts(rel,a),c=pop(V&G);
  ok(c<=K-1&&(C.mask&~V)===0,"actual global shallow plus conflict inclusion");
  if(K===1)ok(c===0,"ordinary region empty of prefix");
  const out={a,V,C,c};B.set(G,out);finalStates++;return out;
 }
 return {best};
}
function fact(d){let a=1;for(let i=2;i<=d;i++)a*=i;return a;}
function test(P0,K,perm){
 const P=P0.map(q=>q.map(x=>R(x))),n=P.length,d=P[0].length,all=(1<<n)-1,A=2*d,b=K-1,dim=b===0?d:d*fact(d)*K**d+b,G=new Map();
 for(let p=0;p<n;p++)for(let j=0;j<d;j++)for(let s of [-1,1])G.set([p,j,s].join(":"),make(P,p,scale(unit(d,j),R(s)),K));
 function val(p,j,s,Q){return G.get([p,j,s].join(":")).best(Q^(1<<p));}
 let Etotal=z,Itotal=z;
 for(let t=1;t<=n;t++){
  let E=0n,I=0n,AllC=0n,count=0n;
  for(let Q of subs(all))if(pop(Q)===t){count++;
   let csum=0,cs=0,ci=0;
   for(let p=0;p<n;p++)if(bit(Q,p))for(let j=0;j<d;j++)for(let s of [-1,1]){
    const o=val(p,j,s,Q),C=pop(o.C.mask&~Q);csum+=C;let ext=0,ec=1; // q=p new site
    for(let q=0;q<n;q++)if(q!==p&&bit(Q,q)){
     let prev=val(p,j,s,Q^(1<<q)),a=cmpA(prev.a,o.a),c=a||prev.c-o.c;
     ok(c<=0,"refined tolerant monotonicity backwards");
     if(c<0)ext++;
     if(a!==0){ok(c<0,"geometry change is refined extreme");ec++;}
    }
    ok(ext<=dim&&ec<=ext+1,"backwards creation labels bounded");extremeChecks++;cs+=ec;ci+=ec*C;
   }
   ok(cs<=t*A*(dim+1)&&ci<=(dim+1)*csum,"conditional latest-label creation incidence bound");
   E+=BigInt(cs);I+=BigInt(ci);AllC+=BigInt(csum);conditionalEvents+=cs;conditionalIncidence+=ci;unorderedPairs++;
  }
  ok(count===binom(n,t),"uniform unordered sample count");
  if(K===1)ok(AllC<=count*BigInt(d*A*(n-t)),"exact ordinary list expectation from 286");
  Etotal=add(Etotal,R(E,count*BigInt(t)));Itotal=add(Itotal,R(I,count*BigInt(t)));expectationChecks++;
 }
 ok(cmp(Etotal,R(A*(dim+1)*n))<=0,"aggregate epoch expectation");
 if(K===1){let H=z;for(let t=1;t<=n;t++)H=add(H,R(1,t));ok(cmp(Itotal,mul(R(d*(d+1)*A*n),sub(H,one)))<=0,"exact harmonic cumulative incidence bound");}
 const pos=Array(n);perm.forEach((q,i)=>pos[q]=i+1);let Q=0,epochs=new Map();
 for(let t=1;t<=n;t++){
  let q=perm[t-1];Q|=1<<q;
  for(let p of perm.slice(0,t))for(let j=0;j<d;j++)for(let s of [-1,1]){
   let id=[p,j,s].join(":"),o=val(p,j,s,Q),ep=epochs.get(id),changed=ep===undefined||cmpA(ep.o.a,o.a)!==0;
   if(changed){let list=perm.filter(i=>pos[i]>t&&bit(o.C.mask,i));ep={o,list,start:t,prev:o};epochs.set(id,ep);actualEpochs++;actualEntries+=list.length;}
   else {
    ok(ep.o.C.mask===o.C.mask,"unchanged optimizer identical elementary region");
    if(ep.prev.c!==o.c)countOnly++;
    if(bit(o.C.mask,q))suffixRemoved++;
    ep.prev=o;
   }
   const m=ep.list.filter(i=>pos[i]>t).reduce((a,i)=>a|(1<<i),0);
   ok(m===(o.C.mask&~Q),"immutable epoch list exact unsampled suffix");suffixChecks++;
  }
  if(t>=K)for(let k=1;k<=K;k++)for(let p of perm.slice(0,t))for(let j=0;j<d;j++)for(let s of [-1,1])for(let r of [R(1,2),R(2)]){
   let y=scale(unit(d,j),mul(R(s),r)),x=vecadd(P[p],y),ds=P.map(v=>dist2(v,x)),sort=(a,b)=>cmp(ds[a],ds[b])||a-b,top=perm.slice(0,t).sort(sort).slice(0,k);
   if(!top.includes(p)||cmp(ds[p],ds[top[k-1]])!==0)continue;const thr=mul(sq(eta),ds[p]),ep=epochs.get([p,j,s].join(":"));
   ok(covers(ep.o.C,y,eta),"fixed prefix global rank axis-direction coverage");
   const cands=new Set([...top,...ep.list.filter(i=>pos[i]>t)]);
   ok(P.every((_,i)=>cmp(ds[i],thr)>=0||cands.has(i)),"all strict target original labels retrieved by current epoch suffix");
   const ret=[...cands].sort(sort).slice(0,k),Dk=ds[ret[k-1]],trueK=ds.slice().sort(cmp)[k-1];rankQueries++;
   if(cmp(Dk,thr)<=0){ok(cmp(Dk,trueK)===0&&ds.every((v,i)=>ret.includes(i)||cmp(v,Dk)>=0),"persistent exact topk up to ties");rankExact++;if(ds.filter(v=>cmp(v,Dk)===0).length>ret.filter(i=>cmp(ds[i],Dk)===0).length)rankTie++;}
   else{ok(cmp(mul(sq(eta),Dk),trueK)<=0,"persistent certified approximation");rankApprox++;}
   scanLabels+=cands.size;
  }
 }
 stockBanks++;
}
test([[0,0],[1,0],[2,0],[-1,0],[0,2],[0,-2]],1,[0,1,4,2,3,5]);
test([[0,0],[1,0],[2,0],[-1,0],[0,2],[0,-2]],2,[0,1,2,3,4,5]);
test([[0,0],[1,0],[2,0],[-1,0],[0,1]],3,[0,1,2,4,3]);
ok(suffixRemoved>0&&countOnly>0&&rankExact>0&&rankApprox>0,"persistent shallow unchanged geometry suffix cases");
console.log(JSON.stringify({scope:"292 exact persistent all-prefix elementary conflict epoch and backwards incidence controls",stockBanks,finalStates,symbolicSolves,unorderedPairs,conditionalEvents,extremeChecks,conditionalIncidence,expectationChecks,actualEpochs,actualEntries,suffixChecks,suffixRemoved,countOnly,rankQueries,rankExact,rankApprox,rankTie,scanLabels,assertions}));
