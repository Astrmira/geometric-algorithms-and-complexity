"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];};
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),sq=x=>mul(x,x),sum=a=>a.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),scale=(a,s)=>a.map(v=>mul(v,s)),dist=(a,b)=>sum(a.map((v,i)=>sq(sub(v,b[i])))),sg=x=>x[0]<0n?-1:x[0]>0n?1:0;
let n=0;
function ok(x){if(!x)throw Error("assertion "+n);n++;}
function eq(x,y){ok(x[0]===y[0]&&x[1]===y[1]);}
const counts={};
let s0=n;
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
  let x=Q(i,8),y=Q(j,8);
  let c=[x,y,add(Q(1),add(sq(x),sq(y)))];
  let cx=[Q(1),Q(0),mul(Q(2),x)],cy=[Q(0),Q(1),mul(Q(2),y)];
  let normal=[mul(Q(-2),x),mul(Q(-2),y),Q(1)];
  let r2=dot(c,c), nn=dot(normal,normal);
  let p2=scale(normal,div(mul(Q(2),dot(c,normal)),nn));
  // The two contacts: common pole and reflection of pole through tangent plane.
  for(let p of [[Q(0),Q(0),Q(0)],p2]){
    eq(sub(r2,dist(p,c)),Q(0));
    eq(mul(Q(2),dot(p,cx)),Q(0));
    eq(mul(Q(2),dot(p,cy)),Q(0));
    let h=mul(Q(4),p[2]);
    ok(sg(h)===(p===p2?1:0));
  }
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let d=-2;d<=2;d++){
    if(!(a||b||d))continue;
    let p=[Q(a,3),Q(b,3),Q(d,3)],pInv=scale(p,div(Q(1),dot(p,p)));
    let f=sub(r2,dist(p,c)),fInv=sub(mul(Q(2),dot(c,pInv)),Q(1));
    ok(sg(f)===sg(fInv));
  }
}
counts.transversePole=n-s0;s0=n;
for(let i=1;i<=8;i++)for(let j=-5;j<=5;j++){
  let x=Q(i,3),y=Q(j,5),c=[x,y,Q(0)],r2=dot(c,c),p=[Q(0),Q(0),Q(0)],nrm=[Q(0),Q(0),Q(1)];
  eq(sub(r2,dist(p,c)),Q(0));
  eq(dot(c,nrm),Q(0));
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let d=-2;d<=2;d++){
    let z=[Q(a,4),Q(b,4),Q(d,4)];
    let pow=sub(r2,dist(z,c)),lifted=[z[0],z[1],dot(z,z)];
    let lin=dot([mul(Q(2),x),mul(Q(2),y),Q(-1)],lifted);
    eq(pow,lin);
  }
}
counts.tangentPlanar=n-s0;s0=n;
// A grazing but nonflat cylindrical-center contact.
function circle(t){let d=add(Q(1),sq(t));return[div(sub(Q(1),sq(t)),d),div(mul(Q(2),t),d)];}
for(let i=-5;i<=5;i++)for(let j=1;j<=5;j++){
  let u=Q(i,5),v=Q(j,4),d=Q(2);
  let q0=circle(u),p=[...q0,neg(d)],c=[...q0,v],r=add(v,d);
  eq(sub(sq(r),dist(p,c)),Q(0));
  // Radius tangent along the axial direction, normal component zero.
  eq(sub(v,p[2]),r);
  for(let l=-10;l<=10;l++){
    let q=circle(Q(l,10)),c2=[...q,v],f=sub(sq(r),dist(p,c2));
    eq(f,neg(dist(q,q0)));
    ok(sg(f)<=0);
  }
  let denom=sq(add(Q(1),sq(u))),curvature=div(Q(-8),denom);
  ok(sg(curvature)===-1);
}
counts.tangentCurved=n-s0;s0=n;
for(let i=-10;i<=10;i++)for(let j=-5;j<=5;j++)for(let k=-3;k<=3;k++){
  let u=Q(i,7),p=[Q(j,4),Q(k,3),Q(j-k,8)],c=[u,Q(0),Q(0)],r2=add(Q(1),sq(u));
  eq(sub(r2,dist(p,c)),sub(add(Q(1),mul(Q(2),mul(u,p[0]))),dot(p,p)));
}
counts.oneParameter=n-s0;s0=n;
// Exact parity-preserving reduction from arbitrary fixed even prefixes.
for(let L=3;L<=10;L++)for(let m=1;m<=3&&2*m<L;m++)for(let px=0;px<(1<<m);px+=2)for(let py=0;py<(1<<m);py+=2){
  let Le=L-2*m,D=1<<Le,step=1<<m,baseX=px*(1<<(L-m)),baseY=py*(1<<(L-m));
  for(let ie=0;ie<=Le;ie++){
    let i=ie+m,w=1<<i,h=1<<(L-i),we=1<<ie,he=1<<(Le-ie);
    let ox=baseX/w,oy=baseY/h;
    ok(ox%2===0&&oy%2===0);
    for(let a=0;a<D/we;a++)for(let z=0;z<D;z++){
      let s=baseX+step*z;
      ok((Math.floor(s/w)===a+ox)===(Math.floor(z/we)===a));
      ok(Math.floor(s/w)%2===Math.floor(z/we)%2);
    }
    for(let b=0;b<D/he;b++)for(let z=0;z<D;z++){
      let t=baseY+step*z;
      ok((Math.floor(t/h)===b+oy)===(Math.floor(z/he)===b));
      ok(Math.floor(t/h)%2===Math.floor(z/he)%2);
    }
  }
}
counts.parityAndAlignedAxisMembership=n-s0;
console.log(JSON.stringify({counts,assertions:n}));
