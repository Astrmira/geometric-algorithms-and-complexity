'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},eq=(a,b)=>cmp(a,b)===0,Z=R(0),O=R(1),fmt=a=>a[0]+'/'+a[1];
const dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Z);
function circ(t){let den=add(O,sq(t));return [div(sub(O,sq(t)),den),div(mul(R(2),t),den)]}
function stereo(u){let n=dot(u,u),den=add(O,n);return [div(sub(O,n),den),...u.map(x=>div(mul(R(2),x),den))]}
function projCmp(dp,nu,nv,k){
 // exact comparison dp/sqrt(nu nv) with rational k.
 let ds=cmp(dp,Z),ks=cmp(k,Z);
 if(ds!==ks)return ds<ks?-1:1;
 if(ds===0)return 0;
 let s=cmp(sq(dp),mul(sq(k),mul(nu,nv)));
 return ds>0?s:-s;
}
function calc(a,b,c,s){
 assert(eq(add(sq(c),sq(s)),O)&&cmp(c,a)>0&&cmp(sub(sq(c),sq(s)),a)<=0&&cmp(a,b)>=0,'anchor scope');
 let z0=div(a,c),k=div(sub(b,sq(z0)),sub(O,sq(z0)));
 return k;
}
function actualBank(a,b,c,s,d){
 const k=calc(a,b,c,s),u=[];
 // actual rational stereographic sphere samples, not assumed comparability.
 let v=Array(d-1).fill(0);
 function rec(j){if(j===v.length){let z=stereo(v.map(x=>R(x,7)));if(cmp(sub(mul(c,z[0]),mul(s,abs(z[1]))),a)>0)u.push(z);return}
 for(let i=-3;i<=3;i++){v[j]=i;rec(j+1)}
 }
 rec(0);
 let pairs=0,zero=0,threshold=0,independent=0,eqThreshold=0;
 for(let i=0;i<u.length;i++)for(let j=0;j<i;j++){
   let U=u[i],V=u[j],p=U.slice(2),q=V.slice(2),nu=dot(p,p),nv=dot(q,q),dp=dot(p,q),full=dot(U,V);pairs++;
   if(eq(nu,Z)||eq(nv,Z)){zero++;assert(cmp(full,a)>0,'residual-zero universal service');continue}
   let pc=projCmp(dp,nu,nv,k);
   if(pc===0)eqThreshold++;
   if(pc>=0){threshold++;assert(cmp(full,b)>0,'projection threshold strict service')}
   if(cmp(full,b)<=0){independent++;assert(pc<0,'independent implies strict code')}
 }
 return {a:fmt(a),b:fmt(b),c:fmt(c),s:fmt(s),d,kappa:fmt(k),sites:u.length,pairs,zero,threshold,eqThreshold,independent};
}
let banks=[];
const specs=[
 [R(1,2),R(1,2),R(4,5),R(3,5)],
 [R(1,2),R(2,5),R(4,5),R(3,5)],
 [R(1,2),R(1,2),R(3,5),R(4,5)],
 [R(1,2),R(1,2),R(119,169),R(120,169)],
 [R(3,4),R(3,4),R(12,13),R(5,13)],
 [R(7,10),R(3,5),R(4,5),R(3,5)],
 [R(3,5),R(3,5),R(4,5),R(3,5)],
 [R(2,5),R(1,5),R(3,5),R(4,5)],
 [R(2,5),R(2,5),R(4,5),R(3,5)],
 [R(1,5),R(-1,5),R(3,5),R(4,5)],
 [R(9,10),R(4,5),R(24,25),R(7,25)],
 [R(4,5),R(4,5),R(12,13),R(5,13)]
];
for(let spec of specs)for(let d of [3,4])banks.push(actualBank(...spec,d));
function lift(a,b,c,s,zpar,code){
 let k=calc(a,b,c,s),[zz,rr]=circ(zpar),U=code.map(x=>[zz,Z,...x.map(y=>mul(rr,y))]);
 assert(cmp(mul(c,zz),a)>0,'both caps actual strict');
 let n=0;for(let i=0;i<code.length;i++){assert(eq(dot(code[i],code[i]),O),'unit code');for(let j=0;j<i;j++){
  assert(cmp(dot(code[i],code[j]),k)<0&&cmp(dot(U[i],U[j]),b)<0,'actual lifted independence');n++
 }}
 return {a:fmt(a),b:fmt(b),c:fmt(c),z:fmt(zz),kappa:fmt(k),sites:code.length,pairs:n,dimension:U[0].length};
}
const ortho=[[O,Z],[Z,O],[neg(O),Z],[Z,neg(O)]],anti=[[O],[neg(O)]],tri=[[O,Z],[R(-3,5),R(4,5)],[R(-3,5),R(-4,5)]];
let lifts=[
 lift(R(1,2),R(1,2),R(4,5),R(3,5),R(9,20),ortho),
 lift(R(1,2),R(1,2),R(3,5),R(4,5),R(3,10),anti),
 lift(R(1,2),R(1,2),R(119,169),R(120,169),R(2,5),tri),
 lift(R(3,5),R(3,5),R(4,5),R(3,5),R(1,3),anti),
 lift(R(2,5),R(2,5),R(4,5),R(3,5),R(1,2),ortho)
// last candidate may violate within threshold if zz=.6 gives zz²=.36<.4, fine.
];
let equalityCases=[];
for(let [a,c,s,zpar,k,xi] of [[R(1,2),R(4,5),R(3,5),R(9,20),Z,[Z,O]],[R(1,2),R(4,5),R(3,5),R(9,20),R(-3,5),[R(-3,5),R(4,5)]],[R(9,10),R(285,293),R(68,293),R(1,7),R(7,25),[R(7,25),R(24,25)]]]){
 let z0=div(a,c),b=add(sq(z0),mul(sub(O,sq(z0)),k)),kap=calc(a,b,c,s),[zz,rr]=circ(zpar);assert(eq(k,kap)&&cmp(mul(c,zz),a)>0&&eq(dot(xi,xi),O)&&eq(xi[0],k),'exact projected boundary');let actual=add(sq(zz),mul(sq(rr),k));assert(cmp(actual,b)>0,'strict open cap at projected equality');equalityCases.push({a:fmt(a),b:fmt(b),c:fmt(c),k:fmt(k),actual:fmt(actual)});
}
let aClosed=R(16,25),bClosed=R(53,125),cClosed=R(4,5),zClosed=R(4,5),rClosed=R(3,5),kClosed=calc(aClosed,bClosed,cClosed,R(3,5));assert(eq(kClosed,R(-3,5))&&eq(mul(cClosed,zClosed),aClosed)&&eq(add(sq(zClosed),mul(sq(rClosed),kClosed)),bClosed),'closed equality exact');
let identities=0;
for(let a of [R(1,4),R(2,5),R(1,2),R(3,5),R(4,5),R(9,10)])for(let m=2;m<=32;m++){
 let c2=div(mul(R(m),sq(a)),add(O,mul(R(m-1),a)));
 let kap=div(sub(mul(a,c2),sq(a)),sub(c2,sq(a)));
 assert(eq(kap,R(-1,m-1)),'Gram threshold exact');identities++
}
let marginChecks=0;
for(let g of [R(1,100),R(3,50),R(62,1000),R(7,100),R(1,10)]){
 let a=add(R(1,2),g),b=sub(R(1,2),g),c2=div(add(O,b),R(2)),
 numerator=sub(mul(b,c2),sq(a)),formula=sub(sub(R(1,8),mul(R(2),g)),mul(R(1,2),sq(g)));
 assert(eq(numerator,formula),'margin numerator identity');marginChecks++
}
let out={banks:banks.length,sites:banks.reduce((s,x)=>s+x.sites,0),pairs:banks.reduce((s,x)=>s+x.pairs,0),projectionThreshold:banks.reduce((s,x)=>s+x.threshold,0),zeroResidual:banks.reduce((s,x)=>s+x.zero,0),thresholdEquality:banks.reduce((s,x)=>s+x.eqThreshold,0),independentPairs:banks.reduce((s,x)=>s+x.independent,0),liftBanks:lifts.length,liftPairs:lifts.reduce((s,x)=>s+x.pairs,0),identities,marginChecks,projectedEqualityCases:equalityCases,closedEquality:{a:fmt(aClosed),b:fmt(bClosed),k:fmt(kClosed)},banks,lifts};
console.log(JSON.stringify(out,null,2));