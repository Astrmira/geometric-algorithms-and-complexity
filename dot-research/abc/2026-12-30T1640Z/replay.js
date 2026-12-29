'use strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const TWO=Q(2),FOUR=Q(4),neg=a=>Q(-a[0],a[1]),sum=a=>a.reduce(add,Z),maxQ=(a,b)=>cmp(a,b)>=0?a:b;
const txt=x=>x[0].toString()+'/'+x[1].toString();
const alpha=e=>sub(mul(TWO,e),sq(e)),beta=e=>add(mul(TWO,e),sq(e));
const low=(r,e)=>mul(HALF,sub(div(ONE,r),mul(beta(e),r)));
const high=(r,e)=>mul(HALF,add(r,div(alpha(e),r)));
function co(R,e){
 const L=low(ONE,e),U=high(ONE,e),l=low(R,e),u=high(R,e),a=sub(ONE,L);
 return {L,U,l,u,a,h0:div(add(sub(L,U),sub(l,u)),FOUR),
 h1:div(add(add(L,U),add(l,u)),FOUR),h2:div(sub(sub(L,U),sub(l,u)),FOUR),
 h3:div(sub(add(L,U),add(l,u)),FOUR)};
}
const S=[1,1,-1,-1],T=[1,-1,1,-1],V=S.map((v,i)=>v*T[i]);
function compression(counts,C){
 let ids=[0,1,2,3].filter(i=>counts[i]);
 return ids.map(i=>ids.map(j=>add(i===j?div(C.a,Q(counts[i])):Z,
  add(C.h0,add(mul(C.h1,Q(S[i]*S[j])),add(mul(C.h2,Q(T[i]*T[j])),mul(C.h3,Q(V[i]*V[j]))))))));
}
function psd(G){try{return psdRank(G)>=0;}catch(e){if(!/not PSD|zero diag/.test(e.message))throw e;return false;}}
function allCounts(n,C){
 let bad=null,ct=0;
 for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++){
  let x=[a,b,c,n-a-b-c];ct++;
  if(!psd(compression(x,C))&&bad===null)bad=x;
 }return [bad===null,ct,bad];
}
function closed(n,C){
 const {a,h0,h1,h2,h3}=C;
 if(cmp(h3,Z)<=0){
  const b=add(h1,h2),d=neg(add(h0,h3)),inv=sub(div(Q(n),a),div(mul(b,Q(n%2)),mul(a,add(a,mul(Q(n),b)))));
  return cmp(mul(d,inv),ONE)<=0;
 }
 if(n%4===0)return cmp(add(a,mul(Q(n),h0)),Z)>=0;
 if(n%4===2){
  let h=minQ(h1,minQ(h2,h3)),inv=sub(div(Q(n),a),div(mul(FOUR,h),mul(a,add(a,mul(Q(n),h)))));
  return cmp(mul(neg(h0),inv),ONE)<=0;
 }return null;
}
function gram(r,e,mode){return r.map((x,i)=>r.map((y,j)=>{
 if(i===j)return ONE;let q=div(maxQ(x,y),minQ(x,y));return mode(i,j)?high(q,e):low(q,e);
}));}
const quadratic=(G,x)=>dot(x,G.map(r=>dot(r,x)));
function cube(r,e,stopOnBad=false){
 let n=r.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let bad=false,ct=0;
 for(let bits=0;bits<(1<<E.length);bits++){
  let G=gram(r,e,(i,j)=>(bits&(1<<E.findIndex(([p,q])=>p===Math.min(i,j)&&q===Math.max(i,j))))!==0);
  ct++;if(!psd(G)){bad=true;if(stopOnBad)break;}
 }return [bad,ct];
}
function transpose(A){return A[0].map((_,i)=>A.map(r=>r[i]));}
function prod(A,B){let BT=transpose(B);return A.map(r=>BT.map(c=>dot(r,c)));}
function matadd(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])));}
function matscale(A,s){return A.map(r=>r.map(v=>mul(v,s)));}
function matsub(A,B){return matadd(A,matscale(B,neg(ONE)));}
function run(){
 let stats={parameterBanks:0,fourCountMatrices:0,closedFormulaChecks:0,alignedRegimeChecks:0,evenMixedRegimeChecks:0,oddMixedFiniteBanks:0,endpointCubeBanks:0,endpointCubeVertices:0,threeRadiusBanks:0,threeRadiusCubeVertices:0,schurChordChecks:0,localMarginChecks:0,beyondCapHardChecks:0},examples={};
 let seeds=[];
 for(let n=3;n<=14;n++)for(let k=1;k<=3;k++)for(let t=0;t<=3;t++){
  let e=Q(k,4*n),R=add(ONE,Q(t,n));if(cmp(R,sub(TWO,e))>0)continue;
  let C=co(R,e);
  assert(cmp(C.h0,Z)<0&&cmp(C.h1,Z)>0&&cmp(C.h2,Z)>=0,'coefficient sign');
  let [ok,ct,bad]=allCounts(n,C);stats.parameterBanks++;stats.fourCountMatrices+=ct;
  let got=closed(n,C);
  if(got!==null){
   assert(got===ok,'closed formula/four count mismatch');stats.closedFormulaChecks++;
   if(cmp(C.h3,Z)<=0)stats.alignedRegimeChecks++;else stats.evenMixedRegimeChecks++;
  }else stats.oddMixedFiniteBanks++;
  if(n<=4&&(k===1||k===2))seeds.push({n,e,R,ok});
 }
 // Independently enumerate all literal corner matrices at all assignments of
 // two radii, without relying on the four-group compression or sign-corner proof.
 for(let {n,e,R,ok} of seeds){
  let found=false;
  for(let mask=0;mask<(1<<n);mask++){
   let r=Array.from({length:n},(_,i)=>mask&(1<<i)?R:ONE);
   let [bad,ct]=cube(r,e,!ok);stats.endpointCubeBanks++;stats.endpointCubeVertices+=ct;
   if(bad){found=true;assert(!ok,'binary cube counterexample');if(!ok)break;}
  }assert(found===!ok,'binary cube prediction');
 }
 // Interior radii: all literal three-level assignments for two safe banks.
 for(let n of [3,4]){
  let e=Q(1,8*n),R=add(ONE,Q(1,2*n));
  assert(allCounts(n,co(R,e))[0],'interior safe bank');
  const levels=[ONE,div(add(ONE,R),TWO),R];
  for(let mask=0;mask<3**n;mask++){
   let r=Array.from({length:n},(_,i)=>levels[Math.floor(mask/3**i)%3]),
       [bad,ct]=cube(r,e);assert(!bad,'three-radius full cube');
   stats.threeRadiusBanks++;stats.threeRadiusCubeVertices+=ct;
  }
 }
 let seed=710395;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 // Direct exact Schur-complement convexity in r^2 for a moving whole cluster,
 // with safe endpoints and arbitrary literal interval corners.
 for(let n=4;n<=10;n++)for(let z=0;z<25;z++){
  let e=Q(1,8*n),R=add(ONE,Q(1,2*n)),m=1+rand(n-2),q=n-m;
  let signs=Array.from({length:n},()=>Array.from({length:n},()=>rand(2)));
  let mode=(i,j)=>signs[Math.min(i,j)][Math.max(i,j)]!==0;
  let build=s=>gram(Array.from({length:n},(_,i)=>i<m?s:i%2===0?ONE:R),e,mode);
  let l=ONE,h=R,s=add(ONE,mul(sub(R,ONE),Q(rand(9)+1,10)));
  let G0=build(l),G1=build(h),G=build(s);
  assert(psd(G0)&&psd(G1)&&psd(G),'Schur safe endpoints');
  let A=G.slice(0,m).map(r=>r.slice(0,m)),B=G.slice(m).map(r=>r.slice(m)),
      B0=G0.slice(m).map(r=>r.slice(m)),B1=G1.slice(m).map(r=>r.slice(m));
  assert(B.every((r,i)=>r.every((v,j)=>eq(v,B0[i][j])&&eq(v,B1[i][j]))),'fixed external block');
  let inverse=solve(B,ident(q));
  let energy=H=>{let V=H.slice(0,m).map(r=>r.slice(m));return prod(prod(V,inverse),transpose(V));};
  let E0=energy(G0),E1=energy(G1),E=energy(G),theta=div(sub(sq(s),sq(l)),sub(sq(h),sq(l))),
      chord=matadd(matscale(E0,sub(ONE,theta)),matscale(E1,theta));
  assert(psd(matsub(chord,E))&&psd(matsub(A,E)),'Schur convex chord');stats.schurChordChecks++;
 }
 // Explicit four-site counterexample to aligning the sign and radius split.
 {
  let n=4,e=Q(1,8),R=Q(23,20),C=co(R,e);
  let mixed=add(C.a,mul(Q(n),C.h0)),aligned=add(C.a,mul(Q(n),add(C.h0,C.h3)));
  assert(cmp(mixed,Z)<0&&cmp(aligned,Z)>0&&cmp(C.h3,Z)>0,'unaligned obstruction');
  let r=[ONE,R,ONE,R],G=gram(r,e,(i,j)=>S[i]!==S[j]),x=S.map(v=>Q(v));assert(eq(quadratic(G,x),mul(Q(n),mixed)),'literal unaligned Q');
  for(let p=0;p<=n;p++)assert(psd(compression([p,0,0,n-p],C))&&psd(compression([0,p,n-p,0],C)),'all aligned split ranks');
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
   let d2=sub(add(sq(r[i]),sq(r[j])),mul(TWO,mul(mul(r[i],r[j]),G[i][j])));
   const req=sq(mul(r[i],S[i]!==S[j]?sub(ONE,e):add(ONE,e)));
   assert(S[i]!==S[j]?cmp(d2,req)<=0:cmp(d2,req)>=0,'pairwise physical relative certificate');
   stats.localMarginChecks++;
  }
  examples.unaligned={n,e:txt(e),R:txt(R),mixedEigen:txt(mixed),alignedLower:txt(aligned),gram:G.map(r=>r.map(txt)),negativeQuadratic:txt(quadratic(G,x))};
 }
 // Locally admissible boundary obstruction for any spread above 2-epsilon.
 for(let k=1;k<=9;k++){
  let e=Q(k,10),r=[ONE,ONE,sub(TWO,e)],G=gram(r,e,(i,j)=>(i===2)!==(j===2)),x=[Q(1),Q(1),Q(-2)];
  assert(eq(G[0][2],ONE)&&cmp(quadratic(G,x),Z)<0,'cap obstruction');stats.beyondCapHardChecks++;
 }
 return {stats,examples};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
