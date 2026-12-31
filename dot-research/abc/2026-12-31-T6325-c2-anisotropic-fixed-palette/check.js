// Exact controls for arbitrary anisotropic canonical projection grouping
// and normalized real-ball very-thin curvature comparison. Run node check.js.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return f(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}
function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function le(a,b){return a[0]*b[1]<=b[0]*a[1]}
const abf=a=>[abs(a[0]),a[1]],sq=a=>mul(a,a),z=f(0n),one=f(1n);
function sum(A){return A.reduce(add,z)}
function eql(a,b){return a[0]*b[1]===b[0]*a[1]}
const R={anisotropicPhysicalRows:0,anisotropicRealLabels:0,anisotropicBallSigns:0,
 exactBoxDecompositions:0,canonicalProjectionMaps:0,canonicalMarkRetentions:0,
 circleStripCertificates:0,exactColorRoundingChecks:0,normalizedOverlapChecks:0,
 smallestAnisotropyBits:0,largestAnisotropyBits:0,
 curvaturePhysicalRows:0,curvatureActualLabels:0,curvatureActualSigns:0,
 curvaturePrerequisites:0,exclusiveBarycenters:0,rawPowerIdentityChecks:0,
 curvatureComparisonChecks:0,actualCurvatureCounterexampleSigns:0,
 counterexampleRatioBits:0,groupControls:[]};
const key=A=>A.slice().sort((a,b)=>a-b).join(",");
function decompose(P,Q,b){
 let d=0,C=1;while(C<P.length){C*=b;d++}
 let L=[P.map((_,i)=>i)];
 for(let ax=0;ax<3;ax++){
  const W=[];
  for(const S of L){
   const A=S.slice().sort((i,j)=>P[i][ax]<P[j][ax]?-1:P[i][ax]>P[j][ax]?1:i-j);
   let lo=A.findIndex(i=>P[i][ax]>=Q[ax][0]&&P[i][ax]<=Q[ax][1]);if(lo<0)continue;
   let hi=lo+1;while(hi<A.length&&P[A[hi]][ax]<=Q[ax][1])hi++;
   function walk(a,z){
    if(z<=lo||a>=hi||a>=A.length)return;
    if(lo<=a&&z<=hi){W.push(A.slice(a,z));return}
    if(z-a===1){W.push(A.slice(a,z));return}
    let w=(z-a)/b,first=-1,last=-1,partials=[];
    for(let j=0;j<b;j++){let l=a+j*w,r=l+w;
     if(r<=lo||l>=hi||l>=A.length)continue;
     if(lo<=l&&r<=hi){if(first<0)first=l;last=r}else partials.push([l,r]);
    }
    if(first>=0)W.push(A.slice(first,last));
    for(const [l,r]of partials)walk(l,r);
   }
   walk(0,C);
  }
  L=W;
 }
 const expected=P.map((_,i)=>i).filter(i=>Q.every(([a,b],ax)=>a<=P[i][ax]&&P[i][ax]<=b));
 ck(key(L.flat())===key(expected)&&new Set(L.flat()).size===expected.length,"canonical data box exact union");
 R.exactBoxDecompositions++;return L;
}
const circles=[],nArc=64,Q0=4n*BigInt(nArc);let DD=1n,Dmax=1n;
for(let j=1;j<=nArc;j++){
 let t=BigInt(j),den=Q0*Q0+t*t,x=Q0*Q0-t*t,y=2n*Q0*t;
 ck(x*x+y*y===den*den,"real circle coordinate");
 DD*=den;Dmax=max(Dmax,den);
 for(const [a,b]of [[x,y],[-y,x],[-x,-y],[y,-x]])circles.push([a,b,den]);
}
const delta=f(1n,1n<<80n);
ck(lt(mul(f(16n),delta),f(1n,4n*Dmax**3n)),"original normalized circle line strip cap two");
R.circleStripCertificates++;
const P=[],marks=[],balls=[];
let base=0n;
for(const [a,b]of [[0,256],[512,1],[1024,4096],[8192,0]]){
 const ax=1n<<BigInt(a),ay=1n<<BigInt(b),A=ax*DD,B=ay*DD,rad=max(A,B);
 base+=4n*rad;
 const row=[];
 for(const [x,y,d]of circles){row.push(P.length);P.push([base+ax*x*(DD/d),ay*y*(DD/d),0n])}
 // Four actual out-of-ball corner guards inside the same query box.
 for(const sx of [-1n,1n])for(const sy of [-1n,1n])P.push([base+sx*A,sy*B,0n]);
 marks.push(row);balls.push({c:[base,0n,0n],R2:rad*rad+1n,Q:[[base-A,base+A],[-B,B],[0n,0n]],A,B,bits:abs(BigInt(a-b)).toString()});
}
R.anisotropicPhysicalRows=balls.length;R.anisotropicRealLabels=P.length;
for(let i=0;i<balls.length;i++){
 const B=balls[i],hitSet=new Set(marks[i]);
 for(let j=0;j<P.length;j++){const power=B.R2-P[j].reduce((s,x,ax)=>s+(x-B.c[ax])**2n,0n);
  ck((power>0n)===hitSet.has(j),"actual anisotropic ball trace and guard signs");R.anisotropicBallSigns++}
 for(let j=0;j<balls.length;j++)if(i!==j){ck(marks[i].every(k=>!marks[j].includes(k)),"actual zero overlap");R.normalizedOverlapChecks++}
 const pieces=decompose(P,B.Q,5),a=pieces.map(S=>({S,T:S.filter(v=>hitSet.has(v))})).sort((x,y)=>y.T.length-x.T.length)[0],S=a.S,T=a.T;
 ck(T.length>2,"actual retained distinct projected marks");
 const mn=[0,1].map(ax=>S.reduce((r,j)=>min(r,P[j][ax]),P[S[0]][ax])),
       mx=[0,1].map(ax=>S.reduce((r,j)=>max(r,P[j][ax]),P[S[0]][ax]));
 const spans=mx.map((x,j)=>x-mn[j]),old=[2n*B.A,2n*B.B],lower=[B.Q[0][0],B.Q[1][0]];
 for(let ax=0;ax<2;ax++)ck(spans[ax]>0n&&spans[ax]<=old[ax],"canonical axis contraction");
 const al=spans.map((v,j)=>f(v,old[j])),be=mn.map((v,j)=>f(v-lower[j],old[j]));
 for(const j of T){
  R.canonicalMarkRetentions++;
  for(let ax=0;ax<2;ax++){
   const oldX=f(P[j][ax]-lower[ax],old[ax]),X=f(P[j][ax]-mn[ax],spans[ax]);
   ck(eql(oldX,add(mul(al[ax],X),be[ax]))&&le(al[ax],one),"exact common affine normalization transfer");
   R.canonicalProjectionMaps++;
   // A real fine grid, no floating point rounding. Small control exponent.
   const Z=1n<<672n,q=f(X[0]*Z/X[1],Z),e=abf(sub(X,q));
   ck(le(e,f(1n,Z))&&lt(e,f(1n,1n<<640n)),"actual fine center grid error");R.exactColorRoundingChecks++;
  }
 }
 // Normalization cannot reduce pair area below old normalized area:
 // actual inverse map has positive determinant <=1. The old three-circle
 // determinant floor hence remains valid, and fine rounding is much smaller.
 ck(le(mul(al[0],al[1]),one),"strip transfer via true contraction");
 R.groupControls.push({row:i,boxAspectPower:B.bits,retained:T.length,stock:S.length,pieces:pieces.length});
}
R.smallestAnisotropyBits=256;R.largestAnisotropyBits=8192;

// True Euclidean ball construction via normalized exact scores
// f_i(x,y,z)=z+s_i y-lambda_i (x²+y²+z²)+e_i.
// These are actual balls with c_z=1/(2 lambda), c_y=s*c_z,
// R²=||c||²+e/lambda.
function score(row,p){return add(sub(add(p[2],mul(row.s,p[1])),mul(row.l,sum(p.map(sq)))),row.e)}
function raw(row,p){return div(score(row,p),row.l)}
function sphereSigns(rows,ps,expected,counter){
 for(let i=0;i<rows.length;i++)for(let j=0;j<ps.length;j++){
  const h=score(rows[i],ps[j])[0]>0n;
  ck(h===expected(i,j),"strict physical normalized sphere signs");R[counter]++;
 }
}
const D=1n<<100n,D2=D*D,rows=[];
for(let i=0;i<3;i++)rows.push({l:f(D+BigInt(3-i),D2),e:f([5n,4n,1n][i],8n*D2),s:f(BigInt(i-1),2n)});
const points=[[z,z,z]],rho=f(1n,4n),tau=f(1n,100n);
for(let i=0;i<3;i++){
 const x=f(BigInt(i+1),4n),v=sq(x),y=f(BigInt(i+1),D**3n),
       L=rows.map(A=>sub(mul(A.l,v),A.e));
 let oth=null;for(let j=0;j<3;j++)if(j!==i&&(oth===null||lt(L[j],oth)))oth=L[j];
 ck(lt(L[i],oth),"exact intended curvature lower envelope");
 const zz=div(add(L[i],oth),f(2n));
 points.push([x,y,zz],[f(-x[0],x[1]),y,zz]);
}
sphereSigns(rows,points,(i,j)=>j===0||j===2*i+1||j===2*i+2,"curvatureActualSigns");
R.curvaturePhysicalRows=rows.length;R.curvatureActualLabels=points.length;
for(let i=0;i<rows.length;i++){
 const A=rows[i],p=points[0],q=points[2*i+1],r=points[2*i+2],
  w=abf(q[1]),g=raw(A,p),V=div(add(sum(q.map(sq)),sum(r.map(sq))),f(2n)),
  h=div(add(q[2],r[2]),f(2n)),u=div(add(q[1],r[1]),f(2n));
 ck(lt(z,g)&&le(g,mul(tau,sq(rho))),"true raw shallow power");
 ck(le(w,div(mul(mul(tau,A.l),sq(rho)),f(16n))),"true very thin strip width");
 ck(eql(add(q[0],r[0]),z)&&le(sq(rho),V),"exclusive actual horizontal brackets");
 R.curvaturePrerequisites++;R.exclusiveBarycenters++;
 for(let j=0;j<rows.length;j++)if(j!==i){
  const B=rows[j],gj=raw(B,p),
   weightedOwn=div(add(score(A,q),score(A,r)),f(2n)),
   weightedOther=div(add(score(B,q),score(B,r)),f(2n));
  ck(lt(z,weightedOwn)&&le(weightedOther,z),"actual own and cross combination signs");
  const formula=row=>add(sub(add(h,mul(row.s,u)),mul(row.l,V)),row.e);
  ck(eql(weightedOwn,formula(A))&&eql(weightedOther,formula(B)),"actual power identity about p");
  R.rawPowerIdentityChecks+=2;
  const lhs=sub(mul(A.l,sub(V,g)),mul(B.l,sub(V,gj))),rhs=mul(sub(A.s,B.s),u);
  ck(lt(lhs,rhs)&&le(rhs,mul(f(8n),w)),"exact curvature inequality with genuine y residual");
  ck(lt(mul(sub(one,mul(f(2n),tau)),A.l),B.l),"true relative curvature comparison");
  R.curvatureComparisonChecks++;
 }
}
// Actual counterexample to removing width requirement. Both rows have tiny
// true raw p power, robust x brackets, same center side, but strip widths
// are not small relative to very unequal curvature.
const A=[{l:f(1n,1n<<10n),e:f(1n,1n<<30n),s:f(1n,2n)},
         {l:f(1n,1n<<1024n),e:f(1n,1n<<1044n),s:f(-1n,2n)}],
      xx=f(1n,2n),yy=f(1n,512n),counter=[[z,z,z],[xx,yy,z],[f(-1n,2n),yy,z],
       [xx,f(-1n,512n),z],[f(-1n,2n),f(-1n,512n),z]];
sphereSigns(A,counter,(i,j)=>j===0||j===2*i+1||j===2*i+2,"actualCurvatureCounterexampleSigns");
for(const row of A){ck(le(raw(row,counter[0]),mul(tau,sq(rho))),"counterexample true shallow p");}
ck(!le(yy,div(mul(mul(tau,A[1].l),sq(rho)),f(16n))),"counterexample violates strip width");
R.counterexampleRatioBits=div(A[0].l,A[1].l)[0].toString(2).length;
console.log(JSON.stringify(R,null,2));
