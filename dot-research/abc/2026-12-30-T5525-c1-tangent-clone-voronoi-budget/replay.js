
"use strict";
const ok=(x,m="assert")=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,t)=>a.map(x=>x*t),d2=(a,b)=>dot(sub(a,b),sub(a,b));
let planarSigns=0,planarContacts=0,planarFaces=0,planarSelectorSigns=0,planarOffMisses=0,sliceDirectionChecks=0,sliceTurnQuarters=0;
const m=23,G=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++)G.push({i,j,p:[BigInt(2*i),BigInt(2*j),0n]});
const deg=new Map();
for(let i=0;i<m-1;i++)for(let j=0;j<m-1;j++){
 const c=[BigInt(2*i+1),BigInt(2*j+1),0n],R2=2n;planarFaces++;
 const contacts=[];
 for(const p of G){let d=d2(p.p,c);ok(d>=R2);planarSigns++;
   if(d===R2){contacts.push(p);planarContacts++;deg.set(p.i+":"+p.j,(deg.get(p.i+":"+p.j)||0)+1);}
 }
 ok(contacts.length===4);
 for(const p of contacts){
   const e=[0n,0n,1n],w=e;ok(dot(sub(p.p,c),e)===0n&&dot(w,e)===1n&&dot(w,p.p)===0n);
   // active inequalities for p at the square center in its planar Voronoi slice:
   const r=sub(p.p,c);
   const v1=[r[0],0n,0n],v2=[0n,r[1],0n];
   for(const q of contacts){const d=sub(q.p,p.p);
    ok(dot(d,v1)<=0n&&dot(d,v2)<=0n,"actual Voronoi wedge ray");sliceDirectionChecks++}
   ok(dot(v1,v2)===0n);sliceTurnQuarters++;
 }
 // selector at actual rational scaled geometry: denominator 16 in grid coordinates,
 // clone u, center t, halfwidth W. w=e=n, sphere radius square adds W^2.
 const S=16n;
 for(const T of [-3n,0n,2n])for(const W of [1n,3n])for(const U of [-5n,-3n,-1n,0n,1n,2n,3n,5n]){
    const center=add(mul(c,S),[0n,0n,T]),r2=R2*S*S+W*W;
    for(const p of contacts){
      const label=add(mul(p.p,S),[0n,0n,U]),power=d2(label,center)-r2;
      ok(power===(U-T)**2n-W*W,"shared actual interval");planarSelectorSigns++;
    }
    // keep a few outside grid sites as true off-contact controls
    for(const q of [{p:[-2n,-2n,0n]},{p:[BigInt(2*m),BigInt(2*m),0n]}]){
      ok(d2(add(mul(q.p,S),[0n,0n,U]),center)>r2);planarOffMisses++;
    }
 }
}
for(const d of deg.values())ok(d<=4,"per-vertex planar turn");ok(sliceTurnQuarters<=4*G.length);
let tiltedExamples=0,angleCosineIdentities=0,unitTangentChecks=0,highConditionSelectorSigns=0,highConditionGuardMisses=0,maxKappaBits=0;
const P=[[1n,0n,0n],[0n,1n,0n],[-1n,0n,0n],[0n,-1n,0n]],J=p=>[-p[1],p[0],0n];
for(const B of [0,1,2,5,16,64,180]){
 // symmetric rational tilt: sin=s/S, cos=h/S; choose parameter t=2^-B
 const D=1n<<BigInt(B),S=D*D+1n,s=2n*D,h=D*D-1n;
 ok(s*s+h*h===S*S);maxKappaBits=Math.max(maxKappaBits,S.toString(2).length-s.toString(2).length+1);tiltedExamples++;
 for(const p of P){
   const e=add(mul(J(p),h),[0n,0n,s]);ok(dot(e,e)===S*S&&dot(p,e)===0n,"unit tangent");unitTangentChecks++;
   // w=(S/s)n so w dot (e/S)=1; w dot p=0.
   ok(e[2]*S===s*S);
   // inverse slice map of u +/- J u then scaled by s:
   const a=add(add(mul(p,s),mul(J(p),s)),[0n,0n,-h]),b=add(sub(mul(p,s),mul(J(p),s)),[0n,0n,h]);
   ok(dot(e,a)===0n&&dot(e,b)===0n,"actual tilted slice rays");
   // cos beta'=(s^2-S^2)/(s^2+S^2)=(1-kappa^2)/(1+kappa^2)
   ok(dot(a,b)===s*s-S*S&&dot(a,a)===s*s+S*S&&dot(b,b)===s*s+S*S);angleCosineIdentities++;
   for(const T of [-2n,0n,1n])for(const U of [-4n,-2n,-1n,0n,1n,3n])for(const W of [1n,2n]){
     // t=T*s/(64*S), u=U*s/(64*S), width=W*s/(64*S)
     // global common denominator den=64*S^2; center shift t*w = (T/64)n.
     const den=64n*S*S,label=add(mul(p,den),mul(e,U*s)),center=[0n,0n,T*S*S];
     const tn=T*s*S,wn=W*s*S,un=U*s*S;
     // R'^2 = 1+t^2(kappa^2-1)+W^2
     const r2=den*den+T*T*(S*S-s*s)*S*S+wn*wn;
     ok(d2(label,center)-r2===(un-tn)**2n-wn*wn,"actual high-condition shared selector");highConditionSelectorSigns++;
     const guard=[2n*den,0n,0n];ok(d2(guard,center)>r2);highConditionGuardMisses++;
   }
 }
}
const out={planarStock:G.length,planarStrictEmptySquares:planarFaces,planarSpherePowerSigns:planarSigns,planarBoundaryContacts:planarContacts,actualVoronoiSliceRayChecks:sliceDirectionChecks,actualQuarterTurnCharges:sliceTurnQuarters,planarSharedSelectorSigns:planarSelectorSigns,planarOffContactMisses:planarOffMisses,tiltedCircleExamples:tiltedExamples,maxKappaApproxBits:maxKappaBits,rationalUnitTangentChecks:unitTangentChecks,exactTiltedAngleCosineIdentities:angleCosineIdentities,highConditionActualSelectorSigns:highConditionSelectorSigns,highConditionGuardMisses:highConditionGuardMisses};
if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));return out;
