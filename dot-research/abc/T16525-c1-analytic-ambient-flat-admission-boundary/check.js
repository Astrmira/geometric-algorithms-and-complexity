// Exact dyadic/rational physical unit-radius powers on the analytic ambient sheet with flat boundary.
// Admission is certified by psi(v)^2 <= 2^(-2M^2-2log2 M) < a*u, no floating point exp.
"use strict";
let assertions=0,banks=0,queries=0,labels=0,signs=0,inside=0,outside=0,admission=0,crossGroupSigns=0,commonChecks=0,maxExponent=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
const I=n=>[BigInt(n),0],D=e=>[1n,e],neg=a=>[-a[0],a[1]];
function add(a,b){let e=Math.max(a[1],b[1]);return [(a[0]<<BigInt(e-a[1]))+(b[0]<<BigInt(e-b[1])),e];}
const sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0],a[1]+b[1]],sq=a=>mul(a,a),sum=(...a)=>a.reduce(add,I(0)),sign=a=>a[0]<0n?-1:a[0]>0n?1:0;
function compare(a,b){return sign(sub(a,b));}
function digits(h,d){let a=[];for(let i=0;i<d;i++)a.push((h>>i)&1);return a;}
const lm=8,M=1<<lm,lc=4*lm;
for(let d=1;d<=2;d++){
 let n=1<<d,b=1,Bi=[],HH=[],T=[],bits=[];
 for(let i=0;i<d;i++){Bi.push(b);b*=48;}
 for(let h=0;h<n;h++){
   let a=digits(h,d);bits.push(a);
   HH.push(1+a.reduce((s,x,i)=>s+(3**x)*Bi[i],0));
   T.push(a.reduce((s,x,i)=>add(s,D(3*lc*(3**x)*Bi[i])),I(0)));
 }
 let H=Math.max(...HH),W=HH.map(h=>D(lc*(20*H-4*h))),off=[D(7),D(5)],U=W.map(w=>mul(I(8),w)),Q=[],P=[];banks++;
 for(let l=0;l<2;l++)for(let a=0;a<n;a++)for(let t=0;t<n;t++){
    let u=U[a],v=mul(D(lm),add(off[l],T[t])),u3=mul(sq(u),u),R=add(I(1),u3);
    ok(compare(u,D(6))<0&&sign(u)>0);
    ok(compare(v,D(lm))<=0&&sign(v)>=0);
    // a=1/64, u=8*2^-e. For |v|<=1/M, exp bound requires exponent below.
    ok(2*M*M+2*lm>u[1]+3);admission++;
    // Common point (0,1,0): dist^2-1 = u^2+u^6-1 + 4R v^2/(1+v^2).
    let v2=sq(v),cp=add(mul(sub(add(sq(u),sq(u3)),I(1)),add(I(1),v2)),mul(mul(I(4),R),v2));
    ok(sign(cp)<0);commonChecks++;
    Q.push({l,a,t,u,v,u3,R});
 }
 for(let j=0;j<2;j++)for(let h=0;h<n;h++){
    let vh=j?(h^(n-1)):h,y=mul(D(lm),add(off[j],T[vh]));
    P.push({j,h,vh,w:W[h],y});
 }
 queries+=Q.length;labels+=P.length;
 for(let p of P)for(let q of Q){
    let expect=false;
    if(p.j===q.l&&HH[p.h]>HH[q.a]){
     if(p.vh===q.t)expect=true;
     else{
      let j=0;while(bits[p.vh][j]===bits[q.t][j])j++;
      let E=(3**Math.min(bits[p.vh][j],bits[q.t][j]))*Bi[j],Delta=HH[p.h]-HH[q.a];
      ok(6*E-4*Delta!==0);expect=3*E>2*Delta;
     }
    }
    let w2=sq(p.w),u2=sq(q.u),y2=sq(p.y),v2=sq(q.v);
    let angDen=mul(add(I(1),y2),add(I(1),v2)),angNum=mul(I(2),sq(sub(p.y,q.v)));
    // True reference radius-1 power with actual p=(w,w^2 V(y)/2).
    let baseRef=sum(u2,neg(mul(I(2),mul(q.u,p.w))),mul(D(2),sq(w2)));
    let ref=add(mul(baseRef,angDen),mul(w2,angNum));
    ok(expect?sign(ref)<0:sign(ref)>0);
    // True actual center is (u,(1+u^3)V(v)); query radius EXACTLY 1.
    let baseAct=sum(baseRef,mul(I(2),q.u3),sq(q.u3),neg(mul(q.u3,w2)));
    let act=add(mul(baseAct,angDen),mul(mul(q.R,w2),angNum));
    ok(expect?sign(act)<0:sign(act)>0);maxExponent=Math.max(maxExponent,act[1]);
    signs++;if(expect)inside++;else outside++;if(p.j!==q.l)crossGroupSigns++;
 }
}
console.log(JSON.stringify({assertions,banks,queries,labels,signs,inside,outside,admission,commonChecks,crossGroupSigns,maxExponent}));
