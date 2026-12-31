"use strict";
let seed=0xa8914cf5;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x;}return a;}
function R(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,z=R(0),one=R(1);
function ok(a,m){if(!a)throw Error(m);}
const gap=j=>R(1,1n<<BigInt(3*j)),digit=j=>R(j%2?-1:1,1n<<BigInt(j*j+20*j)),cos=t=>div(sub(one,sq(t)),add(one,sq(t))),sin=t=>div(mul(R(2),t),add(one,sq(t)));
function loc(bits){
 let left=z,len=one,h=z;
 for(let i=0;i<bits.length;i++){const j=i+1,g=gap(j),child=div(sub(len,g),R(2));ok(cmp(child,z)>0,"positive child");if(bits[i]){left=add(left,add(child,g));h=add(h,digit(j));}len=child;}
 return {left,len,h};
}
let points=0,phase=0,inSig=0,outSig=0,sep=0,checks=0,finiteSiblingRows=0;
for(let i=0;i<600;i++){
 const d=8+rnd(9),bits=Array.from({length:d},()=>rnd(2)),p=loc(bits),rho=add(one,div(p.h,R(1024))),v0=R(rnd(19),23);
 const r2=sq(rho),c=[z,z,v0],P=[mul(rho,cos(p.left)),mul(rho,sin(p.left)),v0];
 const norm=(x)=>x.map((a,j)=>sq(sub(a,c[j]))).reduce(add,z);
 ok(eq(norm(P),r2),"actual exact focal sphere through prefix station");checks++;
 let lastRight=null,lastSign=null,alternates=0;
 for(let j=1;j<=d;j++)if(bits[j-1]===0){
  const sibling=bits.slice(0,j);sibling[j-1]=1;while(sibling.length<d)sibling.push(rnd(2));
  const q=loc(sibling);ok(cmp(q.left,p.left)>0&&cmp(sub(q.left,p.left),gap(j))>=0,"sibling right separated");checks++;sep++;
  // For nesting compare sibling cylinder endpoints (not arbitrary points).
  const prefix=sibling.slice(0,j),block=loc(prefix);
  if(lastRight){ok(cmp(add(block.left,block.len),lastRight)<=0,"later right sibling approaches from left");checks++;}
  lastRight=block.left;
  const Qrad=add(one,div(q.h,R(1024))),sgn=j%2?-1:1;
  ok(cmp(q.h,p.h)===sgn,"first signed digit sign");
  const diff=sub(q.h,p.h),amp=digit(j);ok(cmp(sq(diff),sq(div(mul(R(3),amp),R(4))))>=0,"strict coefficient dominance");
  const Q=[mul(Qrad,cos(q.left)),mul(Qrad,sin(q.left)),v0],F=sub(norm(Q),r2);
  ok(eq(F,sub(sq(Qrad),sq(rho)))&&cmp(F,z)===sgn,"actual true sphere alternating power");checks+=3;finiteSiblingRows++;
  if(sgn<0)inSig++;else outSig++;if(lastSign!==null&&lastSign!==sgn)alternates++;lastSign=sgn;
 }
 if(alternates)phase++;points++;
}
console.log(JSON.stringify({exactFiniteAddressStations:points,exactSiblingSeparations:sep,actualAlternatingSiblingRows:finiteSiblingRows,insideRows:inSig,outsideRows:outSig,stationsWithObservedParityAlternation:phase,assertions:checks}));
