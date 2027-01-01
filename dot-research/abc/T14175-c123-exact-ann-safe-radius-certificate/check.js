// Packet 283: exact rational/quadratic common-site maximal-radius certificate.
let assertions=0,solves=0,faceCandidates=0,positive=0,zeroCases=0,irrationalPossible=0,projectionChecks=0,projectionFaces=0,banks=0,basisChecks=0,localityChecks=0,violationChecks=0,physicalBalls=0,physicalRays=0,annPass=0,nearFailure=0;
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
// Independent exact projection onto K for a specified positive rational value t.
function project(H,g){
 const d=g.length;let best=null,bval=null;
 for(let k=0;k<=Math.min(d,H.length);k++)for(let ids of choose(H.length,k)){
  const E=ids.map(i=>H[i][0]);if(rref(E,d).rank!==k)continue;
  const a=vecadd(g,minAff(E,ids.map((i,j)=>sub(H[i][1],dot(E[j],g))),d));
  if(!fea(H,a))continue;projectionFaces++;let v=dist2(a,g);
  if(best===null||cmp(v,bval)<0){best=a;bval=v;}else if(cmp(v,bval)===0)vecEq(a,best,"unique exact projection");
 }
 ok(best!==null,"K contains zero and has projection");
 return best;
}
function projTest(H,y,o,t){
 const g=scale(y,div(one,t)),w=project(H,g);
 const gv=add(sub(mul(t,norm2(w)),mul(R(2),dot(y,w))),one);
 // G_t min negative iff t < t*, zero iff positive t==t*.
 ok(cmp(gv,z)===-rootVsRat(o.P,t),"fractional root vs independent nearest projection");projectionChecks++;
}
function ball(a,P){
 ok(P.every(q=>cmp(mul(R(2),dot(a,q)),norm2(q))<=0),"actual empty Delaunay sphere");
 const active=P.filter(q=>cmp(mul(R(2),dot(a,q)),norm2(q))===0);
 ok(rref(active,a.length).rank===a.length,"true Voronoi vertex active rank");physicalBalls++;
 return [a,R(1,2)];
}
function ray(a,P){
 ok(P.every(q=>cmp(dot(a,q),z)<=0),"actual empty hull halfspace");
 const active=P.filter(q=>cmp(dot(a,q),z)===0);
 ok(rref(active,a.length).rank===a.length-1,"actual facet active rank");physicalRays++;
 return [a,z];
}
function runBank(H,y,subsets=true){
 if(!subsets){const o=solve(H,y);for(let j=1;j<=4;j++)projTest(H,y,o,mul(norm2(y),R(j,4)));return o;}
 const count=1<<H.length,B=[];banks++;
 for(let G=0;G<count;G++){
  let F=H.filter((_,i)=>G>>i&1),o=solve(F,y);B.push(o);
  if(G%7===0||G===count-1)for(let j=1;j<=4;j++)projTest(F,y,o,mul(norm2(y),R(j,4)));
 }
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 for(let G=0;G<count;G++){
  let cert=false;
  for(let F=G;;F=(F-1)&G){
   let a=B[F],b=B[G],c=rootCmp(a.P,b.P);
   ok(c>=0,"monotonic fractional value");if(c===0){
    if(a.P!==null)sameW(a,b);
    if(pop(F)<=y.length)cert=true;
    for(let i=0;i<H.length;i++){let v=rootCmp(B[F|1<<i].P,a.P),w=rootCmp(B[G|1<<i].P,b.P);ok(v===w,"LP-type locality");localityChecks++;}
    let min=true;for(let i=0;i<H.length;i++)if(F>>i&1&&rootCmp(B[F^(1<<i)].P,a.P)===0)min=false;
    if(min)ok(pop(F)<=y.length,"minimal basis at most dimension");
   }
   if(F===0)break;
  }
  ok(cert,"certificate for maximal safe radius");basisChecks++;
  for(let i=0;i<H.length;i++){ok(violated(B[G],H[i])===(rootCmp(B[G|1<<i].P,B[G].P)<0),"exact violator primitive");violationChecks++;}
 }
 return B[count-1];
}
function getBox(d,lo,hi){
 const P=[];for(let i=0;i<d;i++){P.push(scale(unit(d,i),mul(R(2),lo[i])),scale(unit(d,i),mul(R(2),hi[i])));}
 const V=Array.from({length:1<<d},(_,m)=>Array.from({length:d},(_,i)=>m>>i&1?hi[i]:lo[i]));
 return {P,V};
}
for(let d=2;d<=3;d++){
 const {P,V}=getBox(d,Array.from({length:d},(_,i)=>R(-1-i,2)),Array.from({length:d},(_,i)=>R(2+i,3))),
 H=V.map(a=>ball(a,P));
 const y=Array.from({length:d},(_,i)=>R(i+1,5)),out=runBank(H,y);
 ok(out.P===null,"all true vertex spheres cover full nearest ball");annPass++;
 const yy=Array.from({length:d},(_,i)=>R(i===0?7:-1,3));
 runBank(d===3?H.slice(0,6):H,yy);
 const pp=Array.from({length:d},(_,i)=>scale(unit(d,i),R(2))),vv=Array(d).fill(one),
 HH=[ball(vv,pp),...Array.from({length:d},(_,i)=>ray(scale(unit(d,i),R(-1)),pp))];
 const yy2=Array.from({length:d},(_,i)=>R(-3+i,2)),bb=runBank(HH,yy2);
 ok(bb.P===null,"all true finite/infinite regions full exterior nearest ball");annPass++;
}
for(let d=2;d<=4;d++){
 const Rq=R(1n<<20n),h=R(1,2),B=getBox(d,Array(d).fill(neg(h)),Array(d).fill(h)),
 P=[...B.P,...Array.from({length:d},(_,i)=>[scale(unit(d,i),mul(R(4),Rq)),scale(unit(d,i),neg(mul(R(4),Rq)))]).flat()],
 H=B.V.map(a=>ball(a,P)),y=scale(unit(d,0),Rq),o=runBank(H,y,false);
 ok(rootVsRat(o.P,norm2(y))===0,"arbitrarily good approximate candidate L=0");
 const eta=R(999999,1000000);ok(cmp(mul(eta,Rq),sub(Rq,one))<=0,"actual approximation quality");
 ok(H.every(([a])=>cmp(mul(R(2),dot(a,y)),norm2(y))<0),"not covered even at query");
 ok(cmp(sq(Rq),R(d))>0,"all possible tangent balls too short");nearFailure++;
}
console.log(JSON.stringify({scope:"283 exact maximal same-site safe radius and ANN certificates, true Voronoi/hull regions, independent projection, locality and near-perfect failure",solves,faceCandidates,positive,zeroCases,irrationalPossible,projectionChecks,projectionFaces,banks,basisChecks,localityChecks,violationChecks,physicalBalls,physicalRays,annPass,nearFailure,assertions}));
