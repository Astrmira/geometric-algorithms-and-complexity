'use strict';
function assert(x,msg){if(!x)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=Q(0),ONE=Q(1),HALF=Q(1,2),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0;
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),fmt=a=>a[0]+"/"+a[1];
function solve(A,B){let n=A.length,M=A.map((r,i)=>r.concat([B[i]]));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular simplex');[M[k],M[j]]=[M[j],M[k]];let z=M[j][j];for(let i=j;i<=n;i++)M[j][i]=div(M[j][i],z);for(let i=0;i<n;i++)if(i!==j){let t=M[i][j];for(let h=j;h<=n;h++)M[i][h]=sub(M[i][h],mul(t,M[j][h]));}}return M.map(r=>r[n]);}
function stereo(t){let a=norm(t),den=add(ONE,a);return t.map(x=>div(mul(Q(2),x),den)).concat([div(sub(ONE,a),den)]);}
function normals(d){if(d===2)return [[ONE],[Q(-1)]];let k=d-1,R=[];
 // Approximate regular-simplex Helmert columns with rational stereographic charts;
 // all subsequent norm, barycentric and geometric sign checks are exact.
 for(let i=0;i<d;i++){if(i===d-1){R.push(Array.from({length:k},(_,j)=>Q(j===k-1?-1:0)));continue;}
  let x=Array.from({length:k},(_,j)=>{let z=Math.sqrt(d/(d-1))/Math.sqrt((j+1)*(j+2));return i<=j?z:i===j+1?-(j+1)*z:0;});
  let t=x.slice(0,-1).map(v=>Q(Math.round(100000*v/(1+x.at(-1))),100000));R.push(stereo(t));
 }return R;}
function lat(v){let v2=mul(v,v),den=add(ONE,v2);return [div(mul(Q(2),v),den),div(sub(ONE,v2),den)];}
const [a,b]=lat(Q(41,100)),[ap,bp]=lat(Q(411,1000));
let result={dimensions:[],banks:0,norms:0,coverage:0,commonCover:0,witnessPairs:0,projection:0,interiorControls:0,tangentControls:0,barycentric:0};
for(let d=2;d<=8;d++){const R=normals(d),mat=Array.from({length:d},(_,i)=>R.map(r=>i===d-1?ONE:r[i])),B=Array.from({length:d},(_,i)=>i===d-1?ONE:Z),L=solve(mat,B);
 assert(L.every(c=>cmp(c,Z)>0),'origin not in relative simplex interior');result.barycentric+=L.length;
 let upper=R.map(r=>scale(r,a).concat([b])),lower=R.map(r=>scale(r,ap).concat([bp])),q=Array.from({length:d},(_,i)=>i===d-1?b:Z);
 let sum=q.map((_,j)=>upper.reduce((s,u,i)=>add(s,mul(L[i],u[j])),Z));assert(sum.every((s,i)=>eq(s,q[i])),'wrong common point convex combo');
 let m=q.map((_,i)=>i===d-1?ONE:Z),h=b;
 for(let full of [false,true]){let P=full?upper.concat(lower):upper,group=P.map((_,i)=>i%d);result.banks++;
  for(let i=0;i<P.length;i++){assert(eq(norm(P[i]),ONE),'not exact unit');result.norms++;
   assert(cmp(dot(q,P[i]),HALF)>0,'q not common cover');result.commonCover++;
   assert(cmp(dot(m,P[i]),h)<=0,'facet beyond support');
   for(let j=0;j<P.length;j++){let z=cmp(dot(P[i],P[j]),HALF);assert(z!==0&&(z>0)===(group[i]===group[j]),'wrong separated cluster cover');result.coverage++;}
  }
  // Integer optimum exactly d because each candidate serves only its own nonempty cluster.
  for(let k=0;k<d;k++)for(let j=0;j<d;j++)if(j!==k){assert(cmp(dot(upper[k],upper[j]),HALF)<0,'invalid face witness');result.witnessPairs++;}
  for(const p of P){assert(cmp(dot(m,p),Z)>0,'expected positive facet direction');let proj=scale(p,div(h,dot(m,p)));assert(eq(dot(m,proj),h)&&cmp(norm(proj),ONE)>=0,'radial far facet geometry');result.projection++;
   assert(!upper.every(w=>cmp(dot(p,w),HALF)>0),'physical d common witness impossible');
  }
  // A nonboundary support point really can lie in the witness intersection.
  let inside=scale(q,Q(999,1000));assert(upper.every(w=>cmp(dot(inside,w),HALF)>0),'interior point not common witness cover');
  let coeff=L.map(x=>mul(x,Q(999,1000)));assert(coeff.every(x=>cmp(x,Z)>0)&&eq(coeff.reduce(add,Z),Q(999,1000)),'interior pyramid coefficients');result.interiorControls++;
  // Tangential algebra for points behind the facet: the formula preserves m·d=0
  // and gives the stated affine projections; such points cannot cover all witnesses.
  for(let j=0;j<d;j++){let p=upper[j].map((v,k)=>k===d-1?Q(-1):v),t=minus(p,scale(q,div(dot(m,p),h)));
   assert(eq(dot(m,t),Z)&&!upper.every(w=>cmp(dot(p,w),HALF)>0),'bad behind-plane check');
   for(const w of upper)assert(eq(dot(w,t),sub(dot(w,p),mul(div(dot(m,p),h),dot(w,q)))),'tangent identity');
   result.tangentControls++;
  }
 }
 result.dimensions.push({d,barycentric:L.map(fmt),facetHeight:fmt(b),lowerHeight:fmt(bp)});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result));if(typeof returnResult==="function")returnResult(result);
