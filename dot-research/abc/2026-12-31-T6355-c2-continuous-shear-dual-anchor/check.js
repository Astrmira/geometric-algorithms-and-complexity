// Exact real-ball controls for continuously varying shear / dual anchors.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n);
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
 mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),
 sq=a=>mul(a,a),absf=a=>[abs(a[0]),a[1]],
 cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,
 le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,eq=(a,b)=>cmp(a,b)===0,
 minf=(a,b)=>le(a,b)?a:b,maxf=(a,b)=>le(a,b)?b:a;
const R={compatibleBanks:0,incompatibleBanks:0,actualRows:0,actualLabels:0,actualBallSigns:0,
 sharedLabelChecks:0,actualPairCodegreeCertificates:0,stripMembershipChecks:0,
 slopeCompatibilityChecks:0,anchorIdentityChecks:0,anchorBoxChecks:0,dualCanonicalBoxes:0,
 dualCanonicalPieces:0,retainedActualMarks:0,commonProjectionBoundChecks:0,
 exactAffineRecoveryChecks:0,constantOperatorCoefficientChecks:0,
 oldProjectionStripCertificates:0,actualIncompatibleFailures:0,controls:[]};
const q=[],n=16,Q=4n*BigInt(n);let qmax=1n;
for(let j=1;j<=n;j++){
 let t=BigInt(j),d=Q*Q+t*t,a=Q*Q-t*t,b=2n*Q*t;
 ck(a*a+b*b===d*d,"rational unit circle point");qmax=qmax>d?qmax:d;
 for(const [x,y]of [[a,b],[-b,a],[-a,-b],[b,-a]])q.push([f(x,d),f(y,d)]);
}
const delta=f(1n,1n<<100n),horizontalRadius=f(1n,64n);
// For each row the old projection is an ellipse with horizontal radius 1/64
// and vertical radius 1. Any three of its circle-derived points have nonzero
// determinant >= 1/(64 qmax^3); line strip determinant <= 16 delta.
// The extra true shared origin can contribute at most one center, so <=3.
ck(lt(mul(f(16n),delta),f(1n,64n*qmax**3n)),"old continuous-shear line strip certificate");
R.oldProjectionStripCertificates++;
const key=A=>A.slice().sort((x,y)=>x-y).join(",");
function dualDecompose(P,box,b){
 let len=1;while(len<P.length)len*=b;
 let groups=[P.map((_,i)=>i)];
 for(let ax=0;ax<2;ax++){
  let out=[];
  for(const G of groups){
   const A=G.slice().sort((i,j)=>cmp(P[i][ax],P[j][ax])||i-j),
      lo=A.findIndex(i=>le(box[ax][0],P[i][ax])&&le(P[i][ax],box[ax][1]));
   if(lo<0)continue;
   let hi=lo+1;while(hi<A.length&&le(P[A[hi]][ax],box[ax][1]))hi++;
   function rec(s,t){
    if(t<=lo||s>=hi||s>=A.length)return;
    if(lo<=s&&t<=hi){out.push(A.slice(s,t));return}
    if(t-s===1){out.push(A.slice(s,t));return}
    let w=(t-s)/b,left=-1,right=-1,partial=[];
    for(let u=0;u<b;u++){
     const l=s+u*w,r=l+w;if(r<=lo||l>=hi||l>=A.length)continue;
     if(lo<=l&&r<=hi){if(left<0)left=l;right=r}else partial.push([l,r]);
    }
    if(left>=0)out.push(A.slice(left,right));
    for(const [l,r]of partial)rec(l,r);
   }
   rec(0,len);
  }
  groups=out;
 }
 const actual=P.map((_,i)=>i).filter(i=>box.every(([a,b],ax)=>le(a,P[i][ax])&&le(P[i][ax],b)));
 ck(key(groups.flat())===key(actual)&&new Set(groups.flat()).size===actual.length,"actual anchor box rank decomposition");
 R.dualCanonicalBoxes++;R.dualCanonicalPieces+=groups.length;return groups;
}
function bank(compatible){
 const M=4,ms=compatible?Array.from({length:M},(_,i)=>add(f(1n,13n),f(BigInt(i),1n<<2048n))):
  [z,f(1n,2n),f(-1n,2n),o],
 ws=compatible?[2040,1024,512,20].map(k=>f(1n,1n<<BigInt(k))):Array(M).fill(f(1n,1n<<2040n)),
 cx=[f(1n,8n),f(1n,4n),f(1n,2n),f(3n,4n)], rows=[],P=[{x:z,y:z,zz:z,r2:z,owner:-1}],marks=[];
 let minV=[],maxV=[];
 for(let i=0;i<M;i++){
  const ids=[0];
  for(const [qx,qy]of q){
   const x=add(cx[i],mul(horizontalRadius,qx)),y=add(mul(ms[i],x),mul(ws[i],qy)),r2=add(sq(x),sq(y));
   ck(le(z,x)&&le(x,o)&&le(absf(y),o),"actual common normalized cube");
   ck(le(absf(sub(y,mul(ms[i],x))),ws[i]),"actual rotating strip membership");R.stripMembershipChecks++;
   ids.push(P.length);P.push({x,y,zz:z,r2,owner:i});
   minV[i]=minV[i]===undefined?r2:minf(minV[i],r2);
   maxV[i]=maxV[i]===undefined?r2:maxf(maxV[i],r2);
  }
  marks.push(ids);
 }
 for(let i=0;i<M-1;i++)ck(lt(maxV[i],minV[i+1]),"disjoint physical projected radial bands");
 const a=f(1n,1n<<160n),lambda=Array.from({length:M},(_,i)=>mul(f(BigInt(M-i)),a)),e=Array(M).fill(a);
 for(let i=M-2;i>=0;i--)e[i]=add(e[i+1],mul(a,div(add(maxV[i],minV[i+1]),f(2n))));
 for(const p of P)if(p.owner>=0){
  const L=lambda.map((v,i)=>sub(mul(v,p.r2),e[i])),i=p.owner;
  let other=null;for(let j=0;j<M;j++)if(j!==i)other=other===null?L[j]:minf(other,L[j]);
  ck(lt(L[i],other),"true projected radial lower-envelope order");
  p.zz=div(add(L[i],other),f(2n));
  ck(le(absf(p.zz),o),"actual cube z");
 }
 for(let i=0;i<M;i++)for(const p of P){
  // Actual ball center z=1/(2 lambda_i), R²=c_z²+e_i/lambda_i.
  const [zn,zd]=p.zz,[rn,rd]=p.r2,[ln,ld]=lambda[i],[en,ed]=e[i];
  const score=zn*zd*rd*ld*ed + en*zd*zd*rd*ld - ln*ed*(rn*zd*zd+zn*zn*rd);
  ck((score>0n)===(p.owner===i||p.owner<0),"actual strict ball trace");
  R.actualBallSigns++;
 }
 R.actualRows+=M;R.actualLabels+=P.length;R.actualPairCodegreeCertificates++;
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  ck(marks[i].filter(k=>marks[j].includes(k)).length===1,"one actual shared p and all others private");R.sharedLabelChecks++;
 }


 const slopeSpan=sub(ms.reduce(maxf),ms.reduce(minf));
 if(!compatible){
  R.incompatibleBanks++;
  for(let i=0;i<M;i++)if(!le(slopeSpan,ws[i]))R.actualIncompatibleFailures++;
  ck(R.actualIncompatibleFailures>=M,"real ball bank fails compatibility");return;
 }
 R.compatibleBanks++;
 for(let i=0;i<M;i++){ck(le(slopeSpan,ws[i]),"true all shared-mark slope span compatible with row width");R.slopeCompatibilityChecks++}
 // One common physical box here, so T may be the entire actual stock. Its
 // x-range is [0,Xmax] and row-specific L_i=1.
 const Xmax=P.map(p=>p.x).reduce(maxf),mprime=ms.map(m=>mul(m,Xmax)),xprime=P.map(p=>div(p.x,Xmax));
 const anchor=P.map((p,j)=>{const i=p.owner<0?0:p.owner,mu=mprime[i],nu=sub(p.y,mul(mu,xprime[j]));
  ck(eq(p.y,add(mul(mu,xprime[j]),nu)),"true per-label line-anchor identity");R.anchorIdentityChecks++;
  return [mu,nu]});
 for(let i=0;i<M;i++){
  const mi=mprime[i],w=ws[i],
   box=[[sub(mi,w),add(mi,w)],[mul(f(-2n),w),mul(f(2n),w)]],set=new Set(marks[i]);
  for(const j of marks[i]){ck(box.every(([a,b],ax)=>le(a,anchor[j][ax])&&le(anchor[j][ax],b)),"actual anchor inside row dual box");R.anchorBoxChecks++}
  const parts=dualDecompose(anchor,box,4),chosen=parts.map(U=>({U,T:U.filter(j=>set.has(j))})).sort((a,b)=>b.T.length-a.T.length)[0],
   U=chosen.U,T=chosen.T;
  ck(T.length>3,"actual retained marks disperse after first stock choice");
  const mn=[0,1].map(ax=>U.map(j=>anchor[j][ax]).reduce(minf)),mx=[0,1].map(ax=>U.map(j=>anchor[j][ax]).reduce(maxf)),
   mid=mn.map((a,ax)=>div(add(a,mx[ax]),f(2n))),W=maxf(sub(mx[0],mn[0]),sub(mx[1],mn[1]));
  ck(lt(z,W)&&le(W,mul(f(4n),w)),"positive fixed anchor span and actual width cap");
  const [mbar,bbar]=mid,coef=[Xmax,div(mul(f(4n),W),w),div(sub(mbar,mi),w),div(bbar,w)];
  ck(le(absf(coef[0]),o)&&le(absf(coef[1]),f(16n))&&le(absf(coef[2]),o)&&le(absf(coef[3]),f(2n)),"bounded affine recovery coefficients independent width");
  R.constantOperatorCoefficientChecks++;
  for(const j of U){
   const p=P[j],X1=xprime[j],X2=div(sub(sub(p.y,mul(mbar,X1)),bbar),mul(f(4n),W));
   ck(le(z,X1)&&le(X1,o)&&le(absf(X2),f(1n,4n)),"actual bounded common group projection");
   R.commonProjectionBoundChecks++;
   if(set.has(j)){
    const oldY=div(sub(p.y,mul(ms[i],p.x)),w);
    ck(eq(p.x,mul(coef[0],X1))&&eq(oldY,add(add(mul(coef[1],X2),mul(coef[2],X1)),coef[3])),"exact old normalized projection recovered by true affine map");
    R.exactAffineRecoveryChecks++;R.retainedActualMarks++;
   }
  }
  R.controls.push({row:i,widthDenBits:w[1].toString(2).length,actualRetained:T.length,canonicalStock:U.length,canonicalPieces:parts.length});
 }
}
bank(true);bank(false);
console.log(JSON.stringify(R,null,2));
