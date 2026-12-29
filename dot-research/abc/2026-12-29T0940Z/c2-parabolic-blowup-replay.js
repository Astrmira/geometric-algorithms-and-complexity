"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));

function assert(ok,msg){if(!ok)throw new Error(msg)}
const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,pow2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function weighted(a,p){return sum(a.map((x,i)=>mul(x,p[i])))}
function symStock(T,Y,Z){let X=[],p=[];for(let t of [neg(T),zero,T])for(let y of [neg(Y),Y])for(let z of [neg(Z),Z]){X.push([t,y,z]);p.push(t[0]?Q(1,16):Q(1,8));}assert(cmp(sum(p),one)===0n,'weights');return {X,p}}
function monom([T,Y,Z],s){let t=mul(s,T),y=mul(sq(s),Y),z=mul(sq(s),Z),L=sum([sq(t),sq(y),sq(z)]),W=[L,y,z],D=sq(add(one,L));let v=[one,t,...W,...W.map(w=>mul(t,w))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)v.push(mul(W[i],W[j]));return {v:v.map(w=>div(w,D)),L,sphere:[...([t,y,z].map(w=>div(mul(Q(2),w),add(one,L)))),div(sub(one,L),add(one,L))]}}
function affineBase(A,x){return dot(A,[one,x[0],sq(x[0]),x[1],x[2]])}
function queryBank(X){let arr=[];for(let seed=0;seed<2000&&arr.length<48;seed++){let a=Q((seed*17)%37-18,8),b=Q((seed*3)%9-4,2),c=Q(1+(seed%3),2),d=Q((seed*11)%15-7,3),e=Q((seed*13)%17-8,4),A=[a,b,c,d,e],scores=X.map(x=>affineBase(A,x));if(scores.some(y=>!y[0])||!scores.some(y=>y[0]<0n)||!scores.some(y=>y[0]>0n))continue;
let key=A.map(fmt).join(',');if(arr.some(x=>x.key===key))continue;arr.push({A,scores,key})}assert(arr.length>=20,"query stock");return arr}
let results=[],checks={rade:0,vertex:0,sign:0,affineScore:0,margin:0,quad:0,pairedProjection:0,pairedSigns:0};
for(let [Ts,Ys,Zs] of [[Q(1),Q(1),Q(1)],[Q(2),Q(1,3),Q(3,2)],[Q(3,4),Q(1,5),Q(1,7)]]){
 let {X,p}=symStock(Ts,Ys,Zs),a0=[div(sq(Ts),Q(2)),Ys,Zs],invSq=a0.map(a=>div(one,sq(a))),best=[0,1],K=add(invSq[0],invSq[1]);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(lt(K,add(invSq[i],invSq[j]))){K=add(invSq[i],invSq[j]);best=[i,j]}
 let psi2=div(one,K),c=a0.map((a,i)=>best.includes(i)?div(one,a):zero);
 let a=neg(mul(c[0],a0[0])),b=zero,A=[a,b,...c],rawMean=weighted(X.map(x=>abs(affineBase(A,x))),p);assert(cmp(rawMean,one)===0n,'symmetric optimal witness');assert(cmp(lsq(c),K)===0n,'candidate norm');
 for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)for(let w=-4;w<=4;w++){
  if(!u&&!v&&!w)continue;let coeff=[Q(u,3),Q(v,3),Q(w,3)],B=[neg(mul(coeff[0],a0[0])),zero,...coeff],amp=coeff.map((z,i)=>abs(mul(z,a0[i]))),mean=weighted(X.map(x=>abs(affineBase(B,x))),p),pred=max(amp.reduce(max),div(sum(amp),Q(2)));
  assert(cmp(mean,pred)===0n,'Rademacher formula');assert(cmp(sq(mean),mul(psi2,lsq(coeff)))>=0n,'optimal constant lower');checks.rade++;
 }
 for(let m=0;m<8;m++)if(m!==7){let v=Array.from({length:3},(_,i)=>Q((m>>i)&1));assert(le(sum(v),Q(2)),'vertex');assert(le(dot(v,invSq),K),'polytope max at vertices');checks.vertex++}
 let queries=queryBank(X),limMargin2=null;for(let {A,scores} of queries){let norm2=div(lsq(A.slice(2)),Q(4));for(let score of scores){let v=div(sq(score),norm2);limMargin2=limMargin2===null?v:min(limMargin2,v)}}
 let scales=[];
 for(let n of [5,8,11,14,17]){
  let s=pow2(-n),s2=sq(s),G=X.map(x=>monom(x,s)),Qyz=add(sq(Ys),sq(Zs)),rowA=sub(mul(s2,a),mul(mul(c[0],sq(s2)),Qyz)),low=[rowA,zero,...c],coefNorm=lsq(low),F=G.map(g=>dot(low,g.v.slice(0,5))),Fmean=weighted(F.map(abs),p),highMean=weighted(G.map(g=>sum(g.v.slice(5).map(abs))),p),cand2=div(sq(div(Fmean,s2)),coefNorm);
  // Numerator cancels the common fourth-order transverse norm exactly.
  for(let i=0;i<X.length;i++){assert(cmp(mul(F[i],sq(add(one,G[i].L))),mul(s2,affineBase(A,X[i])))===0n,'candidate row numerator');checks.quad++}
  let Lmax=G.map(g=>g.L).reduce(max),den=sq(add(one,Lmax)),KK=sum([one,sq(Ts),Ys,Zs]),boundA=add(mul(Q(2),mul(den,mul(KK,s2))),mul(sq(s2),Qyz)),boundB=div(mul(Q(4),mul(den,mul(KK,s))),Ts),lb=div(mul(psi2,max(zero,sub(one,add(sq(boundA),sq(boundB))))),sq(den));
  // If M_F>K s², the alternative lower bound K² is even larger.
  assert(le(lb,sq(KK))&&le(lb,cand2)&&le(cand2,psi2),'all-unit-low-row lower enclosure / candidate');
  let physMargin2=null,marginChecks=0;
  for(let {A,scores} of queries){let [a,b,c,d,e]=A,normal=[div(mul(s,b),Q(2)),div(d,Q(2)),div(e,Q(2)),div(sub(mul(s2,a),c),Q(2))],offset=div(add(mul(s2,a),c),Q(2)),normal2=lsq(normal);
   for(let i=0;i<X.length;i++){let score=add(offset,dot(normal,G[i].sphere)),[T,Y,Z]=X[i],numScore=sum([mul(s2,a),mul(mul(s,b),mul(s,T)),mul(c,G[i].L),mul(d,mul(s2,Y)),mul(e,mul(s2,Z))]);assert(cmp(score,div(numScore,add(one,G[i].L)))===0n,'physical affine score');checks.affineScore++;assert((score[0]>0n)===(scores[i][0]>0n)&&score[0]!==0n,'strict sign');checks.sign++;let q=div(sq(div(score,s2)),normal2);physMargin2=physMargin2===null?q:min(physMargin2,q);checks.margin++;marginChecks++}
  }
  scales.push({s:fmt(s),sqrt_lower_unit_low:Math.sqrt(num(lb)),sqrt_candidate_unit_low:Math.sqrt(num(cand2)),scaled_9_high_sum:num(div(highMean,s2)),physical_margin2_scaled:fmt(physMargin2),physical_margin_scaled:Math.sqrt(num(physMargin2)),leading_mean_to_margin_bound_low:Math.sqrt(num(div(lb,mul(Q(10),physMargin2)))),leading_mean_to_margin_bound_high:(Math.sqrt(num(cand2)/10)+num(div(highMean,s2)))/Math.sqrt(num(physMargin2)),marginChecks})
 }
 results.push({stock:[fmt(Ts),fmt(Ys),fmt(Zs)],sites:X.length,queries:queries.length,witness_coeff:c.map(fmt),psi2:fmt(psi2),lim_margin2:fmt(limMargin2),predicted_limit_ratio:Math.sqrt(num(div(psi2,mul(Q(10),limMargin2)))),scales})
}
const Γ=pow2(-12),base=pow2(-6);
function projectionControl(realRoots){
 let X=[],weights=[],rootList=realRoots?[Q(-1),Q(1)]:[Q(2)],polynomial=t=>realRoots?sub(sq(t),one):add(sq(sub(t,Q(2))),Γ);
 for(let root of rootList)for(let j=0;j<=9;j++)for(let sign of [-1,1]){
  // In real-root case residual is first order in distance; imaginary-root case it is second order.
  let off=mul(Q(sign),pow2(realRoots?j-12:j-6)),T=add(root,off),Y=Q((j*3+sign*2)%7,3),Z=Q((j*7-sign)%11,4);
  X.push([T,Y,Z]);weights.push(pow2(-3*j));
 }
 let W=sum(weights),p=weights.map(w=>div(w,W)),totResidual=weighted(X.map(x=>abs(polynomial(x[0]))),p),radius2=weighted(X.map(x=>rootList.map(r=>sq(sub(x[0],r))).reduce(min)),p);
 assert(le(radius2,totResidual),'distance to nearest root squared');assert(le(totResidual,mul(Q(5),Γ)),'bare mean budget control');
 let searches=0,queries=[];for(let seed=0;seed<4000&&queries.length<36;seed++){let A=[Q(seed*17%61-30,8),Q(seed*7%13-6,2),Q(seed%3-1),Q(seed*11%17-8,4),Q(seed*13%19-9,4)],scores=X.map(x=>affineBase(A,x));if(scores.some(y=>lt(abs(y),Γ))||!scores.some(y=>y[0]<0n)||!scores.some(y=>y[0]>0n))continue;queries.push({A,scores});searches++}assert(queries.length===36,'separated bank');
 let groups=new Map();
 for(let i=0;i<X.length;i++){let T=X[i][0],ri=0;if(rootList.length===2&&lt(abs(sub(T,rootList[1])),abs(sub(T,rootList[0]))))ri=1;let r=abs(sub(T,rootList[ri])),j=0;while(lt(mul(base,pow2(j)),r))j++;let key=ri+':'+j;if(!groups.has(key))groups.set(key,{ri,j,ids:[]});groups.get(key).ids.push(i)}
 let records=[];
 for(let {ri,j,ids} of groups.values()){let r0=rootList[ri],D=mul(base,pow2(j)),width=div(Γ,mul(Q(16),D)),bins=new Map();
  for(let i of ids){let a=add(sub(X[i][0],r0),D),q=div(a,width);let idx=q[0]/q[1];if(!bins.has(String(idx)))bins.set(String(idx),[]);bins.get(String(idx)).push(i)}
  let sets=[...bins.values()],pairs=0,local=0;
  for(let u=0;u<sets.length;u++)for(let v=u;v<sets.length;v++){pairs++;let t0=sub(X[sets[u][0]][0],r0),t1=sub(X[sets[v][0]][0],r0),slope=u===v?zero:add(t0,t1),intercept=sub(sq(t0),mul(slope,t0));for(let i of new Set([...sets[u],...sets[v]])){let t=sub(X[i][0],r0),h=add(mul(slope,t),intercept),err=abs(sub(h,sq(t)));assert(le(err,div(Γ,Q(4))),'pair height error');checks.pairedProjection++;local++;
     let corrected=add(add(sq(r0),mul(Q(2),mul(r0,t))),h);
     for(let {A,scores} of queries){let val=dot(A,[one,X[i][0],corrected,X[i][1],X[i][2]]);assert((val[0]>0n)===(scores[i][0]>0n)&&val[0]!==0n,'paired projection sign');checks.pairedSigns++}
   }}
  records.push({root:fmt(r0),layer:j,sites:ids.length,bins:sets.length,pairs,local})
 }
 return {realRoots,sites:X.length,queries:queries.length,meanQuadraticResidual:fmt(totResidual),meanNearestRootRadius2:fmt(radius2),Gamma:fmt(Γ),groups:records}
}
const pureT=[projectionControl(true),projectionControl(false)];
const result={symmetricStocks:results,pureT,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
