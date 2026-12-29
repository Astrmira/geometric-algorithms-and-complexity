"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw "zero divisor";if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,Q(b[1],b[0])),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],num=a=>Number(a[0])/Number(a[1]),fmt=a=>a[0]+"/"+a[1],zero=Q(0),one=Q(1);
const sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((v,i)=>sub(v,b[i])),lsq=a=>dot(a,a),l1=a=>sum(a.map(abs));

const sq=x=>mul(x,x),lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>lt(a,b)?a:b,pow2=n=>n>=0?Q(2n**BigInt(n)):Q(1,2n**BigInt(-n));
function assert(ok,m){if(!ok)throw Error(m)}
const eta=Q(1,32),ell=[Q(1,3),Q(-1,4),Q(1,5),Q(1,6)],checks={qBound:0,qGraph:0,physicalSigns:0,physicalMargin:0,mappedSigns:0,mappedMargin:0,qTrace:0,decompose:0,net:0,mean:0};
const base=(T,Y)=>[one,T,sq(T),Y];
function residual(T,Y,j,sign){if(!j)return zero;let k1=div(T,Q(2)),k2=add(div(T,Q(4)),div(Y,Q(6))),k=(j+sign)%2===0?k1:k2;assert(le(abs(k),one),'key bound');return mul(Q(sign),mul(mul(eta,pow2(j)),add(one,div(j%3===0?sq(sq(k)):sq(k),Q(8)))))}
function stock(H){
 let s=pow2(-(5*H+30)),s2=sq(s),gamma=mul(s2,eta),B=[],X=[];
 for(let T of [Q(-2),Q(-1),zero,Q(1),Q(2)])for(let Y of [Q(-3),Q(3)]){
  let id=B.length,w=T[0]?Q(1,16):Q(1,4),lin=dot(ell,base(T,Y)),arr=[],remain=one,ids=[];
  for(let j=1;j<=H;j++)for(let sign of [-1,1]){let p=mul(div(pow2(-j),Q(2*H)),add(one,mul(pow2(-40),Q(((id*3+j*5+sign+20)%7)-3))));arr.push({j,sign,h:residual(T,Y,j,sign),p});remain=sub(remain,p)}
  arr.push({j:0,sign:0,h:zero,p:remain});arr.sort((a,b)=>lt(a.h,b.h)?-1:1);assert(cmp(sum(arr.map(v=>v.p)),one)===0n&&arr.every(v=>v.p[0]>0n),'conditional masses');
  for(let a of arr){let Z=add(lin,a.h),t=mul(s,T),y=mul(s2,Y),z=mul(s2,Z),L=sum([sq(t),sq(y),sq(z)]),v=[one,t,L,y,z],W=[L,y,z],higher=[...W.map(v=>mul(t,v))];for(let i=0;i<3;i++)for(let j=i;j<3;j++)higher.push(mul(W[i],W[j]));let row=[neg(mul(s2,ell[0])),neg(mul(s,ell[1])),neg(ell[2]),neg(ell[3]),one],bound=[abs(dot(row,v)),...higher.map(abs)].reduce(max);
   ids.push(X.length);X.push({T,Y,Z,t,y,z,L,S:base(T,Y).concat([Z]),h:a.h,j:a.j,sign:a.sign,p:a.p,w:mul(w,a.p),id,bound});
  }
  B.push({T,Y,w,lin,ids,M:sum(arr.map(a=>mul(a.p,abs(a.h))))})
 }
 let M=sum(B.map(b=>mul(b.w,b.M))),actualUpper=sum(X.map(x=>mul(x.w,x.bound)));assert(le(M,mul(Q(3,2),eta))&&le(actualUpper,mul(Q(2),gamma)),'mean bounds');checks.mean+=X.length;
 let hi=X.map(x=>add(sq(x.Y),sq(x.Z))).reduce(max);assert(le(mul(Q(2),mul(s2,hi)),div(eta,Q(2))),'uniform margin transfer');
 function quant(ids,q,side){let arr=side===1?ids:[...ids].reverse(),tot=zero;for(let i of arr){tot=add(tot,X[i].p);if(le(q,tot))return i}throw Error('quantile')}
 let J=Math.max(H+Math.ceil(Math.log2(H))+5,15),Qtab={1:[],[-1]:[]},distinct={1:new Set(),[-1]:new Set()};
 for(let side of [1,-1])for(let j=1;j<=J;j++){
  let q=pow2(-j),ids=B.map(b=>quant(b.ids,q,side)),a=X[ids[0]];
  for(let i=0;i<B.length;i++){let x=X[ids[i]];assert(x.j===a.j&&x.sign===a.sign,'common quantile level');assert(cmp(x.h,residual(x.T,x.Y,a.j,a.sign))===0n,'polynomial graph');checks.qGraph++;assert(le(abs(x.h),div(B[i].M,q)),'conditional quantile moment');checks.qBound++}
  let mean=sum(ids.map((i,k)=>mul(B[k].w,abs(X[i].h))));assert(le(mean,div(M,q)),'global quantile moment');Qtab[side].push({q,ids,mean,j,branch:a.j});distinct[side].add(a.j);
  if(j===J)assert(ids.every((i,k)=>i===(side===1?B[k].ids[0]:B[k].ids.at(-1))),'geometric tail is extreme')
 }
 let queries=[],keys=new Set(),types={lift:0,direct:0};
 function numer(normal,d,x){let [a,b,c,w]=normal;return sum([add(w,d),mul(Q(2),mul(a,x.t)),mul(Q(2),mul(b,x.y)),mul(Q(2),mul(c,x.z)),mul(sub(d,w),x.L)])}
 function addPhysical(normal,d,type,vals){
  if(!le(lsq(normal),one))return false;let nums=vals||X.map(x=>numer(normal,d,x));
  if(nums.some((v,i)=>lt(abs(v),mul(gamma,add(one,X[i].L))))||!nums.some(v=>v[0]<0n)||!nums.some(v=>v[0]>0n))return false;
  let key=nums.map(v=>v[0]<0n?'1':'0').join('');if(keys.has(key))return false;keys.add(key);types[type]++;
  let [a,b,c,w]=normal,q=[div(add(w,d),s2),div(mul(Q(2),a),s),sub(d,w),mul(Q(2),b),mul(Q(2),c)].map(v=>div(v,Q(4)));assert(le(lsq(q.slice(2)),one)&&le(abs(d),one),'mapped norm');
  let hits=nums.map(v=>v[0]<0n);
  for(let i=0;i<X.length;i++){let v=dot(q,X[i].S);assert(le(div(eta,Q(8)),abs(v))&&(v[0]<0n)===hits[i],'right inclusion');checks.mappedMargin++;checks.mappedSigns++}
  let side=q[4][0]>=0n?1:-1,hm=B.map(b=>sum(b.ids.map(i=>hits[i]?X[i].p:zero))),mass=sum(hm.map((m,i)=>mul(B[i].w,m))),profile=[];
  for(let j=0;j<J;j++){let {q,ids}=Qtab[side][j],mask=0;for(let i=0;i<B.length;i++){let hit=hits[ids[i]];assert(hit===le(q,hm[i]),'quantile trace iff fraction');checks.qTrace++;if(hit)mask|=1<<i}
   profile.push({mask,m:sum(B.map((b,i)=>mask>>i&1?b.w:zero))})
  }
  for(let i=0;i<B.length;i++){let d=sum(Qtab[side].map((v,j)=>profile[j].mask>>i&1?v.q:zero));if(profile[J-1].mask>>i&1)d=add(d,Qtab[side][J-1].q);assert(le(hm[i],d),'tail sum');checks.decompose++}
  queries.push({hits,side,mass,profile});return true
 }
 function lift(q){if(!le(lsq(q.slice(2)),one))return;let vals=X.map(x=>dot(q,x.S));if(vals.some(v=>lt(abs(v),mul(Q(4),eta)))||!vals.some(v=>v[0]<0n)||!vals.some(v=>v[0]>0n))return;
  let [a,b,c,d,e]=q,normal=[div(mul(s,b),Q(2)),div(d,Q(2)),div(e,Q(2)),div(sub(mul(s2,a),c),Q(2))],offset=div(add(mul(s2,a),c),Q(2)),nums=X.map(x=>numer(normal,offset,x));assert(le(lsq(normal),one),'left norm');
  for(let i=0;i<X.length;i++){assert((nums[i][0]<0n)===(vals[i][0]<0n)&&le(mul(gamma,add(one,X[i].L)),abs(nums[i])),'left inclusion');checks.physicalSigns++;checks.physicalMargin++}
  addPhysical(normal,offset,'lift',nums)
 }
 for(let j=4;j<=H;j++)for(let sign of [-1,1]){let e=Q(sign,2),a=mul(Q(-3,8),mul(eta,pow2(j)));lift([sub(a,mul(e,ell[0])),neg(mul(e,ell[1])),neg(mul(e,ell[2])),neg(mul(e,ell[3])),e])}
 for(let k=0;k<100&&types.lift<25;k++)lift([Q(k*17%51-25,8),Q(k*7%19-9,8),Q(k*11%11-5,9),Q(k*13%11-5,9),Q(k*19%11-5,9)]);
 for(let k=0;k<80&&types.direct<24;k++){let nx=mul(s,Q(k*23%17-8,8)),ny=Q(k*7%13-6,16),nz=Q(k*13%15-7,16),nw=Q(k*19%11-5,16),d=add(neg(nw),mul(s2,Q(k*17%41-20,8)));addPhysical([nx,ny,nz,nw],d,'direct')}
 let nets=[];
 for(let R of [2,4,8,16,32,64]){let picked=new Set(),heavy=queries.filter(q=>le(Q(1,R),q.mass)),sliceCosts=0,active=0;
  for(let side of [1,-1])for(let j=1;j<=J;j++){let share=pow2(-Math.floor((j-1)/2)-2),q=Qtab[side][j-1].q,threshold=div(share,mul(Q(R),q));if(!le(threshold,one))continue;
   let qs=queries.filter(v=>v.side===side&&le(threshold,v.profile[j-1].m)),best=0,bc=B.length+1;if(!qs.length)continue;active++;
   for(let m=0;m<1<<B.length;m++){let c=0;for(let i=0;i<B.length;i++)if(m>>i&1)c++;if(c>=bc)continue;if(qs.every(v=>m&v.profile[j-1].mask)){best=m;bc=c}}
   sliceCosts+=bc;for(let i=0;i<B.length;i++)if(best>>i&1)picked.add(Qtab[side][j-1].ids[i]);
  }
  for(let q of heavy){assert([...picked].some(i=>q.hits[i]),'combined quantile net');checks.net++}
  nets.push({R,heavy:heavy.length,active,sliceCosts,distinctPhysicalMarks:picked.size})
 }
 return {H,sites:X.length,base:B.length,s:fmt(s),meanResidualOverEta:num(div(M,eta)),tenMeanUpperRatio:num(div(actualUpper,gamma)),conditionalWeightVariation:true,distinctQuantileBranches:[distinct[1].size,distinct[-1].size],queries:queries.length,types,nets}
}
let result={stocks:[stock(5),stock(9)],checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
