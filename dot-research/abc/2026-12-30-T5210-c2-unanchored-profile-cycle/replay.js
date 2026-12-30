
'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const ratio=(n,d)=>{assert(d>0n);return [n,d]},cmp=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t<0n?-1:t>0n?1:0},times=(a,k)=>[a[0]*k,a[1]],over=(a,k)=>[a[0],a[1]*k];
const axis=(v)=>[v[1]*v[1],v[0]*v[1],0n,0n,v[0]*v[0]];
const coord=(p,j)=>ratio(p[j],p[0]);
const swap=p=>[p[4],p[1],p[2],p[3],p[0]];
const ptrans=(p,A,B)=>{let[h,x,y,z,q]=p,K=B*B;return [K*h,K*x,K*y+A*B*h,K*z,K*q+2n*A*B*y+A*A*h]};
const wtrans=(w,A,B)=>{let[d,x,y,z,q]=w,K=B*B;return[K*d-A*B*y+A*A*q,K*x,K*y-2n*A*B*q,K*z,K*q]};
const same=(a,b,j)=>a[j]*b[j]>0n&&a.every((x,i)=>x*b[j]===b[i]*a[j]);
const isball=w=>w[0]>0n&&w[4]>0n&&w[1]*w[1]+w[2]*w[2]+w[3]*w[3]>4n*w[0]*w[4];
const onLift=p=>p[0]>0n&&p[0]*p[4]===p[1]*p[1]+p[2]*p[2]+p[3]*p[3];
function ceilDyadic(v){assert(v[0]>0n);let e=v[0].toString(2).length-v[1].toString(2).length;
  let make=e=>e>=0?[2n**BigInt(e),1n]:[1n,2n**BigInt(-e)],r=make(e);
  while(cmp(r,v)<0)r=make(++e);
  while(cmp(make(e-1),v)>=0)r=make(--e);
  assert(cmp(r,v)>=0&&cmp(r,times(v,2n))<0);return r;
}
const prime=1000000007n,mod=x=>((x%prime)+prime)%prime;
function invmod(a){let e=prime-2n,b=mod(a),s=1n;while(e){if(e&1n)s=mod(s*b);b=mod(b*b);e>>=1n;}return s}
function rank5(P){let A=P.slice(0,5).map(p=>p.map(mod)),r=0;for(let j=0;j<5;j++){let i=r;while(i<5&&!A[i][j])i++;if(i===5)continue;[A[i],A[r]]=[A[r],A[i]];let ai=invmod(A[r][j]);for(let k=r+1;k<5;k++){let c=mod(A[k][j]*ai);for(let l=j;l<5;l++)A[k][l]=mod(A[k][l]-c*A[r][l]);}r++}return r===5}
let total={banks:[],reverse_levels:0,exact_lift_identities:0,actual_sphere_signs:0,real_reference_hits:0,origin_miss_checks:0,exact_projective_recoveries:0,exact_score_recoveries:0,rank5_modular_checks:0,constant_band_checks:0,quadratic_profile_checks:0,radial_gap_checks:0,transverse_gap_checks:0,sector_checks:0};
function test(depth,n,lg){
 let G=2n**BigInt(lg),E=lg*5*(depth+n)*(depth+n),den=100n*2n**BigInt(E),P=[];
 for(let i=0;i<n;i++){
  let t=2n**BigInt(lg*(3*i+1)),x=t*den,y=10n*BigInt(10+i%3),z=BigInt((i*i+3*i+1)%11);
  P.push([den*den,x*den,y*den,z*den,x*x+y*y+z*z]);
 }
 assert(rank5(P),"initial full rank failed");total.rank5_modular_checks++;
 const aminD=2n**BigInt(lg*20*(depth+n)),amax=2n**BigInt(lg*(20*(depth+n)+3*n)),w0=[amax,-(1n+amax*aminD),0n,0n,aminD];
 let w=w0,levels=[];
 function check(P,w){
  assert(isball(w));total.origin_miss_checks++;
  let Y=P.map(p=>coord(p,2)).sort(cmp),T=P.map(p=>coord(p,1)).sort(cmp);
  assert(cmp(Y.at(-1),times(Y[0],2n))<=0);
  for(let p of P){
   assert(onLift(p));total.exact_lift_identities++;
   assert(dot(w,p)<0n,"not a real hit");total.actual_sphere_signs++;
   assert(p[1]>0n&&p[2]>0n&&100n*p[2]<p[1]&&abs(p[3])<=p[2]);total.sector_checks++;
  }
  for(let i=1;i<T.length;i++){assert(cmp(T[i],times(T[i-1],G))>=0);total.radial_gap_checks++}
  return {minY:Y[0],maxY:Y.at(-1),minT:T[0],maxT:T.at(-1)};
 }
 for(let j=0;j<depth;j++){
  let cur=check(P,w),Q=P.map(swap),Ymax=Q.map(p=>coord(p,2)).sort(cmp).at(-1),s=ceilDyadic(times(Ymax,10n)),A=s[0],B=s[1];
  let tau=times(cur.maxT,G**3n),refNext=axis(tau);
  if(dot(w,refNext)>=0n){tau=over(cur.minT,G**3n);refNext=axis(tau)}
  assert(dot(w,refNext)<0n,"reference actual miss");
  let R0=Q.map(p=>ptrans(p,A,B)),r=ptrans(swap(refNext),A,B),wPrev=wtrans(swap(w),A,B);
  assert(isball(wPrev));total.origin_miss_checks++;assert(onLift(r)&&dot(wPrev,r)<0n);total.real_reference_hits++;
  for(let i=0;i<R0.length;i++){
   let p=R0[i],q=swap(ptrans(p,-A,B));
   assert(same(q,P[i],0),"exact lift recovery");total.exact_projective_recoveries++;
   assert(dot(wPrev,p)<0n);total.actual_sphere_signs++;
   let Y=coord(p,2);
   assert(cmp(Y,s)>=0&&cmp(times(Y,10n),times(s,11n))<=0);total.constant_band_checks++;
   let res=(p[2]*B-A*p[0]),v=ratio(res*p[0],B*p[1]*p[1]);
   assert(cmp(v,cur.minY)>=0&&cmp(v,times(cur.maxY,2n))<=0);total.quadratic_profile_checks++;
  }
  let trans=R0.map(p=>ratio((p[2]*B-A*p[0])**2n+(p[3]*B)**2n,(B*p[0])**2n)).sort(cmp);
  for(let i=1;i<trans.length;i++){assert(cmp(trans[i],times(trans[i-1],G*G))>=0);total.transverse_gap_checks++}
  let wBack=swap(wtrans(wPrev,-A,B));assert(same(wBack,w,4));total.exact_score_recoveries++;
  let R=R0.concat([r]);check(R,wPrev);
  assert(rank5(R));total.rank5_modular_checks++;
  let T=R.map(p=>coord(p,1)).sort(cmp);
  levels.push({level:j+1,labels:R.length,referenceAt:cmp(coord(r,1),T[0])===0?"inner":"outer",shiftNumBits:A.toString(2).length,shiftDenBits:B.toString(2).length,rank:5,projectiveBits:Math.max(...R.map(p=>p[0].toString(2).length))});
  total.reverse_levels++;P=R;w=wPrev;
 }
 total.banks.push({depth,baseLabels:n,radialGapAtLeast:lg,finalLabels:P.length,levels});
}
for(let d of [2,5,9])test(d,6,7);
console.log(JSON.stringify(total,null,2));
