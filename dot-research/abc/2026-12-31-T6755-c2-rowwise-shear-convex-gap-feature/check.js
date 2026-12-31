"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r}return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0},sq=a=>mul(a,a);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=xs=>xs.reduce(add,zero), dot=(a,b)=>sum(a.map((x,j)=>mul(x,b[j]))), norm=a=>dot(a,a), scale=(a,b)=>a.map(x=>mul(x,b)), plus=(a,b)=>a.map((x,j)=>add(x,b[j])), minus=(a,b)=>plus(a,scale(b,q(-1)));
const assert=(s,msg)=>{if(!s)throw Error(msg)};
const score=(r,p)=>sub(sub(sub(sub(p[2],mul(r.alpha,p[0])),mul(r.beta,p[1])),mul(r.kappa,norm(p))),r.tau);
const ke=(r,t)=>add(r.kappa,mul(r.beta,t));
const repr=a=>a[0].toString()+"/"+a[1].toString(), label=p=>p.map(repr).join(",");
function center(r){return [div(neg(r.alpha),mul(two,r.kappa)),div(neg(r.beta),mul(two,r.kappa)),div(one,mul(two,r.kappa))]}
function checkPhysical(r,p){const c=center(r),R2=sub(norm(c),div(r.tau,r.kappa)),v=sub(R2,norm(minus(p,c)));assert(cmp(R2,zero)>0,"physical radius");assert(cmp(mul(v,r.kappa),score(r,p))===0,"actual ball power")}
const point=(t,s,L)=>{const Q=div(one,sum([sq(L),sq(t),sq(s)]));return {Q,plus:[mul(L,Q),mul(t,Q),mul(s,Q)],minus:[neg(mul(L,Q)),mul(t,Q),mul(s,Q)]}};
const result={switchBanks:[],powerChecks:0,physicalChecks:0,pairCodegreeChecks:0,barycenterChecks:0,varianceChecks:0,gapChecks:0,sandwichChecks:0,featureChecks:0,positiveGapCases:[]};
for(const M of [2,3,4,5,8,13,21,32,64]){
 const d=q(1,64*(M-1)),rows=[],stock=[[zero,zero,zero]],own=[];
 for(let i=0;i<M;i++){
  const ti=add(q(-1,128),mul(q(i),d)),r={alpha:zero,beta:mul(q(-2),ti),kappa:add(q(1,64),sq(ti)),tau:zero,ti,a:sub(ti,div(d,q(8))),b:add(ti,div(d,q(8)))};
  const ends=[];
  for(const t of [r.a,r.b]){const ss=add(ke(r,t),div(sq(d),four)),v=point(t,ss,four);assert(cmp(norm(v.plus),v.Q)===0&&cmp(norm(v.minus),v.Q)===0,"exact norm");ends.push(v);for(const p of [v.plus,v.minus]){own.push(i);stock.push(p)}}
  r.ends=ends;rows.push(r)
 }
 const d2=sq(d),delta=div(mul(rows.flatMap(r=>r.ends.map(v=>v.Q)).reduce(min),d2),q(16));
 for(const r of rows)r.tau=neg(delta);
 assert(new Set(stock.map(label)).size===stock.length,"distinct stock");
 const hits=[];
 for(let i=0;i<M;i++){
  const r=rows[i],hh=[];
  for(let k=0;k<stock.length;k++){
   const p=stock[k],v=score(r,p),expected=k===0||own[k-1]===i;
   assert(cmp(v,zero)===(expected?1:-1),"strict actual hit/miss");result.powerChecks++;checkPhysical(r,p);result.physicalChecks++;
   if(expected)hh.push(k)
  } hits.push(hh);
  for(let j=0;j<M;j++)if(j!==i)for(const t of [r.a,r.ti,r.b]){
   assert(cmp(sub(ke(rows[j],t),ke(r,t)),mul(q(3,4),d2))>=0,"line gap");result.gapChecks++;
  }
  // Sixteen exact interior ratios. Weights are solved from the true Q values.
  for(let s=0;s<=16;s++){
   const u=q(s,16),t=add(r.a,mul(u,sub(r.b,r.a))),A=r.ends[0].Q,B=r.ends[1].Q,
    w=div(mul(sub(r.b,t),B),add(mul(sub(r.b,t),B),mul(sub(t,r.a),A))),
    mean=plus(scale(r.ends[0].plus,div(w,two)),scale(r.ends[0].minus,div(w,two))),
    mu=plus(mean,plus(scale(r.ends[1].plus,div(sub(one,w),two)),scale(r.ends[1].minus,div(sub(one,w),two)))),
    Qbar=add(mul(w,A),mul(sub(one,w),B));
   assert(cmp(mu[0],zero)===0&&cmp(sub(mu[1],mul(t,Qbar)),zero)===0,"exact shear barycenter");
   assert(cmp(Qbar,q(1,17))>0,"variance");result.barycenterChecks++;result.varianceChecks++;
  }
 }
 const pairs=new Map();
 for(const hh of hits)for(let i=0;i<hh.length;i++)for(let j=i+1;j<hh.length;j++){
  const k=hh[i]+":"+hh[j],n=(pairs.get(k)||0)+1;pairs.set(k,n);assert(n<=1,"codegree");result.pairCodegreeChecks++;
 }
 const palette=[q(-1,32),zero,q(1,32)];
 let residual=0;
 for(let i=0;i<M;i++){
  const r=rows[i],a=palette.findLast(t=>cmp(t,r.a)<0),b=palette.find(t=>cmp(t,r.b)>0);
  if(!a||!b||palette.some(t=>cmp(t,r.a)>=0&&cmp(t,r.b)<=0))continue;
  const ja=rows.reduce((j,x,k)=>cmp(ke(x,a),ke(rows[j],a))<0?k:j,0),
   jb=rows.reduce((j,x,k)=>cmp(ke(x,b),ke(rows[j],b))<0?k:j,0),
   ga=sub(ke(r,a),ke(rows[ja],a)),gb=sub(ke(r,b),ke(rows[jb],b));
  if(cmp(ga,zero)<=0||cmp(gb,zero)<=0)continue;
  residual++;
  assert(cmp(rows[ja].beta,r.beta)>0&&cmp(r.beta,rows[jb].beta)>0,"sandwich beta ordering");
  const cross=div(sub(rows[jb].kappa,rows[ja].kappa),sub(rows[ja].beta,rows[jb].beta));
  assert(cmp(cross,a)>=0&&cmp(cross,b)<=0,"competitor cross interval");
  result.sandwichChecks++;
 }
 result.switchBanks.push({M,N:stock.length,sharedMark:1,maxCodegree:1,paletteResidualRows:residual})
}
// Positive actual effective-curvature gap, comparison shear not equal common feature shear.
for(const ti of [q(-1,128),q(-1,256),q(1,256),q(1,128)])for(const kappa of [q(1,32),q(1,16),q(1,8)]){
 const i={alpha:q(1,16),beta:cmp(ti,zero)>0?one:q(-1),kappa,tau:zero},j={alpha:i.alpha,beta:zero,kappa:q(1,64),tau:zero},
   gap=sub(ke(i,ti),ke(j,ti)),deltaK=sub(i.kappa,j.kappa),s=sub(ke(j,ti),q(1,65536)),v=point(ti,s,four);
 // common alpha cancels in mean, but choose alpha zero for strict own exclusive endpoints.
 i.alpha=j.alpha=zero;
 i.tau=neg(mul(q(2),mul(v.Q,add(gap,q(1,65536)))));j.tau=neg(mul(v.Q,q(1,131072)));
 const p=[zero,zero,zero];
 assert(cmp(score(i,p),zero)>0&&cmp(score(j,p),zero)>0,"shared strict");
 for(const x of [v.plus,v.minus]){assert(cmp(score(i,x),zero)>0&&cmp(score(j,x),zero)<0,"positive gap exclusive");checkPhysical(i,x);checkPhysical(j,x);result.physicalChecks+=2}
 assert(cmp(sub(v.plus[1],mul(ti,v.Q)),zero)===0&&cmp(v.Q,q(1,17))>0,"positive gap bracket");
 assert(cmp(score(i,p),mul(q(1,34),gap))>0&&cmp(deltaK,gap)<=0,"margin and palette");
 // Exact common recentered feature with t0=0, \bar kappa from the competing row.
 const T=[zero,zero,j.kappa],rbox2=q(1,4096);
 for(const u0 of [[zero,zero,zero],[q(1,512),q(-1,512),q(1,512)]]){
  const Dc=sub(one,mul(two,dot(T,u0))),a=[neg(i.alpha),neg(i.beta),one];
  const affineW=W=>sub(add(score(i,u0),dot(minus(a,scale(u0,mul(two,i.kappa))),W)),div(mul(deltaK,rbox2),Dc));
  for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)for(let dz=-2;dz<=2;dz++){
   const vrel=[q(dx,512),q(dy,512),q(dz,512)],u=plus(u0,vrel),Q=norm(vrel);
   assert(cmp(Q,rbox2)<=0,"test inside subbox");
   const W=minus(vrel,scale(T,div(Q,Dc))),H=add(score(i,u),div(mul(deltaK,sub(Q,rbox2)),Dc));
   assert(cmp(H,affineW(W))===0,"exact common-feature identity");assert(cmp(H,score(i,u))<=0,"no false hits");if(label(u)===label(p))assert(cmp(H,zero)>0,"preserve positive-gap mark");result.featureChecks++;
  }
 }
 result.positiveGapCases.push({actualShear:repr(ti),featureShear:"0/1",gap:repr(gap),rawGap:repr(deltaK),variance:repr(v.Q)})
}
console.log(JSON.stringify(result,null,2));