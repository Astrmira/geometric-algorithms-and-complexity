"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));

function assert(ok,m){if(!ok)throw Error(m)}
const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,pow2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
const eta=pow2(-6),checks={physicalLower:0,physicalUpper:0,marginLower:0,marginUpper:0,extreme:0,pureResidual:0,net:0,mean:0};
function monom(T,Y,Z,s){let t=mul(s,T),y=mul(sq(s),Y),z=mul(sq(s),Z),L=sum([sq(t),sq(y),sq(z)]),W=[L,y,z],D=sq(add(one,L)),v=[one,t,...W,...W.map(w=>mul(t,w))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)v.push(mul(W[i],W[j]));return {v:v.map(w=>div(w,D)),L,xs:[...([t,y,z].map(w=>div(mul(Q(2),w),add(one,L)))),div(sub(one,L),add(one,L))]}}
const bscore=(q,x)=>dot(q,[one,x.T,sq(x.T),x.Y,x.Z]);
function stock(H){
 let L=pow2(H),L2=sq(L),s=pow2(-(8*H+20)),s2=sq(s),gamma=mul(s2,eta),B=[],X=[],levels=[],p0=one;
 for(let j=1;j<=H;j++){let p=div(pow2(-j),Q(H)),z=mul(eta,pow2(j));levels.push({z:neg(z),w:div(p,Q(2))},{z,w:div(p,Q(2))});p0=sub(p0,p)}
 levels.push({z:zero,w:p0});levels.sort((a,b)=>cmp(a.z,b.z)<0n?-1:1);assert(cmp(sum(levels.map(v=>v.w)),one)===0n,'W masses');let meanW=sum(levels.map(v=>mul(abs(v.z),v.w)));assert(cmp(meanW,eta)===0n,'mean heavy tails');
 let bs=[neg(L),div(neg(L),Q(2)),zero,div(L,Q(2)),L];
 for(let T of bs)for(let Y of [neg(L2),L2]){let w=T[0]?Q(1,16):Q(1,4),id=B.length;B.push({T,Y,w});for(let {z:Z,w:wz} of levels){X.push({T,Y,Z,w:mul(w,wz),id,...monom(T,Y,Z,s)})}}
 assert(cmp(sum(X.map(x=>x.w)),one)===0n,'mass');let residual=X.map(x=>x.v.slice(5).concat([x.v[4]]).map(abs).reduce(max)),M=sum(X.map((x,i)=>mul(x.w,residual[i])));assert(le(M,mul(Q(2),gamma)),'ten equation true mean');checks.mean+=X.length;
 let high=X.map(x=>add(sq(x.Y),sq(x.Z))).reduce(max);assert(le(mul(Q(2),mul(s2,high)),div(eta,Q(2))),'uniform physical-to-parabolic error');
 let extLo=B.map((_,i)=>i*levels.length),extHi=B.map((_,i)=>i*levels.length+levels.length-1);
 for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)for(let w=-3;w<=3;w++){
  let c=Q(u,3),d=Q(v,3),e=Q(w,3),a=div(neg(mul(c,L2)),Q(2)),b=Q((u+v-w)%5,3),mean=sum(X.map(x=>mul(x.w,abs(bscore([a,b,c,d,e],x))))),lb=max(mul(abs(c),div(L2,Q(4))),max(mul(abs(d),L2),mul(abs(e),eta)));assert(le(lb,mean),'independence lower bound');checks.pureResidual++;
 }
 assert(cmp(sub(levels.at(-1).z,levels[0].z),mul(Q(2),mul(eta,pow2(H))))===0n,'large within-fiber residual difference');
 let queries=[],keys=new Set(),types={parabolic:0,direct:0};
 function addPhysical(normal,d,type){
  assert(le(lsq(normal),one),'spatial normal bound');let scores=X.map(x=>add(d,dot(normal,x.xs)));if(scores.some(v=>lt(abs(v),gamma))||!scores.some(v=>v[0]<0n)||!scores.some(v=>v[0]>0n))return false;
  let key=scores.map(v=>v[0]<0n?'1':'0').join('');if(keys.has(key))return false;keys.add(key);types[type]++;
  assert(le(abs(d),one),'nontrivial constant bound');
  let [a,b,c,w]=normal,q=[div(add(w,d),s2),div(mul(Q(2),a),s),sub(d,w),mul(Q(2),b),mul(Q(2),c)].map(v=>div(v,Q(4)));
  assert(le(lsq(q.slice(2)),one),'mapped triple norm');let ps=X.map(x=>bscore(q,x)),hits=scores.map(v=>v[0]<0n),baseMask=0;
  for(let i=0;i<X.length;i++){assert(le(div(eta,Q(8)),abs(ps[i])),'upper mapped margin');checks.marginUpper++;assert((ps[i][0]<0n)===hits[i],'upper inclusion sign');checks.physicalUpper++;
   if(hits[i]){let ex=q[4][0]>=0n?extLo[X[i].id]:extHi[X[i].id];assert(hits[ex],'actual fiber extremal witness');checks.extreme++;baseMask|=1<<X[i].id}}
  // Every base id whose extremal site hits also contributes.
  let bm=0;for(let i=0;i<B.length;i++)if(hits[q[4][0]>=0n?extLo[i]:extHi[i]])bm|=1<<i;assert(bm===baseMask,'extremal mass trace');
  queries.push({hits,baseMask,mass:sum(X.map((x,i)=>hits[i]?x.w:zero))});return true;
 }
 function liftParabolic(q){
  let [a,b,c,d,e]=q;assert(le(lsq(q.slice(2)),one),'base norm');let vals=X.map(x=>bscore(q,x));if(vals.some(v=>lt(abs(v),mul(Q(4),eta)))||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n))return;
  let normal=[div(mul(s,b),Q(2)),div(d,Q(2)),div(e,Q(2)),div(sub(mul(s2,a),c),Q(2))],offset=div(add(mul(s2,a),c),Q(2)),scores=X.map(x=>add(offset,dot(normal,x.xs)));
  for(let i=0;i<X.length;i++){assert((scores[i][0]<0n)===(vals[i][0]<0n),'lower inclusion sign');assert(le(gamma,abs(scores[i])),'lower physical margin');checks.physicalLower++;checks.marginLower++}
  addPhysical(normal,offset,"parabolic");
 }
 for(let j=4;j<=H;j++)for(let sign of [-1,1])liftParabolic([mul(Q(-sign,2),mul(eta,mul(Q(3,4),pow2(j)))),zero,zero,zero,Q(sign,2)]);
 for(let k=0;k<900&&types.parabolic<48;k++){
  let a=mul(L2,Q(k*17%53-26,16)),b=mul(L,Q(k*23%19-9,8)),c=Q(k*7%11-5,9),d=Q(k*13%11-5,9),e=Q(k*19%11-5,9),q=[a,b,c,d,e];if(le(lsq(q.slice(2)),one))liftParabolic(q)
 }
 for(let k=0;k<900&&types.direct<48;k++){let nx=mul(s,mul(L,Q(k*23%17-8,8))),ny=Q(k*7%13-6,16),nz=Q(k*13%15-7,16),nw=Q(k*19%11-5,16),a=mul(L2,Q(k*17%31-15,8)),d=add(neg(nw),mul(s2,a)),normal=[nx,ny,nz,nw];if(le(lsq(normal),one))addPhysical(normal,d,'direct')}
 let nets=[];for(let R of [2,4,8,12,24]){let heavy=queries.filter(q=>le(Q(1,R),q.mass)),best=0,bc=B.length+1;
  for(let m=0;m<1<<B.length;m++){let count=0;for(let j=0;j<B.length;j++)if(m>>j&1)count++;if(count>=bc)continue;if(heavy.every(q=>(q.baseMask&m)!==0)){best=m;bc=count}}
  for(let q of heavy){let hit=false;for(let i=0;i<B.length;i++)if(best>>i&1)if(q.hits[extLo[i]]||q.hits[extHi[i]])hit=true;assert(hit,'physical extremal net');checks.net++}
  nets.push({R,heavy:heavy.length,baseCost:bc,liftCost:2*bc})
 }
 return {H,N:X.length,B:B.length,levels:levels.length,L:fmt(L),s:fmt(s),meanW:fmt(meanW),gamma:fmt(gamma),physicalTenMeanRatioFloor20:Number((div(M,gamma)[0]<<20n)/div(M,gamma)[1])/2**20,pureTLowerRatio:num(div(L2,mul(Q(4),eta))),withinFiberGapOverEta:2**(H+1),uniqueQueries:queries.length,types,nets}
}
let result={stocks:[stock(3),stock(5),stock(8)],checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
