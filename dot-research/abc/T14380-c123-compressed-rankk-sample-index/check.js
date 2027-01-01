// Packet 290: compressed global tolerant optimizer and physical sampled rank-k controls.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,bankCount=0,allSubsetChecks=0,finiteEqual=0,recSubset=0,exchangeChecks=0,splitChecks=0,splitBasis=0,avoidChecks=0,tailCounts=0,axisQueries=0,exactQueries=0,approxQueries=0,strictApprox=0,boundaryExact=0,scannedLabels=0,directCandidates=0,globalPrograms=0,treeNodes=0,explicitSets=0,finiteGlobal=0,rayGlobal=0,shallowChecks=0,highCases=0,highFinite=0,highRay=0,rankQueries=0,rankExact=0,rankApprox=0,rankStrictApprox=0,rankBoundary=0,rankTie=0,differentDeletion=0,nonspanningQueries=0,scanLabels=0;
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
const w2=unit(2,0);
let P=[[1,0],[2,1],[-1,0],[0,1],[0,-1],[2,-3]].map(q=>q.map(x=>R(x)));
for(let b=0;b<=3;b++){check(P,w2,b);check(P,scale(w2,R(-1)),b,axisCone(scale(w2,R(-1))));}
P=[[1,0],[2,0],[3,0],[4,0]].map(q=>q.map(x=>R(x)));
for(let b=0;b<=2;b++){check(P,unit(2,1),b);check(P,w2,b,axisCone(w2));}
P=[[1,0,0],[0,1,0],[0,0,1],[1,1,1],[-1,0,0]].map(q=>q.map(x=>R(x)));
for(let b=0;b<=2;b++){check(P,unit(3,1),b);check(P,scale(unit(3,2),R(-1)),b);}
function rot(v,i,j,t){const w=v.slice(),cs=div(sub(one,sq(t)),add(one,sq(t))),sn=div(mul(R(2),t),add(one,sq(t)));w[i]=sub(mul(cs,v[i]),mul(sn,v[j]));w[j]=add(mul(sn,v[i]),mul(cs,v[j]));return w;}
for(let d=2;d<=3;d++)for(let [ang,M] of [[R(1,4),100000n],[R(5,13),10000000n],[R(414,1000),10n**13n]]){
 const cs=div(sub(one,sq(ang)),add(one,sq(ang))),sn=div(mul(R(2),ang),add(one,sq(ang))),w=[cs,sn,...Array(d-2).fill(z)],u=unit(d,0),k=sub(sq(cs),sq(sn)),sin=mul(R(2),mul(cs,sn)),n=[k,sin,...Array(d-2).fill(z)];
 const t=sub(div(sn,cs),R(1n,M)),ps0=div(mul(R(2),t),add(one,sq(t))),pc=div(sub(one,sq(t)),add(one,sq(t))),eta=div(ps0,sin),gamma=sub(one,sq(eta)),l=add(mul(sq(eta),k),mul(eta,pc)),zz=vecadd(scale(u,gamma),scale(n,l));
 ok(cmp(norm2(vecsub(zz,u)),sq(eta))===0&&cmp(sq(dot(u,zz)),mul(R(4096),mul(gamma,norm2(zz))))>0,"actual high outer target");
 let S=1n<<8n,wp;do{wp=rot(w,0,1,R(1n,S));S*=2n;}while(cmp(dist2(w,wp),div(gamma,R(128*128)))>0);
 for(let bounded of [false,true]){
  const P=[scale(u,R(1,2)),u,scale(unit(d,1),R(2)),scale(unit(d,1),R(-2))];
  if(bounded){P.push(scale(u,R(-2)),scale(u,R(4)));if(d===3)P.push(scale(unit(d,2),R(2)),scale(unit(d,2),R(-2)));}
  const yViol=P.filter(q=>cmp(mul(R(2),dot(q,u)),norm2(q))>0).length;
  const C=check(P,wp,yViol);
  if(C.ray){ok(cmp(dot(C.h,zz),z)>0,"global nonconvex tolerant ray covers individual high target");highRay++;}
  else{ok(cmp(mul(R(2),dot(C.h,zz)),norm2(zz))>0,"global nonconvex tolerant finite covers individual high target");highFinite++;}
  highCases++;
 }
}
const eta=R(1,2);
function covers(C,y,eta){
 const r2=norm2(y),a=C.h,dd=dot(a,y);
 if(C.ray)return cmp(dd,z)>0&&cmp(sq(dd),mul(sq(eta),mul(norm2(a),r2)))>=0;
 const A=norm2(a),gap=sub(mul(R(2),dd),mul(sub(one,sq(eta)),r2));
 return cmp(A,mul(sq(eta),r2))>=0&&cmp(gap,z)>=0&&cmp(sq(gap),mul(R(4),mul(sq(eta),mul(A,r2))))>=0;
}
function index(P,Q,k){
 let d=P[0].length,G=new Map(),Qmask=Q.reduce((a,i)=>a|(1<<i),0);
 for(let p of Q)for(let j=0;j<d;j++)for(let s of [-1,1]){
  let w=scale(unit(d,j),R(s)),rel=P.map(q=>vecsub(q,P[p])),ids=Q.filter(i=>i!==p),S=ids.map(i=>rel[i]),H=S.map(q=>row(scale(q,R(2)),norm2(q)));
  let a=global([...box(d),...axisCone(w)],H,w,k-1),C=conflicts(rel,a);ok(pop(C.mask&Qmask)<=k-1,"single stored global sample region shallow");
  C.unsampled=C.mask&~Qmask;G.set([p,j,s].join(":"),C);
 }return G;
}
function query(P,Q,k,G,x,p,j,s){
 let ds=P.map(q=>dist2(q,x)),sort=(a,b)=>cmp(ds[a],ds[b])||a-b,top=Q.slice().sort(sort).slice(0,k);
 if(!top.includes(p)||cmp(ds[p],ds[top[k-1]])!==0||cmp(ds[p],z)===0)return;
 let C=G.get([p,j,s].join(":")),y=vecsub(x,P[p]);if(!covers(C,y,eta))return;
 let topMask=top.reduce((a,i)=>a|(1<<i),0),Qmask=Q.reduce((a,i)=>a|(1<<i),0);if(C.mask&Qmask&~topMask)differentDeletion++;
 const cands=new Set(top),thr=mul(sq(eta),ds[p]);for(let i=0;i<P.length;i++)if(bit(C.unsampled,i)){cands.add(i);scanLabels++;}
 ok(P.every((_,i)=>cmp(ds[i],thr)>=0||cands.has(i)),"global compressed reports all strict target labels");
 let ret=[...cands].sort(sort).slice(0,k),D=ds[ret[k-1]],trueK=ds.slice().sort(cmp)[k-1];rankQueries++;
 if(rref(Q.filter(i=>i!==Q[0]).map(i=>vecsub(P[i],P[Q[0]])),P[0].length).rank<P[0].length)nonspanningQueries++;
 if(cmp(D,thr)<=0){ok(cmp(D,trueK)===0&&ds.every((v,i)=>ret.includes(i)||cmp(v,D)>=0),"exact topk up to ties");rankExact++;if(cmp(D,thr)===0)rankBoundary++;if(ds.filter(v=>cmp(v,D)===0).length>ret.filter(i=>cmp(ds[i],D)===0).length)rankTie++;}
 else{ok(cmp(mul(sq(eta),D),trueK)<=0,"certified approximate kth radius");rankApprox++;if(cmp(D,trueK)>0)rankStrictApprox++;}
 return {D,trueK,thr};
}
P=[[0,0],[1,0],[2,0],[4,0],[-1,0],[0,2],[0,-2],[2,3],[-3,2]].map(q=>q.map(x=>R(x)));
for(let [Q,k] of [[[0,1,3,5],2],[[0,1,2,3,5],3],[[0,1,2,3],2]]){
 let G=index(P,Q,k);for(let p of Q)for(let j=0;j<2;j++)for(let s of [-1,1])for(let t of [R(1,4),one,R(2),R(5)])query(P,Q,k,G,vecadd(P[p],scale(unit(2,j),mul(R(s),t))),p,j,s);
}
P=[[z,z],[R(2),z],[z,R(4)],[R(7,10),R(3,10)],[z,R(1,2)]];
let Q=[0,1,2,3],G=index(P,Q,2),a=query(P,Q,2,G,[R(7,10),R(3,10)],0,0,1);ok(a,"physical compressed non-axis candidate test");
P=[[z,z],[R(2),z],[z,R(4)],[one,z],[R(3,2),z],[one,R(1,2)]];G=index(P,Q,2);a=query(P,Q,2,G,[one,z],0,0,1);ok(a&&cmp(a.D,a.thr)===0,"global exact kth boundary");

P=[[z,z],[z,R(1,5)],[R(2),z],[R(4),z],[R(1,4),R(1,2)]];G=index(P,Q,2);a=query(P,Q,2,G,[one,R(1,5)],0,0,1);ok(a&&differentDeletion>0,"actual selected global region contains a sample label outside chosen top-k");
ok(rankBoundary>0&&rankTie>0&&nonspanningQueries>0&&highCases>0,"tie, nonspanning and high coverage controls");
console.log(JSON.stringify({scope:"290 compressed global rank-k Lorentz optimization, physical shallow regions and static sampled rank certificates",globalPrograms,treeNodes,symbolicSolves,directCandidates,explicitSets,finiteGlobal,rayGlobal,shallowChecks,highCases,highFinite,highRay,rankQueries,rankExact,rankApprox,rankStrictApprox,rankBoundary,rankTie,differentDeletion,nonspanningQueries,scanLabels,assertions}));
