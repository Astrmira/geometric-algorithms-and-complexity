// Packet 284: actual deletion-basis objective recovery and physical rank certificates.
let assertions=0,candidates=0,symbolicSolves=0,numericSolves=0,verifiedSupports=0,subsetBanks=0,certificateChecks=0,localityChecks=0,violatorChecks=0,finiteOptima=0,rayOptima=0,nullRays=0,physicalRows=0,atlasChecks=0,treeNodes=0,treeBanks=0,recoveredSets=0,recoverySteps=0,maxTreeNodes=0,trueVorVertices=0,trueHullRays=0,actualCenters=0,decompNodes=0,recessionNodes=0,eligibleRegions=0,doomLabels=0,rankQueryTests=0,rankPass=0,rankSound=0,rankTies=0,solves=0,faceCandidates=0,positive=0,zeroCases=0,irrationalPossible=0;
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

function decompose(A,c,d,parentRank=-1){
 decompNodes++;ok(fea(A,c),"original Voronoi feasible");
 const act=A.filter(([a,b])=>cmp(dot(a,c),b)===0).map(([a])=>a),rank=rref(act,d).rank;
 ok(rank>parentRank,"active rank strictly increases");
 if(rank===d){actualCenters++;return {verts:[[one,c]],rec:zero(d)};}
 const w=nullVec(act,d);ok(act.every(a=>cmp(dot(a,w),z)===0)&&cmp(norm2(w),z)>0,"null active direction");
 let lo=null,hi=null;
 for(let [a,b] of A){
  const r=dot(a,w),g=sub(b,dot(a,c));
  if(cmp(r,z)>0){let t=div(g,r);if(hi===null||cmp(t,hi)<0)hi=t;}
  if(cmp(r,z)<0){let t=div(g,r);if(lo===null||cmp(t,lo)>0)lo=t;}
 }
 ok(lo!==null||hi!==null,"pointed cell");
 ok((lo===null||cmp(lo,z)<0)&&(hi===null||cmp(hi,z)>0),"strict initial interval");
 let out;
 if(lo!==null&&hi!==null){
  const a=decompose(A,vecadd(c,scale(w,lo)),d,rank),b=decompose(A,vecadd(c,scale(w,hi)),d,rank),la=div(hi,sub(hi,lo)),lb=div(neg(lo),sub(hi,lo));
  out={verts:[...a.verts.map(([l,v])=>[mul(l,la),v]),...b.verts.map(([l,v])=>[mul(l,lb),v])],rec:vecadd(scale(a.rec,la),scale(b.rec,lb))};
 }else{
  recessionNodes++;const t=lo===null?hi:lo,a=decompose(A,vecadd(c,scale(w,t)),d,rank);
  out={verts:a.verts,rec:vecadd(a.rec,scale(w,neg(t)))};
 }
 ok(out.verts.length<=2**(d-rank),"constant leaf count");
 ok(cmp(sum(out.verts.map(([l])=>l)),one)===0&&out.verts.every(([l])=>cmp(l,z)>=0),"convex weights");
 const res=vecadd(out.rec,out.verts.reduce((x,[l,v])=>vecadd(x,scale(v,l)),zero(d)));vecEq(c,res,"exact decomposition");
 ok(A.every(([a])=>cmp(dot(a,out.rec),z)<=0),"exact recession");
 return out;
}

function rays(A,h,r,d){
 if(cmp(norm2(r),z)===0)return [];
 const hr=dot(h,r);ok(cmp(hr,z)>0,"positive recession normalizer");
 const rec=A.map(([a])=>[a,z]),B=[...rec,[h,one],[scale(h,R(-1)),R(-1)]],v=scale(r,div(one,hr));
 let D=decompose(B,v,d);ok(cmp(norm2(D.rec),z)===0,"compact slice no recession");
 const out=D.verts.map(([_,v])=>v);
 for(let v of out){
   ok(fea(rec,v)&&cmp(dot(h,v),one)===0,"actual normalized recession ray");
   const act=rec.filter(([a])=>cmp(dot(a,v),z)===0).map(([a])=>a);
   ok(rref(act,d).rank===d-1,"true physical hull facet rank");
   trueHullRays++;
 }
 return out;
}

function polyAt(P,t){return add(add(mul(P[0],sq(t)),mul(P[1],t)),P[2]);}
function rootVsRat(P,q){
 if(P===null)return cmp(z,q);
 if(cmp(q,z)<=0)return 1;
 return -cmp(polyAt(P,q),z);
}
function linAt(P,r,s){
 if(cmp(s,z)===0)return cmp(r,z);
 let a=rootVsRat(P,div(neg(r),s));return cmp(s,z)>0?a:-a;
}
function rootCmp(P,Q){
 if(P===null)return Q===null?0:-1;if(Q===null)return 1;
 if(cmp(Q[0],z)===0)return rootVsRat(P,div(neg(Q[2]),Q[1]));
 const s=sub(P[1],div(mul(P[0],Q[1]),Q[0])),r=sub(P[2],div(mul(P[0],Q[2]),Q[0]));
 return -linAt(Q,r,s);
}
function posRoot(P){
 ok(cmp(P[0],z)>=0&&cmp(P[2],z)<=0,"right sign of extremum polynomial");
 if(cmp(P[0],z)===0){ok(cmp(P[1],one)===0,"linear w0 zero");return cmp(P[2],z)<0;}
 return cmp(P[2],z)<0||cmp(P[1],z)<0;
}
function minAff(E,b,d){
 if(!E.length)return zero(d);
 const m=solveSquare(E.map(x=>E.map(y=>dot(x,y))),b);
 ok(m!==null,"independent affine constraints");
 return E.reduce((a,row,i)=>vecadd(a,scale(row,m[i])),zero(d));
}
function face(H,ids,y){
 const d=y.length,E=ids.map(i=>H[i][0]),b=ids.map(i=>H[i][1]);
 if(rref(E,d).rank!==ids.length)return null;
 const w0=minAff(E,b,d),v=vecsub(y,minAff(E,E.map(h=>dot(h,y)),d));
 ok(cmp(dot(w0,v),z)===0,"orthogonal decomposition");
 return {w0,v};
}
function violated(o,[h,b]){
 if(o.P===null)return false;
 return linAt(o.P,dot(h,o.v),sub(dot(h,o.w0),b))>0;
}
function sameW(o,p){
 for(let i=0;i<o.w0.length;i++)ok(linAt(o.P,sub(o.v[i],p.v[i]),sub(o.w0[i],p.w0[i]))===0,"same unique positive optimizer");
}
function solve(H,y){
 const d=y.length;let best={P:null};
 for(let k=0;k<=Math.min(d,H.length);k++)for(let ids of choose(H.length,k)){
  const f=face(H,ids,y);if(!f)continue;faceCandidates++;
  const {w0,v}=f,P=[norm2(w0),sub(one,mul(R(2),dot(y,w0))),neg(norm2(v))];
  if(!posRoot(P))continue;const o={P,w0,v};
  if(H.some(h=>violated(o,h)))continue;
  let c=rootCmp(P,best.P);if(c===0)sameW(o,best);else if(c>0)best=o;
 }
 ok(rootVsRat(best.P,norm2(y))<=0,"value <= D^2");solves++;
 if(best.P===null)zeroCases++;else{positive++;if(cmp(best.P[0],z)>0&&cmp(best.P[2],z)<0)irrationalPossible++;}
 return best;
}

function bit(x,i){return (x>>i)&1;}
function pop(x){let a=0;while(x){x&=x-1;a++;}return a;}
function stereo(x){let s=norm2(x),h=add(one,s);return [...scale(x,div(R(2),h)),div(sub(s,one),h)]}
function rayCone(w){
 const F=nullBasis([w],w.length);return [row(scale(w,R(-1)),z),...F.map(h=>row(h,z)),...F.map(h=>row(scale(h,R(-1)),z))];
}
function regionMask(RG,P){
 const [h,b]=RG;let out=0;
 P.forEach((q,i)=>{let yes=cmp(b,z)===0?cmp(dot(h,q),z)>0:cmp(mul(R(2),dot(h,q)),norm2(q))>0;if(yes)out|=1<<i;});
 return out;
}
function replacements(P,D,opt){
 const d=P[0].length,remain=P.filter((_,i)=>!bit(D,i)),A=remain.map(q=>[scale(q,R(2)),norm2(q)]);
 ok(rref(remain,d).rank===d,"remaining actual stock affinely full dimensional with p");
 let a=opt.A[0],r=opt.A[1],V=[];
 if(cmp(norm2(r),z)===0){let out=decompose(A,a,d);V=out.verts.map(([_,v])=>v);r=out.rec;}
 const h=scale(remain.reduce((a,q)=>vecadd(a,q),zero(d)),R(-1,remain.length+1));
 let W=rays(A,h,r,d),regions=[];
 for(let v of V){
  ok(rref(A.filter(([a,b])=>cmp(dot(a,v),b)===0).map(([a])=>a),d).rank===d,"actual Voronoi vertex rank");
  for(let q of remain)ok(cmp(mul(R(2),dot(v,q)),norm2(q))<=0,"true empty remaining ball");
  trueVorVertices++;regions.push([v,RationalHalf]);
 }
 for(let r of W)regions.push([r,z]);
 ok(regions.length>0,"real replacement nonempty");
 const masks=regions.map(g=>regionMask(g,P));
 masks.forEach(m=>{ok((m&~D)===0,"physical interior labels only in node deletion mask");doomLabels+=pop(m);});
 return {regions,masks};
}
const RationalHalf=R(1,2);
function testStock(P0,k,ws){
 const P=P0.map(q=>q.map(x=>R(x))),d=P[0].length,n=P.length,H=P.map(q=>row(scale(q,R(2)),norm2(q))),all=(1<<n)-1;
 for(let S=0;S<=all;S++)if(pop(S)<=k-1)ok(rref(P.filter((_,i)=>!bit(S,i)),d).rank===d,"robust spanning after each permitted deletion");
 for(let [w,radial] of ws){
  const H0=[...box(d),...(radial?rayCone(w):[])],get=mask=>sSolve([...H0,...H.filter((_,i)=>bit(mask,i))],w),cache=new Map();
  function opt(mask){if(!cache.has(mask))cache.set(mask,get(mask));return cache.get(mask);}
  function basis(mask){
   let B=mask,a=opt(mask);
   for(let i=0;i<n;i++)if(bit(B,i)&&ps(opt(B^(1<<i)).val,a.val)===0)B^=1<<i;
   ok(pop(B)<=d,"exact minimal basis small");return Array.from({length:n},(_,i)=>i).filter(i=>bit(B,i));
  }
  let nodes=0;
  function build(D){
   nodes++;treeNodes++;const mask=all^D,a=opt(mask),B=basis(mask),RG=replacements(P,D,a);
   const nd={D,B,a,...RG,children:new Map()};
   if(pop(D)<k-1)for(let h of B)nd.children.set(h,build(D|1<<h));
   return nd;
  }
  const root=build(0);treeBanks++;maxTreeNodes=Math.max(maxTreeNodes,nodes);
  ok(nodes<=Array.from({length:k},(_,i)=>d**i).reduce((a,b)=>a+b,0),"bounded deletion tree");
  for(let S=0;S<=all;S++)if(pop(S)<=k-1){
   let nd=root,steps=0;
   while(true){
    const h=nd.B.find(i=>bit(S,i));if(h===undefined)break;
    ok(nd.children.has(h),"branch available");
    nd=nd.children.get(h);steps++;ok((nd.D&~S)===0,"path deletions subset allowed set");
   }
   ok(steps<=pop(S),"query traverses only deletion depth");
   const actual=opt(all^S);vecEq(nd.a.A[0],actual.A[0],"direct H minus S affine intercept");vecEq(nd.a.A[1],actual.A[1],"direct H minus S affine slope");
   ok(ps(nd.a.val,actual.val)===0,"exact optimizer value after full S deletion");recoveredSets++;recoverySteps+=steps;
   nd.masks.forEach(m=>{ok((m&~S)===0,"retrieved region physically empty of P without S");eligibleRegions++;});
   if(radial&&pop(S)===k-1)for(let t of [R(1,4),one,R(2),R(8)]){
    let y=scale(w,t),D2=norm2(y),ds=P.map(q=>dist2(q,y)),ranked=[D2,...ds].sort(cmp),k2=ranked[k-1],pFar=ds.every((v,i)=>!bit(S,i)||cmp(v,D2)<=0);
    if(!pFar)continue;
    const b=solve(nd.regions,y),threshold=sub(D2,k2);
    if(cmp(threshold,z)>0)ok(rootVsRat(b.P,threshold)>=0,"safe radius <= true kth distance");
    rankSound++;rankQueryTests++;
    const nearest=ds.every((v,i)=>bit(S,i)||cmp(v,D2)>=0);
    if(nearest){
      ok(b.P===null,"query-aligned ray optimum covers all true kth open ball");rankPass++;
      if(ds.some((v,i)=>!bit(S,i)&&cmp(v,D2)===0))rankTies++;
    }
   }
  }
 }
}
let d=2;
testStock([[1,0],[2,0],[4,0],[-1,0],[0,1],[0,-1],[2,3],[-3,2]],3,[[unit(d,0),true],[scale(unit(d,0),R(-1)),true],[stereo([R(2,5)]),false]]);
testStock([[1,1],[2,0],[0,2],[3,1],[1,3]],3,[[unit(d,0),true],[stereo([R(1,3)]),false],[scale(unit(d,0),R(-1)),true]]);
d=3;
testStock([[1,0,0],[2,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[2,3,4]],3,[[unit(d,0),true],[stereo([R(1,3),R(-1,4)]),false]]);
ok(rankTies>0,"actual rank tie coverage");
console.log(JSON.stringify({scope:"284 exact rank-k symbolic deletion-basis trees, physical shallow Voronoi/hull regions and query-aligned rank certificates",treeBanks,treeNodes,maxTreeNodes,symbolicSolves,candidates,recoveredSets,recoverySteps,trueVorVertices,trueHullRays,eligibleRegions,doomLabels,rankQueryTests,rankSound,rankPass,rankTies,assertions}));
