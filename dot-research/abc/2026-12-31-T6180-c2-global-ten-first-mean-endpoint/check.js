"use strict";
const assert=(x,m="assertion")=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),aq=a=>Q(abs(a[0]),a[1]),neg=a=>Q(-a[0],a[1]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,str=a=>a[0]+"/"+a[1],sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),floor=a=>a[0]/a[1]-(a[0]<0n&&a[0]%a[1]!==0n?1n:0n);
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let z=M.findIndex((r,i)=>i>=k&&r[k][0]!==0n);assert(z!==-1,"singular");[M[z],M[k]]=[M[k],M[z]];let p=M[k][k];for(let j=k;j<=n;j++)M[k][j]=div(M[k][j],p);for(let i=0;i<n;i++)if(i!==k){let v=M[i][k];for(let j=k;j<=n;j++)M[i][j]=sub(M[i][j],mul(v,M[k][j]))}}return M.map(r=>r[n])}
function outer(a,b){return a.flatMap(x=>b.map(y=>mul(x,y)))}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function smul(a,b){return a.map(x=>mul(x,b))}function sym(a,b){return vadd(outer(a,b),outer(b,a))}
function gramDist(v,B){if(!B.length)return dot(v,v);let G=B.map(x=>B.map(y=>dot(x,y))),q=B.map(x=>dot(x,v)),c=solve(G,q),d=sub(dot(v,v),dot(q,c));assert(cmp(d,Q(0))>=0);return d}
function independent(B){let R=[];for(let v of B)if(gramDist(v,R)[0]!==0n)R.push(v);return R}
function power2(k){return k<0?Q(1,1n<<BigInt(-k)):Q(1n<<BigInt(k))}
function interp(p,q,t,key){return add(p[key],mul(div(sub(t,p.T),sub(q.T,p.T)),sub(q[key],p[key])))}
let seed=5317201;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let out={crossings:{quadruples:0,interleaved:0,nested:0,long:0,longLargeFraction:0,actualPairs:0,strictPerturbSigns:0,nonconvex:0},physical:[]};
// Robust chord inequalities, all rational actual projected chords.
function crossing(ts,errors,nested,eps,E,tag){
 let P=ts.map((T,i)=>({T,Z:add(sq(T),errors[i])}));for(let e of errors)assert(cmp(aq(e),eps)<=0);
 let [p,q,r,s]=nested?[P[0],P[1],P[3],P[2]]:P; // edges p-r and q-s
 let b=q.T,end=min(r.T,s.T),D0=sub(interp(p,r,b,"Z"),q.Z),D1=sub(interp(p,r,end,"Z"),interp(q,s,end,"Z"));
 out.crossings.quadruples++;
 if(D0[0]*D1[0]>=0n)return null;
 let theta=div(D0,sub(D0,D1)),T=add(b,mul(theta,sub(end,b)));
 let la=div(sub(T,p.T),sub(r.T,p.T)),mu=div(sub(T,q.T),sub(s.T,q.T));assert(eq(interp(p,r,T,"Z"),interp(q,s,T,"Z")));assert(cmp(la,Q(0))>0&&cmp(la,Q(1))<0&&cmp(mu,Q(0))>0&&cmp(mu,Q(1))<0);
 let ideal=sub(sub(mul(add(p.T,r.T),T),mul(p.T,r.T)),sub(mul(add(q.T,s.T),T),mul(q.T,s.T)));assert(cmp(aq(ideal),mul(Q(2),eps))<=0);
 let gap=aq(sub(la,mu)),x=sub(b,p.T),y=sub(end,b),z=aq(sub(s.T,r.T)),L1=sub(r.T,p.T),L2=sub(s.T,q.T);
 let isLong=cmp(sq(min(L1,L2)),mul(Q(128*128/4),mul(E,eps)))>=0,largeFrac=cmp(gap,div(Q(1,32),E))>=0;
 if(nested){out.crossings.nested++;assert(cmp(gap,div(mul(Q(2),eps),mul(y,L1)))<=0);if(isLong)assert(!largeFrac)}
 else{out.crossings.interleaved++;assert(cmp(gap,add(div(mul(Q(2),min(x,z)),y),div(mul(Q(2),eps),sq(y))))<=0);if(isLong&&largeFrac)assert(cmp(min(x,z),div(y,mul(Q(256),E)))>=0)}
 if(isLong){out.crossings.long++;if(largeFrac)out.crossings.longLargeFraction++}
 return {P,gap,la,mu,theta,tag,isLong,largeFrac}}
for(let i=0;i<1800;i++){
 let E=power2(rng(7)),eps=power2(-20-rng(40)),g=Array.from({length:3},()=>power2(rng(61)-40)),ts=[Q(0),g[0],add(g[0],g[1]),sum(g)],errors=Array.from({length:4},()=>mul(eps,Q(rng(201)-100,100)));crossing(ts,errors,i%2===0,eps,E,"random")}
for(let j=0;j<12;j++){
 let eps=power2(-18-j*2),E=power2(j%5),x=div(eps,Q(4)),y=Q(1),z=x;
 let a=crossing([Q(0),x,add(x,y),sum([x,y,z])],[Q(0),eps,neg(eps),Q(0)],true,eps,E,"long nested actual crossing");assert(a&&a.isLong&&!a.largeFrac);
 let ys=power2(-12-j),xs=ys,zs=ys,err=mul(Q(3),sq(ys));let t=crossing([Q(0),xs,add(xs,ys),sum([xs,ys,zs])],[Q(0),err,neg(eps),Q(0)],true,eps,E,"short nested");assert(t&&!t.isLong);
 let t2=crossing([Q(0),power2(-60),add(power2(-60),Q(1)),add(power2(-60),Q(2))],[Q(0),neg(eps),Q(0),Q(0)],false,eps,E,"tiny endpoint crossing");assert(t2)
}
// A real strict crossing pair bank with unbounded base C allowed and same endpoint colors.
{
let eps=power2(-40),E=Q(16),gamma=div(eps,E),P=[0,1,2,3].map(i=>({T:Q(i,8),Z:Q(i*i,64),Q:Q(0),H:i<2?neg(eps):eps})),rhs=[gamma,neg(gamma),gamma,neg(gamma)],c=solve(P.map(p=>[p.T,p.Z,p.H,Q(1)]),rhs);assert(cmp(aq(c[2]),Q(2))<=0);
let a=crossing(P.map(p=>p.T),P.map(p=>sub(p.Z,sq(p.T))),false,eps,E,"strict long");assert(a&&a.isLong&&a.largeFrac);
for(let i=0;i<P.length;i++){let x=dot(c,[P[i].T,P[i].Z,P[i].H,Q(1)]);assert(eq(x,rhs[i]))}out.crossings.actualPairs+=2;
}
{
let P=[0,0,1,2,3,3].map((x,i)=>({T:Q(x),Z:Q(x*x),Q:Q(i),H:Q(0)})),coef=[Q(0),Q(1),Q(0),Q(0)],threshold=Q(7,2),eps=Q(1,100);
let Pnew=P.map((p,i)=>({...p,T:add(p.T,Q(i+1,1n<<50n)),Z:add(p.Z,Q((i+1)*(i+1),1n<<100n))}));
for(let i=0;i<P.length;i++){let score=p=>sub(dot(coef,[p.T,p.Q,p.Z,p.H]),threshold);assert(score(P[i])[0]*score(Pnew[i])[0]>0n);assert(cmp(aq(sub(Pnew[i].Z,sq(Pnew[i].T))),eps)<=0);out.crossings.strictPerturbSigns++}
for(let i=0;i<Pnew.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){let a=Pnew[k],b=Pnew[j],c=Pnew[i];assert(!eq(mul(sub(b.T,a.T),sub(c.Z,a.Z)),mul(sub(c.T,a.T),sub(b.Z,a.Z))))}
}
// Physical normalized controls: the same formulas for distinct normalized space types and non-full first-column rank.
const z=Q(0),one=Q(1),E1=[z,one,z,z,z],E2=[z,z,one,z,z],E3=[z,z,z,one,z],E4=[z,z,z,z,one];
function ang(u,v){let L=add(sq(u),sq(v)),D=add(one,L);return [div(mul(Q(2),u),D),div(mul(Q(2),v),D),div(sub(one,L),D)]}
function frame(omega){let e3=[z,z,one],v=vsub(e3,omega),D=dot(v,v);if(D[0]===0n)return [[one,z,z],[z,one,z],e3];let I=[[one,z,z],[z,one,z],e3],R=I.map(e=>vsub(e,smul(v,div(mul(Q(2),dot(v,e)),D))));assert(R[2].every((u,i)=>eq(u,omega[i])));return R}
function planePoint(rt,omega){let D=add(one,sq(rt)),rr=div(mul(Q(2),rt),D),hh=div(sub(one,sq(rt)),D);return [one,...smul(omega,rr),hh]}
function perturbBasis(B,r,eps){let P=sym(E1,E4);return B.map((b,i)=>i%2?vadd(b,smul(P,mul(sq(r),sq(eps)))):b)}
function matPull(K,M){let rows=K.map(a=>Array.from({length:5},(_,j)=>dot(a,Array.from({length:5},(_,i)=>M[5*i+j]))));return rows.flatMap(a=>K.map(b=>dot(a,b)))}
function hyperProject(M){let diag=sub(sum([M[5],M[10],M[15]]),M[0]),L=Array(16).fill(z);L[0]=Q(-1);L[5]=L[10]=L[15]=one;return vsub(M,smul(L,div(diag,Q(4))))}
for(let caseId=0;caseId<4;caseId++){
 let mode=caseId<2?"near-parabola":caseId===2?"four-anchor":"rank3 first column",rt=power2(-[18,60,37,72][caseId]),rr=div(mul(Q(2),rt),add(one,sq(rt))),d=div(sub(one,sq(rt)),add(one,sq(rt))),s0=power2(-40),eps0=mul(sq(s0),s0),eps=mul(Q(256),eps0),rho=mul(sq(rr),eps),E=Q(16),wNorm=power2(-56),ell=mul(Q(512),wNorm),J0=[one,z,z,rr,d],J3=[one,z,z,neg(rr),d],J1=smul(E1,mul(Q(2),rr)),J2=smul(E2,mul(Q(2),rr)),anchors=[[one,z,z],[Q(-1),z,z],[z,one,z],[z,z,one]],B,labels=[];
 if(mode==="near-parabola"){
  B=[outer(J0,J0),sym(J0,J1),sym(J0,J2),vadd(sym(J0,J3),outer(J1,J1))];
  for(let mac of [0,1,2,3,4])for(let j=0;j<5;j++){
    let u=add(mul(s0,Q(mac-2,4)),mul(wNorm,power2(-35+j%2))),v=mul(sq(s0),j<3?Q(j-1,1n<<20n):Q(j-2,64)),om=ang(u,v),dis=j<3?mul(eps0,Q(j-1,1n<<35n)):mul(eps0,Q(j-3,32));
    labels.push({omega:om,rt2:mul(rt,add(one,dis)),group:0,mac,j})
  }
 }else if(mode==="four-anchor"){
  B=anchors.map(a=>{let X=planePoint(rt,a);return outer(X,X)});
  for(let i=0;i<4;i++){let R=frame(anchors[i]);for(let j=0;j<5;j++){let local=ang(mul(eps0,Q(j-2,8)),mul(eps0,Q((j%3)-1,7))),om=vadd(vadd(smul(R[0],local[0]),smul(R[1],local[1])),smul(R[2],local[2]));labels.push({omega:om,rt2:mul(rt,add(one,mul(eps0,Q(j-2,16)))),group:i})}}
 }else{
  B=[outer(J0,J0),sym(J0,J1),sym(J0,J2),sym(E1,E2)];
  for(let j=0;j<12;j++){let om=ang(mul(mul(rr,eps0),Q(j-6,16)),mul(mul(rr,eps0),Q(j%3-1,8)));labels.push({omega:om,rt2:mul(rt,add(one,mul(mul(rr,eps0),Q(j%5-2,8)))),group:0})}
 }
 B=perturbBasis(B,rr,eps0);for(let M of B){assert(eq(M[4],mul(d,M[0])));assert(eq(sum([M[6],M[12],M[18],M[24]]),M[0]))}
 let firstRank=independent(B.map(M=>[M[0],M[5],M[10],M[15],M[20]])).length;
 let inv=div(one,add(one,sq(d))),K=[[inv,z,z,z,mul(d,inv)],[z,div(one,rr),z,z,z],[z,z,div(one,rr),z,z],[z,z,z,div(one,rr),z]],BW=independent(B.map(M=>hyperProject(matPull(K,M))));
 let rowNormal=[neg(d),z,z,z,one],outsideAffineSquare=B.some(M=>Array.from({length:5},(_,i)=>dot(M.slice(i*5,i*5+5),rowNormal)).some(x=>x[0]!==0n));assert(outsideAffineSquare);
 let stats={outsideAffineSquare,mode,rr:str(rr),eps:str(eps),firstRank,normalizedRank:BW.length,n:labels.length,actualGram:0,pullbackGram:0,pseudoinverse:0,chartDenominator:0,angularChart:0,nearParabola:0,tubeDistances:0,normalizedDiameter:0,scoreIdentities:0,transverseQueries:0,largeBaseQueries:0,shortPools:0,shortLipChecks:0,shortInterpChecks:0,nonzeroInterp:0,nonconvexTriples:0,unitBudgetLongPairs:0};
 let groups=new Map();
 for(let p of labels){let X=planePoint(p.rt2,p.omega);p.X=X;assert(eq(dot(X.slice(1),X.slice(1)),one));let rawDist=gramDist(outer(X,X),B);assert(cmp(rawDist,sq(rho))<=0,"raw Gram mode "+mode);stats.actualGram++;
  let Y=[one,...p.omega],KX=K.map(a=>dot(a,X));assert(cmp(dot(vsub(KX,Y),vsub(KX,Y)),mul(Q(16),sq(eps)))<=0);stats.pseudoinverse++;
  let nd=gramDist(outer(Y,Y),BW);assert(cmp(nd,mul(Q(16),sq(eps)))<=0,"normalized Gram");stats.pullbackGram++;
  if(!groups.has(p.group))groups.set(p.group,[]);groups.get(p.group).push(p)}
 for(let L of groups.values()){
  let om0=L[0].omega,R=frame(om0),e1=R[0],e2=R[1],e3=R[2],Xp=[...smul(e3,rr),d],Xm=[...smul(e3,neg(rr)),d],a=smul(Xm,Q(-1));
  // Actual inverse scaled stereographic chart, including exact barD numerator 2 r².
  for(let p of L){let x=p.X.slice(1),z0=sub(x[3],d),den=add(one,dot(a,x)),barD=div(mul(Q(2),sq(rr)),den),u=div(mul(rr,dot(e1,x.slice(0,3))),den),v=div(mul(rr,dot(e2,x.slice(0,3))),den),w=div(mul(barD,z0),mul(Q(2),sq(rr))),D1=add(one,mul(d,w)),Luv=add(sq(u),sq(v));assert(eq(barD,sum([one,Luv,mul(mul(Q(2),d),w),sq(w)])));let rtPhysical=dot(x.slice(0,3),p.omega),scaleR=div(rtPhysical,rr),denNorm=sum([one,mul(scaleR,dot(e3,p.omega)),neg(div(mul(d,z0),sq(rr)))]);assert(eq(den,mul(sq(rr),denNorm)));assert(eq(u,div(mul(scaleR,dot(e1,p.omega)),denNorm)));assert(eq(v,div(mul(scaleR,dot(e2,p.omega)),denNorm)));let ehDot=add(mul(rr,x[3]),mul(d,dot(e3,x.slice(0,3))));assert(eq(w,sub(div(mul(rr,ehDot),den),d)));stats.chartDenominator++;
   let T=div(u,D1),Qv=div(v,D1),Z=div(sum([Luv,mul(d,w),sq(w)]),D1),H=div(w,D1),omega=p.omega;
   let pi1=div(dot(e1,omega),add(one,dot(e3,omega))),pi2=div(dot(e2,omega),add(one,dot(e3,omega)));assert(cmp(aq(sub(T,pi1)),mul(Q(16),eps))<=0&&cmp(aq(sub(Qv,pi2)),mul(Q(16),eps))<=0);stats.angularChart++;
   assert(eq(sub(sub(Z,sq(T)),sq(Qv)),add(mul(mul(d,add(one,Z)),H),mul(sq(rr),sq(H)))));
   assert(cmp(sq(Qv),mul(Q(16),eps))<=0&&cmp(sq(sq(T)),mul(Q(16),eps))<=0&&cmp(aq(sub(Z,sq(T))),mul(Q(64),eps))<=0);stats.nearParabola++;
   assert(cmp(add(sq(dot(e2,omega)),sq(sub(dot(e3,omega),one))),mul(Q(16),eps))<=0);stats.tubeDistances++;
   assert(cmp(sq(dot(vsub(omega,e3),vsub(omega,e3))),mul(Q(16),eps))<=0);stats.normalizedDiameter++;
   Object.assign(p,{T,Q:Qv,Z,H,u,v,w,barD,D1,e1,e2,e3})
  }
  // Actual strict query bank; includes enormous normalized base coefficients.
  for(let k=0;k<14;k++){let n=Array.from({length:4},()=>Q(rng(31)-15,50));let n3=dot(n.slice(0,3),e3),K0=add(mul(d,n[3]),mul(rr,n3)),C0=sub(mul(d,n[3]),mul(rr,n3)),A0=mul(mul(Q(2),rr),dot(n.slice(0,3),e1)),B0=mul(mul(Q(2),rr),dot(n.slice(0,3),e2)),vals=L.map(p=>dot(n,p.X.slice(1))).sort(cmp).filter((x,i,V)=>!i||!eq(x,V[i-1]));if(vals.length<2)continue;let i=rng(vals.length-1),b=mul(Q(1,2),add(vals[i],vals[i+1]));K0=sub(K0,b);C0=sub(C0,b);
   if(cmp(sum(n.slice(0,3).map(sq)),mul(Q(16),sq(rr)))>0)stats.transverseQueries++;
   if([A0,B0,C0].some(v=>cmp(aq(div(v,sq(rr))),Q(16))>0))stats.largeBaseQueries++;
   for(let p of L){let raw=sub(dot(n,p.X.slice(1)),b),v=sum([K0,mul(A0,p.T),mul(B0,p.Q),mul(C0,p.Z),mul(mul(mul(Q(2),sq(rr)),n[3]),p.H)]);assert(eq(v,mul(div(p.barD,p.D1),raw))&&raw[0]!==0n);stats.scoreIdentities++}
  }
  // Short pools at E=1 and E=16. Each physical T-bin / neighbor candidate handled once.
  for(let checkE of [1,16]){let ell=mul(Q(checkE===1?128:512),wNorm),E=Q(checkE);
  let bins=new Map();for(let p of L){let key=floor(div(p.T,ell));if(!bins.has(key))bins.set(key,[]);bins.get(key).push(p)}
  for(let [key,A] of bins){let pool=[...A,...(bins.get(key+1n)||[])],a=pool[0].T,ell2=mul(Q(2),ell),scale=sq(ell2),gammaNorm=div(eps,E),fw=div(gammaNorm,mul(Q(512),scale)),fine=new Map();
   for(let p of pool){let sc=[div(sub(p.T,a),ell2),div(p.Q,wNorm),div(sub(sub(p.Z,sq(a)),mul(mul(Q(2),a),sub(p.T,a))),scale)];assert(sc.every(x=>cmp(aq(x),Q(16))<=0),"short scaled box");p.sc=sc;let key=sc.map(x=>floor(div(x,fw)).toString()).join(",");if(!fine.has(key))fine.set(key,[]);fine.get(key).push(p)}
   for(let i=0;i<pool.length;i++)for(let j=0;j<i;j++){let p=pool[i],q=pool[j],dd=sum(p.sc.map((v,k)=>aq(sub(v,q.sc[k]))));assert(cmp(aq(sub(p.H,q.H)),mul(mul(Q(64),scale),dd))<=0);stats.shortLipChecks++}
   let C=[...fine.values()];for(let i=0;i<C.length;i++)for(let j=i;j<C.length;j++){let p=C[i][0],q=C[j][0],D=vsub(q.sc,p.sc),nn=dot(D,D),predict=nn[0]===0n?(x=>p.H):(x=>add(p.H,mul(div(sub(q.H,p.H),nn),dot(D,vsub(x.sc,p.sc)))));for(let v of [...new Set([...C[i],...C[j]])]){let err=aq(sub(v.H,predict(v)));assert(cmp(err,div(gammaNorm,Q(16)))<=0);stats.shortInterpChecks++;if(err[0]!==0n)stats.nonzeroInterp++}}
   stats.shortPools++;if(checkE===1)stats.unitShortPools=(stats.unitShortPools||0)+1}
  }
  let byT=L.slice().sort((a,b)=>cmp(a.T,b.T));for(let j=1;j+1<byT.length;j++){let a=byT[j-1],b=byT[j],c=byT[j+1];if(cmp(a.T,b.T)<0&&cmp(b.T,c.T)<0&&cmp(interp(a,c,b.T,"Z"),b.Z)<0)stats.nonconvexTriples++}
  // Genuine E=1 long pair when rank1 physical bank has sufficiently far extreme macro labels.
  if(mode==="near-parabola"&&caseId===1){
   let C=Q(1),Bq=mul(power2(24),s0),Dq=Q(0),left=L.filter(p=>p.mac===0),right=L.filter(p=>p.mac===4),found=null;
   for(let p of left)for(let q of right){let A=div(sub(add(mul(Bq,p.Q),mul(C,p.Z)),add(mul(Bq,q.Q),mul(C,q.Z))),sub(q.T,p.T)),f=y=>sum([mul(A,y.T),mul(Bq,y.Q),mul(C,y.Z)]),v=f(p);assert(eq(v,f(q)));let next=L.filter(x=>x!==p&&x!==q).map(f).reduce(max);if(cmp(v,next)<=0)continue;
    let K0=neg(mul(Q(1,2),add(v,next))),n1=mul(mul(rr,A),Q(1,2)),n2=mul(mul(rr,Bq),Q(1,2)),n3=mul(mul(rr,sub(K0,C)),Q(1,2)),normal=vadd(vadd(smul(e1,n1),smul(e2,n2)),smul(e3,n3)),n=[...normal,z],bq=neg(mul(mul(sq(rr),add(K0,C)),Q(1,2)));assert(cmp(dot(n,n),one)<=0);let marg=null,hit=[];for(let y of L){let raw=sub(dot(n,y.X.slice(1)),bq),form=add(f(y),K0);assert(eq(form,mul(div(y.barD,mul(sq(rr),y.D1)),raw)));if(raw[0]>0n)hit.push(y);marg=marg===null?aq(raw):min(marg,aq(raw))}
    if(cmp(marg,rho)>=0&&cmp(aq(sub(p.T,q.T)),mul(Q(128),wNorm))>0){assert(hit.length===2&&hit.includes(p)&&hit.includes(q));found={margin:str(marg),gap:str(aq(sub(p.T,q.T))),normalSquared:str(dot(n,n))};stats.unitBudgetLongPairs++;break}}
   assert(stats.unitBudgetLongPairs>0,"no E=1 true long pair");stats.unitBudgetExample=found
  }
 }
 out.physical.push(stats);
}
let result=JSON.stringify(out,null,2);if(typeof console!=="undefined")console.log(result);return result;