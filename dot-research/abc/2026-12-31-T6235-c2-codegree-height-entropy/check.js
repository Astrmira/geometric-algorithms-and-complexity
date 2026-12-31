// C2 precision-free robust-projection entropy: exact integer controls.
// Run: node check.js. Factorized physical comparisons are counted separately
// from individually evaluated rational signs; no floating-point geometry.
"use strict";
function check(x,s){if(!x)throw Error(s)}
const max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,abs=x=>x<0n?-x:x;
function upper(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<=x)l=m+1;else r=m}return l}
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<x)l=m+1;else r=m}return l}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function frac(a,b){if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function le(a,b){return a[0]*b[1]<=b[0]*a[1]}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function abf(a){return [abs(a[0]),a[1]]}
function bits(x){return abs(x).toString(2).length}
const E={physicalBanks:0,rows:0,actualLabels:0,ringCenters:0,ringNormChecks:0,
  lineDispersionDeterminantCertificates:0,actualCentralSigns:0,
  factorizedActualRingSigns:0,individuallyEvaluatedRingSigns:0,
  actualMidpointSigns:0,overlapComparisons:0,pairCodegreeBounds:0,
  exactHeightOrderChecks:0,nonparallelSeparators:0,tripleGradientChecks:0,
  regularNodes:0,combNodes:0,terminalLeaves:0,privateColorChecks:0,
  zeroCombDisagreementChecks:0,relativeDisagreementChecks:0,
  repeatClassifications:0,physicalResidualPairRepeats:0,abstractCodegreeChecks:0,
  candidateCutsExamined:0,badCutMultiplicativeChecks:0,fullParameterCutChecks:0,
  largestHeightDenominatorBits:0,banks:[]};

// Each bank's m0 is labelled: physical mixed-tree replay uses a deliberately
// smaller terminal cutoff to exercise the proof's two branch mechanisms in
// a compact control; the final independent large height bank uses literal m0.
function buildTree(H,F,m0,etaDen,counters){
 const G=20*(2*m0+1), FF=BigInt(F), FG=FF**BigInt(G), F19=FF**19n;
 function go(ids){
  const m=ids.length;
  if(m<=4*m0){E.terminalLeaves++;return {ids}}
  const hs=ids.map(i=>H[i]),lo=hs[m0],hi=hs[m-m0-1],D=hi-lo,Del=hs[m-1]-hs[0];
  check(D>0n,"central span");
  if(D*FG<Del){
   // doubled distances times FG; a0'=2 Del, all others common scale FG.
   const cen=lo+hi,a0=2n*Del;
   const ds=hs.map(t=>abs(2n*t-cen)*FG);
   const vals=[a0,...new Set(ds.filter(x=>x>a0))].sort((a,b)=>a<b?-1:a>b?1:0);
   check(vals.length<=2*m0+1,"comb exterior count");
   let a,b;
   for(let j=1;j<vals.length;j++)if(vals[j]>F19*vals[j-1]){a=vals[j-1];b=vals[j];break}
   check(a!==undefined,"comb multiplicative gap");
   const inn=[],out=[];
   for(let j=0;j<m;j++)if(ds[j]<=a)inn.push(ids[j]);else {check(ds[j]>=b,"gap empty");out.push(ids[j])}
   check(out.length>0&&out.length<=2*m0,"comb terminal size");
   const hd=H[inn.at(-1)]-H[inn[0]],g=1n+12n*FF**12n;
   for(const i of out){
    const dis=max(H[inn[0]]-H[i],H[i]-H[inn.at(-1)]);
    check(dis>4n*g*hd,"true relative comb gap");
   }
   E.combNodes++;E.terminalLeaves++;
   return {ids,kind:"comb",a:{ids:out},b:go(inn)};
  }
  const scaled=hs.map(t=>t*FF);
  let chosen=null;
  // Try midpoint first, then the remaining central grid candidates.
  const j0=F>>1, jlo=Math.ceil(F/4),jhi=Math.floor(3*F/4);
  for(let iter=0;iter<=jhi-jlo+1;iter++){
   const j=iter===0?j0:jlo+iter-1;
   if(iter>0&&j===j0)continue;
   const t=lo*FF+BigInt(j)*D,l=upper(scaled,t),r=m-l;
   const b0=lower(scaled,t-D),b1=upper(scaled,t+D),bf=b1-b0;
   E.candidateCutsExamined++;
   check(l>=m0&&r>=m0,"regular quantiles");
   if(bf*etaDen<=min(l,r)){
    chosen={l,t,b0,b1};break;
   }
   const lm=upper(scaled,t-2n*D),lp=upper(scaled,t+2n*D);
   check(l<=r?(lp-lm)*etaDen>lm:(lp-lm)*etaDen>m-lp,"bad grid multiplicative witness");
   E.badCutMultiplicativeChecks++;
  }
  check(chosen!==null,"regular good cut");
  const {l,b0,b1}=chosen, left=ids.slice(0,l),right=ids.slice(l),
        si=l<=m-l?left:right,bi=l<=m-l?right:left;
  const ignored=new Set(ids.slice(b0,b1));
  const sr=si.filter(i=>!ignored.has(i)),br=bi.filter(i=>!ignored.has(i));
  // If smaller side is right, reverse order.
  if(l>m-l){sr.reverse();br.reverse()}
  check(sr.length>=2&&br.length>=4,"six actual references");
  const B=sr.at(-2),C=sr.at(-1),D1=br[0],E1=br[1],D2=br[2],E2=br[3];
  for(const v of [B,C,D1,E1,D2,E2])ignored.add(v);
  for(const v of [D1,D2])check(abs(H[v]-H[C])*FF>2n*(hi-lo),"actual reference gap");
  E.regularNodes++;
  if(counters)counters.regular++;
  return {ids,kind:"regular",a:go(left),b:go(right),small:si,big:bi,ignored,ref:[B,C,D1,E1,D2,E2]};
 }
 return go(H.map((_,i)=>i));
}

// q_g: 4 rotations of a rational short arc, plus the origin.
const arc=2048,Q=4n*BigInt(arc), q=[];
for(let j=1;j<=arc;j++){
 const t=BigInt(j),d=Q*Q+t*t,a=Q*Q-t*t,b=2n*Q*t;
 for(const [x,y] of [[a,b],[-b,a],[-a,-b],[b,-a]]){
  check(x*x+y*y===d*d,"rational circle");
  q.push([x,y,d]);E.ringNormChecks++;
 }
}
const K=q.length+1;E.ringCenters=q.length;
const etaDen=2048,F=2**21,FF=BigInt(F),Dmax=17n*BigInt(arc)**2n;
check(BigInt(K)>=3n*BigInt(etaDen),"three-center strip cap");
check(16n*Dmax**3n<FF**12n,"no strip contains three circle centers");
E.lineDispersionDeterminantCertificates++;
// Any four colors include at least three distinct circle sites. Three points
// on a circle are noncollinear. Their determinant has denominator at most
// Dmax^3, while a F^-12 strip makes |det|<=16 F^-12. Distinctness follows
// from t in (0,1/4] and disjoint open quadrants, monotone along each arc.
// Thus every requested strip has <=3 color centers, below eta*K.

function physical(name,H,nearMidpoints){
 const m=H.length,DH=8n*(max(abs(H[0]),abs(H.at(-1)))+1n);
 E.physicalBanks++;E.rows+=m;E.actualLabels+=q.length*m+1+(nearMidpoints?m-1:0);
 E.largestHeightDenominatorBits=max(E.largestHeightDenominatorBits,bits(DH));
 check(DH>0n,"scale");
 const g=H.map((t,i)=>min(i>0?t-H[i-1]:H[1]-t,i<m-1?H[i+1]-t:t-H[i-1]));
 const signs=H.map((_,i)=>i%2===0?1n:-1n);
 const a=nearMidpoints?9n:1n;
 // Balls are c_i=(sign_i/(64 DH^2),0,H_i/DH),
 // R_i²=1+c_{ix}²+a*g_i²/(16 DH²).
 // At a circle site with height H_j/DH, power times 32 DH² is
 // 2a*g_i² -32(H_i-H_j)² + sign_i*q_x.
 for(let i=0;i<m;i++){
  const g2=g[i]*g[i];
  check(abs(H[i])*4n<DH,"central label exact hit");
  // p=0: power = 1+a*g²/(16 DH²)-H_i²/DH² >0.
  E.actualCentralSigns++;
  let loCount=0;
  for(let j=0;j<m;j++){
   const d=H[i]-H[j],base=2n*a*g2-32n*d*d;
   check(i===j?base>1n:base< -1n,"factorized exact all-ring signs");
   E.factorizedActualRingSigns+=q.length;
   for(const c of [0,1,113,511,q.length-1]){
    const [x,y,den]=q[c],z=base*den+signs[i]*x;
    check((z>0n)===(i===j),"individual real ball sign");E.individuallyEvaluatedRingSigns++;
   }
   if(i!==j){E.overlapComparisons++;loCount++}
  }
  check(loCount===m-1,"all overlap pairs");
 }
 // In a midpoint bank add real circle sites at midpoint height of each
 // adjacent pair, color alternating between 1 and 2. Both endpoints mark
 // that label; all other colors retain private sites, plus the common origin.
 const mids=[];
 if(nearMidpoints)for(let j=0;j<m-1;j++){
  const c=j%2, [x,y,den]=q[c],twoH=H[j]+H[j+1];
  mids.push({j,c});
  for(let i=0;i<m;i++){
   // same power formula with doubled heights, multiplied by 4*den.
   const diff=2n*H[i]-twoH;
   const score=(8n*a*g[i]*g[i]-32n*diff*diff)*den+4n*signs[i]*x;
   check((score>0n)===(i===j||i===j+1),"actual midpoint strict signs");
   E.actualMidpointSigns++;
  }
 }
 // Actual membership classes from the exact signs above. All noncentral
 // labels have degree <=2; hence all distinct pairs have codegree <=2 (or 1).
 const lam=nearMidpoints?2:1;E.pairCodegreeBounds++;
 check((nearMidpoints?2:1)*etaDen<=K,"actual marked overlap maximum");
 // Robust T_i is exactly H_i/DH: delete the at most three shared colors;
 // then projected private circle points still contain the disk and have
 // that common height. Conversely any deletion of h colors retains enough
 // private circle sites around origin, so this height is always in the slice.
 check(2*Math.floor(K/8)+3<K/3-3,"robust private circle disk");
 function sep(i,j){
  if(i>j)[i,j]=[j,i];
  const t=H[j]-H[i],den=32n*DH*t;
  const ic=16n*(H[j]*H[j]-H[i]*H[i])+a*(g[i]*g[i]-g[j]*g[j]);
  const sl=frac(signs[i]-signs[j],64n*DH*t);
  check(ic>32n*t*H[i]&&ic<32n*t*H[j],"strict robust height order");
  E.exactHeightOrderChecks++;if(sl[0]!==0n)E.nonparallelSeparators++;
  return [frac(ic,den),sl];
 }
 for(let i=0;i<m-1;i++)sep(i,i+1);
 for(let i=0;i<m-2;i++){
  const j=i+1,k=min(m-1,i+7),A=sep(i,j),B=sep(j,k),dif=sub(B[0],A[0]),sl=abf(sub(B[1],A[1]));
  check(dif[0]>0n,"actual triple center positivity");
  check(le(sl,[2n*FF**12n*(H[k]-H[i]),DH]),"actual triple gradient bound");
  E.tripleGradientChecks++;
 }
 const tree=buildTree(H,F,6,etaDen);
 const pruned=new Set();
 function prune(t){
  if(!t.kind)return;
  if(t.kind==="comb"){
   const inner=new Set(t.b.ids);
   for(const i of t.a.ids){
    pruned.add(i);
    // Retain private circle marks, discarding common origin and all actual
    // shared midpoint marks. This is a certified subset of the private colors.
    let remain=K-1;
    if(nearMidpoints)remain-=(i>0?1:0)+(i<m-1?1:0);
    check(remain>=K/16,"retained private color fraction");E.privateColorChecks+=remain;
    // Actual private membership is guaranteed by all-ring sign factorization.
   }
   prune(t.b);
  }else{prune(t.a);prune(t.b)}
 }
 prune(tree);
 // Use original markers and membership for classification, retained
 // indicators for posterior. In this physical bank repeated labels can only
 // be the central label and (when present) common midpoint markers.
 function mark(i,c){
  if(c===K-1)return "o";
  if(nearMidpoints){
   if(i>0&&(i-1)%2===c)return "m"+(i-1);
   if(i<m-1&&i%2===c)return "m"+i;
  }
  return "p"+i+":"+c;
 }
 function contains(i,p){
  if(p==="o")return true;
  if(p[0]==="m"){let j=+p.slice(1);return i===j||i===j+1}
  return i===+p.slice(1).split(":")[0];
 }
 function allowed(i,c){return !pruned.has(i)||mark(i,c)[0]==="p"}
 function count(i){return pruned.has(i)?K-1-(nearMidpoints?((i>0?1:0)+(i<m-1?1:0)):0):K}
 function posterior(t){
  if(!t.kind)return;
  const left=new Set(t.a.ids);let sum=[0n,1n];
  for(const c of [K-1,...(nearMidpoints?[0,1]:[])]){
   const map=new Map();
   for(const i of t.ids)if(allowed(i,c)){
    let p=mark(i,c);if(p[0]==="p")continue;
    let a=map.get(p)||[[],[]];a[left.has(i)?0:1].push(i);map.set(p,a);
   }
   for(const [p,[aa,bb]] of map){
    if(!aa.length||!bb.length)continue;
    // Exact posterior-disagreement contribution normalized by node row count.
    let x=[0n,1n],y=[0n,1n];
    for(const i of aa)x=add(x,[1n,BigInt(count(i))]);
    for(const i of bb)y=add(y,[1n,BigInt(count(i))]);
    const z=add(x,y);
    sum=add(sum,frac(2n*x[0]*y[0]*z[1],BigInt(t.ids.length)*x[1]*y[1]*z[0]));
    if(t.kind==="regular"){
     const [B,C,D1,E1,D2,E2]=t.ref,ss=new Set(t.small);
     for(const i of aa)for(const j of bb){
      E.repeatClassifications++;
      if(t.ignored.has(i)||t.ignored.has(j))continue;
      const L=ss.has(i)?i:j,R=ss.has(i)?j:i;
      const fixed=p==="o"||contains(B,p)||contains(E1,p)||contains(E2,p)||
       contains(L,mark(B,c))||contains(C,mark(B,c))||
       contains(D1,mark(E1,c))||contains(D2,mark(E2,c))||mark(E1,c)===mark(E2,c);
      if(fixed)continue;
      // Here all separators are very nearly horizontal and U is separated
      // positively at every q center: no narrow strip exception. Therefore
      // any residual cross repeat must satisfy the two distinct E memberships.
      check(contains(R,mark(E1,c))&&contains(R,mark(E2,c)),"two-reference residual");
      E.physicalResidualPairRepeats++;
     }
    }
   }
  }
  if(t.kind==="comb"){check(sum[0]===0n,"zero comb disagreement");E.zeroCombDisagreementChecks++}
  else{
   // This small-m0 physical replay does not assert the per-node λ/m
   // hypothesis. Check the actual conclusion directly by rational arithmetic.
   check(le(sum,[620n*BigInt(min(t.a.ids.length,t.b.ids.length)),BigInt(etaDen*t.ids.length)]),"relative actual disagreement");
   E.relativeDisagreementChecks++;
  }
  posterior(t.a);posterior(t.b);
 }
 posterior(tree);
 E.banks.push({name,m,K,lambda:lam,physical:true,terminalCutoffControlOnly:6,prunedRows:pruned.size,denominatorBits:bits(DH)});
}

const b=FF**BigInt(20*(2*6+1)+30);
function comb(){let a=[];for(let i=0;i<30;i++)a.push(BigInt(i));for(let j=1;j<=5;j++)a.push((j%2===0?-1n:1n)*b**BigInt(j));return a.sort((x,y)=>x<y?-1:x>y?1:0)}
const a1=comb(),shift=b**6n;
physical("mixed regular branches and 10 extreme-scale peels",a1.concat(a1.map(x=>x+shift)),false);
physical("actual adjacent midpoint shares, point-pair codegree two",Array.from({length:52},(_,i)=>BigInt(i)),true);

// Independent full-parameter height decomposition control. Its input is
// intentionally a height stock, not falsely asserted to be a full ball bank.
const fullM0=Math.ceil(8*etaDen),n=4*fullM0+33,FFull=2**22;
check(FFull>100*etaDen*Math.log(2+n),"literal F parameter");
const h=Array.from({length:n},(_,i)=>BigInt(i));
buildTree(h,FFull,fullM0,etaDen,{regular:0});E.fullParameterCutChecks++;
// Bad-cut arithmetic control: many exact repeated-height clusters are
// forbidden (heights are strict). Use very tight but distinct integer bins,
// test every central cut separately and the residue-class bound.
for(const N of [145,400,1000]){
 const Ft=4096,et=20,nTail=Math.floor(N/5),nCore=N-2*nTail;
 const left=Array.from({length:nTail},(_,i)=>-1000000000n+100000n*BigInt(i));
 const hs=left.concat(Array.from({length:nCore},(_,i)=>BigInt(2*i-nCore)),left.slice().reverse().map(x=>-x));
 const mt=5,lo=hs[mt],hi=hs[N-mt-1],span=hi-lo,A=hs.map(x=>x*BigInt(Ft));
 let bad=0;
 for(let j=Ft/4;j<=3*Ft/4;j++){
  const t=lo*BigInt(Ft)+BigInt(j)*span,l=upper(A,t),r=N-l,buf=upper(A,t+span)-lower(A,t-span);
  if(buf*et<=min(l,r))continue;
  bad++;
  const lm=upper(A,t-2n*span),lp=upper(A,t+2n*span);
  check((lp-lm)*et>(l<=r?lm:N-lp),"relative bad-cut multiplication");E.badCutMultiplicativeChecks++;
 }
 check(bad>0&&bad<8*Math.log(N)/Math.log(1+1/et)+8,"nontrivial total bad-cut count");
}
// Independent combinatorial codegree exception accounting, explicitly not
// a geometric bank. Two distinct reference labels per color appear together
// in at most three selected rows; a nonuniform allowed-color distribution
// still has the claimed marginal ceiling.
for(const m of [40,200,800]){
 const k=81,lambda=3,coeff=16n;
 let entries=0;
 for(let c=0;c<k;c++){
  const rows=new Set([c%m,(7*c+1)%m,(13*c+2)%m]);
  check(rows.size<=lambda,"point-pair codegree incidence");
  entries+=rows.size;E.abstractCodegreeChecks+=rows.size;
 }
 check(coeff*BigInt(entries)<=coeff*BigInt(k*lambda),"codegree aggregate ceiling");
}
console.log(JSON.stringify(E,null,2));
