'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),H=R(1,2),fmt=a=>a[0]+'/'+a[1];
function pairMat(m,g,h){
 const perp=mul(R(2),mul(g.hp,h.hp)),ones=div(mul(R(2),mul(g.ho,h.ho)),R(m+1));
 return [div(add(mul(R(m-1),perp),ones),R(m)),div(sub(ones,perp),R(m))];
}
function mkgroup(m,u){
 const v=div(sq(u),R(8*(m+1))),hp=neg(add(u,v)),ho=add(neg(u),mul(R(m-1),v)),g={u,v,hp,ho};
 const [D,C]=pairMat(m,g,g);
 const t2=sub(mul(R(2),u),D);
 assert(cmp(t2,Z)>0&&cmp(D,mul(R(3),sq(u)))<0&&cmp(C,neg(div(mul(R(2),sq(u)),R(m+1))))<=0,'exact perturbation coefficients');
 assert(eq(add(sub(O,mul(R(2),u)),add(D,t2)),O),'actual unit norms');
 let inside=sub(add(mul(R(2),v),C),Z);
 assert(cmp(inside,neg(div(mul(R(7),sq(u)),R(4*(m+1)))))<=0,'nonedge margin bound');
 return {...g,D,C,t2,inside}
}
const ndot=(i,j)=>Math.floor(i/2)===Math.floor(j/2)?(i===j?1:-1):0;
function bank(m,r){
 let groups=[],u=R(1,16);
 for(let g=0;g<r;g++){
  let row=mkgroup(m,u);groups.push(row);
  u=div(sq(row.v),R(16));
 }
 let n=m*r,insidePairs=0,outsidePairs=0,radicalNeg=0,radicalPos=0,baseComparisons=0,cache=[];
 for(let g=0;g<r;g++){
  let A=groups[g],k=groups[g].inside;
  assert(cmp(A.v,Z)>0&&cmp(sub(O,A.u),H)>0,'cross base exact');
  baseComparisons+=m*m;
  for(let i=0;i<m;i++)for(let j=0;j<i;j++){
   let val=add(add(H,k),mul(R(ndot(i,j)),A.t2));assert(cmp(val,H)<0,'within strict real dots');
   insidePairs++;
  }
  for(let h=g+1;h<r;h++){
   let B=groups[h],[D,C]=pairMat(m,A,B);
   assert(cmp(mul(R(2),B.u),div(sq(A.v),R(4)))<0,'hierarchy norm bound');
   const sameR=sub(add(O,D),add(A.u,B.u)),distR=add(add(H,C),add(A.v,B.v)),
     tProd=mul(A.t2,B.t2),surplus=sub(distR,H);
   assert(cmp(sameR,H)>0&&cmp(surplus,Z)>0&&cmp(sq(surplus),tProd)>0,'cross group all actual radical signs');
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
    let v=ndot(i,j);
    if(i===j){assert(v===1&&cmp(sameR,H)>0,'same label plus radical');radicalPos++}
    else if(v===-1){assert(cmp(sq(surplus),tProd)>0,'antipodal minus radical');radicalNeg++}
    else assert(cmp(distR,H)>0,'orthogonal exact cross');
    outsidePairs++;
   }
  }
 }
 return {m,r,d:m+Math.ceil(m/2),sites:n,insidePairs,outsidePairs,radicalNeg,radicalPos,baseComparisons,maxDenBits:groups[groups.length-1].u[1].toString(2).length,firstU:fmt(groups[0].u),lastU:groups[groups.length-1].u[1].toString(2).length<2048?fmt(groups[groups.length-1].u):'exact denominator determined by recurrence'};
}
let banks=[];
for(let m of [2,3,4,5,6,9,12,17])for(let r of [2,3,4,5])banks.push(bank(m,r));
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),within:banks.reduce((s,x)=>s+x.insidePairs,0),cross:banks.reduce((s,x)=>s+x.outsidePairs,0),negativeRadicals:banks.reduce((s,x)=>s+x.radicalNeg,0),positiveRadicals:banks.reduce((s,x)=>s+x.radicalPos,0),baseComparisons:banks.reduce((s,x)=>s+x.baseComparisons,0),maxDenBits:Math.max(...banks.map(x=>x.maxDenBits)),samples:banks};
console.log(JSON.stringify(out,null,2));