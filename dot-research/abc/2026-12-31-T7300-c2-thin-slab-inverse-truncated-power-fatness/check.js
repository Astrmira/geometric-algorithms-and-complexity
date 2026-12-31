// Exact actual-ball positive facet paths, fat clipped-region packing,
// robust-hull slab controls, and actual-sphere circle residuals.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm2=v=>v.reduce((s,x)=>s+x*x,0n);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
function F(r,p,D=1n){return r.r2*D*D-norm2(p.map((x,i)=>x-D*r.c[i]))}
function l(r){return [...r.c.map(x=>2n*x),r.r2-norm2(r.c)]}
function mk(c,r){c=c.map(B);r=B(r);return {c,r,r2:r*r}}
function fd(a,b){return a>=0n?a/b:-((-a+b-1n)/b)}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function feasible(A,d){
 const M=new Map();for(let v of A){if(v.slice(0,d).every(x=>x===0n)){if(v[d]<=0n)return false;continue}
 const g=v.reduce((a,b)=>gcd(a,b),0n)||1n;v=v.map(x=>x/g);M.set(v.join(","),v)}
 A=[...M.values()];if(d===0||!A.length)return true;
 let best=0,cost=null;for(let q=0;q<d;q++){let p=0,n=0;for(const a of A){if(a[q]>0n)p++;else if(a[q]<0n)n++}if(cost===null||p*n<cost){cost=p*n;best=q}}
 const pos=A.filter(a=>a[best]>0n),neg=A.filter(a=>a[best]<0n),Z=A.filter(a=>a[best]===0n).map(a=>a.filter((x,i)=>i!==best));
 for(const a of pos)for(const b of neg)Z.push(a.map((x,i)=>-b[best]*x+a[best]*b[i]).filter((x,i)=>i!==best));
 return feasible(Z,d-1)
}
function adjacent(R,i,j){
 const a=sub(l(R[i]),l(R[j])),d=a.slice(0,3).findIndex(x=>x!==0n);if(d<0)return false;
 const sg=a[d]>0n?1n:-1n,A=abs(a[d]),eq=[];
 for(let k=0;k<R.length;k++)if(k!==i&&k!==j){const v=sub(l(R[i]),l(R[k]));eq.push(v.map((x,t)=>A*x-sg*v[d]*a[t]).filter((x,t)=>t!==d))}return feasible(eq,2)
}
// Actual core-center start points with all own powers strictly winning.
// For a hit p outside its own cell, find the first active genuine facet
// along the segment and check strict positive common actual power there.
const RR=[mk([-8,-8,-8],16),mk([-8,-8,8],17),mk([-8,8,-8],15),mk([-8,8,8],16),mk([8,-8,-8],17),mk([8,-8,8],15),mk([8,8,-8],16),mk([8,8,8],17)];
const EE=[];for(let i=0;i<RR.length;i++){assert(RR.every((r,j)=>i===j||F(RR[i],RR[i].c)>F(r,RR[i].c)),"actual inside strict center");for(let j=i+1;j<RR.length;j++)if(adjacent(RR,i,j))EE.push([i,j])}
const Adj=RR.map(()=>[]);for(const [i,j] of EE){Adj[i].push(j);Adj[j].push(i)}
let positiveExit=0,positiveBoundary=0,actualCoHit=0,initialTie=0;
for(let x=-18;x<=18;x+=3)for(let y=-18;y<=18;y+=3)for(let z=-18;z<=18;z+=3){
 const p=[B(x),B(y),B(z)],vals=RR.map(r=>F(r,p)),mx=vals.reduce((a,b)=>a>b?a:b),own=vals.findIndex(a=>a===mx);
 for(let i=0;i<RR.length;i++)if(vals[i]>0n&&i!==own){
   if(vals[i]===mx){let j=Adj[i].find(j=>vals[j]===vals[i]);assert(j!==undefined&&vals[j]>0n,"boundary actual positive facet");positiveBoundary++;actualCoHit++;continue}
   // For each violated facet, the exit ratio is a/(a-b) where
   // a = positive center-score difference, b=negative endpoint difference.
   let best=null;
   for(const j of Adj[i])if(vals[j]>vals[i]){
       let a=F(RR[i],RR[i].c)-F(RR[j],RR[i].c),b=vals[i]-vals[j],d=a-b;
       assert(a>0n&&b<0n,"strict start and violated neighbor");
       if(best===null||a*best.d<best.a*d)best={j,a,d}
   }
   assert(best!==null,"violated actual facet");
   const {j,a,d}=best,u=RR[i].c,q=u.map((x,k)=>(d-a)*x+a*p[k]),
          S=F(RR[i],q,d);
   assert(a>0n&&a<d&&S>0n&&F(RR[j],q,d)===S,"positive power at exact first exit");
   assert(RR.every(r=>F(r,q,d)<=S),"actual first exit on own cell");
   assert(vals[j]>vals[i]&&vals[j]>0n,"true cohit on exit edge");positiveExit++;actualCoHit++;
 }
}
// Mixed-radius real regular grid; each clipped region contains the ball
// of radius 2 at its actual center. Adjacent-center equality points are
// within both real balls. Scale inner balls of larger touching neighbors.
const GR=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<2;z++)GR.push(mk([15*x,15*y,15*z],10+(x+y+z)%2));
let innerProofs=0,positiveContacts=0,scaledChecks=0,packingPairs=0,maxOut=0;
for(let i=0;i<GR.length;i++)for(let j=0;j<GR.length;j++)if(i!==j){
 const d=F(GR[i],GR[i].c)-F(GR[j],GR[i].c),n2=4n*norm2(sub(GR[i].c,GR[j].c));
 assert(d>0n&&d*d>=4n*n2&&GR[i].r>=2n,"radius-two ball inside actual clipped cell");innerProofs++
}
function distR(q,a){return norm2(q.n.map((x,i)=>x-q.d*a[i]))}
for(let i=0;i<GR.length;i++){
 const scaled=[];
 for(let j=0;j<GR.length;j++)if(j!==i&&norm2(sub(GR[i].c,GR[j].c))===225n){
    const u=GR[i],v=GR[j],a=F(u,u.c)-F(v,u.c),b=F(u,v.c)-F(v,v.c),D=a-b;
    const q=u.c.map((x,k)=>(D-a)*x+a*v.c[k]),S=F(u,q,D);
    assert(a>0n&&a<D&&S>0n&&F(v,q,D)===S&&GR.every(g=>F(g,q,D)<=S),"exact positive neighbor touch");positiveContacts++;
    if(v.r<u.r||v.r===u.r&&j<i)continue;
    // Homothety about touching q with factor r_A/r_B scales the certified
    // radius-two inner ball in B. Use homogeneous exact center and radius.
    const den=D*v.r,center=q.map((x,k)=>(v.r-u.r)*x+u.r*D*v.c[k]),rad=2n*u.r*D;
    assert(rad*6n>=den*u.r,"scaled radius >= r_A/6");
    assert(norm2(center.map((x,k)=>x-den*u.c[k]))<=(4n*u.r*den)**2n,"scaled center near smaller body");
    // Direct certify the scaled ball lies in all B power halfspaces and B.
    const db=v.r*den-rad;assert(db>=0n&&norm2(center.map((x,k)=>x-den*v.c[k]))<=db*db,"scaled ball inside actual radius");
    for(const w of GR)if(w!==v){const dif=F(v,center,den)-F(w,center,den),N2=4n*norm2(sub(v.c,w.c));
      // powers evaluated with den², affine gradient ball radius rad/den:
      assert(dif>=0n&&dif*dif>=N2*rad*rad*den*den,"scaled inner ball in true power halfspace");scaledChecks++
    }
    scaled.push({n:center,d:den,r:rad})
 }
 for(let a=0;a<scaled.length;a++)for(let b=a+1;b<scaled.length;b++){
    const A=scaled[a],B0=scaled[b],delta=A.n.map((x,k)=>x*B0.d-B0.n[k]*A.d);
    assert(norm2(delta)>=(A.r*B0.d+B0.r*A.d)**2n,"neighbor scaled inner balls disjoint");packingPairs++
 }
 maxOut=Math.max(maxOut,scaled.length)
}
// Robust erosion and slab: one outlier above and one below a thin thick
// slab. Deleting them individually gives incompatible h-eroded z bounds.
const hull=[];for(let x of [-20,0,20])for(let y of [-20,0,20])for(let z of [-1,1])hull.push([B(x),B(y),B(z)]);
const outPlus=[0n,0n,40n],outMinus=[0n,0n,-40n],Q=[...hull,outPlus,outMinus],actual=mk([0,0,0],60);
assert(Q.every(p=>F(actual,p)>0n),"true nonfat-row physical hits");
const h=3n,dropUp=Q.slice(0,-2).concat([outMinus]),dropDown=Q.slice(0,-2).concat([outPlus]);
assert(dropUp.every(p=>p[2]<=1n)&&dropDown.every(p=>p[2]>=-1n),"one-label deletion z supports");
assert(1n-h< -1n+h,"erosions disjoint from two hulls");
let maxV=0n,T=null,quadChecks=0;
for(let i=0;i<hull.length;i++)for(let j=i+1;j<hull.length;j++)for(let k=j+1;k<hull.length;k++)for(let l=k+1;l<hull.length;l++){
 const v=abs(det(sub(hull[j],hull[i]),sub(hull[k],hull[i]),sub(hull[l],hull[i])));if(v>maxV){maxV=v;T=[hull[i],hull[j],hull[k],hull[l]]}quadChecks++
}
assert(maxV>0n,"thin full-dimensional hull");let baryChecks=0;
for(const p of hull)for(let a=0;a<4;a++){
 const V=T.slice();V[a]=p;
 assert(abs(det(sub(V[1],V[0]),sub(V[2],V[0]),sub(V[3],V[0])))<=maxV,"max tetra barycentric bound");baryChecks++
}
let faceN=null,area2=0n;
for(let a=0;a<4;a++){
 const V=T.filter((p,i)=>i!==a),n=cross(sub(V[1],V[0]),sub(V[2],V[0])),v=norm2(n);
 if(v>area2){faceN=n;area2=v}
}
const vals=hull.map(p=>dot(faceN,p)),width=vals.reduce((a,b)=>a>b?a:b)-vals.reduce((a,b)=>a<b?a:b);
assert(width*width<=(8n*h)**2n*area2,"actual largest-face slab width");
// Fat core: integer cube vertices, delete any one; the shrunken central
// cube lies in every remaining convex hull. Test exact barycentric.
function inTet(q,a,b,c,d){let u=sub(b,a),v=sub(c,a),w=sub(d,a),x=sub(q,a),D=det(u,v,w);if(!D)return false;
 let A=det(x,v,w),B=det(u,x,w),C=det(u,v,x);if(D<0n){D=-D;A=-A;B=-B;C=-C}return A>=0n&&B>=0n&&C>=0n&&A+B+C<=D}
const cube=[];for(let x of [-12,12])for(let y of [-12,12])for(let z of [-12,12])cube.push([B(x),B(y),B(z)]);
const fatBall=mk([0,0,0],50);assert(cube.every(p=>F(fatBall,p)>0n),"actual fat row hits");
let fatHull=0;
for(let x of [-3,3])for(let y of [-3,3])for(let z of [-3,3])for(let drop=0;drop<8;drop++){
 const P=cube.filter((p,i)=>i!==drop),q=[B(x),B(y),B(z)];let ok=false;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)for(let l=k+1;l<P.length;l++)if(inTet(q,P[i],P[j],P[k],P[l]))ok=true;
 assert(ok,"central cube in every robust hull");fatHull++
}
// True-sphere circle residual, including clamp to tangent point.
// Rational inward scaling 999/1000 of integer sphere sites, rho=1/20.
let circleChecks=0,tangentChecks=0;
for(let r0 of [25,50,65]){const R=B(r0*1000),sites=[];
 for(let x=-r0;x<=r0;x++)for(let y=-r0;y<=r0;y++)for(let z=-r0;z<=r0;z++){
  if(x*x+y*y+z*z===r0*r0)sites.push([B(999*x),B(999*y),B(999*z)])
 }
 for(let d of [-R-R/40n,-R,-R*4n/5n,0n,R*4n/5n,R,R+R/40n]){
   const cl=d>R?R:d< -R?-R:d,b2=R*R-cl*cl;
   for(const p of sites){const z=p[2];if(abs(z-d)*5n>R)continue; // halfwidth 4rho R
      const n2=norm2(p),u=p[0]*p[0]+p[1]*p[1];
      assert(n2<R*R&&n2*160000n>=R*R*399n*399n,"actual strict shallow shell");
      assert(abs(z-cl)*5n<=2n*R,"clamped slab bound");
      assert(abs(u-b2)*200n<=(161n)*R*R,"circle radial square error"); // 2eta+16rho=.805
      const lim=193n*R*R; // exact derived squared bound: 64*rho²+2*eta+16*rho = 193/200
      const Z=(z-cl)**2n+u+b2,lower=200n*Z-lim;
      assert(lower<=0n||lower*lower<=160000n*u*b2,"exact nearest actual-circle distance bound");
      circleChecks++;if(b2===0n)tangentChecks++
   }
 }
}
assert(circleChecks>0&&tangentChecks>0,"actual circle and tangent controls");
const ans={positive:{rows:RR.length,fullFacets:EE.length,positiveExit,positiveBoundary,actualCoHit},fatPacking:{regions:GR.length,innerProofs,positiveContacts,scaledChecks,packingPairs,maxOut},thin:{hits:Q.length,erosionDeleteSets:2,quadChecks,baryChecks,widthSquaredBound:true},fatCore:{vertices:cube.length,fatHull},circle:{circleChecks,tangentChecks}};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
