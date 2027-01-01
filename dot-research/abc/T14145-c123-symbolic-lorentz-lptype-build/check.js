// Packet 282: exact rational symbolic Lorentz active-face controls.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0;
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
const e1=unit(2,0);
let a=solveBank(e1,[]);
ok(cmp(quad(e1,a.A[1]),z)>0,"whole-space positive slope");
a=solveBank(e1,[O([1,-1],1),O([-1,1],1),O([-1,-1],1)]);
ok(cmp(norm2(a.A[1]),z)>0&&cmp(quad(e1,a.A[1]),z)===0,"explicit null-ray tube");
ok(cmp(a.val[2],z)===0&&cmp(a.val[1],z)>0,"null-ray linear divergence");
a=solveBank(e1,[O([1,0],1),O([-1,0],1),O([0,-1],1)]);
ok(cmp(norm2(a.A[1]),z)===0,"unbounded cell but bounded Lorentz cone");
const big=R(1n<<60n),sl=add(one,div(one,big));
a=solveBank(e1,[row([sl,R(-1)],one),row([neg(sl),one],one),O([-1,-1],1)],[],false);
ok(cmp(norm2(a.A[1]),z)===0,"near-null outside recession gives finite optimum");
ok(cmp(norm2(a.A[0]),R(1n<<50n))>0,"huge finite optimizer without explicit magnitude bound");
let seed=282511;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function stereo(x){let s=norm2(x),h=add(one,s);return [...scale(x,div(R(2),h)),div(sub(s,one),h)]}
function frame(w){
 const d=w.length,e=unit(d,0),v=vecsub(e,w),den=sub(one,w[0]);
 if(cmp(den,z)===0)return Array.from({length:d-1},(_,j)=>unit(d,j+1));
 return Array.from({length:d-1},(_,j)=>{let b=unit(d,j+1);return vecsub(b,scale(v,div(dot(v,b),den)));});
}
function cone(w,c){
 let F=frame(w),out=[row(scale(w,R(-1)),z)];
 for(let t of F){out.push(row(vecsub(t,scale(w,c)),z),row(vecsub(scale(t,R(-1)),scale(w,c)),z));}
 return out;
}
for(let d=2;d<=3;d++)for(let t=0;t<5;t++){
 let w=stereo(Array.from({length:d-1},()=>R((rnd()%9)-4,7))),C=[];
 for(let i=0;i<d+2;i++){let n=Array.from({length:d},()=>R((rnd()%7)-3));if(cmp(norm2(n),z)===0)n=unit(d,i%d);C.push(row(n,R(1+rnd()%9)));}
 solveBank(w,C,t%2?cone(w,R(1,64)):[]);
}
for(let d=2;d<=6;d++)for(let rep=0;rep<35;rep++){
 let w=stereo(Array.from({length:d-1},()=>R((rnd()%31)-15,17))),F=frame(w),c=R(1,64),A=scale(w,R(3));
 ok(cmp(norm2(w),one)===0,"rational unit net direction");
 F.forEach((v,i)=>{ok(cmp(dot(v,w),z)===0&&cmp(norm2(v),one)===0,"actual rational tangent frame");F.slice(0,i).forEach(u=>ok(cmp(dot(v,u),z)===0,"orthogonal frame"));let x=R((rnd()%21)-10,10);A=vecadd(A,scale(v,mul(R(3),mul(c,x))));});
 ok(cone(w,c).every(([n,b])=>cmp(dot(n,A),b[0])<=0),"constant-facet tangent cone membership");
 const t=dot(w,A),perp=sub(norm2(A),sq(t));ok(cmp(perp,mul(R(d-1),mul(sq(c),sq(t))))<=0,"exact angular cone upper bound");atlasChecks++;
}
console.log(JSON.stringify({scope:"282 exact symbolic Lorentz LP-type basis, numeric KKT/global support, true physical recession and rational narrow cones",symbolicSolves,numericSolves,candidates,verifiedSupports,subsetBanks,certificateChecks,localityChecks,violatorChecks,finiteOptima,rayOptima,nullRays,physicalRows,atlasChecks,assertions}));
