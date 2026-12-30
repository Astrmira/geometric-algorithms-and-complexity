'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function dot(P,Q){return sum(P.map((x,i)=>x.mul(Q[i])));}
function add(P,Q){return P.map((x,i)=>x.add(Q[i]));}
function sc(P,a){return P.map(x=>x.mul(a));}
function cross(a,b){return[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];}
function sphere(p,c,R2){return norm(sub(p,c)).sub(R2);}
function plusAxis(axis,sign,amount){return [0,1,2].map(i=>i===axis?amount.mul(q(sign)):zero);}
function rot(axis,sign,primary,secondary,j,s){let p=plusAxis(axis,sign,primary),others=[0,1,2].filter(a=>a!==axis);return add(p,plusAxis(others[j],s,secondary));}
function inBallHull(P,o,gamma){let faces=0;assert(P.length>=4);
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let n=cross(sub(P[j],P[i]),sub(P[k],P[i])),N=norm(n);if(!N.sign())continue;let signs=P.map(x=>dot(n,sub(x,P[i])).sign());if(signs.includes(1)&&signs.includes(-1))continue;if(signs.every(x=>x===0))continue;
  let C=dot(n,sub(o,P[i]));assert(C.sign()!==0&&((!signs.includes(1)&&C.sign()<0)||(!signs.includes(-1)&&C.sign()>0)),"interior same support side");assert(C.sq().cmp(gamma.sq().mul(N))>=0,"robust angular ball inside all faces");faces++;}
 assert(faces>=4);return faces;
}
let fat=[];
for(let e of [8,16,48,120]){
 let R=q(1n<<BigInt(e)),rho=R.mul(q(7,5)),rows=[],points=[];
 for(let axis=0;axis<3;axis++)for(let sign of [-1,1]){
  let n=plusAxis(axis,sign,one),center=sc(n,R),inner=[sc(n,q(1,4)),sc(n,q(1,2))],dirs=[];
  for(let [a,b] of [[q(4,5),q(3,5)],[q(12,13),q(5,13)]])for(let j=0;j<2;j++)for(let s of [-1,1])dirs.push(rot(axis,sign,a,b,j,s));
  let o=sc(n,q(86,100)),gamma=q(1,100),faces=0;for(let j=0;j<dirs.length;j++)faces+=inBallHull(dirs.filter((_,l)=>j!==l),o,gamma);
  let ids=[];for(let p of [...inner,...dirs.map(x=>sc(x,rho))]){ids.push(points.length);points.push(p);}
  rows.push({n,center,inner,dirs,o,gamma,ids,faces});
 }
 let trueSigns=0,sepChecks=0;for(let [i,row] of rows.entries())for(let [j,p] of points.entries()){let f=sphere(p,row.center,R.sq());assert((f.sign()<0)===row.ids.includes(j),"true empty-overlap sphere bank");assert(f.sign()!==0);trueSigns++;}
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let A=rows[i],B=rows[j],n=sub(B.center,A.center);for(let d of A.dirs)assert(dot(n,d).sign()<0,"true angular separator A");
  for(let d of B.dirs)assert(dot(n,d).sign()>0,"true angular separator B");
  assert(norm(sub(A.n,B.n)).cmp(one)>=0,"packing normalized robust centers");sepChecks++;
 }
 fat.push({e,rows:rows.length,points:points.length,trueSigns,robustHullFaceChecks:rows.reduce((s,r)=>s+r.faces,0),separatorPairs:sepChecks});
}
let thin=[];
for(let e of [8,16,32,64]){
 const R=q(1n<<BigInt(8*e)),p=[q(1,8),q(-1,16),q(1,4)],c=add(p,[zero,zero,R]),rad=R.add(q(1,32)),dirs=[],points=[];
 for(let i=0;i<6;i++){let theta=q(i-3,4),D=one.add(theta.sq()),x=divQ(one.sub(theta.sq()),D),y=divQ(two.mul(theta),D),d=[x.mul(q(3,5)),y.mul(q(3,5)),q(4,5)],rr=q(1n<<BigInt((i+1)*e));dirs.push(d);points.push(add(p,sc(d,rr)));}
 let checks=0;for(let [i,x] of points.entries()){assert(sphere(x,c,rad.sq()).sign()<0,"actual lacunary sphere hit");assert(norm(dirs[i]).cmp(one)===0&&dirs[i][2].cmp(q(4,5))===0,"exact anchor direction latitude");
  let a=x,b=sub(x,p),A=norm(a),B=norm(b),C=dot(a,b),r=q(1n<<BigInt((i+1)*e)),err=divQ(q(2),r),rhs=one.sub(err.sq().mul(q(1,2)));assert(C.sign()>0&&C.sq().cmp(rhs.sq().mul(A).mul(B))>=0,"exact translated normalized direction bound");checks++;
 }
 thin.push({e,marks:points.length,actualHits:points.length,directionChecks:checks});
}
const result={fat,thin,totalTrueSigns:fat.reduce((s,b)=>s+b.trueSigns,0),robustHullFaceChecks:fat.reduce((s,b)=>s+b.robustHullFaceChecks,0),separatorPairs:fat.reduce((s,b)=>s+b.separatorPairs,0),thinDirectionChecks:thin.reduce((s,b)=>s+b.directionChecks,0)};
console.log(JSON.stringify(result,null,2));
function divQ(a,b){return new Q(a.n*b.d,a.d*b.n);}
