// Packet 293: exact finite local strong-net repair and two-sided annular implications.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,bankCount=0,allSubsetChecks=0,finiteEqual=0,recSubset=0,exchangeChecks=0,splitChecks=0,splitBasis=0,avoidChecks=0,tailCounts=0,axisQueries=0,exactQueries=0,approxQueries=0,strictApprox=0,boundaryExact=0,scannedLabels=0,directCandidates=0,globalPrograms=0,treeNodes=0,explicitSets=0,finiteGlobal=0,rayGlobal=0,shallowChecks=0,highCases=0,highFinite=0,highRay=0,rankQueries=0,rankExact=0,rankApprox=0,rankStrictApprox=0,rankBoundary=0,rankTie=0,differentDeletion=0,nonspanningQueries=0,scanLabels=0,stockBanks=0,allBalls=0,heavyEmptySample=0,innerForced=0,outerForced=0,innerOnly=0,outerOnly=0,repairLists=0,localTraceChecks=0,transferChecks=0,missedFinal=0,haloOutsideChecks=0,tailArithmetic=0,annularWitness=0;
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

function* dels(n,b){for(let i=0;i<(1<<n);i++)if(pop(i)<=b)yield i;}
function direct(H0,H,w,b){
 const rows=[...H0,...H],d=w.length;let out=null;
 for(let l=0;l<=d;l++)for(let ids of choose(rows.length,l)){
  const E=ids.map(i=>rows[i][0]);if(rref(E,d).rank!==l)continue;
  const M=[...E,...nullBasis(E,d).map(h=>Qop(w,h))];
  const A=[0,1].map(j=>solveSquare(M,[...ids.map(i=>rows[i][1][j]??z),...Array(d-l).fill(z)]));directCandidates++;
  if(!A[0]||!A[1])continue;if(H0.some(([h,b])=>sign(psub(afDot(h,A),b))>0))continue;
  const val=qPoly(w,A);if(sign(val)<=0||sign(afDot(w,A))<=0)continue;
  const V=Vset(H,{A,val});if(pop(V)>b)continue;
  if(out===null||ps(val,out.val)>0)out={A,val,V};
 }
 ok(out!==null,"positive global tolerant optimizer");return out;
}
function same(A,B){return [0,1].every(i=>A.A[i].every((x,j)=>cmp(x,B.A[i][j])===0));}
function global(H0,H,w,b){
 const n=H.length,all=(1<<n)-1,cache=new Map();
 function opt(G){if(!cache.has(G))cache.set(G,sSolve([...H0,...H.filter((_,i)=>bit(G,i))],w));return cache.get(G);}
 function basis(G){let B=G;for(let i=0;i<n;i++)if(bit(B,i)&&ps(opt(B^(1<<i)).val,opt(B).val)===0)B^=1<<i;ok(pop(B)<=w.length,"basis dimension");return B;}
 let best=null;
 function rec(D){treeNodes++;const a=opt(all^D),V=Vset(H,a);ok((V&~D)===0,"actual node violation subset deleted");if(best===null||ps(a.val,best.val)>0)best={...a,V};
  if(pop(D)<b){let B=basis(all^D);for(let i=0;i<n;i++)if(bit(B,i))rec(D|1<<i);}
 }
 rec(0);
 const a=direct(H0,H,w,b);let val=null,matched=false;
 for(let D of dels(n,b)){let t=opt(all^D);explicitSets++;if(val===null||ps(t.val,val)>0)val=t.val;if(same(a,t))matched=true;}
 ok(matched&&ps(a.val,val)===0&&ps(best.val,val)===0,"direct active vs tree vs exhaustive component optima");
 globalPrograms++;return a;
}
function axisCone(w){const F=nullBasis([w],w.length);return [row(scale(w,R(-1)),z),...F.map(h=>row(h,z)),...F.map(h=>row(scale(h,R(-1)),z))];}
function check(P,w,b,K=[]){
 const H=P.map(q=>row(scale(q,R(2)),norm2(q))),a=global([...box(w.length),...K],H,w,b),C=conflicts(P,a);ok(pop(C.mask)<=b&&(C.mask&~a.V)===0,"elementary global region shallow");
 if(C.ray)rayGlobal++;else{finiteGlobal++;ok(C.mask===a.V,"finite violation equality");}shallowChecks++;return C;
}

function axisCone(w){const F=nullBasis([w],w.length);return [row(scale(w,R(-1)),z),...F.map(h=>row(h,z)),...F.map(h=>row(scale(h,R(-1)),z))];}
function covers(C,y,eta){
 const r2=norm2(y),a=C.h,dd=dot(a,y);
 if(C.ray)return cmp(dd,z)>0&&cmp(sq(dd),mul(sq(eta),mul(norm2(a),r2)))>=0;
 const A=norm2(a),gap=sub(mul(R(2),dd),mul(sub(one,sq(eta)),r2));
 return cmp(A,mul(sq(eta),r2))>=0&&cmp(gap,z)>=0&&cmp(sq(gap),mul(R(4),mul(sq(eta),mul(A,r2))))>=0;
}
// Actual finite stock uses up to 30 labels, all actual masks remain exact.
function trace(P,x,r){let mask=0;P.forEach((q,i)=>{if(cmp(dist2(q,x),sq(r))<0)mask|=1<<i;});return mask;}
function test(P,Q,b,ell){
 const d=2,eta=R(1,2),Qmask=Q.reduce((m,i)=>m|(1<<i),0),G=new Map(),lists=[];
 for(let p of Q)for(let s of [-1,1]){
  const rel=P.map(q=>vecsub(q,P[p])),ids=Q.filter(i=>i!==p),H=ids.map(i=>row(scale(rel[i],R(2)),norm2(rel[i]))),w=scale(unit(d,0),R(s));
  const a=global([...box(d),...axisCone(w)],H,w,b),C=conflicts(rel,a);
  ok(pop(C.mask&Qmask)<=b,"physical shallow sample region");
  C.unsampled=C.mask&~Qmask;C.index=lists.length;lists.push(C);G.set(p+":"+s,C);
 }
 const testBalls=[];
 for(let i=-2;i<=14;i++)for(let r of [R(9,10),R(6,5),R(3,2),R(2),R(5,2)]){
  const x=[R(i,2),z],M=trace(P,x,r),I=trace(P,x,mul(eta,r)),O=trace(P,x,div(r,eta));
  testBalls.push({x,r,M,I,O});allBalls++;
 }
 const t=Math.floor(ell/(2*d));ok(t>=1,"positive local threshold");
 let H=Qmask;
 // Deterministically hit all restricted ordinary-ball traces in each actual list.
 for(let C of lists){
  let local=0;for(let B of testBalls){let a=C.unsampled&B.M;if(pop(a)>=t&&!(a&local)){let j=0;while(!bit(a,j))j++;local|=1<<j;}}
  for(let B of testBalls){let a=C.unsampled&B.M;if(pop(a)>=t)ok((a&local)!==0,"restricted actual local strong net");localTraceChecks++;}
  H|=local;repairLists++;C.local=local;
 }
 for(let B of testBalls)if(pop(B.M)>=ell&&!(B.M&Qmask)){
  heavyEmptySample++;const deep=pop(B.I)>=d*t,outer=pop(B.O&Qmask)<=b;
  if(deep)innerForced++;if(outer)outerForced++;if(deep&&!outer)innerOnly++;if(outer&&!deep)outerOnly++;
  const sample=Q.slice().sort((a,b)=>cmp(dist2(P[a],B.x),dist2(P[b],B.x))||a-b);
  if(deep||outer){
   const p=deep?sample[0]:sample[b],y=vecsub(B.x,P[p]),s=cmp(y[0],z)>0?1:-1,C=G.get(p+":"+s);
   ok(cmp(y[1],z)===0&&cmp(norm2(y),z)>0,"fixed axis target");
   const r0=deep?mul(eta,B.r):B.r,M0=deep?B.I:B.M;
   ok(cmp(sq(r0),mul(sq(eta),norm2(y)))<=0&&covers(C,y,eta),"actual target covered by fixed global shallow region");
   ok((M0&~C.unsampled)===0,"all actual unsampled inner/full target trace in conflict list");
   ok(pop(M0)>=t&&(C.local&B.M)!==0,"local repair hits forced heavy ball");transferChecks++;
  }
  if(!(B.M&H)){
   missedFinal++;ok(pop(B.I)<d*t&&pop(B.O&Qmask)>=b+1,"simultaneous annular inverse");
   ok(pop(B.M&~B.I)>=ell/2&&pop((B.O&~B.M)&Qmask)>=b+1,"inner/outer physical annular counts");haloOutsideChecks++;
  }
 }
 stockBanks++;
}
const P=[[R(-4),z],[z,z],[R(4),z],[R(8),z]];
// Off-axis small clusters: first near outer boundary of an axis ball, second deep, third farther.
for(let i=0;i<8;i++)P.push([add(one,R(i-4,100)),add(R(4,5),R((i%3)-1,100))]);
for(let i=0;i<8;i++)P.push([add(R(2),R(i-4,100)),R((i%3)-1,100)]);
for(let i=0;i<8;i++)P.push([add(R(5),R(i-4,100)),add(R(4,5),R((i%3)-1,100))]);
test(P,[0,1,2,3],1,8);
test(P,[0,1,2,3],2,8);
test(P,[0,1,3],1,8);
ok(innerForced>0&&outerForced>0&&outerOnly>0&&transferChecks>0,"both forced transfer cases and outer-only actual trace");
// Tail integral residual arithmetic: group u into unit intervals, bound log(2+u)+1 <=u+3,
// exp(-u/8)<=2^(-u/8), split into blocks of length 8; exact finite rational sum against 2^-j.
for(let s=1;s<=64;s++){
 let upper=R(0);for(let j=0;j<128;j++)upper=add(upper,mul(R(8*(8*j+11)),R(1n,1n<<BigInt(j))));
 // This finite partial sum is bounded by the full geometric-series bound 8(8*2+11*2)=304.
 ok(cmp(upper,R(304))<0,"geometric residual tail integral bound");tailArithmetic++;
}
const PP=[[z,z],[R(2),z],[R(21,10),z],[z,R(4)]];
for(let i=0;i<8;i++)PP.push([add(R(1,20),R(i-4,10000)),add(R(2,5),R((i%3)-1,10000))]);
const xx=[R(7,10),R(3,10)],rr=R(7,10),Qm=15,b=1,MM=trace(PP,xx,rr),II=trace(PP,xx,mul(rr,R(1,2))),OO=trace(PP,xx,mul(rr,R(2)));
const CC=check(PP.slice(1,4),unit(2,0),b,axisCone(unit(2,0))); // true global shallow region for this single axis sample at p=0
ok(!(MM&Qm)&&pop(MM)>=8&&pop(II)===0&&pop(OO&Qm)>=2,"actual two-sided annular configuration");
ok(!(MM&conflicts(PP,{A:[CC.ray?zero(2):CC.h,CC.ray?CC.h:zero(2)]}).mask),"this one shallow region does not hit the inner-shell cluster");
annularWitness++;
console.log(JSON.stringify({scope:"293 actual shallow conflict-list finite repair, inner/outer annular implications on fixed axis query bank",stockBanks,globalPrograms,symbolicSolves,directCandidates,allBalls,heavyEmptySample,innerForced,outerForced,innerOnly,outerOnly,repairLists,localTraceChecks,transferChecks,missedFinal,haloOutsideChecks,annularWitness,tailArithmetic,assertions}));
