"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,partialSamples:0,partialCells:0,uniquePartialCells:0,ownDomainEndpointOmissions:0,canonicalCellOccurrenceChecks:0,appearanceProbabilityChecks:0,actualBreakpointCoverages:0,domainJumpCoverages:0,actualCapPairs:0,trueCommonBoundaryPoints:0,exactDifferenceCurveChecks:0,positivePathCurvatureChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const lt=(a,b)=>sub(a,b)[0]<0n,cmp=(a,b)=>lt(a,b)?-1:lt(b,a)?1:0,mid=(a,b)=>div(add(a,b),T),uniq=a=>a.sort(cmp).filter((x,i,v)=>!i||!eq(x,v[i-1])),abs=x=>x[0]<0n?neg(x):x;
const domains=[[1,15],[2,18],[5,23],[4,14],[9,21],[6,19],[12,24]].map(x=>x.map(y=>F(y))),slab=[F(0),F(25)],n=domains.length,idx=Array.from({length:n},(_,i)=>i),all=(1<<n)-1,bit=i=>1<<i;
const slopes=[2,-1,1,3,-2,0,-3].map(x=>F(x));
const defined=(i,x)=>lt(domains[i][0],x)&&lt(x,domains[i][1]);
let vals,bases,ts,attempt;
for(attempt=1;attempt<300;attempt++){
 bases=idx.map(i=>F((Math.imul((i+2)*attempt,1664525)>>>0)%211-90,13));
 vals=(i,x)=>add(bases[i],mul(slopes[i],x));let bad=false;
 ts=slab.concat(...domains);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let x=div(sub(bases[j],bases[i]),sub(slopes[i],slopes[j]));
  if(domains.some(pair=>pair.some(y=>eq(x,y))))bad=true;
  if(defined(i,x)&&defined(j,x)){if(idx.some(k=>k!==i&&k!==j&&defined(k,x)&&eq(vals(k,x),vals(i,x))))bad=true;ts.push(x);}
 }
 if(!bad)break;
}
ck(attempt<300,"generic partial lines");ts=uniq(ts);let mids=ts.slice(0,-1).map((x,i)=>mid(x,ts[i+1]));
const cells=new Map(),byS=[];
function winner(S,t){let ids=idx.filter(i=>(S&bit(i))&&defined(i,t));return ids.length?ids.reduce((a,b)=>cmp(vals(b,t),vals(a,t))>0?b:a):-1;}
for(let S=0;S<=all;S++){
 let seq=[];
 for(let m=0;m<mids.length;m++){let i=winner(S,mids[m]);if(seq.length&&seq[seq.length-1].i===i)seq[seq.length-1].r=m+1;else seq.push({i,l:m,r:m+1});}
 for(let j=0;j<seq.length;j++){
  let q=seq[j];q.D=q.i>=0?bit(q.i):0;q.C=0;
  if(j){let own=q.i>=0&&eq(ts[q.l],domains[q.i][0]);if(own)counter.ownDomainEndpointOmissions++;else if(seq[j-1].i>=0)q.D|=bit(seq[j-1].i);}
  if(j+1<seq.length){let own=q.i>=0&&eq(ts[q.r],domains[q.i][1]);if(own)counter.ownDomainEndpointOmissions++;else if(seq[j+1].i>=0)q.D|=bit(seq[j+1].i);}
  for(let m=q.l;m<q.r;m++)for(let i of idx)if(defined(i,mids[m])&&(q.i<0||cmp(vals(i,mids[m]),vals(q.i,mids[m]))>0))q.C|=bit(i);
  ck((q.D&q.C)===0,"partial cell defining conflict disjoint");
 }
 let keys=new Set;
 for(let q of seq){let k=[q.i,q.l,q.r].join(",");keys.add(k);if(cells.has(k)){let z=cells.get(k);ck(q.C===z.C&&q.D===z.D,"same canonical cell independent sample");}else cells.set(k,q);}
 byS.push({seq,keys});counter.partialSamples++;counter.partialCells+=seq.length;
 let active=seq.filter(q=>q.i>=0).map(q=>q.i);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=active.filter(z=>z===i||z===j).filter((x,k,v)=>!k||x!==v[k-1]);ck(a.length<=4,"order-(1+2) DS partial lines");}
}
counter.uniquePartialCells=cells.size;
const pop=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
for(let [k,q] of cells){
 let n1=0n,n2=0n;
 for(let S=0;S<=all;S++){let want=(S&q.D)===q.D&&(S&q.C)===0,got=byS[S].keys.has(k);ck(want===got,"partial occurrence iff");counter.canonicalCellOccurrenceChecks++;if(got){n1++;n2+=3n**BigInt(n-pop(S));}}
 let d=pop(q.D),m=pop(q.C);ck(n1===2n**BigInt(n-d-m),"Bernoulli p");ck(n2===3n**BigInt(m)*4n**BigInt(n-d-m),"Bernoulli p/2");counter.appearanceProbabilityChecks+=2;
}
for(let t of ts.slice(1,-1).concat(mids)){
 let ids=idx.filter(i=>defined(i,t)),levels=uniq(ids.map(i=>vals(i,t)));
 for(let j=0;j<levels.length;j++){
   let y=j?mid(levels[j-1],levels[j]):sub(levels[0],O),H=ids.reduce((m,i)=>m|(lt(y,vals(i,t))?bit(i):0),0);
   for(let S=0;S<=all;S++)if(H&&(S&H)===0){
    let good=byS[S].seq.some(q=>cmp(ts[q.l],t)<=0&&cmp(t,ts[q.r])<=0&&(q.C&H)===H);
    ck(good,"full missed trace in a side cell conflict list");counter.actualBreakpointCoverages++;
    if(idx.some(i=>!!(S&bit(i))&&domains[i].some(x=>eq(x,t))))counter.domainJumpCoverages++;
   }
 }
}
// Positive-tangent paraboloid graph f=x²/4+y²/8, actual p,q unit offsets near +normal.
const f=(x,y)=>add(mul(F(1,4),sq(x)),mul(F(1,8),sq(y)));
const Fx=x=>div(x,T),Fy=y=>div(y,F(4));
function U(a,b){let d=add(O,add(sq(a),sq(b)));return [div(mul(T,a),d),div(mul(T,b),d),div(sub(O,add(sq(a),sq(b))),d)];}
function xyz(x,y){return [x,y,f(x,y)];}
function powp(x,y,p){return sub(norm(minus(xyz(x,y),p)),O);}
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 let x0=F(i,40000),y0=F(j,40000),o=xyz(x0,y0);
 let p=plus(o,U(F(1,10000),F(j,20000))),q=plus(o,U(F(3,10000),F(j,20000))),v=minus(p,q),c=scale(plus(p,q),F(1,2));
 qck(powp(x0,y0,p),Z,"actual first unit cap boundary");qck(powp(x0,y0,q),Z,"actual second unit cap boundary");counter.trueCommonBoundaryPoints++;
 let B=dot(v,c);
 const G=(x,y)=>sub(dot(v,xyz(x,y)),B);
 const Gx=x=>add(v[0],mul(v[2],Fx(x))),Gy=y=>add(v[1],mul(v[2],Fy(y))),Gxx=mul(v[2],F(1,2)),Gyy=mul(v[2],F(1,4));
 // Rational parametrization of the exact equality conic through known boundary point:
 // choose slope from tangent direction plus tiny offset, substitute in G(x0+tau dx,y0+tau dy).
 let slope=div(neg(Gy(y0)),Gx(x0));counter.actualCapPairs++;
 for(let d=-5;d<=5;d++){
   let x=x0,y=y0;
   if(d){let u=add(slope,mul(F(d,1000000),v[2])),L=add(mul(Gx(x0),u),Gy(y0)),Q=mul(v[2],f(u,O)),tau=div(neg(L),Q);
      x=add(x0,mul(tau,u));y=add(y0,tau);}
   ck(lt(abs(x),F(1,10))&&lt(abs(y),F(1,10)),"rational exact equality-curve local branch");
   qck(G(x,y),Z,"exact difference sphere-plane conic");counter.exactDifferenceCurveChecks++;
   let z=f(x,y),fx=Fx(x),fy=Fy(y),diff=sub(z,p[2]),Fgradx=mul(T,add(sub(x,p[0]),mul(diff,fx)));
   let Fxx=add(T,add(mul(T,sq(fx)),diff)),Fyy=add(T,add(mul(T,sq(fy)),mul(F(1,2),diff))),Fxy=mul(T,mul(fx,fy));
   let psi=div(neg(Gy(y)),Gx(x)),psi2=div(neg(add(mul(Gxx,sq(psi)),Gyy)),Gx(x));
   let second=add(add(add(mul(Fxx,sq(psi)),mul(T,mul(Fxy,psi))),Fyy),mul(Fgradx,psi2));
   ck(second[0]>0n,"strict actual ball-power convexity along exact difference curve");counter.positivePathCurvatureChecks++;
 }
}
console.log(JSON.stringify({scope:"exact partial interval-domain graph envelope/cell/tie semantics and actual rational nonfocal cap difference-curves",counter,genericOffsetAttempt:attempt},null,2)+"\n");
