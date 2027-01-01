// Exact outward dyadic interval controls for true 3D tangent-ball powers.
// Polynomial center charts, and an actual spherical graph using certified sqrt.
"use strict";
const B=2048n,S=1n<<B;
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
function chart(name,u,v){
 const u2=sq(u),v2=sq(v),v3=mul(v2,v),v4=sq(v2);
 if(name==="sphere"){
   const Z=sqrt(minus(minus(I(1),u2),v2));
   return {Z,g:minus(Z,I(1)),gv:neg(div(v,Z))};
 }
 if(name==="mixed_cubic"){
   const g=sum(neg(mul(D(1),v2)),mul(D(3),mul(u,v)),mul(D(2),u2),neg(mul(D(3),v3)));
   const gv=sum(neg(v),mul(D(3),u),neg(mul(rat(3,8),v2)));
   return {Z:plus(I(1),g),g,gv};
 }
 if(name==="saddle_quartic"){
   const g=sum(neg(v2),mul(D(1),u2),mul(D(2),mul(u,v2)),mul(D(5),v4));
   const gv=sum(neg(mul(I(2),v)),mul(D(1),mul(u,v)),mul(D(3),v3));
   return {Z:plus(I(1),g),g,gv};
 }
 throw new Error(name);
}
function readBase(s,d,b){let a=0n;for(let j=d-1;j>=0;j--)a=a*b+BigInt((s>>j)&1);return a;}
for(let d=1;d<=4;d++){
 const n=1<<d,e=26+14*d,Bx=1n<<BigInt(e),aa=d*e+23+14*d,alpha=D(aa),beta=D(8);
 const U=[],V=[];
 for(let s=0;s<n;s++)U.push(mul(alpha,I(readBase(s,d,Bx))));
 for(let t=0;t<n;t++){let z=I(0);for(let j=1;j<=d;j++)if((t>>(d-j))&1)z=plus(z,D(4+7*j));V.push(z);}
 for(let s=1;s<n;s++){ok(U[s][0]>U[s-1][1]);ok(V[s][0]>V[s-1][1]);}
 for(const name of ["sphere","mixed_cubic","saddle_quartic"]){
  const Q=[],P=[];banks++;
  for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   const u=U[s],v=V[t],C=chart(name,u,v);
   const rad2=plus(sq(v),sq(C.Z));ok(rad2[0]>0n);
   // Radius squared is precisely v^2+Z^2 (tangency); reference point (0,0,1) within.
   const commonPower=minus(sum(sq(u),sq(v),sq(minus(C.Z,I(1)))),rad2);
   ok(commonPower[1]<0n);Q.push({s,t,u,v,Z:C.Z});
   if(name==="sphere"){const z=sum(sq(u),sq(v),sq(C.Z));ok(z[0]<=S&&z[1]>=S);}
  }
  for(let i=0;i<=d;i++)for(let a=0;a<n;a+=1<<i)for(let w=0;w<n;w+=1<<(d-i)){
   const u0=U[a],v0=V[w],C=chart(name,u0,v0),L=minus(C.Z,mul(v0,C.gv));
   ok(L[0]>=S/2n && L[1]<=2n*S);
   const theta=D(aa-i*e+4),h=D(4+7*i),m=minus(I(1),mul(beta,sq(h)));
   const z=div(sq(theta),mul(I(2),L));
   ok(z[0]>0n);
   const p={a,w,i,x:plus(u0,mul(theta,m)),y:neg(mul(z,C.gv)),z};
   P.push(p);
  }
  queries+=Q.length;labels+=P.length;ok(P.length===(d+1)*n);
  for(const p of P){
   for(const q of Q){
    // Direct exact true ball power; tangency removes query transverse squares.
    const vv=sum(sq(minus(q.u,p.x)),sq(p.y),sq(p.z));
    const ww=mul(I(2),plus(mul(p.y,q.v),mul(p.z,q.Z)));
    const power=minus(vv,ww);
    const expected=q.s>=p.a&&q.s<p.a+(1<<p.i)&&q.t>=p.w&&q.t<p.w+(1<<(d-p.i));
    ok(expected?power[1]<0n:power[0]>0n);
    if(expected)inside++;else outside++;signs++;if(name==="sphere")sphericalSigns++;
   }
  }
 }
}
console.log(JSON.stringify({assertions,banks,queries,labels,signs,inside,outside,sphericalSigns,intervalPrecisionBits:Number(B)}));
