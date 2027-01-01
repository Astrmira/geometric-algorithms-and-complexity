// Packet 285: exact planar projection cells, symbolic and parametric point location.
let assertions=0,solves=0,faceCandidates=0,positive=0,zeroCases=0,irrationalPossible=0,projectionChecks=0,projectionFaces=0,banks=0,basisChecks=0,localityChecks=0,violationChecks=0,physicalBalls=0,physicalRays=0,annPass=0,nearFailure=0,cellBanks=0,interiorCells=0,edgeCells=0,vertexCells=0,queries=0,knownChecks=0,chartChecks=0,smallZero=0,smallPositive=0,paramTests=0,paramOracles=0,certChecks=0,zeroComparisons=0,unboundedEdges=0;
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
  if(best===null||cmp(v,bval)<0){best=a;bval=v;}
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

function det2(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]));}
function isEdge(H,i){
 const [h,b]=H[i],x=scale(h,div(b,norm2(h))),v=[neg(h[1]),h[0]];let lo=null,hi=null;
 for(let [u,c] of H){
  const s=dot(u,v),gap=sub(c,dot(u,x));
  if(cmp(s,z)===0){if(cmp(gap,z)<0)return null;continue;}
  const t=div(gap,s);
  if(cmp(s,z)>0){if(hi===null||cmp(t,hi)<0)hi=t;}else if(lo===null||cmp(t,lo)>0)lo=t;
 }
 if(lo!==null&&hi!==null&&cmp(lo,hi)>=0)return null;
 if(lo===null||hi===null)unboundedEdges++;
 return {lo,hi};
}
function edgeCell(H,i){
 const [h,b]=H[i],H2=H.map(([u,c])=>{const v=div(dot(u,h),norm2(h));return [vecsub(u,scale(h,v)),sub(c,mul(b,v))];});
 H2.push([scale(h,R(-1)),neg(b)]);
 return {ids:[i],I:H2,kind:"edge"};
}
function cells(H){
 const C=[{ids:[],I:H,kind:"interior"}];interiorCells++;
 let edges=[];
 for(let i=0;i<H.length;i++)if(isEdge(H,i)){
  if(edges.some(j=>cmp(det2(H[i][0],H[j][0]),z)===0&&cmp(dot(H[i][0],H[j][0]),z)>0&&cmp(mul(H[i][1],dot(H[i][0],H[j][0])),mul(H[j][1],norm2(H[i][0])))===0))continue;
  edges.push(i);C.push(edgeCell(H,i));edgeCells++;
 }
 const vertices=[];
 for(let [i,j] of choose(H.length,2)){
  const q=solveSquare([H[i][0],H[j][0]],[H[i][1],H[j][1]]);
  if(!q||!fea(H,q)||vertices.some(v=>cmp(dist2(v,q),z)===0))continue;
  let act=edges.filter(t=>cmp(dot(H[t][0],q),H[t][1])===0),found=false;
  for(let [s,t] of choose(act.length,2)){
   let i=act[s],j=act[t],a=H[i][0],b=H[j][0],D=det2(a,b);
   if(cmp(D,z)===0)continue;
   let l1=scale([b[1],neg(b[0])],div(one,D)),l2=scale([neg(a[1]),a[0]],div(one,D));
   if(H.some(([h,c])=>cmp(dot(h,q),c)===0&&(cmp(dot(l1,h),z)<0||cmp(dot(l2,h),z)<0)))continue;
   const I=[l1,l2].map(l=>[scale(l,R(-1)),neg(dot(l,q))]);
   C.push({ids:[i,j],I,kind:"vertex"});vertexCells++;vertices.push(q);found=true;break;
  }
  ok(found,"true vertex has two incident extremal supporting edges");
 }
 cellBanks++;return C;
}
function fProj(H,F,y,t){
 const S=face(H,F.ids,y);ok(S!==null,"projection feature independent");
 return vecadd(S.w0,scale(S.v,div(one,t)));
}
function gPoly(H,F,y){
 const {w0,v}=face(H,F.ids,y);return [norm2(w0),sub(one,mul(R(2),dot(y,w0))),neg(norm2(v))];
}
function known(H,C,y,t){
 let F=C.find(F=>F.I.every(([a,b])=>cmp(dot(a,y),mul(b,t))<=0));ok(F!==undefined,"point covered by projection subdivision");
 const w=fProj(H,F,y,t),g=scale(y,div(one,t)),op=project(H,g);
 vecEq(w,op,"exact projection-cell physical projection");
 const val=add(sub(mul(t,norm2(w)),mul(R(2),dot(y,w))),one);
 ok(cmp(mul(val,t),polyAt(gPoly(H,F,y),t))===0,"projection-cell polynomial identity");
 const L1=sum(y.map(absR)),q=scale(y,div(one,add(t,L1))),sigma=y.map(x=>R(cmp(x,z)<0?-1:1));
 for(let [a,b] of F.I){
  const c=vecadd(a,scale(sigma,b));
  ok(cmp(sub(dot(c,q),b),z)===cmp(sub(dot(a,y),mul(b,t)),z),"projective chart affine comparison signs");chartChecks++;
 }
 knownChecks++;return {val,F};
}
function small(H,C,y){
 const F=C.find(F=>F.I.every(([a,b])=>{const c=cmp(dot(a,y),z);return c?c<0:cmp(neg(b),z)<=0;}));
 ok(F!==undefined,"symbolic small positive t in projection subdivision");
 const P=gPoly(H,F,y),sign=[P[2],P[1],P[0]].map(x=>cmp(x,z)).find(x=>x!==0);
 ok(sign!==undefined,"projection polynomial never identically zero");
 return {F,sign,P};
}
function locate(H,C,y,direct){
 const m=small(H,C,y);
 if(m.sign>0){
  smallZero++;ok(direct.P===null,"symbolic zero branch matches full fractional solver");
  ok(cmp(m.P[2],z)===0&&cmp(m.P[1],z)>=0,"zero branch projection constant");
  const cert=solve(m.F.ids.map(i=>H[i]),y);ok(cert.P===null,"zero branch two-region maximal certificate");certChecks++;return;
 }
 smallPositive++;ok(direct.P!==null,"positive branch matches full fractional solver");
 const paramSign=(a,b)=>{
  paramTests++;const c=dot(a,y),s=neg(b);
  if(cmp(s,z)===0)return cmp(c,z);
  let t0=div(neg(c),s),dir=cmp(s,z);
  if(cmp(t0,z)<=0)return dir;
  paramOracles++;const out=known(H,C,y,t0),sgn=cmp(out.val,z);
  if(sgn===0)zeroComparisons++;
  return -dir*sgn;
 };
 const F=C.find(F=>F.I.every(([a,b])=>paramSign(a,b)<=0));
 ok(F!==undefined,"exact parametric point location contains root");
 const P=gPoly(H,F,y);ok(posRoot(P)&&rootCmp(P,direct.P)===0,"parametric face recovers exact positive root");
 const cert=solve(F.ids.map(i=>H[i]),y);ok(rootCmp(cert.P,direct.P)===0,"positive branch <=2 actual region certificate");certChecks++;
}
function oneBank(H,Y){
 const C=cells(H);
 for(let y of Y){queries++;const d=solve(H,y);
  for(let t of [R(1,97),div(norm2(y),R(2)),norm2(y)]){const q=known(H,C,y,t);ok(cmp(q.val,z)===-rootVsRat(d.P,t),"known threshold sign matches direct quadratic max");}
  locate(H,C,y,d);
 }
}
const Y=[[1,1],[1,0],[3,-2],[-5,7],[0,-2],[1,4],[-1,-1],[100,0],[0,100],[2,2]].map(a=>a.map(x=>R(x)));
const P1=[[2,0],[-2,0],[0,2],[0,-2]].map(a=>a.map(x=>R(x))),
 H1=[[1,1],[1,-1],[-1,1],[-1,-1]].map(a=>ball(a.map(x=>R(x)),P1));
for(let mask=0;mask<16;mask++)oneBank(H1.filter((_,i)=>mask>>i&1),Y);
const P2=[[2,0],[0,2]].map(a=>a.map(x=>R(x))),H2=[ball([one,one],P2),ray([R(-1),z],P2),ray([z,R(-1)],P2)];
for(let mask=0;mask<8;mask++)oneBank(H2.filter((_,i)=>mask>>i&1),Y);
oneBank([...H1,H1[0],H1[2]],Y);
const M=R(1n<<40n),P3=[scale(unit(2,0),M),scale(unit(2,0),R(-2)),scale(unit(2,1),R(2)),scale(unit(2,1),R(-2))],H3=[
 [div(M,R(2)),one],[div(M,R(2)),R(-1)],[R(-1),one],[R(-1),R(-1)]
].map(a=>ball(a,P3));
oneBank(H3,[...Y,[div(M,R(4)),R(1,2)],[div(M,R(2)),one],[M,z]]);
ok(smallZero>0&&smallPositive>0&&zeroComparisons>0&&unboundedEdges>0,"controls cover zero, positive, ties and unbounded edges");
console.log(JSON.stringify({scope:"285 actual planar projection cells, exact scalar-parametric maximal-radius location and fixed-threshold signs",cellBanks,interiorCells,edgeCells,vertexCells,queries,knownChecks,chartChecks,smallZero,smallPositive,paramTests,paramOracles,zeroComparisons,certChecks,unboundedEdges,projectionFaces,assertions}));
