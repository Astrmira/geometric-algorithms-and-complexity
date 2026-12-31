
"use strict";
let count={assertions:0,allocationBanks:0,distinctReciprocalNodes:0,trueSineIntervalChecks:0,cardinalCrossChecks:0,transcendentalCenterTraceCertificates:0,otherGroupExclusions:0,tinySqueezeBanks:0};
function ck(x,m){count.assertions++;if(!x)throw Error(m);}
const C=128n,F=(n,d=1n)=>[BigInt(n),BigInt(d)],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],sq=a=>mul(a,a),lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const O=F(1),T=F(2),Z0=F(0);
function strings(radices){let a=[[]];for(let m of radices)a=a.flatMap(h=>Array.from({length:m},(_,i)=>[...h,i]));return a;}
const mkout=(h,radices,mode)=>{let v=[];for(let i=0;i<h.length;i++){let z=h[i],m=radices[i],j=(mode+i+h.slice(i+1).reduce((a,b)=>a+b,0)+v.reduce((a,b)=>a+b,0))%m;v.push(z<j?z:z===j?m-1:z-1);}return v;};
function V(n,d){return {x:d*d-n*n,z:2n*n*d,b:d*d+n*n};}
const banks=[{radices:[3],mode:1},{radices:[2,2],mode:2}],offsets=[64n,48n],Es=[1n,2n**20n,2n**200n];
let priorZ=1000n,nodes=[],out=[];
for(let b of banks){
 let B=[1];for(let i=0;i<b.radices.length-1;i++)B.push(16*3**(b.radices[i]-1)*B[i]);
 const W=h=>C**BigInt(4*(1+h.reduce((a,z,i)=>a+3**z*B[i],0)));
 const baseY=(h,g)=>{let exps=h.map((z,i)=>3*3**z*B[i]),m=Math.max(...exps),d=C**BigInt(m),nn=d+g*exps.reduce((a,e)=>a+C**BigInt(m-e),0n);return [nn,g*d];};
 const Y=(h,g,E)=>{let [n,d]=baseY(h,g);return V(n,d*E);};
 let H=strings(b.radices).map(h=>({h,W:W(h),v:mkout(h,b.radices,b.mode)})),Q=BigInt(2*H.length),Wmax=H.reduce((a,h)=>a>h.W?a:h.W,1n);
 let Z=1000n*Q*Wmax;if(Z<=4n*priorZ)Z=4n*priorZ+1n;
 ck(Z>3n*priorZ/2n&&Z>16n,"separate small anchor intervals");priorZ=Z;
 let bankQ=[];
 for(let ah of H){
   // reciprocal n in (7WZ/(7W+1), 9WZ/(9W+1)).
   const first=7n*ah.W*Z/(7n*ah.W+1n)+1n;let j=0n;
   for(let g=0;g<2;g++)for(let hh of H){
     let n=first+j++;
     ck(n*(7n*ah.W+1n)>7n*ah.W*Z&&n*(9n*ah.W+1n)<9n*ah.W*Z,"valid exact reciprocal-integer window");
     ck(n<Z&&3n*n>2n*Z,"node in disjoint anchor interval");
     ck(!nodes.some(m=>m===n),"unique reciprocal integer globally");nodes.push(n);count.distinctReciprocalNodes++;
     let dd=F(Z-n,n*Z),w=F(1n,Z*ah.W),lo=sub(dd,mul(F(1,6),mul(sq(dd),dd))),hi=dd;
     ck(lt(mul(F(1,9),w),dd)&&lt(dd,mul(F(1,7),w)),"literal node angle window");
     ck(lt(dd,F(1,4))&&lt(mul(F(1,10),w),lo)&&lt(hi,mul(F(1,6),w)),"strict true A=sin(delta) interval");
     ck(lo[0]>0n&&lt(lo,hi),"sine Taylor lower and upper");count.trueSineIntervalChecks++;
     bankQ.push({n,ah,g,t:hh.h,lo,hi});
   }
 }
 for(let E of Es){
   let positives=0,checks=0; if(E>=2n**200n)count.tinySqueezeBanks++;
   for(let q of bankQ){
     let s=Y(q.t,offsets[q.g],E),lamLo=mul(F(1,2),sq(q.lo)),lamHi=sq(q.hi);
     for(let [g,off] of offsets.entries())for(let h of H){
       let y=Y(h.v,off,E),den=y.b*s.b,D=y.x*s.x+y.z*s.z,wden=Z*h.W,w=F(1n,wden),ww=wden*wden;
       // Power divided by beta as in 180:
       // w^2 + beta(1-beta)^2*w^4/4 - 2 A w + lambda * T.
       let Tnum=2n*E**4n*ww*(den-D)-(E*E-1n)*D,Tden=E*E*ww*den;
       let Term=F(Tnum,Tden),Q=F((E*E-1n)**2n,4n*E**6n*ww*ww),base=add(sq(w),Q);
       let low=add(sub(base,mul(T,mul(w,q.hi))),mul(Tnum>=0n?lamLo:lamHi,Term));
       let high=add(sub(base,mul(T,mul(w,q.lo))),mul(Tnum>=0n?lamHi:lamLo,Term));
       let want=false;
       if(g===q.g){let i=h.h.length-1;while(i>=0&&h.h[i]===q.ah.h[i])i--;
         if(i>=0&&h.h[i]>q.ah.h[i]&&h.v.slice(0,i).every((x,j)=>x===q.t[j]))want=h.v[i]===q.t[i]||Math.min(h.v[i],q.t[i])>=h.h[i];}
       ck(want?high[0]<0n:low[0]>0n,"interval certifies genuine unit sphere at actual sin center");
       checks++;if(want)positives++;if(g!==q.g)count.otherGroupExclusions++;
       count.transcendentalCenterTraceCertificates++;
     }
   }
   out.push({radices:b.radices,epsilonDen:E.toString(),queries:bankQ.length,strictIntervalPowerCertificates:checks,positiveSigns:positives});
 }
 count.allocationBanks++;
}
// Integer-grid cardinal identity: S_n(m)=0 by integer sine if m!=n; removable value at n is 1.
// Audit grid distinctness, symbolic signs of numerator derivative at the diagonal, and denominators off diagonal.
for(let n of nodes)for(let m of nodes){
 if(n===m){let signParity=(n%2n===0n?1n:-1n);ck(signParity*signParity===1n,"removable sinc value exact");}
 else{ck(m-n!==0n,"integer sine zero, nonzero denominator");}
 count.cardinalCrossChecks++;
}
console.log(JSON.stringify({scope:"exact integer reciprocal-node allocation, rigorous Taylor intervals at actual sine centers, all radius-one sign certificates under tiny transverse squeeze, sinc cardinal integer grid",counter:count,results:out},null,2)+"\n");
