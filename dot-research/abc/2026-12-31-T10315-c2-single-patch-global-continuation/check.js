"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,continuationBanks:0,calibrationLabels:0,externalLabels:0,actualRankFourBoundaryArcs:0,actualExternalSphereSigns:0,actualTransformedSphereIdentities:0,oppositeMembershipPairs:0,externalResidualBounds:0,externalNonunitResiduals:0,throughPointDualBanks:0,independentThroughPointDuals:0,actualHomogeneousRecoveries:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sgn=a=>a[0]===0n?0:a[0]>0n?1:-1,maximum=xs=>xs.reduce((m,x)=>lt(m,abs(x))?abs(x):m,Z);
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"independent exact interpolation rows");return R.A.map(r=>r[n]);}
function rank(A,n){return rref(A,n).piv.length;}
const V=p=>cat([O],cat(p,[norm(p)])),L=p=>[O,p[0],p[1],norm(p)],S=([x,y])=>sub(sq(x),sq(y)),phi=([x,y])=>[O,x,y,sq(x),sq(y)];
function circle(t){let D=add(O,sq(t));return [div(sub(O,sq(t)),D),div(mul(T,t),D)];}
function qvalue(q,p){return dot(q,phi(p));}
function sphere(q,t){let a=div(add(q[3],q[4]),T),b=div(sub(q[3],q[4]),T);let d=scale([q[1],q[2],div(b,t)],div(O,a)),e=div(q[0],a),c=scale(d,neg(F(1,2))),r2=sub(norm(c),e);ck(a[0]>0n&&r2[0]>0n,"true compact genuine sphere");return{a,b,d,e,c,r2};}
for(let beta of [F(4),F(9)])for(let thick of [F(1,512),F(1,4096),F(1,32768)]){
 let P=[],R=[],external=[],arcsets=[],center=[O,Z],qpair=[],sqrtBeta=eq(beta,F(4))?T:F(3);
 for(let x of [F(-1,2),F(-1,4),Z,F(1,4),F(1,2)])for(let y of [F(-2,5),Z,F(2,5)])P.push([x,y]);
 for(let r of [F(9,10),F(11,10)]){
  let q=[sub(O,sq(r)),F(-2),Z,O,beta];qpair.push(q);let arc=[];
  for(let a of [F(-5),F(-3),F(2),F(5,2),F(4)]){
   let [u,v]=circle(a),p=plus(center,[mul(r,u),div(mul(r,v),sqrtBeta)]);
   ck(lt(norm(p),O),"true source boundary arc inside known disk");qck(qvalue(q,p),Z,"true ellipse boundary point");arc.push(P.length);P.push(p);
  }
  ck(rank(arc.map(i=>phi(P[i])),5)===4,"rank-four genuine actual boundary arc");counter.actualRankFourBoundaryArcs++;arcsets.push(arc);
 }
 let m=P.length;
 for(let x of [F(39,20),F(2),F(41,20)])for(let y of [F(-1,30),Z,F(1,30)]){external.push(P.length);P.push([x,y]);}
 let L0=P.map(V),g=P.map(S);
 for(let i=0;i<m&&R.length<4;i++)if(rank(R.concat([i]).map(j=>L0[j]),4)>R.length)R.push(i);
 ck(R.length===4,"four reference rows on calibration patch");
 let f=solve(R.map(i=>L0[i]),R.map(i=>g[i])),C=maximum(g.slice(0,m).map((v,i)=>sub(v,dot(f,L0[i]))));ck(C[0]>0n,"calibration-only nonzero finite residual scale");
 const H0=P.map((p,i)=>div(sub(S(p),dot(f,L0[i])),C)),G0=P.map((p,i)=>cat(L0[i],[H0[i]]));
 let X=P.map(p=>cat(p,[mul(thick,S(p))])),Ln=X.map(L),ell=solve(R.map(i=>Ln[i]),R.map(i=>X[i][2])),res=X.map((x,i)=>sub(x[2],dot(ell,Ln[i]))),tn=maximum(res.slice(0,m));
 ck(tn[0]>0n,"actual local-only calibrated residual");let Hn=res.map(v=>div(v,tn)),Gn=Ln.map((l,i)=>cat(l,[Hn[i]]));
 let ws=[];
 for(let k=0;k<2;k++){
  let q=qpair[k],sp=sphere(q,thick),w=cat(plus([sp.e,sp.d[0],sp.d[1],O],scale(ell,sp.d[2])),[mul(sp.d[2],tn)]),
      v=cat(plus([q[0],q[1],q[2],sp.a],scale(f,sp.b)),[mul(sp.b,C)]);
  ck(sgn(w[4])===sgn(sp.b)&&sp.b[0]!==0n,"same actual final-coordinate sign as nonzero anisotropy");
  for(let i=0;i<5;i++)ck(le(abs(sub(w[i],div(v[i],sp.a))),mul(F(1000),sq(thick))),"actual local calibration transformed witness approaches fixed dual direction");
  ws.push(w);
  for(let i=0;i<P.length;i++){
   let src=qvalue(q,P[i]),pow0=sub(norm(minus(X[i],sp.c)),sp.r2),value=dot(w,Gn[i]);
   qck(pow0,add(div(src,sp.a),sq(mul(thick,S(P[i])))),"true actual thin sphere power");
   qck(value,pow0,"exact transformed functional on all actual labels");counter.actualTransformedSphereIdentities++;
   ck((src[0]<0n)===(pow0[0]<0n),"exact source/actual true ball trace (open)");
   if(i>=m)counter.actualExternalSphereSigns++;
   qck(dot(v,G0[i]),src,"fixed limiting full dual feature identity at external point");
  }
  ck(rank(arcsets[k].map(i=>G0[i]),5)===4,"limiting independent transformed boundary arc spans4");
  for(let i of arcsets[k])qck(dot(v,G0[i]),Z,"unique limiting dual annihilates true known boundary arc");
 }
 ck(sgn(ws[0][4])===sgn(ws[1][4]),"two same-anisotropy witnesses same oriented last coefficient");
 for(let i of external){
  let v0=dot(ws[0],Gn[i]),v1=dot(ws[1],Gn[i]);ck(sgn(v0)===1&&sgn(v1)===-1,"actual opposite membership in two true ellipses");counter.oppositeMembershipPairs++;
  let p0=neg(div(dot(ws[0].slice(0,4),Ln[i]),ws[0][4])),p1=neg(div(dot(ws[1].slice(0,4),Ln[i]),ws[1][4])),lo=le(p0,p1)?p0:p1,hi=le(p0,p1)?p1:p0;
  ck(le(lo,Hn[i])&&le(Hn[i],hi),"actual external normalized residual bounded by opposite-sign dual witnesses");counter.externalResidualBounds++;
  if(lt(O,abs(Hn[i])))counter.externalNonunitResiduals++;
 }
 counter.calibrationLabels+=m;counter.externalLabels+=external.length;
 // Four independent exact through-point powers with a genuine ellipse near the baseline crossing the known patch.
 let p=[T,Z],q0=[Z,F(-2),Z,O,beta],qs=[q0,[Z,F(-2),Z,O,add(beta,F(1,10))],[F(-1,5),F(-19,10),Z,O,beta],[Z,F(-2),F(1,10),O,beta]],duals=[];
 for(let q of qs){
  qck(qvalue(q,p),Z,"actual through-external-point ellipse dual");
  let sp=sphere(q,thick),v=cat(plus([q[0],q[1],q[2],sp.a],scale(f,sp.b)),[mul(sp.b,C)]);
  // source power changes sign along calibration horizontal segment near origin, so genuine ellipse boundary crosses it.
  ck(sgn(qvalue(q,[F(-1,2),Z]))===1&&sgn(qvalue(q,[F(1,2),Z]))===-1,"through-point ellipse has actual inside/exterior known patch");
  duals.push(v);counter.independentThroughPointDuals++;
 }
 ck(rank(qs,5)===4&&rank(duals,5)===4,"four independent source/transformed through-point duals");
 let got=solve([[O,Z,Z,Z,Z],...duals],[O,Z,Z,Z,Z]),expected=cat(V(p),[div(sub(S(p),dot(f,V(p))),C)]);
 for(let j=0;j<5;j++)qck(got[j],expected[j],"external source homogeneous feature recovered from through-point dual hyperplane");
 counter.actualHomogeneousRecoveries++;counter.throughPointDualBanks++;counter.continuationBanks++;
}
console.log(JSON.stringify(counter,null,2));
