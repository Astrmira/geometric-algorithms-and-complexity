"use strict";
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("den");let a=n<0n?-n:n,b=d;while(b){let v=a%b;a=b;b=v}return[n/a,d/a]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]),Q=x=>M(x,x),sg=x=>x[0]>0n?1:x[0]<0n?-1:0,C=(x,y)=>{let t=x[0]*y[1]-y[0]*x[1];return t>0n?1:t<0n?-1:0},ab=x=>x[0]<0n?N(x):x,mx=(x,y)=>C(x,y)>0?x:y,zero=F(0),one=F(1),two=F(2),p2=n=>F(1n,1n<<BigInt(n));
const dot=(x,y)=>x.reduce((s,v,i)=>A(s,M(v,y[i])),zero),norm=x=>dot(x,x),scale=(x,a)=>x.map(v=>M(v,a)),plus=(x,y)=>x.map((v,i)=>A(v,y[i])),sub=(x,y)=>x.map((v,i)=>S(v,y[i]));
let out={assertions:0,normalizedPowers:0,parentRestrictedTests:0,templateEvaluations:0,actualSelectedChildPointExclusions:0,planePowers:0,spherePowers:0,offsetCentered:0,slabCrossingTests:0,benignLevels:0,hardLevels:0,hardRatioChecks:0,quantizationInner:0,quantizationProjection:0,quantizationPowerChecks:0};
const assert=(v,m)=>{out.assertions++;if(!v)throw Error(m)};
function power(x,a,b,c){return A(S(M(a,norm(x)),M(two,dot(b,x))),c)}
const U=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,0,1]].map(x=>x.map(t=>F(t,4)));
const lam=F(1,3125),epsConst=F(1,256);
let powers=[];
for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-3;k<=3;k++){let t=[F(i,4),F(j,4),F(k,4)],n=norm(t);if(C(n,one)>0)continue;if((i*i+3*j*j+5*k*k)%3!==0&&C(n,one)!==0)continue;
 let d=A(one,n),a=D(S(one,n),d),b=scale(t,D(two,d));assert(C(A(Q(a),norm(b)),one)===0&&sg(a)>=0,"exact normalized coefficients");powers.push({a,b});out.normalizedPowers++;if(sg(a))out.spherePowers++;else out.planePowers++}
let parents=[[0,0,0],[1,2,1],[-2,1,1],[0,0,3]].map(v=>v.map(x=>F(x,4)));
let dirs=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,1,1],[-1,1,-1]].map(v=>v.map(x=>F(x,(v.filter(Boolean).length>1?2:1))));
for(let {a,b} of powers)for(let p of parents)for(let r of [one,p2(5),p2(32),p2(80)]){
 let aa=M(a,Q(r)),bb=scale(sub(b,scale(p,a)),r),L2=A(Q(aa),norm(bb)),mid=power(p,a,b,zero);assert(C(M(F(3),L2),Q(Q(r)))>=0,"restricted normalized lower");out.parentRestrictedTests++;
 for(let c of [F(-3),zero,F(4),N(mid),A(N(mid),D(Q(r),F(31)))]){
  if(C(c,N(mid))===0)out.offsetCentered++;
  let actual=U.map(u=>power(plus(p,scale(u,r)),a,b,c)),C0=power(p,a,b,c),largest=0;
  for(let i=0;i<U.length;i++){assert(C(actual[i],power(U[i],aa,bb,C0))===0,"exact restricted real power");out.templateEvaluations++;if(C(ab(actual[i]),ab(actual[largest]))>0)largest=i}
  assert(C(M(F(1156),Q(actual[largest])),L2)>=0,"five real evaluations unisolvent bound");
  for(let d of dirs){let uu=plus(U[largest],scale(d,lam));assert(C(norm(d),one)<=0,"within chosen real child");let y=plus(p,scale(uu,r)),v=power(y,a,b,c);assert(C(ab(v),M(epsConst,Q(r)))>0,"true point avoids normalized slab");out.actualSelectedChildPointExclusions++}
 }
}
// Exact exponent schedule (synthetic successful sizes 5^d, not an asserted hard family).
let H=0,B=0,E=0,levels=[],A_h=41,A_b=5;
for(let d of [8,80,700,7000]){
 assert(d>=H+B,"next hard size dominates prior stock log");
 while(B<H+d){levels.push({benign:true,before:E});B++;E+=A_b;levels[levels.length-1].after=E;levels[levels.length-1].Bc=B;out.benignLevels++;assert(H<=B&&E<=(A_h+A_b)*B,"benign ratio")}
 assert(H+B>=d&&H+B<=3*d+1,"hard parent log ratio");out.hardRatioChecks++;
 levels.push({benign:false,before:E});H+=d;E+=A_h*d;levels[levels.length-1].after=E;levels[levels.length-1].Bc=B;out.hardLevels++;assert(H<=B&&E<=(A_h+A_b)*B,"hard ratio");
}
let idx=0;for(let e=0;e<E;e+=17){while(levels[idx].after<=e)idx++;let l=levels[idx];assert(l.before<=e&&e<l.after,"last crossing parent eligible");assert((A_h+A_b)*l.Bc>=e+1,"benign count before crossing");out.slabCrossingTests++}
// Direct true power quantization witnesses at bounded rational points.
for(let {a,b} of powers.slice(0,30))for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
 let x=[F(i,11),F(j,9),F(i+j,19)],q=x.map(v=>F((v[0]*1024n+(v[0]>=0n?v[1]/2n:-v[1]/2n))/v[1],1024)),er=F(1,16),mid=power(x,a,b,zero);
 for(let c of [N(mid),S(N(mid),M(two,er)),S(N(mid),F(1,4)),A(N(mid),er)]){
 let fx=power(x,a,b,c),fq=power(q,a,b,c);assert(C(ab(S(fq,fx)),D(er,two))<=0,"uniform actual normalized power quantization");out.quantizationPowerChecks++;
 if(C(fx,N(M(two,er)))<0){assert(C(fq,N(er))<0,"true inward set retained");out.quantizationInner++}
 if(C(fq,N(er))<0){assert(sg(fx)<0,"hit projects to true original ball");out.quantizationProjection++}
 }
}
console.log(JSON.stringify(out));
