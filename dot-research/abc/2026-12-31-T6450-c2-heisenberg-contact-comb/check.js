// Exact real-integer Heisenberg contact/orbit incidence + h-affine rigidity.
// The compact orbit banks use reduced box constants, so not asymptotic theorem
// size controls. They are real parameter/projected-line incidence only, not balls.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const R={orbitBanks:0,orbitRows:0,completeBlockLabels:0,initialIncidences:0,
 literalPairCodegreeChecks:0,prunedRows:0,prunedLabels:0,retainedIncidences:0,
 exactTrajectoryPairChecks:0,exactContactChecks:0,exactReciprocalUpperChecks:0,
 actualProjectedLineChecks:0,affineInterceptLineSlopeChecks:0,
 polynomialDegrees:0,polynomialMonomials:0,polynomialExactRankLowerChecks:0,
 horizontalDispersionFailureChecks:0,banks:[]};
function bank(B,k,d,X,Z){
 const A=B**(k-1),W=2*X+1,Wz=2*Z+1,M=W*W*Wz;
 const rows=Array.from({length:M},(_,id)=>{const iz=id%Wz,ix=Math.floor(id/Wz)%W,iy=Math.floor(id/(Wz*W));
  return [ix-X,iy-X,iz-Z]});
 const marks=Array.from({length:M},()=>[]),labels=[];
 function inside(x,y,z){return Math.abs(x)<=X&&Math.abs(y)<=X&&Math.abs(z)<=Z}
 for(let j=0;j<k;j++){
  const a=B**j,b=B**(k-1-j),by=new Map();
  for(let id=0;id<M;id++){
   const [x,y,z]=rows[id],t=Math.floor(x/a),s=y*a-x*b,xx=x-t*a,yy=y-t*b,zz=z-t*s,
     block=Math.floor(t/d),lo=block*d,hi=lo+d-1;
   ck(xx>=0&&xx<a,"integer canonical orbit residue");
   if(!inside(xx+lo*a,yy+lo*b,zz+lo*s)||!inside(xx+hi*a,yy+hi*b,zz+hi*s))continue;
   const key=[xx,yy,zz,block].join(":");
   let p=by.get(key);
   if(p===undefined){p=labels.length;by.set(key,p);labels.push({level:j,a,b,members:[]})}
   labels[p].members.push(id);marks[id].push(p);R.initialIncidences++;
  }
 }
 for(const p of labels){ck(p.members.length===d,"each full integer orbit block exactly d rows");}
 R.orbitBanks++;R.orbitRows+=M;R.completeBlockLabels+=labels.length;
 const seen=new Set();
 for(const A1 of marks)for(let i=0;i<A1.length;i++)for(let j=i+1;j<A1.length;j++){
  const p=A1[i],q=A1[j];ck(p!==q,"distinct actual marks");
  const u=p*labels.length+q;ck(!seen.has(u),"literal pair codegree one");seen.add(u);R.literalPairCodegreeChecks++;
 }
 // Reduced-size deletion replay with nontrivial row and label thresholds.
 const minRow=2,minLabel=2,aliveR=new Uint8Array(M).fill(1),aliveL=new Uint8Array(labels.length).fill(1),
       degR=Int16Array.from(marks.map(a=>a.length)),degL=Int16Array.from(labels.map(a=>a.members.length)),
       Qr=[],Ql=[];
 for(let i=0;i<M;i++)if(degR[i]<minRow)Qr.push(i);
 for(let j=0;j<labels.length;j++)if(degL[j]<minLabel)Ql.push(j);
 let ir=0,il=0;
 while(ir<Qr.length||il<Ql.length){
  while(ir<Qr.length){
   const i=Qr[ir++];if(!aliveR[i])continue;aliveR[i]=0;
   for(const p of marks[i])if(aliveL[p]&&--degL[p]<minLabel)Ql.push(p);
  }
  while(il<Ql.length){
   const p=Ql[il++];if(!aliveL[p])continue;aliveL[p]=0;
   for(const i of labels[p].members)if(aliveR[i]&&--degR[i]<minRow)Qr.push(i);
  }
 }
 const nr=aliveR.reduce((a,b)=>a+b,0),nl=aliveL.reduce((a,b)=>a+b,0);
 ck(nr>0&&nl>0,"retained small exact subbank");
 const cap=d*d*A;
 let edges=0;
 for(let p=0;p<labels.length;p++)if(aliveL[p]){
  const lb=labels[p],ids=lb.members.filter(i=>aliveR[i]);
  ck(ids.length===degL[p]&&ids.length>=minLabel,"literal retained label degree");
  edges+=ids.length;
  // True planar projected x=-b/(A*a); true y=(y*a-x*b)/(X*A*a).
  const [x0,y0,z0]=rows[ids[0]],yp=y0*lb.a-x0*lb.b;
  for(const i of ids){
   const [x,y,z]=rows[i];
   ck(y*lb.a-x*lb.b===yp,"exact projected line mark in physical plane");
   R.actualProjectedLineChecks++;
   // One arbitrary affine polynomial intercept F=7+2x-3y+5z.
   // On an orbit, difference / predicted directional increment is exact.
   if(i!==ids[0]){
    const t=(x-x0)/lb.a;ck(Number.isInteger(t),"actual integer trajectory offset");
    ck((2*x-3*y+5*z)-(2*x0-3*y0+5*z0)===t*(2*lb.a-3*lb.b+5*(y0*lb.a-x0*lb.b)),"actual horizontally-affine intercept slope");
    R.affineInterceptLineSlopeChecks++;
   }
  }
  for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++){
   const [x,y,z]=rows[ids[a]],[xx,yy,zz]=rows[ids[b]],dx=xx-x,dy=yy-y,dz=zz-z,t=dx/lb.a;
   ck(Number.isInteger(t)&&dy===t*lb.b&&dz===t*(y*lb.a-x*lb.b),"actual integer trajectory pair");R.exactTrajectoryPairChecks++;
   ck((zz-xx*yy)-(z-x*y)+(x+xx)*dy===0,"zero contact exactly in reals");R.exactContactChecks++;
   ck(Math.abs(dx*dy)<=cap,"actual reciprocal span edge product upper");R.exactReciprocalUpperChecks++;
  }
 }
 for(let i=0;i<M;i++)if(aliveR[i])ck(marks[i].filter(p=>aliveL[p]).length===degR[i]&&degR[i]>=minRow,"literal retained row degree");
 R.prunedRows+=nr;R.prunedLabels+=nl;R.retainedIncidences+=edges;
 R.banks.push({B,k,d,X,Z,rows:M,labels:labels.length,retainedRows:nr,retainedLabels:nl,retainedIncidences:edges,
   finiteControlWithReducedBoxAndThresholds:true});
}
bank(2,2,3,10,60);bank(2,3,2,12,80);
// Real geometric x-comb failure after each row's own longitudinal normalization.
// Exact rational powers use a shared denominator instead of rounding.
const B=257n,k=128;
for(const start of [0,3,17,40])for(const step of [1,2,3]){
 const J=[];for(let j=start;j<k;j+=step)J.push(j);
 const lo=J[0],hi=J.at(-1),vals=J.map(j=>B**BigInt(2*(hi-j))),
     min=vals.at(-1),span=vals[0]-min;
 const near=vals.filter(v=>16n*(v-min)<=span).length;
 ck(near>=vals.length-2,"normalized geometric comb concentration");
 R.horizontalDispersionFailureChecks++;
}
// Exact lower bound on characteristic-zero rank by modular monomial algebra.
// Operator matrices are over F_101, but an r-rank minor modulo the prime
// is nonzero over Z and R. Affine polynomials are checked to be in nullspace,
// so the real kernel dimension equals 4 for the tested degrees.
const prime=101;
function mod(x){return (x%prime+prime)%prime}
function inv(x){let a=1,b=x,k=prime-2;while(k){if(k&1)a=mod(a*b);b=mod(b*b);k>>=1}return a}
function key(a,b,c){return a+","+b+","+c}
function ops(P,axis){
 const out=new Map(),put=(k,c)=>{const n=mod((out.get(k)||0)+c);if(n)out.set(k,n);else out.delete(k)};
 for(const [s,u]of P){const [a,b,c]=s.split(",").map(Number);
  if(axis===0){
   if(a)put(key(a-1,b,c),u*a);
   if(c)put(key(a,b+1,c-1),u*c);
  }else{
   if(b)put(key(a,b-1,c),u*b);
   if(c)put(key(a+1,b,c-1),-u*c);
  }
 }
 return out;
}
function plus(A,B){const C=new Map(A);for(const [s,v]of B){const w=mod((C.get(s)||0)+v);if(w)C.set(s,w);else C.delete(s)}return C}
for(let degree=1;degree<=7;degree++){
 const mons=[];
 for(let a=0;a<=degree;a++)for(let b=0;b<=degree-a;b++)for(let c=0;c<=degree-a-b;c++)mons.push([a,b,c]);
 const keys=mons.map(a=>key(...a)),idx=new Map(keys.map((s,i)=>[s,i])),n=mons.length,
 matrix=Array.from({length:3*n},()=>new Uint8Array(n));
 for(let j=0;j<n;j++){
  const P=new Map([[keys[j],1]]),X=ops(P,0),Y=ops(P,1),
       A=[ops(X,0),ops(Y,1),plus(ops(Y,0),ops(X,1))];
  for(let k=0;k<3;k++)for(const [s,u]of A[k])matrix[k*n+idx.get(s)][j]=u;
  if(mons[j].reduce((a,b)=>a+b,0)<=1)ck(A.every(p=>p.size===0),"actual affine polynomials kernel");
 }
 let rank=0;
 for(let c=0;c<n;c++){
  let q=rank;while(q<matrix.length&&!matrix[q][c])q++;
  if(q===matrix.length)continue;
  [matrix[q],matrix[rank]]=[matrix[rank],matrix[q]];
  const u=inv(matrix[rank][c]);
  for(let j=c;j<n;j++)matrix[rank][j]=mod(matrix[rank][j]*u);
  for(let i=rank+1;i<matrix.length;i++)if(matrix[i][c]){
   const v=matrix[i][c];for(let j=c;j<n;j++)matrix[i][j]=mod(matrix[i][j]-v*matrix[rank][j]);
  }
  rank++;
 }
 ck(rank===n-4,"exact real rank lower bound implies only affine kernel");
 R.polynomialDegrees++;R.polynomialMonomials+=n;R.polynomialExactRankLowerChecks++;
}
console.log(JSON.stringify(R,null,2));
