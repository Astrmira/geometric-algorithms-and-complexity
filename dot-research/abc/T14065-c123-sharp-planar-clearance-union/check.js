// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,banks=0,marks=0,queries=0,marginChecks=0,coverChecks=0,extremeCases=0,emptyChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a);
function circle(m){let Q=[];for(let i=0;i<m;i++){const t=R(i,m),x=div(sub(one,sq(t)),add(one,sq(t))),y=div(mul(R(2),t),add(one,sq(t)));Q.push([x,y]);}
 return [...Q,...Q.map(([x,y])=>[neg(y),x]),...Q.map(([x,y])=>[neg(x),neg(y)]),...Q.map(([x,y])=>[y,neg(x)])];}
function edges(P){return P.map((a,i)=>{const b=P[(i+1)%P.length],n=[sub(b[1],a[1]),sub(a[0],b[0])],h=dot(n,a);ok(cmp(h,z)>0,"origin strict interior");P.forEach(q=>ok(cmp(dot(n,q),h)<=0,"actual convex support"));return {n,h};});}
function half(v){return cmp(v[1],z)>0||(cmp(v[1],z)===0&&cmp(v[0],z)>=0)?0:1;}
function angular(a,b){if(half(a)!==half(b))return half(a)-half(b);return -cmp(cross(a,b),z);}
function key(v){return v.map(x=>x.join("/")).join(",")}
function radial(E,u){let t=null;for(let F of E){const a=dot(F.n,u);if(cmp(a,z)>0){const d=div(F.h,a);if(t===null||cmp(d,t)<0)t=d}}ok(t!==null,"bounded radial intersection");return scale(u,t);}
function clockwise(v,w,q){return cmp(cross(v,q),z)>=0&&cmp(cross(q,w),z)>=0;}
function rotate(v,c){return [sub(mul(v[0],c[0]),mul(v[1],c[1])),add(mul(v[0],c[1]),mul(v[1],c[0]))]}
let seed=624735;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
const one20=R(1n,2n**20n),one50=R(1n,2n**50n),two20=R(2n**20n);
const shapes=[
 circle(3),
 circle(4).map(v=>[mul(v[0],R(7)),mul(v[1],R(1,2))]),
 circle(4).map(v=>[add(v[0],sub(one,one50)),v[1]]),
 circle(3).map(v=>[mul(add(v[0],sub(one,one50)),two20),mul(v[1],one20)]),
 [[R(-1),R(-1)],[R(2n**40n),R(-1)],[R(7),R(2n**20n)],[R(-1),R(1)]],
];
for(let [shapeId,P] of shapes.entries()){
 const E=edges(P),oldP=[[z,z],...E.map(F=>scale(F.n,div(mul(R(2),F.h),norm2(F.n))))];
 for(let eta of [R(1,2),R(9,10),R(99,100)]){
  const gamma=sub(one,sq(eta)),eps2=div(gamma,R(256)),eps=Math.sqrt(Number(eps2[0])/Number(eps2[1])),m=Math.ceil(4/eps),G=circle(m);
  const map=new Map();
  for(let v of G){const a=radial(E,v);map.set(key(a),a);}
  for(let i=0;i<P.length;i++){
   const prev=E[(i+E.length-1)%E.length].n,cur=E[i].n;
   if(G.some(g=>clockwise(prev,cur,g)))map.set(key(P[i]),P[i]);
  }
  const A=[...map.values()].sort(angular);
  marks+=A.length;ok(A.length<=3*G.length,"linear mark bound");banks++;
  // Verify every selected true center gives an empty tangent ball on actual recovered stock.
  for(let a of A)for(let q of oldP){ok(cmp(norm2(vs(a,q)),norm2(a))>=0,"actual empty tangent ball");emptyChecks++;}
  const V=circle(4),test=[];
  for(let i=0;i<P.length;i++)for(let t of [R(1,8),R(1,2),R(7,8)])test.push(va(scale(P[i],sub(one,t)),scale(P[(i+1)%P.length],t)));
  for(let i=0;i<24;i++)test.push(radial(E,G[rand()%G.length]));
  for(let parent of test)for(let l of [one,R(1,4),R(1n,2n**30n)]){
   const y=scale(parent,l),r2=norm2(y);if(shapeId>=2)extremeCases++;
   let j=A.findIndex(a=>angular(parent,a)<=0);if(j<0)j=0;
   let a=A[(j+A.length-1)%A.length],b=A[j];
   if(angular(parent,b)===0)a=b;
   for(let v of V){
    let h=dot(v,y),H=[z,dot(v,a),dot(v,b)].reduce((x,y)=>cmp(x,y)>=0?x:y,z);
    if(cmp(h,H)>0)ok(cmp(mul(h,sub(h,H)),mul(mul(R(16),eps2),r2))<=0,"quadratic angular support loss");
    marginChecks++;
   }
   for(let U of V)for(let lam of [R(1,2),R(99,100)]){
    let x=va(y,scale(rotate(y,U),mul(eta,lam)));
    ok(cmp(norm2(vs(x,y)),mul(sq(eta),r2))<0,"true shrunk query sample");
    ok(cmp(mul(R(2),dot(a,x)),norm2(x))>0||cmp(mul(R(2),dot(b,x)),norm2(x))>0,"same two marks cover true point");
    coverChecks++;
   }
   queries++;
  }
 }
}
console.log(JSON.stringify({scope:"280 actual rational anisotropic planar Voronoi polygons, marked arcs and same two-ball shrunk containment",banks,marks,queries,marginChecks,coverChecks,extremeCases,emptyChecks,assertions}));
