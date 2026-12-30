'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1],min=(a,b)=>cmp(a,b)<0?a:b;
const dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z),sum=u=>u.reduce(add,Z);
function radSign(p,q,t2){let a=cmp(p,Z),b=cmp(q,Z);if(!b)return a;if(!a||a===b)return b;return cmp(sq(p),mul(sq(q),t2))*a;}
const ndot=(i,j)=>Math.floor(i/2)===Math.floor(j/2)?(i===j?1:-1):0;
function bank(m,r,a){
 const eps=sub(O,a),A=div(O,eps),Lambda=div(a,mul(eps,add(O,mul(R(m-1),a))));
 const Q=div(mul(a,sq(sq(eps))),R(100000000*m*m*r*r)); const gamma=[mul(div(mul(A,Lambda),R(2*m)),mul(Q,sq(Q))),div(mul(Lambda,sq(Q)),R(4*r*r)),Q,div(eps,R(8192*r*r)),div(eps,R(4))].reduce(min);
 const n=m*r,p=Math.ceil(m/2),same=(i,j)=>Math.floor(i/2)===Math.floor(j/2),single=i=>m%2===1&&i===m-1;
 function T(x,y){return sub(mul(A,dot(x,y)),mul(Lambda,mul(sum(x),sum(y))))}
 let groups=[],maxbits=0;
 for(let g=1;g<=r;g++){
   const u=mul(div(eps,R(64)),add(O,R(g,r))),q=mul(Q,add(O,R(g,r))),v=div(mul(Lambda,sq(q)),R(2)),H=[];
   for(let i=0;i<m;i++){
      H.push(Array.from({length:m},(_,j)=>i===j?neg(single(i)?q:u):same(i,j)?sub(u,q):v));
   }
   let t2=[];
   for(let i=0;i<m;i++){
      let Di=T(H[i],H[i]),ui=single(i)?q:u,ti=sub(mul(R(2),ui),Di);
      assert(cmp(ti,Z)>0,'positive orthoplex scale');
      assert(eq(add(add(sub(O,mul(R(2),ui)),Di),ti),O),'actual unit site');
      t2.push(ti);
      for(let x of [u,q,v,ti])maxbits=Math.max(maxbits,x[0].toString(2).length,x[1].toString(2).length);
   }
   groups.push({u,q,v,H,t2});
 }
 let comps=0,withinPaired=0,withinOff=0,crossOpp=0,crossOff=0,crossSame=0,radicals=0,offProof=0,types=new Set();
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){
   let g=Math.floor(i/m),h=Math.floor(j/m),I=i%m,J=j%m,U=groups[g],V=groups[h];
   let nd=ndot(I,J),rel=I===J?0:same(I,J)?1:2,key=[g,h,single(I),single(J),rel].join('/');
   if(g===h){if(rel===1)withinPaired++;else withinOff++;}
   else{if(rel===0)crossSame++;else if(rel===1)crossOpp++;else crossOff++;if(nd!==0)radicals++;}
   if(rel===2)offProof++;
   comps++;
   if(types.has(key))continue;types.add(key);
   let gram=I===J?O:a,rat=add(add(gram,add(U.H[I][J],V.H[J][I])),T(U.H[I],V.H[J]));
   let rad=R(nd),t2=mul(U.t2[I],V.t2[J]);
   if(g===h){
     assert(I!==J,'within distinct indices');
     rat=add(rat,mul(rad,U.t2[I]));
     assert(cmp(rat,sub(a,gamma))<=0,'actual within common margin');
     if(rel===1)assert(cmp(rat,sub(a,U.q))<=0,'strong paired internal margin');
     else{let bound=mul(div(mul(A,Lambda),R(2*m)),mul(U.q,sq(U.q)));assert(cmp(rat,sub(a,bound))<=0,'offblock internal cubic margin')}
   }else{
     assert(radSign(sub(rat,add(a,gamma)),rad,t2)>=0,'actual cross common margin');
     if(rel===0)assert(radSign(sub(rat,add(a,div(eps,R(4)))),rad,t2)>=0,'same-index margin');
     else if(rel===1)assert(radSign(sub(rat,add(a,div(eps,R(8192*r*r)))),rad,t2)>=0,'opposite paired quadratic margin');
     else assert(cmp(rat,add(a,div(mul(Lambda,sq(Q)),R(4*r*r))))>=0,'cross-block polynomial margin');
   }
   if(rel===2){
     const bI=single(I)?1:2,bJ=single(J)?1:2;
     const betaI=sub(A,mul(Lambda,R(m-bI))),betaJ=sub(A,mul(Lambda,R(m-bJ))),
     C=sub(mul(A,R(m-bI-bJ)),mul(Lambda,R((m-bI)*(m-bJ))));
     let form=add(add(neg(mul(Lambda,mul(U.q,V.q))),neg(mul(betaJ,mul(U.q,V.v)))),add(neg(mul(betaI,mul(V.q,U.v))),mul(C,mul(U.v,V.v))));
     assert(eq(form,T(U.H[I],V.H[J])),'exact block formula');
   }
 }
 return{m,r,a:fmt(a),dimension:m+p,sites:n,comps,withinPaired,withinOff,crossOpp,crossOff,crossSame,radicals,offProof,exactTypes:types.size,maxBits:maxbits,margin:fmt(gamma)};
}
let banks=[];
for(let m of [2,3,4,5,7,12])for(let r of [2,5,11,23])for(let a of [R(1,2),R(3,4),R(99,100)])banks.push(bank(m,r,a));
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),comps:banks.reduce((s,x)=>s+x.comps,0),withinPaired:banks.reduce((s,x)=>s+x.withinPaired,0),withinOff:banks.reduce((s,x)=>s+x.withinOff,0),crossOpp:banks.reduce((s,x)=>s+x.crossOpp,0),crossOff:banks.reduce((s,x)=>s+x.crossOff,0),crossSame:banks.reduce((s,x)=>s+x.crossSame,0),radicals:banks.reduce((s,x)=>s+x.radicals,0),blockIdentities:banks.reduce((s,x)=>s+x.offProof,0),exactComparisonTypes:banks.reduce((s,x)=>s+x.exactTypes,0),maxBits:Math.max(...banks.map(x=>x.maxBits)),samples:banks};
console.log(JSON.stringify(out,null,2));