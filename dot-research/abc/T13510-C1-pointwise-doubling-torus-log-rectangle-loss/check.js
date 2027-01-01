// Packet 257 exact independent controls: dyadic CDF endpoints / actual spherical powers.
let assertions=0,state=9928877,stripMassChecks=0,concavityChecks=0,sphereChecks=0,equalities=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n};
const cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d===0n?0:1};
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const pow2=e=>e>=0?[1n<<BigInt(e),1n]:[1n,1n<<BigInt(-e)];
for(let j=0;j<=12;j++){
 const L=2**j;
 let U=pow2(2-3*L);
 for(let l=0;l<L;l++){
   let A=pow2(1-2*L+l),B=pow2(2-2*L+l),C=pow2(1-L-l-1);
   ok(cmp(mul(A,pow2(1-L-l)),U)===0,"constant product");
   ok(cmp(mul(sub(B,A),C),mul(U,[1n,2n]))===0,"unit-log strip mass");
   const s=L+l,t=3*L-s-1;ok(t===2*L-l-1,"complement endpoint");
   stripMassChecks++;
 }
 ok(cmp(sub(pow2(1-L),pow2(1-2*L)),mul(pow2(1-2*L),[(1n<<BigInt(L))-1n,1n]))===0,"ramp total");
}
function g(s){
 if(cmp(s,[1n,1n])>=0)return [0n,1n];
 let j=0;while(cmp(s,[1n,1n<<BigInt(j+1)])<0)j++;
 let L=1n<<BigInt(j);
 // g=1-2L + 2 L² (s-1/(2L)) = 1-3L+2L²s.
 return [ (1n-3n*L)*s[1]+2n*L*L*s[0],s[1] ];
}
for(let j=1;j<=12;j++){
 const L=2**j,den=2**(j+5),T=48;
 for(let z=0;z<500;z++){
   // T_j = 48 / 2^(j+5); both positive.
   let a=1+rnd(T-1),b=1+rnd(T-a);
   const r=add(g([BigInt(a),BigInt(den)]),g([BigInt(b),BigInt(den)]));
   ok(cmp(r,[BigInt(2-3*L),1n])<=0,"global concavity product bound");
   concavityChecks++;
 }
}
const sq=x=>x*x;
function circ(p,q){p=BigInt(p);q=BigInt(q);return [q*q-p*p,2n*p*q,q*q+p*p]}
function cart(a,b){
 const h=[3n*a[0]*b[2],3n*a[1]*b[2],4n*b[0]*a[2],4n*b[1]*a[2]];
 const D=5n*a[2]*b[2];
 ok(h.reduce((s,x)=>s+x*x,0n)===D*D,"S3 exact");
 return [h[0],h[1],h[2],D-h[3]];
}
function checkBall(a,b,tn,td){
 // center (5/(3 eta),0,5/(4 eta)), radius²=||c||²-1.
 const en=2n*td-tn,ed=td,cd=12n*en,C=[20n*ed,0n,15n*ed],rn=625n*ed*ed-144n*en*en;
 ok(en>0n&&rn>0n,"actual positive radius");
 const p=cart(a,b);
 const f=rn*p[3]*p[3]-C.reduce((s,c,i)=>s+sq(p[i]*cd-c*p[3]),0n);
 const s=[a[2]-a[0],a[2]],t=[b[2]-b[0],b[2]];
 const alt=sub([tn,td],add(s,t));
 ok((f<0n?-1:f===0n?0:1)===cmp(alt,[0n,1n]),"physical sphere sign");
 if(f===0n)equalities++;sphereChecks++;
}
for(let j=1;j<=12;j++){
 const tn=3n,td=1n<<BigInt(j+1);
 for(let z=0;z<512;z++){
   const q=2**Math.floor(j/2)+rnd(8);
   const a=circ(rnd(q+1),q),b=circ(rnd(q+1),q);
   checkBall(a,b,tn,td);
 }
}
for(let z=0;z<200;z++){
 let a=circ(rnd(15),32),b=circ(rnd(15),32);
 let T=add([a[2]-a[0],a[2]],[b[2]-b[0],b[2]]);
 if(T[0]===0n)continue;
 checkBall(a,b,T[0],T[1]);
}
console.log(JSON.stringify({scope:"257 pointwise-doubling extension and genuine ordinary-ball inner rectangle loss",stripMassChecks,concavityChecks,sphereChecks,equalities,assertions}));
