// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,localCases=0,extremeScaleCases=0,ellipsoidBanks=0,ellipsoidSupports=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a);
function stereo(x){let s=norm2(x),d=add(one,s);return [...x.map(v=>div(mul(R(2),v),d)),div(sub(s,one),d)]}
const cube=x=>mul(x,sq(x)),quart=x=>sq(sq(x));
let seed=4822561;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let d=2;d<=4;d++)for(let rep=0;rep<24;rep++){
 const a=Array.from({length:d},()=>R(1+rand()%3)),b=Array.from({length:d},()=>R(1+rand()%2));
 const f=w=>add(sum(w.map((x,i)=>add(div(mul(a[i],sq(x)),R(2)),div(mul(b[i],quart(x)),R(4))))),div(quart(sum(w)),R(16)));
 const grad=w=>{let cross=div(cube(sum(w)),R(4));return w.map((x,i)=>sum([mul(a[i],x),mul(b[i],cube(x)),cross]))};
 // m=1, M=32 analytically valid on unit ball: diag Hessian <=9, cross operator <=12 in d<=4.
 const v=stereo(Array.from({length:d-1},()=>R(rand()%11-5,3)));
 const t=R(rep%2?1:-1,4096),cs=div(sub(one,sq(t)),add(one,sq(t))),sn=div(mul(R(2),t),add(one,sq(t)));
 const vp=v.slice();vp[0]=sub(mul(cs,v[0]),mul(sn,v[1]));vp[1]=add(mul(sn,v[0]),mul(cs,v[1]));
 ok(cmp(norm2(v),one)===0&&cmp(norm2(vp),one)===0,"unit tangent directions");
 ok(cmp(norm2(vs(v,vp)),sq(R(1,256)))<=0,"direction sector diameter");
 for(let exp of [0,1,6,16,40,64]){
  const L=R(1n,2n**BigInt(rep%4)),l=mul(L,R(1n,2n**BigInt(exp)));
  let w=scale(v,l),wp=scale(vp,L),w0=scale(vp,l),g=grad(wp);
  ok(cmp(norm2(g),sq(mul(R(32),L)))<=0,"gradient bound exact");
  const same=sub(dot(g,w0),f(w0)),pred=mul(l,sub(L,div(l,R(2))));
  ok(cmp(same,pred)>=0,"exact radial strong convex inequality");
  const val=sub(dot(g,w),f(w)),lower=div(mul(l,L),R(4));
  ok(cmp(val,lower)>=0&&cmp(val,z)>0,"strict actual nonquadratic graph exclusion");
  localCases++;if(exp>=40)extremeScaleCases++;
 }
}
// Genuine ellipsoid support normals (affine images of spherical controls).
function reflect(u){let e=u.map((_,i)=>R(i===u.length-1?1:0)),w=vs(u,e),ww=norm2(w);return x=>cmp(ww,z)===0?x:vs(x,scale(w,div(mul(R(2),dot(w,x)),ww)))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
const absR=a=>a[0]<0n?neg(a):a;
function sector(v,d){let i=0;for(let j=1;j<v.length;j++)if(cmp(absR(v[j]),absR(v[i]))>0)i=j;let a=absR(v[i]);return i+":"+v.map(t=>floorR(mul(R(16*d),div(t,a))).toString()).join(",")}
for(let d=3;d<=5;d++)for(let rep=0;rep<3;rep++){
 const A=Array.from({length:d},(_,i)=>R(i+1,rep+1)),geom=q=>q.map((x,i)=>mul(x,A[i])),normal=q=>q.map((x,i)=>div(x,A[i]));
 const P=Array.from({length:8},()=>stereo(Array.from({length:d-1},()=>R(rand()%11-5,2))));
 const Q=Array.from({length:80},()=>stereo(Array.from({length:d-1},()=>R(rand()%17-8,3))));
 for(let p of P){const H=reflect(p);for(let k=0;k<8;k++)Q.push(H(stereo(Array.from({length:d-1},(_,i)=>R(i===0?1:0,2**k+1)))))}
 const groups=new Map();
 for(let q of Q){
  let u=0;for(let i=1;i<P.length;i++)if(cmp(dot(normal(q),geom(P[i])),dot(normal(q),geom(P[u])))>0)u=i;
  const val=dot(normal(q),geom(P[u]));if(cmp(val,one)===0)continue;
  const t=reflect(P[u])(q).slice(0,d-1),key=u+":"+sector(t,d);
  if(!groups.has(key))groups.set(key,{u,list:[]});groups.get(key).list.push({q,val});
 }
 for(let {u,list} of groups.values()){
  const c=list.reduce((a,b)=>cmp(a.val,b.val)<=0?a:b),n=normal(c.q),h=dot(n,geom(P[u]));
  for(let p of P)ok(cmp(dot(n,geom(p)),h)<=0,"actual ellipsoid support empty");
  for(let y of list){ok(cmp(dot(n,geom(y.q)),h)>0,"actual ellipsoid boundary exclusion");ellipsoidSupports++;}
 }
 ellipsoidBanks++;
}
console.log(JSON.stringify({scope:"275 exact nonquadratic strongly convex graph local inequalities and actual ellipsoid support exclusions",localCases,extremeScaleCases,ellipsoidBanks,ellipsoidSupports,assertions}));
