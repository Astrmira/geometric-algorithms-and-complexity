// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,banks=0,queries=0,caps=0,coverChecks=0,farCaps=0,sectorChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const vs=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a);
function stereo(x){let s=norm2(x),d=add(one,s);return [...x.map(v=>div(mul(R(2),v),d)),div(sub(s,one),d)]}
function reflect(u){let e=u.map((_,i)=>R(i===u.length-1?1:0)),w=vecsub(u,e),ww=norm2(w);return x=>cmp(ww,z)===0?x:vecsub(x,vs(w,div(mul(R(2),dot(w,x)),ww)))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
const absR=a=>a[0]<0n?neg(a):a;
let seed=6490345;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function uniq(P){const Q=new Map();for(let p of P)Q.set(p.map(v=>v.join("/")).join(","),p);return [...Q.values()]}
function sector(v,d){
 let i=0;for(let j=1;j<v.length;j++)if(cmp(absR(v[j]),absR(v[i]))>0)i=j;
 const a=absR(v[i]);ok(cmp(a,z)>0,"nonzero tangent");
 const js=v.map(t=>floorR(mul(R(16*d),div(t,a))).toString());
 return i+":"+js.join(",");
}
for(let d=2;d<=5;d++)for(let trial=0;trial<6;trial++){
 let P=uniq(Array.from({length:8},()=>stereo(Array.from({length:d-1},()=>R(rand()%13-6,trial%2?20:3)))));
 ok(P.length>=2,"stock");
 const tests=[...P];
 for(let rep=0;rep<80;rep++)tests.push(stereo(Array.from({length:d-1},()=>R(rand()%21-10,3))));
 for(let p of P){
   let H=reflect(p);tests.push(vs(p,R(-1)));
   for(let rep=0;rep<4;rep++){
    const dir=Array.from({length:d-1},(_,i)=>R(i===0?1:rand()%7-3,4));
    for(let v of [R(1,2),R(1,8),R(1,32),R(1,512)])tests.push(H(stereo(vs(dir,v))));
   }
 }
 const Q=uniq(tests),groups=new Map();
 for(let x of Q){
  ok(cmp(norm2(x),one)===0,"actual unit site");let u=0;
  for(let i=1;i<P.length;i++)if(cmp(dot(P[i],x),dot(P[u],x))>0)u=i;
  const val=dot(P[u],x);if(cmp(val,one)===0)continue;
  ok(cmp(val,R(-1))>0,"nearest antipode impossible");
  const v=reflect(P[u])(x).slice(0,d-1),key=u+";"+sector(v,d);
  if(!groups.has(key))groups.set(key,{u,list:[]});groups.get(key).list.push({x,val,v});queries++;
 }
 for(let {u,list} of groups.values()){
  const c=list.reduce((a,b)=>cmp(a.val,b.val)<=0?a:b);
  if(cmp(c.val,z)<0)farCaps++;
  for(let p of P)ok(cmp(dot(c.x,p),c.val)<=0,"strict cap empty all old");
  ok(cmp(dot(c.x,P[u]),c.val)===0,"tangent cap");
  for(let y of list){
    let vv=dot(y.v,c.v);
    ok(cmp(vv,z)>0&&cmp(mul(R(4),sq(vv)),mul(norm2(y.v),norm2(c.v)))>0,"same sector tangent cos >1/2");sectorChecks++;
    ok(cmp(dot(c.x,y.x),c.val)>0,"finite nearest-sector cap coverage");coverChecks++;
  }
  caps++;
 }
 banks++;
}
console.log(JSON.stringify({scope:"273 exact rational spherical Voronoi sector finite controls in d2..5",banks,queries,caps,farCaps,coverChecks,sectorChecks,assertions}));
