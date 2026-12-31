"use strict";
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}if(!d)throw Error("den");let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t;}return [n/a,d/a]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]),Q=x=>M(x,x),sg=x=>x[0]>0n?1:x[0]<0n?-1:0,C=(x,y)=>sg(S(x,y)),abs=x=>x[0]<0n?N(x):x,mx=(x,y)=>C(x,y)>=0?x:y,mn=(x,y)=>C(x,y)<=0?x:y,zero=F(0),one=F(1),two=F(2),p2=n=>F(1n,1n<<BigInt(n)),e=d=>p2(d*d+20*d),gap=d=>p2(3*d),amp=p2(10),eps=F(1,64),Kb=F(64),Mb=F(4),JK=F(1024),L=6;
let out={checks:0,depths:0,actualBranches:0,relativeOrders:0,realSandwichPairs:0,actualSphereSigns:0,innerPoints:0,outerExclusions:0,trueCoreInclusions:0,deepShellSigns:0,activePrefixTests:0,maxActivePrefixes:0,clippedVerticalCases:0};
const assert=(v,m)=>{out.checks++;if(!v)throw Error(m)};
function bits(n,len){return Array.from({length:len},(_,i)=>(n>>(len-1-i))&1)}
function end(B){let a=zero,b=one,H=zero;for(let i=0;i<B.length;i++){let j=i+1,g=gap(j),z=A(a,D(S(S(b,a),g),two));if(B[i]){a=A(z,g);H=A(H,j%2?N(e(j)):e(j))}else b=z}let r=A(one,M(amp,H)),d=A(one,Q(a));return {t:a,r,E:[D(S(one,Q(a)),d),D(M(two,a),d)],B:B.join("")}}
function circ(t){let d=A(one,Q(t));return [D(S(one,Q(t)),d),D(M(two,t),d)]}
const dot=(x,y)=>A(M(x[0],y[0]),M(x[1],y[1])),cross=(x,y)=>S(M(x[1],y[0]),M(x[0],y[1]));
const h=(p,s,E)=>S(Q(p.r),M(M(two,M(s,p.r)),dot(p.E,E)));
const power=(p,v,s,E,b,r2)=>S(A(A(Q(S(M(p.r,p.E[0]),M(s,E[0]))),Q(S(M(p.r,p.E[1]),M(s,E[1])))),Q(S(v,b))),r2);
const clamp=b=>mn(one,mx(zero,b));
function isqrt(x){if(!x)return 0n;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let b=(a+x/a)>>1n;if(b>=a)return a;a=b}}
function root(x){if(sg(x)<=0)return zero;let d=1n<<BigInt(Math.ceil(x[1].toString(2).length/2)+32);return F(isqrt(x[0]*d*d/x[1]),d)}
for(let j=0;j<=5;j++){
 let s=j?D(M(amp,e(j)),M(two,JK)):F(1,8);out.depths++;
 assert(C(s,D(M(amp,e(j+1)),JK))>0,"tail depth");if(j)assert(C(M(amp,e(j)),M(JK,s))>=0,"radial level");
 let P=[];for(let k=0;k<2**j;k++)for(let z=0;z<2;z++)P.push(end(bits(k,j).concat([z])));
 for(let k=0;k<P.length;k+=Math.max(1,Math.floor(P.length/12)))for(let q of [-64,0,4,64]){
   let cp=A(Q(P[k].r),M(F(q),s)),act=new Set();for(let p of P){let d=S(cp,Q(p.r));if(C(d,N(M(Mb,s)))>=0&&C(d,M(Kb,s))<=0)act.add(p.B.slice(0,j))}
   out.activePrefixTests++;out.maxActivePrefixes=Math.max(out.maxActivePrefixes,act.size);assert(act.size<=3,"active gap");
 }
 for(let z=0;z<5;z++){
   let m=j+L+z%3,B=bits((z*37+j*19)%(2**m),m),p=end(B.concat([0,1])),q=end(B.concat([1,0]));
   assert(C(S(q.t,p.t),gap(m+1))>=0,"gap");assert(C(abs(S(q.r,p.r)),M(two,M(amp,e(m+1))))<=0,"lacunarity");
   for(let dir of [F(-3),F(0),F(1,2),F(1),F(3)]){
     let E=circ(dir),sp=sg(cross(p.E,E)),sqv=sg(cross(q.E,E));if(!sp||sp!==sqv)continue;out.actualBranches++;
     let lo=C(h(p,s,E),h(q,s,E))<0?p:q,hi=lo===p?q:p,W=M(M(two,M(s,hi.r)),S(dot(lo.E,E),dot(hi.E,E))),Hd=S(h(hi,s,E),h(lo,s,E));
     assert(sg(W)>0,"true monotonicity");assert(C(abs(S(Hd,W)),M(eps,W))<=0,"relative exact");out.relativeOrders++;
     let ms=D(W,F(17)),Cp=A(h(hi,s,E),ms),mi=A(ms,M(S(one,eps),W)),ma=A(ms,M(A(one,eps),W)),dt=S(Cp,h(lo,s,E));
     assert(C(mi,dt)<=0&&C(dt,ma)<=0,"sandwich");out.realSandwichPairs++;
     let rt=root(dt),rs=root(ms);
     for(let b of [F(-1,3),F(1,2),F(4,3)]){
       let v0=clamp(b),U0=Q(S(v0,b)),r2=A(A(Cp,U0),Q(s));assert(sg(r2)>0,"true radius²");
       if(C(v0,b)!==0)out.clippedVerticalCases++;
       for(let f of [F(-2),F(-1,2),zero,F(1,2),F(2)]){
         let v=A(v0,M(f,rt));if(C(v,zero)<0||C(v,one)>0)continue;
         let U=S(Q(S(v,b)),U0),Pwr=power(lo,v,s,E,b,r2);
         assert(C(Pwr,S(U,dt))===0,"actual squared distance");out.actualSphereSigns++;
         if(C(U,mi)<0){assert(sg(Pwr)<0,"actual inner sphere");out.innerPoints++}
         if(C(U,ma)>=0){assert(sg(Pwr)>=0,"actual outer exclusion");out.outerExclusions++}
         let F0=S(A(Q(lo.r),Q(S(v,b))),S(r2,Q(s)));if(C(F0,N(M(Mb,s)))<0){assert(sg(Pwr)<0,"true core");out.trueCoreInclusions++}
       }
       if(C(v0,b)===0){let v=A(v0,M(F(1,2),rs));if(C(v,one)<=0){assert(sg(power(lo,v,s,E,b,r2))<0&&sg(power(hi,v,s,E,b,r2))<0,"actual inner endpoint rectangle");out.innerPoints+=2}}
     }
   }
 }
 let E=circ(F(1,3));for(let b of [F(-1,3),F(1,2),F(4,3)])for(let p of P.slice(0,3))for(let a of [F(0),F(1,4),F(1,2)])for(let z of [F(-3),F(0),F(3),F(128)]){
   let v=clamp(A(clamp(b),a)),v0=clamp(b),U=S(Q(S(v,b)),Q(S(v0,b))),Cp=A(A(Q(p.r),U),M(z,s)),r2=A(A(Cp,Q(S(v0,b))),Q(s));
   if(sg(r2)<=0)continue;let Pwr=power(p,v,s,E,b,r2),F0=S(A(Q(p.r),Q(S(v,b))),S(r2,Q(s))),d=S(Cp,Q(p.r));out.actualSphereSigns++;
   if(C(F0,N(M(Mb,s)))<0){assert(sg(Pwr)<0,"actual coaxial core");out.trueCoreInclusions++}
   if(C(d,M(Kb,s))>=0&&sg(Pwr)<0&&C(F0,N(M(Mb,s)))>=0){assert(C(abs(F0),M(Mb,s))<=0,"actual shell");out.deepShellSigns++}
 }
}
console.log(JSON.stringify(out));
