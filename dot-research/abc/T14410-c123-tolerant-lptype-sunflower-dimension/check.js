// Packet 291: abstract count-refined tolerant LP-type axioms and sunflower certificates.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,ordinaryEnumerated=0,ordinaryValid=0,ordinaryTieDistinct=0,abstractBanks=0,physicalBanks=0,tolerantStates=0,axiomComparisons=0,normalizedStates=0,hypergraphCases=0,sunflowerDrops=0,preservationChecks=0,exactCertificates=0,maxDim=0;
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
const P=(...x)=>x; const zeroP=(n)=>Array(n).fill(z);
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

const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},bit=(m,i)=>(m>>i)&1,subm=(a,b)=>(a&~b)===0;
function* subsets(G){for(let R=G;;R=(R-1)&G){yield R;if(R===0)break;}}
function hit(E,D){return E.every(e=>(e&D)!==0);}
function flower(F,s){
 if(s>F.length)return null;
 for(let ids of choose(F.length,s)){
  const es=ids.map(i=>F[i]),core=es[0]&es[1];
  if(es.every((e,i)=>es.slice(0,i).every(a=>(a&e)===core)))return ids;
 }
 return null;
}
function reduceFlower(F,b,G,verify=true){
 const before=F.slice();
 for(;;){let ids=flower(F,b+2);if(!ids)break;F=F.filter((_,i)=>i!==ids[0]);sunflowerDrops++;}
 if(verify)for(let D of subsets(G))if(pop(D)<=b){ok(hit(before,D)===hit(F,D),"sunflower removes no small-transversal obstruction");preservationChecks++;}
 return F;
}
function testFamily(states,V,n,delta,Htype){
 const all=(1<<n)-1,sc=(a,b)=>a.compare(b);
 function ordinary(G){return states[G];}
 function tc(a,b){let c=sc(a.s,b.s);return c||a.c-b.c;}
 for(let b=0;b<=n;b++){
  let T=[];
  for(let G=0;G<=all;G++){
   let best=null;
   for(let D of subsets(G))if(pop(D)<=b){let s=states[G^D];if(best===null||sc(s,best)<0)best=s;}
   let c=pop(best.V&G),K=best.V&G;
   ok(c<=b&&sc(states[G^K],best)===0,"normalize violated deletions exact state");
   T.push({s:best,c,K});tolerantStates++;normalizedStates++;
  }
  for(let G=0;G<=all;G++){
   let v=0;for(let i=0;i<n;i++)if(!bit(G,i)&&tc(T[G|1<<i],T[G])>0)v|=1<<i;
   ok(v===(T[G].s.V&~G),"count-refined violation test precisely state V");
   for(let F of subsets(G)){
    let c=tc(T[F],T[G]);ok(c<=0,"tolerant refined monotonicity");
    if(c===0){let u=0;for(let i=0;i<n;i++)if(!bit(F,i)&&tc(T[F|1<<i],T[F])>0)u|=1<<i;ok(u===v,"tolerant locality equal state and count");}
    axiomComparisons++;
   }
   if(delta===0)continue;
   let E=[];for(let A of subsets(G))if(pop(A)<=delta&&sc(states[A],T[G].s)>=0)E.push(A);
   for(let D of subsets(G))if(pop(D)<=b)ok(hit(E,D)===(sc(states[G^D],T[G].s)<0),"bad-edge transversal exactly better feasible state");
   let B0=0;
   if(!E.includes(0)){
    const F=reduceFlower(E,b,G);
    ok(F.length<=Array.from({length:delta},(_,i)=>i+1).reduce((a,x)=>a*x,1)*(b+1)**delta,"sunflower rank-size bound");
    for(let e of F)B0|=e;
   }
   const B=B0|T[G].K;
   ok(tc(T[B],T[G])===0,"small state certificate plus violation labels");
   ok(pop(B)<=delta*Array.from({length:delta},(_,i)=>i+1).reduce((a,x)=>a*x,1)*(b+1)**delta+b,"polynomial dimension certificate");
   exactCertificates++;hypergraphCases++;
  }
 }
 if(Htype==="abstract")abstractBanks++;else physicalBanks++;
}
function abstract(w,n){
 let all=(1<<n)-1,V=w.map((_,G)=>{let m=0;for(let i=0;i<n;i++)if(!bit(G,i)&&w[G|1<<i]>w[G])m|=1<<i;return m;});
 for(let G=0;G<=all;G++)for(let F of subsets(G)){if(w[F]>w[G]||(w[F]===w[G]&&V[F]!==V[G]))return;}
 ordinaryValid++;
 if(w.some((x,i)=>w.some((y,j)=>x===y&&V[i]!==V[j])))ordinaryTieDistinct++;
 let delta=0;
 for(let G=0;G<=all;G++)if(![...subsets(G)].some(F=>F!==G&&w[F]===w[G]))delta=Math.max(delta,pop(G));
 maxDim=Math.max(maxDim,delta);
 let s=w.map((value,i)=>({value,V:V[i],compare(t){return this.value-t.value||this.V-t.V;}}));
 testFamily(s,V,n,delta,"abstract");
}
let n=3,w=Array(1<<n).fill(0);
function gen(i){if(i===w.length){ordinaryEnumerated++;abstract(w,n);return;}for(let v=0;v<3;v++){w[i]=v;gen(i+1);}}
gen(1);
let seed=292572;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let i=0;i<12;i++){
 let n=5,all=(1<<n)-1,M=8,A=Array.from({length:n},(_,j)=>(rnd()&((1<<(M-1))-1))|(1<<(M-1))),w=[];
 for(let G=0;G<=all;G++){let B=(1<<M)-1;for(let j=0;j<n;j++)if(bit(G,j))B&=A[j];let v=0;while(!bit(B,v))v++;w.push(v);}abstract(w,n);
}
function physical(P0,w,K=[]){
 const P=P0.map(q=>q.map(x=>R(x))),n=P.length,all=(1<<n)-1,H=P.map(q=>row(scale(q,R(2)),norm2(q))),H0=[...box(w.length),...K],O=[];
 for(let G=0;G<=all;G++){
  const a=sSolve([...H0,...H.filter((_,i)=>bit(G,i))],w);let V=0;
  H.forEach(([h,b],i)=>{if(sign(psub(afDot(h,a.A),b))>0)V|=1<<i;});
  O.push({a,V,compare(t){let c=-ps(this.a.val,t.a.val);if(c)return c;for(let i=0;i<w.length;i++){c=cmp(this.a.A[1][i],t.a.A[1][i])||cmp(this.a.A[0][i],t.a.A[0][i]);if(c)return c;}return 0;}});
 }
 const Vs=O.map(o=>o.V);testFamily(O,Vs,n,w.length,"physical");
}
physical([[1,0],[2,0],[-1,0],[0,1],[0,-1]],unit(2,0));
physical([[1,1],[2,0],[0,2],[3,1],[1,3]],unit(2,1));
physical([[1,0,0],[0,1,0],[0,0,1],[1,1,1]],unit(3,2));
for(let i=0;i<40;i++){
 const n=8,G=(1<<n)-1,b=i%3,d=2+i%2;let F=[];
 for(let E of subsets(G))if(pop(E)===d&&(rnd()%5)<2)F.push(E);
 let B=reduceFlower(F,b,G);ok(B.length<=Array.from({length:d},(_,i)=>i+1).reduce((a,x)=>a*x,1)*(b+1)**d,"random rank hypergraph sunflower bound");
}
ok(ordinaryTieDistinct>0&&sunflowerDrops>0&&physicalBanks>0,"degenerate equal-value states and actual sunflower reductions");
console.log(JSON.stringify({scope:"291 tolerant LP-type refinement, exact symbolic geometry and sunflower bitmask certificate",ordinaryEnumerated,ordinaryValid,ordinaryTieDistinct,abstractBanks,physicalBanks,tolerantStates,axiomComparisons,normalizedStates,hypergraphCases,sunflowerDrops,preservationChecks,exactCertificates,maxDim,symbolicSolves,assertions}));
