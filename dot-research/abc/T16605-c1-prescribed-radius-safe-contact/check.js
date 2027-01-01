// Independent rational polynomial controls: actual center graph, radius,
// body power computed by symbolic multiplication, exact derivative and boxes.
"use strict";
let assertions=0,banks=0,contacts=0,positiveBoxes=0,negativeBoxes=0,singularContacts=0,noContact=0,actualPowers=0,strictPerturbations=0,radicalIdentities=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>a[0]<0n?neg(a):a,sq=a=>mul(a,a),sum=a=>a.reduce(add,Z);
const imin=a=>a.reduce((p,q)=>cmp(p,q)<=0?p:q),imax=a=>a.reduce((p,q)=>cmp(p,q)>=0?p:q);
const iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],im=(a,b)=>{const z=[mul(a[0],b[0]),mul(a[0],b[1]),mul(a[1],b[0]),mul(a[1],b[1])];return [imin(z),imax(z)];};
const C=a=>new Map([["0,0",a]]),X=new Map([["1,0",O]]),Y=new Map([["0,1",O]]);
const parts=k=>k.split(",").map(Number);
function pa(a,b){const c=new Map(a);for(const [k,v] of b)c.set(k,add(c.get(k)||Z,v));return c;}
function ps(a,b){return pa(a,new Map([...b].map(([k,v])=>[k,neg(v)])));}
function pm(a,b){const c=new Map();for(const [k,v] of a)for(const [l,w] of b){const [i,j]=parts(k),[h,t]=parts(l),key=(i+h)+","+(j+t);c.set(key,add(c.get(key)||Z,mul(v,w)));}return c;}
const scale=(a,c)=>pm(a,C(c)),pp=a=>pm(a,a);
function der(a,d){const b=new Map();for(const [k,v] of a){const e=parts(k);if(!e[d])continue;const k0=e[d]--;b.set(e.join(","),mul(v,Q(k0)));}return b;}
function ieval(a,x,y){let z=[Z,Z];for(const [k,v] of a){const [i,j]=parts(k);let w=[v,v];for(let t=0;t<i;t++)w=im(w,x);for(let t=0;t<j;t++)w=im(w,y);z=iadd(z,w);}return z;}
const ev=(a,x,y)=>ieval(a,[x,x],[y,y])[0], hess=a=>[[der(der(a,0),0),der(der(a,0),1)],[der(der(a,1),0),der(der(a,1),1)]],value0=a=>ev(a,Z,Z);
const f0=scale(X,Z), f1=pa(pa(scale(pp(X),Q(1,8)),scale(pp(Y),Q(1,16))),scale(pm(X,Y),Q(1,32)));
function radius(g,b){return pa(pa(C(O),scale(X,g)),scale(pp(X),b));}
const list=[
 {name:"non_tangent_pd",f:f1,g:Q(3,5),b:Z,n:[Q(4,5),Q(-4,5)],type:"positive"},
 {name:"critical_tangent_pd",f:f1,g:O,b:Q(-1,2),n:[Z],type:"positive"},
 {name:"critical_tangent_negative",f:f1,g:O,b:Q(1,2),n:[Z],type:"negative"},
 {name:"radial_negative",f:f0,g:Z,b:O,n:[O,neg(O)],type:"negative"},
 {name:"psd_singular",f:f0,g:Z,b:Q(1,2),n:[O,neg(O)],type:"singular"},
 {name:"no_stationary",f:f1,g:Q(5,4),b:Z,n:[],type:"none"}
];
function power(f,r,p){return ps(pa(pa(pp(ps(X,C(p[0]))),pp(ps(Y,C(p[1])))),pp(ps(f,C(p[2])))),pp(r));}
const H=Q(1,128),box=[neg(H),H],E=Q(1,4096);
for(const bank of list){
 banks++;const {f,g,b,n,type}=bank,r=radius(g,b),Hr=hess(r),Hf=hess(f);
 if(!n.length){ok(cmp(sq(g),O)>0);noContact++;continue;}
 for(const z of n){
  const p=[neg(g),Z,z],F=power(f,r,p),HF=hess(F);contacts++;
  ok(eq(sum(p.map(sq)),O));ok(eq(value0(F),Z));ok(eq(value0(der(F,0)),Z));ok(eq(value0(der(F,1)),Z));
  // Compare the contact matrix to direct symbolic derivatives.
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const ai=i===0?g:Z,aj=j===0?g:Z;
   const expect=sub(sub(sub(i===j?O:Z,mul(ai,aj)),value0(Hr[i][j])),mul(z,value0(Hf[i][j])));
   ok(eq(value0(HF[i][j]),mul(Q(2),expect)));
  }
  if(type==="singular"){ok(eq(value0(HF[0][0]),Z)&&eq(value0(HF[0][1]),Z)&&cmp(value0(HF[1][1]),Z)>0);singularContacts++;}
  else for(const dx of [neg(E),Z,E])for(const dy of [neg(E),Z,E])for(const dz of [neg(E),Z,E]){
   const pp0=[add(p[0],dx),dy,add(p[2],dz)],G=power(f,r,pp0),HG=hess(G);
   const a=ieval(HG[0][0],box,box),c=ieval(HG[1][1],box,box),cross=ieval(HG[0][1],box,box);
   if(type==="positive"){
    const m=imax(cross.map(abs));ok(cmp(a[0],m)>0&&cmp(c[0],m)>0);positiveBoxes++;
   }else{ok(cmp(a[1],Z)<0);negativeBoxes++;}
   // Physical power identity, not lifted sign postulated.
   for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
    const x=Q(i,512),y=Q(j,512),zz=ev(f,x,y),rr=ev(r,x,y);
    ok(cmp(rr,Z)>0);const direct=sub(sum([sq(sub(x,pp0[0])),sq(sub(y,pp0[1])),sq(sub(zz,pp0[2]))]),sq(rr));
    ok(eq(ev(G,x,y),direct));actualPowers++;
    // True power subtraction cancels the radius field exactly.
    const a1=ev(G,x,y),a2=ev(F,x,y),diff=sum([x,y,zz].map((v,j)=>sub(sq(sub(v,pp0[j])),sq(sub(v,p[j])))));
    ok(eq(sub(a1,a2),diff));radicalIdentities++;
   }
  }
  for(const t of [E,neg(E)]){
   const moved=p.map(v=>mul(add(O,t),v)),G=power(f,r,moved);
   ok(cmp(value0(G),Z)===cmp(t,Z));strictPerturbations++;
  }
 }
}
console.log(JSON.stringify({assertions,banks,contacts,positiveBoxes,negativeBoxes,singularContacts,noContact,actualPowers,radicalIdentities,strictPerturbations}));
