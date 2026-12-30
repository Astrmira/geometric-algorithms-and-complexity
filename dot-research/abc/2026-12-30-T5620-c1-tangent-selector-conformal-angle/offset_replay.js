
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),d2=(a,b)=>dot(sub(a,b),sub(a,b));
const P=[[1n,0n,0n],[0n,1n,0n],[-1n,0n,0n],[0n,-1n,0n]],J=p=>[-p[1],p[0],0n];
let examples=0,unitChecks=0,trueTangencies=0,projectionRayChecks=0,angleIdentities=0,witnessSelectorChecks=0,smallOffsetNearPi=0,largeOffsetAcute=0;
for(const uNumer of [1n,8n,10n,20n])for(const bit of [4n,16n,64n,140n]){
 // stereographic unit vectors rational, with parameter u=uNumer/10 and v=2^-bit
 const D=10n*(1n<<bit),U=uNumer*(1n<<bit),V=10n;
 const Den=D*D+U*U+V*V,a=2n*U*D,s=2n*V*D,b=D*D-U*U-V*V;
 ok(a*a+s*s+b*b===Den*Den);examples++;
 // circle radius 1, sphere center height h=a/s, radius^2=1+h^2
 for(const p of P){
  const e=add(add(mul(p,a),mul(J(p),b)),[0n,0n,s]);ok(dot(e,e)===Den*Den);unitChecks++;
  const c=[0n,0n,a],p_scaled=mul(p,s);ok(d2(p_scaled,c)===s*s+a*a&&dot(sub(p_scaled,c),e)===0n);trueTangencies++;
  // inverse-projected normal sector endpoints p +/- Jp, vectors scaled by s
  const left=add(mul(sub(p,J(p)),s),[0n,0n,-(a-b)]),right=add(mul(add(p,J(p)),s),[0n,0n,-(a+b)]);
  ok(dot(left,e)===0n&&dot(right,e)===0n);projectionRayChecks++;
  ok(dot(left,right)===(a-b)*(a+b)&&dot(left,left)===2n*s*s+(a-b)**2n&&dot(right,right)===2n*s*s+(a+b)**2n);angleIdentities++;
  if(a*a<b*b&&bit>=16n){ok(dot(left,right)<0n&&dot(left,right)**2n*1000n>dot(left,left)*dot(right,right)*999n,"near pi wedge");smallOffsetNearPi++}
  if(a*a>b*b&&bit>=16n){ok(dot(left,right)>0n&&dot(left,right)**2n*1000n>dot(left,left)*dot(right,right)*999n,"near zero wedge");largeOffsetAcute++}
  // shared selector exact radius with nonzero center offset: h=a/s, w=Den/s*n
  // micro t=T*s/(128 Den), u=Z*s/(128 Den), W=w0*s/(128 Den).
  for(const T of [-2n,0n,2n])for(const Z of [-3n,0n,2n])for(const W0 of [1n,2n]){
   const D0=128n*Den*Den*s; // real p scale
   const center=[0n,0n,a*(D0/s)+T*D0/128n],label=add(mul(p,D0),mul(e,Z*s*s));
   const tn=T*Den*s*s,un=Z*Den*s*s,wn=W0*Den*s*s;
   const R2=D0*D0+(a*(D0/s))**2n+T*T*(Den*Den-s*s)*Den*Den*s*s+2n*T*a*D0*D0/(128n*s)+wn*wn;
   ok(d2(label,center)-R2===(un-tn)**2n-wn*wn,"offset shared real selector");witnessSelectorChecks++;
  }
 }
}
const out={circleOffsetExamples:examples,unitCloneDirections:unitChecks,trueSphereTangencies:trueTangencies,actualSliceRayIdentities:projectionRayChecks,exactAngleCosineNumeratorIdentities:angleIdentities,extremeSmallRadialOffsetNearPi:smallOffsetNearPi,extremeLargeRadialOffsetAcute:largeOffsetAcute,actualOffsetSelectorSigns:witnessSelectorChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
