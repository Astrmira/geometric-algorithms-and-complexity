// Exact BigInt replay of the shared lower-envelope atlas on actual balls.
// No floating sphere roots and no abstract sign tables. The finite test
// checks selected original ball indices plus cell-strip coverage; it is
// not a numerical verification of the asymptotic VC/Poisson argument.
'use strict';
function run() {
 const D=15n*(1n<<12n), normals=[
  [0,0,15],[9,0,12],[-9,0,12],[0,9,12],[0,-9,12],
  [5,10,10],[-5,-10,10],[10,-5,10],[-10,5,10]
 ].map(a=>a.map(BigInt));
 const radii=[128n,4096n,1n<<40n]; 
 const results={assertions:0,banks:0,actualBalls:0,orientations:6,
   radiusScales:radii.map(String),exactGraphBrackets:0,
   actualPowerChecks:0,potentialProjectedSections:0,
   missedNonemptySections:0,missedEndpointChecks:0,
   selectedBallCells:0,stripCells:0,wholeCubeChecks:0,
   maxStripCellsPerProjectedCell:0};
 function ck(v,m){results.assertions++;if(!v)throw Error(m)}
 function power(B,p){results.actualPowerChecks++;return p.reduce((s,x,i)=>s+(x-B.c[i])*(x-B.c[i]),-B.r*B.r)}
 function mappoint(p,axis,sgn) {
   const o=[0n,0n,0n], rest=[0,1,2].filter(v=>v!==axis);
   o[rest[0]]=p[0];o[rest[1]]=p[1];o[axis]=sgn>0?p[2]:D-p[2];return o;
 }
 function mapball(B,a,s) {return {c:mappoint(B.c,a,s),r:B.r}}
 function floorDiv(a,b){let q=a/b;if(a%b<0n)q--;return q}
 // The first integer level strictly inside the actual lower sphere sheet.
 function rootHi(B,x,y) {
   let lo=-20n*D,hi=20n*D;
   ck(B.c[2]>hi,"monotone physical vertical power on the bracketing interval");
   ck(power(B,[x,y,lo])>=0n,"outside below local sheet");
   ck(power(B,[x,y,hi])<0n,"inside above local sheet");
   while(hi-lo>1n){const z=(lo+hi)/2n;if(z===lo||z===hi){const zz=lo+1n;if(power(B,[x,y,zz])<0n)hi=zz;else lo=zz;continue}
     if(power(B,[x,y,z])<0n)hi=z;else lo=z;
   }
   ck(power(B,[x,y,hi-1n])>=0n&&power(B,[x,y,hi])<0n,"strict integer root bracket");
   results.exactGraphBrackets++;
   return hi;
 }
 for(let axis=0;axis<3;axis++)for(const sign of [-1,1])for(let ri=0;ri<radii.length;ri++) {
   const rho=radii[ri]*D;const family=[];
   for(let i=0;i<normals.length;i++){
     let n=normals[i];ck(n.reduce((a,b)=>a+b*b,0n)===225n&&3n*n[2]*n[2]>=225n,"rational normal and selected dominant inward chart");
     // All genuine boundary points in the open cube; asymmetric offsets
     // create several active envelope switches, not just one dominant ball.
     const x0=[D*(8n+BigInt((i+ri+axis)%3-1))/16n,
               D*(8n+BigInt((2*i+ri+1)%3-1))/16n,
               D*(8n+BigInt((5*i+2*ri+axis)%5-2))/16n];
     const B={r:rho,c:x0.map((u,j)=>u+rho*n[j]/15n)};
     ck(power(B,x0)===0n,"actual chosen sphere boundary in Q");
     const phys=mapball(B,axis,sign);
     ck(power(phys,mappoint(x0,axis,sign))===0n,"physical signed-axis sphere");
     family.push({B,phys});
   }
   results.banks++;results.actualBalls+=family.length;
   // Direct checks at every projected point, including clipped Q edges.
   for(let i=0;i<=32;i++)for(let j=0;j<=32;j++){
     const x=D*BigInt(i)/32n,y=D*BigInt(j)/32n;
     const hs=family.map(F=>rootHi(F.B,x,y));
     if(i===32||j===32)results.potentialProjectedSections++;
     for(let k=0;k<family.length;k++){
       let p=[x,y,hs[k]], q=[x,y,hs[k]-1n];
       ck(power(family[k].phys,mappoint(p,axis,sign))<0n&&power(family[k].phys,mappoint(q,axis,sign))>=0n,"physical sheet bracket under signed axis");
     }
   }
   for(const cells of [2,4,8,16]) {
     const t=D/BigInt(cells), selected=[];
     const fixedStrip=new Set();
     for(let a=0;a<cells;a++)for(let b=0;b<cells;b++){
       const vx=BigInt(a)*t+t/2n,vy=BigInt(b)*t+t/2n;
       const hs=family.map(F=>rootHi(F.B,vx,vy));
       let best=0;for(let i=1;i<hs.length;i++)if(hs[i]<hs[best])best=i;
       ck(best>=0&&best<family.length,"selected representative is original ball");
       const ref=hs[best],low=ref-8n*t-2n,high=ref+8n*t+2n;
       selected[a*cells+b]={best,ref,low,high};
       results.selectedBallCells++;
       // Include all fine-grid cells touched by the strip closure; because
       // reflection applies only to z, the signed coordinate chart still
       // uses the same global ambient grid. The strips can extend beyond Q.
       let zlo=sign>0?low:D-high,zhi=sign>0?high:D-low;
       const k0=floorDiv(zlo,t),k1=floorDiv(zhi,t),rest=[0,1,2].filter(q=>q!==axis);
       let count=0;
       for(let k=k0;k<=k1;k++){
         const id=[0n,0n,0n];id[rest[0]]=BigInt(a);id[rest[1]]=BigInt(b);id[axis]=k;
         fixedStrip.add(id.join(','));count++;
       }
       ck(count<=19,"constant cells per projected cell");
       results.maxStripCellsPerProjectedCell=Math.max(results.maxStripCellsPerProjectedCell,count);
     }
     results.stripCells+=fixedStrip.size;
     // Exact sections on a finer projected grid. All integral z in each
     // section are covered: the true missed interval has explicit endpoints;
     // checking its endpoints against contiguous strip interval is sufficient.
     for(let i=0;i<32;i++)for(let j=0;j<32;j++) {
       const x=D*BigInt(i)/32n,y=D*BigInt(j)/32n;
       const a=Number(x/t),b=Number(y/t),S=selected[a*cells+b];
       const hs=family.map(F=>rootHi(F.B,x,y));
       let mn=0;for(let k=1;k<hs.length;k++)if(hs[k]<hs[mn])mn=k;
       results.potentialProjectedSections++;
       let low=hs[mn]>0n?hs[mn]:0n, high=hs[S.best]-1n;
       if(high>=D)high=D-1n;
       if(low<=high) {
         results.missedNonemptySections++;
         ck(low>=S.low&&high<=S.high,"whole actual missed vertical section in shared strip");
         for(const z of low===high?[low]:[low,high]){
           const pp=mappoint([x,y,z],axis,sign);
           ck(power(family[mn].phys,pp)<0n&&power(family[S.best].phys,pp)>=0n,"actual original hit but selected ball miss");
           const cell=pp.map(v=>floorDiv(v,t)).join(',');
           ck(fixedStrip.has(cell),"missed endpoint covered by actual fixed ambient grid cell");
           results.missedEndpointChecks++;
         }
       }
       // Replay actual physical union and selected signs at 5 z-levels
       // that include equality and near-envelope cases, not random floats.
       const zTests=[0n,D/2n,D-1n,hs[mn],hs[S.best]-1n].filter(z=>z>=0n&&z<D);
       for(const z of zTests){
         const pp=mappoint([x,y,z],axis,sign);
         const inside=family.some(F=>power(F.phys,pp)<0n);
         const rep=power(family[S.best].phys,pp)<0n;
         ck(inside===(z>=hs[mn])&&rep===(z>=hs[S.best]),"true ball union vs integer section");
         if(inside&&!rep)ck(fixedStrip.has(pp.map(v=>floorDiv(v,t)).join(',')),"all checked true union points covered");
       }
     }
     ck(fixedStrip.size<=19*cells*cells,"atlas strip complexity measured");
   }
   // Whole-cover exceptional branch: choose a genuine ball containing
   // all Q vertices (hence the closed Q by convexity).
   const W={c:[D/2n,D/2n,D/2n],r:rho};
   for(let x of [0n,D])for(let y of [0n,D])for(let z of [0n,D]){
     ck(power(W,[x,y,z])<0n,"whole cube physical cover");
     results.wholeCubeChecks++;
   }
 }
 ck(results.missedNonemptySections>0,"nontrivial adaptive envelope misses exercised");
 return results;
}
if(typeof module==='object'&&typeof require==='function'&&require.main===module)
 console.log(JSON.stringify(run(),null,2));
