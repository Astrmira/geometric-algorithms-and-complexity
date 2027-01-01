"use strict";
const G=3,L=48,K=48,D=100000n,T=1n<<80n,E=6000n**2n,YSCALE=D**3n;
const groups=[-60000n,0n,60000n],shellSize=G*K;
const centers=groups.map(a=>({a,n:[E-a*a,2n*a*D,-D*D*T]})),pts=[],cols=Array.from({length:G},()=>new Set());
let out={balls:G,shells:L,physicalLabels:0,actualBallPowerChecks:0,thinAngleChecks:0,projectiveMixedChecks:0,endpointLines:0,carrierIntersections:0,maximumCarriersStabbed:0,verticalChecks:0,minimumRadialExponent:0,maximumRadialExponent:0};
function make(ny,e,tag){
 const p=[D*D*T,ny*D*T,ny*ny],den=D*D*T*(1n<<BigInt(e)),id=pts.length;
 pts.push({p,den,ny,e,tag});return id;
}
let shellEx=[];
for(let j=0;j<L;j++){
 const e=40*(j+1),W=1n<<BigInt(e);shellEx.push(e);
 if(j===0)out.minimumRadialExponent=e;out.maximumRadialExponent=e;
 for(let g=0;g<G;g++)for(let o=0;o<K;o++){
  const ny=groups[g]+BigInt(200*(o-K/2)),id=make(ny,e,{g,j,o});cols[g].add(id);
 }
}
for(let i=0;i<shellSize;i++)make(95000n+BigInt(i),4096+i,{terminal:true});
pts.push({p:[0n,0n,0n],den:1n,ny:0n,e:0,tag:{anchor:true}});
out.physicalLabels=pts.length;
function dot(a,b){return a.reduce((t,v,i)=>t+v*b[i],0n);}
for(let g=0;g<G;g++){
 for(let i=0;i<pts.length;i++){
  const p=pts[i],inside=dot(p.p,p.p)<2n*dot(centers[g].n,p.p)*p.den;
  if(inside!==cols[g].has(i))throw Error("actual thin-angle sphere power");
  out.actualBallPowerChecks++;
  if(inside){
   // z/x=Y²/T, actual point nearly on angular line Z=0.
   if(p.p[2]*D*D*T!==p.p[0]*p.ny*p.ny||p.p[2]*T>p.p[0])throw Error("thin angular coordinates");
   out.thinAngleChecks++;
   if(p.p[1]*D!==p.p[0]*p.ny||p.den!==p.p[0]*(1n<<BigInt(p.e)))throw Error("projective mixed coordinates");
   out.projectiveMixedChecks++;
  }
 }
}
const sign=x=>x<0n?-1:x>0n?1:0;
for(let g=0;g<G;g++){
 let carriers=[];
 for(let j=0;j<L;j++){
  const ny=groups[g]+BigInt(200*(j-K/2)),Y=ny*D*D,W=1n<<BigInt(shellEx[j]);
  carriers.push({yl:Y-1n,yr:Y+1n,W});
 }
 for(let j=1;j<carriers.length;j++){
  if(carriers[j-1].yr>=carriers[j].yl||carriers[j].W<=carriers[j-1].W*(1n<<20n))throw Error("carrier ordering");
  out.verticalChecks++;
 }
 // Y represented in common denominator YSCALE. Test every nonvertical line
 // through endpoints of two horizontal thin carriers. Any line hitting >=2
 // has nonzero slope, and finite feasible slope/intercept polytope in the
 // fixed slope sign, so a maximizer's set also has such an endpoint line.
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)for(let u of [carriers[i].yl,carriers[i].yr])for(let v of [carriers[j].yl,carriers[j].yr]){
  let A=v-u,B=carriers[j].W-carriers[i].W,C=B*u-A*carriers[i].W,count=0;
  for(let h=0;h<L;h++){
   let row=carriers[h],l=A*row.W-B*row.yl+C,r=A*row.W-B*row.yr+C;
   if(sign(l)*sign(r)<=0)count++;
   out.carrierIntersections++;
  }
  if(count>2)throw Error("thin mixed carrier max stabbing");
  out.maximumCarriersStabbed=Math.max(out.maximumCarriersStabbed,count);out.endpointLines++;
 }
}
console.log(JSON.stringify(out,null,2));
