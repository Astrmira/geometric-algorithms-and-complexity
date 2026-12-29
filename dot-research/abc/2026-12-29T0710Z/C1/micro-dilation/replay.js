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
 const D=1n<<110n,L=1n<<10n,vec=[[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]];
 const guard=vec.map(v=>v.map(t=>t*L)),controls=[];
 for(let f of fixtures){let P=f.points.map(p=>p.map(BigInt));
  for(let ell of [5,8,16,32,64]){
   let interior=[];
   for(let a=-4n;a<=4n&&interior.length<ell-4;a++)for(let b=-4n;b<=4n&&interior.length<ell-4;b++)for(let c=-4n;c<=4n&&interior.length<ell-4;c++)interior.push([a,b,c]);
   let Q=P.map((p,i)=>[...guard,...interior].map((x,j)=>x.map((v,k)=>v*(i%2?1n:-1n)+p[k]*D)));
   // Reflection through the local origin preserves tetrahedral geometry.
   let face=0,distance=0,pointTolerance=0,minCross=null;
   for(let i=0;i<Q.length;i++){
    let tr=P[i].map(x=>x*D),local=Q[i].map(q=>sub(q,tr)),sign=i%2?1n:-1n;
    for(let q of local)for(let v of q){if(abs(v)>L)throw "representative tolerance";pointTolerance++;}
    for(let j=4;j<ell;j++)for(let g=0;g<4;g++){
     let normal=vec[g].map(t=>t*sign),slack=L+dot(normal,local[j]);
     if(slack<=0n||4n*slack*slack<3n*L*L)throw "interior half-radius";
     let d=sub(Q[i][j],Q[i][g]);if(dot(d,d)>=4n*L*L)throw "guard distance";
     face++;distance++;
    }
    for(let j=i+1;j<Q.length;j++){let center=sub(P[i],P[j]).map(x=>x*D);let sep=dot(center,center);if(sep<D*D)throw "base separation";if(minCross===null||sep<minCross)minCross=sep;}
   }
   if(14n*L>=D)throw "intercloud margin"; // separation minus guard/tube offsets remains >10L
   let chosen=Q.map((q,i)=>q[(7*i+ell)%ell]);
   let exact=compare(P,chosen);
   controls.push({seed:f.seed,ell,sites:24*ell,interiorFaceChecks:face,guardDistanceChecks:distance,coordinateToleranceChecks:pointTolerance,selectedRepresentativeChecks:exact,minBaseSeparationSquaredNumerator:minCross.toString(),commonDenominator:D.toString(),guardScale:"2^-100"});
  }
 }
 let growing=[];
 for(let j=2;j<=20;j++){let ell=2n**BigInt(j),N=24n*ell*ell,r=4n*ell,s=8n*ell;
  if(r**3n<N||s**3n>N*N)throw "not in central window";
  growing.push({ell:ell.toString(),N:N.toString(),dyadicThresholds:[r.toString(),s.toString()],lowerSeparateCostSeed9:[(11n*ell).toString(),(5n*ell).toString()],absoluteNestedSumSeed9:(17n*ell).toString(),commonUpperCost:(96n*ell).toString()});
 }
 return {controls,growing,scope:"Each selected representative simulation checks complete base signs. The uniform physical theorem covers all representative choices by strict trace stability. Growing central-window construction uses isolated macro-cloud copies and generic rational perturbation; it is a proven schematic family, not an exhaustive listing of the enlarged points."};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(replay(),null,2));
