"use strict";
const fixtures=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];
const abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),sub=(a,b)=>a.map((v,i)=>v-b[i]),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sg=x=>x<0n?-1:x>0n?1:0;
function circ(P,a,b,c,d){const p=P[a],u=sub(P[b],p),v=sub(P[c],p),w=sub(P[d],p),C=[cr(v,w),cr(w,u),cr(u,v)],D=dot(u,C[0]),e=[b,c,d].map(j=>dot(P[j],P[j])-dot(p,p));if(!D)throw "coplanar quadruple";
 let h=[0,1,2].map(j=>dot(e,C.map(v=>v[j])));return {D,h,p};}
function side(q,s){return sg(s.D)*sg((dot(q,q)-dot(s.p,s.p))*s.D-dot(sub(q,s.p),s.h));}
function compare(P,Q){let n=P.length,det=0,sides=0,zero=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  let p=circ(P,a,b,c,d),q=circ(Q,a,b,c,d);det++;
  if(sg(p.D)!==sg(q.D))throw "affine sign changed";
  for(let j=0;j<n;j++)if(j!==a&&j!==b&&j!==c&&j!==d){let u=side(P[j],p),v=side(Q[j],q);if(!u||u!==v)throw "power sign changed";sides++;}
 }
 return {supports:det,offSupportSides:sides,allVertexOrthantsUnchanged:16*det};
}

function replay(){
 const e=[1n,128n,16384n],e2=dot(e,e),W=1n<<120n;
 let controls=[];
 for(let f of fixtures){
  const P=f.points.map(v=>v.map(BigInt));
  for(let ell of [3,5,8,16,64]){
   let T=BigInt(ell-1),D=W*T;
   let Q=P.map(p=>Array.from({length:ell},(_,j)=>p.map((x,k)=>x*D+(2n*BigInt(j)-T)*e[k])));
   let projected=Q.map(q=>[dot(q[0],e),dot(q[ell-1],e)]).sort((a,b)=>a[0]<b[0]?-1:1);
   let minGap=null;for(let i=1;i<projected.length;i++){let g=projected[i][0]-projected[i-1][1];if(g<=0n)throw "overlapping projection intervals";if(minGap===null||g<minGap)minGap=g;}
   for(let i=0;i<Q.length;i++)for(let p of Q[i])for(let k=0;k<3;k++)if(abs(p[k]-P[i][k]*D)*(1n<<96n)>D)throw "old representative tolerance exceeded";
   let chosen=Q.map((q,i)=>q[(7*i+ell)%ell]),exact=compare(P,chosen);
   let delta=sub(P[1],P[0]),d0=dot(delta,e),v=delta.map((x,k)=>e2*x-d0*e[k]);
   if(dot(v,e)!==0n||dot(v,v)===0n)throw "bad perpendicular";
   let z=P[0].map((x,k)=>x+v[k]),zz=z.map(x=>x*D),p0=P[0].map(x=>x*D),baseRad=dot(sub(zz,p0),sub(zz,p0)),r4=4n*baseRad+T*T*e2;
   const hit=p=>{let d=sub(p,zz);return 4n*dot(d,d)<r4;};
   const pattern=Q.map(q=>q.map(hit)),nInside=pattern.map(row=>row.filter(x=>x).length),interiorOnly=pattern.map((row,i)=>!row[0]&&!row[ell-1]&&nInside[i]>0?i:-1).filter(i=>i>=0);
   if(interiorOnly.length!==1||interiorOnly[0]!==0||nInside[1]!==ell)throw "bad mixed-ball control";
   controls.push({seed:f.seed,ell,sites:ell*24,projectionIntervalGapNumerator:minGap.toString(),commonDenominator:D.toString(),selectedRepresentativeChecks:exact,mixedBall:{interiorOnlyClouds:interiorOnly,insideCountsFirstTwo:nInside.slice(0,2),totalTouched:nInside.filter(x=>x).length,center:z.map(String),radiusSquaredNumerator:r4.toString(),radiusSquaredDenominator:(4n*D*D).toString()}});
  }
 }
 return {e:e.map(String),eps:"2^-120",controls};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
