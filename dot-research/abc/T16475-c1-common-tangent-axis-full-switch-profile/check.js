// Exact outward-dyadic power of actual tangent balls implementing full Chapter9 b=1 switch comparisons.
"use strict";
const B=32768n,S=1n<<B;
let assertions=0,banks=0,queries=0,labels=0,signs=0,inside=0,outside=0,sphericalSigns=0;
function ok(x){assertions++;if(!x)throw new Error("assertion "+assertions);}
function floor(a,b){if(b<=0n)throw new Error("bad denominator");let q=a/b;return a<0n&&a%b!==0n?q-1n:q;}
function ceil(a,b){return -floor(-a,b);}
const I=x=>[BigInt(x)*S,BigInt(x)*S], D=e=>{const x=1n<<(B-BigInt(e));return [x,x];};
const min=a=>a.reduce((p,q)=>p<q?p:q),max=a=>a.reduce((p,q)=>p>q?p:q);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]],minus=(a,b)=>plus(a,neg(b));
function mul(a,b){const v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [floor(min(v),S),ceil(max(v),S)];}
function div(a,b){if(b[0]<=0n)throw new Error("nonpositive interval divide");const l=[],h=[];for(let u of a)for(let v of b){l.push(floor(u*S,v));h.push(ceil(u*S,v));}return [min(l),max(h)];}
function sqrtInt(n){if(n<0n)throw new Error("negative root");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function sqrt(a){if(a[0]<0n)throw new Error("negative interval root");let lo=sqrtInt(a[0]*S),hi=sqrtInt(a[1]*S);if(hi*hi<a[1]*S)hi++;return [lo,hi];}
const sq=x=>mul(x,x),rat=(a,b)=>div(I(a),I(b)),sum=(...a)=>a.reduce(plus,I(0));

let crossGroupSigns=0,equalOutputSigns=0,sphereStartRadiusChecks=0,unitRadiusChecks=0;
function chart(name,u,v){
 const u2=sq(u),v2=sq(v),v3=mul(v2,v);
 if(name==="sphere"||name==="cylinder"){
   const Z=sqrt(minus(minus(I(1),v2),name==="sphere"?u2:I(0)));
   return {Z,gv:neg(div(v,Z))};
 }
 const g=sum(neg(mul(D(1),v2)),mul(D(3),mul(u,v)),mul(D(2),u2),neg(mul(D(3),v3)));
 const gv=sum(neg(v),mul(D(3),u),neg(mul(rat(3,8),v2)));
 return {Z:plus(I(1),g),gv};
}
function digits(h,d){let a=[];for(let i=0;i<d;i++)a.push((h>>i)&1);return a;}
for(let d=1;d<=2;d++){
 const n=1<<d,Bi=[],HH=[],T=[],bits=[];
 let b=1;for(let i=0;i<d;i++){Bi.push(b);b*=48;}
 for(let h=0;h<n;h++){
  let a=digits(h,d);bits.push(a);HH.push(1+a.reduce((z,x,i)=>z+(3**x)*Bi[i],0));
  let tt=I(0);for(let i=0;i<d;i++)tt=plus(tt,D(24*(3**a[i])*Bi[i]));T.push(tt);
 }
 const W=HH.map(h=>D(12000-32*h)),U=W.map(w=>mul(I(8),w)),off=[D(7),D(5)];
 for(const name of ["sphere","cylinder","mixed_cubic"]){
  const Q=[],P=[];banks++;
  for(let l=0;l<2;l++)for(let a=0;a<n;a++)for(let t=0;t<n;t++){
   const u=U[a],v=plus(off[l],T[t]),Z=chart(name,u,v).Z,rad2=plus(sq(v),sq(Z));
   ok(rad2[0]>0n);
   if(name==="sphere"){const z=plus(rad2,sq(u));ok(z[0]<=S&&z[1]>=S);sphereStartRadiusChecks++;}
   if(name==="cylinder"){ok(rad2[0]<=S&&rad2[1]>=S);unitRadiusChecks++;}
   const common=minus(sum(sq(u),sq(v),sq(minus(Z,I(1)))),rad2);ok(common[1]<0n);
   Q.push({l,a,t,u,v,Z});
  }
  // Use different bijective output address orders in the two groups.
  for(let j=0;j<2;j++)for(let h=0;h<n;h++){
   let vh=j?(h^(n-1)):h,w=W[h],y=plus(off[j],T[vh]),C=chart(name,w,y),L=minus(C.Z,mul(y,C.gv));
   ok(L[0]>0n);let z=div(sq(w),mul(I(2),L));ok(z[0]>0n);
   P.push({j,h,vh,x:w,y:neg(mul(z,C.gv)),z});
  }
  queries+=Q.length;labels+=P.length;
  for(const p of P)for(const q of Q){
    let expect=false;
    if(p.j===q.l&&HH[p.h]>HH[q.a]){
     if(p.vh===q.t){expect=true;equalOutputSigns++;}
     else{
      let j=0;while(bits[p.vh][j]===bits[q.t][j])j++;
      let E=(3**Math.min(bits[p.vh][j],bits[q.t][j]))*Bi[j];
      let delta=HH[p.h]-HH[q.a];ok(3*E!==2*delta);expect=3*E>2*delta;
     }
    }
    const pow=minus(sum(sq(minus(q.u,p.x)),sq(p.y),sq(p.z)),mul(I(2),plus(mul(p.y,q.v),mul(p.z,q.Z))));
    ok(expect?pow[1]<0n:pow[0]>0n);
    signs++;if(expect)inside++;else outside++;if(p.j!==q.l)crossGroupSigns++;
  }
 }
}
console.log(JSON.stringify({assertions,banks,queries,labels,signs,inside,outside,crossGroupSigns,equalOutputSigns,sphereStartRadiusChecks,unitRadiusChecks,intervalPrecisionBits:Number(B)}));
