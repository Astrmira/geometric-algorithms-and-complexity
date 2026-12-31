// Independent exact finite controls for tangent-cone lineality, diffuse
// product Cantor alternatives, and physical convex-boundary holes.
// Does not numerically prove the compactness or probabilistic lemmas.
'use strict';
function run(){
 const res={assertions:0,coneBanks:0,coneBoundaryPoints:0,
  strictLinealityGrowth:0,physicalTangentDirectionChecks:0,
  cantorBanks:0,cantorDimensionExamples:[],cantorPoints:0,
  localDiffuseBanks:0,exactPlaneTests:0,convexHoleBanks:0,
  convexBoundaryWitnesses:0,worstCertifiedHoleSquared:null,
  semiconcaveBanks:0,physicalHessianChecks:0,
  exactMidpointTests:0,certifiedMidpointInequalities:0};
 function ck(x,m){res.assertions++;if(!x)throw Error(m)}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
 const norm=a=>dot(a,a);const sub=(a,b)=>a.map((x,i)=>x-b[i]);
 const add=(a,b)=>a.map((x,i)=>x+b[i]);const mul=(a,t)=>a.map(x=>x*t);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function rank(A){
  if(A.length===0)return 0;
  let a=A.find(n=>norm(n)>0n);if(!a)return 0;
  let b=A.find(n=>norm(cross(a,n))>0n);if(!b)return 1;
  let c=cross(a,b);return A.some(n=>dot(n,c)!==0n)?3:2;
 }
 const coneBanks=[
 [[1,0,0],[0,1,0],[0,0,1]],
 [[1,0,0],[0,1,0]],
 [[1,0,0]],
 [[1,1,0],[1,-1,0],[1,0,1],[1,0,-1]],
 [[1,0,0],[0,1,0],[0,0,1],[1,1,-1]],
 [[2,1,-1],[0,2,-1],[0,0,1],[1,-1,1]],
 [[1,1,1],[-1,2,1],[2,-1,1],[1,2,-1],[1,-1,2]]
 ].map(B=>B.map(a=>a.map(BigInt)));
 const dirs=[];for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++)dirs.push([BigInt(x),BigInt(y),BigInt(z)]);
 for(const A of coneBanks){
   ck(dirs.some(w=>A.every(a=>dot(a,w)>0n)),"full-dimensional convex cone bank");
   const l0=3-rank(A);res.coneBanks++;
   for(const y of dirs){
     if(A.some(a=>dot(a,y)<0n))continue;
     const active=A.filter(a=>dot(a,y)===0n);
     if(!active.length)continue;
     res.coneBoundaryPoints++;
     const l1=3-rank(active),inL=active.length===A.length;
     if(inL){ck(l1===l0,"same lineality at old lineality point");continue}
     ck(l1>l0,"strict tangent-cone lineality growth at real cone boundary point");res.strictLinealityGrowth++;
     for(const u of dirs.filter((_,i)=>i%41===0)){
       // Verify the exact physical small move y+u/M in C, i.e. M y+u
       // lies in original cone iff u satisfies all active constraints.
       const M=1n+A.reduce((m,a)=>{const x=dot(a,u);return x<0n&&-x>m?-x:m},0n);
       ck(A.every(a=>dot(a,add(mul(y,M),u))>=0n)===active.every(a=>dot(a,u)>=0n),
          "active signs exactly characterize actual sufficiently small tangent move");
       res.physicalTangentDirectionChecks++;
     }
   }
 }
 let worstNum=null,worstDen=null;
 function testHole(poly,points,x,r,q){
   let maxNum=0n,maxDen=1n;
   for(const y of points){
     if(4n*norm(sub(y,x))>=r*r)continue; // actual half-radius ball
     let out=false,numer=0n,denom=1n,minN=null,minD=null;
     for(const [n,b] of poly){
       const s=dot(n,y)-b,nn=norm(n),ss=s*s;
       if(s>0n){out=true;if(ss*denom>numer*nn){numer=ss;denom=nn}}
       if(minN===null||ss*minD<minN*nn){minN=ss;minD=nn}
     }
     if(!out){numer=minN;denom=minD}
     // Interior min face distance or exterior max violated-face distance
     // is a rigorous lower bound on actual convex-boundary distance.
     if(numer*maxDen>maxNum*denom){maxNum=numer;maxDen=denom}
   }
   ck(maxNum*BigInt(100*q*q)**2n>=maxDen*r*r,"positive exact relative convex-boundary hole on available local Cantor scales");
   res.convexHoleBanks++;res.convexBoundaryWitnesses++;
   const relDen=maxDen*r*r;
   if(worstNum===null||maxNum*worstDen<worstNum*relDen){worstNum=maxNum;worstDen=relDen}
 }
 const signs=[];for(const x of [-1n,1n])for(const y of [-1n,1n])for(const z of [-1n,1n])signs.push([x,y,z]);
 for(const q0 of [3,5,8,16]){
   const q=BigInt(q0),depth=4,D=q**BigInt(depth);
   const bitWeights=Array.from({length:depth},(_,i)=>(q-1n)*q**BigInt(depth-1-i));
   const vals=Array.from({length:1<<depth},(_,m)=>bitWeights.reduce((s,w,i)=>s+(((m>>i)&1)?w:0n),0n));
   const masks=Array.from({length:1<<(3*depth)},(_,m)=>[m&15,(m>>4)&15,(m>>8)&15]);
   const pos=m=>m.map(i=>vals[i]);
   res.cantorBanks++;res.cantorPoints+=masks.length;res.cantorDimensionExamples.push('3 ln 2 / ln '+q0);
   for(const masks0 of masks.filter((_,i)=>i%61===0 || i===masks.length-1))for(let u=1;u<depth-1;u++){
     const x=pos(masks0),s=bitWeights[u],r=6n*s;
     const alt=masks0.map((_,axis)=>pos(masks0.map((m,i)=>i===axis?m^(1<<u):m)));
     ck(alt.every(y=>norm(sub(y,x))===s*s&&norm(sub(y,x))<r*r),"one actual Cantor digit alternative per independent coordinate");
     res.localDiffuseBanks++;
     // For each exact integer affine plane choose the coordinate with the
     // largest normal component. Original point + its alternative suffice.
     for(const n of dirs.filter(v=>norm(v)>0n)){
       let axis=0;for(let k=1;k<3;k++)if(n[k]*n[k]>n[axis]*n[axis])axis=k;
       for(const h of [dot(n,x),dot(n,x)+s/3n,dot(n,alt[axis])-(dot(n,alt[axis])-dot(n,x))/2n]){
         const a=dot(n,x)-h,b=dot(n,alt[axis])-h,max=a*a>b*b?a*a:b*b;
         ck(432n*max>=r*r*norm(n),"exact plane diffuseness witness (1/(12 sqrt 3) relative)");
         res.exactPlaneTests++;
       }
     }
     const pairs=masks0.map(m=>[m,m^(1<<u),m^(1<<(u+1)),m^(1<<u)^(1<<(u+1))]);
     const P=[];for(const a of pairs[0])for(const b of pairs[1])for(const c of pairs[2])P.push(pos([a,b,c]));
     const ranges=[0,1,2].map(i=>[P.reduce((v,p)=>p[i]<v?p[i]:v,P[0][i]),P.reduce((v,p)=>p[i]>v?p[i]:v,P[0][i])]);
     const axisNormals=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
     const box=axisNormals.flatMap((n,i)=>[[n,ranges[i][1]],[mul(n,-1n),-ranges[i][0]]]);
     const throughX=ns=>ns.map(n=>[n,dot(n,x)]);
     const polyBanks=[
       box,
       throughX([[1n,2n,-3n]]),
       throughX(axisNormals),
       throughX([[1n,1n,0n],[-1n,0n,1n],[0n,-1n,1n]]),
       signs.map(n=>[n,dot(n,x)+s]),
       [[1n,1n,1n],[1n,-1n,-1n],[-1n,1n,-1n],[-1n,-1n,1n]].map(n=>[n,dot(n,x)+s]),
       throughX([[1n,0n,0n],[-1n,0n,0n]])
     ];
     for(const B of polyBanks)testHole(B,P,x,r,q0);
   }
 }
 let ga=worstNum,gb=worstDen;while(gb){const rem=ga%gb;ga=gb;gb=rem;}res.worstCertifiedHoleSquared=[String(worstNum/ga),String(worstDen/ga)];
 // Exact near-sheet Hessian algebra and midpoint semiconcavity controls
 // for actual spheres, including extreme finite radius. First strictly
 // inside integer z gives an interval enclosing the true lower root.
 const D=15n*(1n<<10n),N=[[0n,0n,15n],[9n,0n,12n],[-9n,0n,12n],[5n,10n,10n],[-5n,-10n,10n]];
 function power(B,x,y,z){return (x-B.c[0])**2n+(y-B.c[1])**2n+(z-B.c[2])**2n-B.r**2n}
 function hiRoot(B,x,y){
    let lo=-10n*D,hi=10n*D;
    ck(power(B,x,y,lo)>=0n&&power(B,x,y,hi)<0n,"strict physical graph bracket");
    while(hi-lo>1n){let m=lo+(hi-lo)/2n;if(power(B,x,y,m)<0n)hi=m;else lo=m}
    ck(power(B,x,y,hi-1n)>=0n&&power(B,x,y,hi)<0n,"strict exact root interval");
    return hi;
 }
 for(const rad of [128n,4096n,1n<<40n]){
    const rho=rad*D, r=D;
    const B=N.map((n,i)=>{const p=[D/2n,D/2n,D*(7n+BigInt(i))/16n];return {c:p.map((x,j)=>x+rho*n[j]/15n),r:rho}});
    res.semiconcaveBanks++;
    const fhi=[];
    for(let i=0;i<=16;i++)for(let j=0;j<=16;j++){
      const x=D*BigInt(i)/16n,y=D*BigInt(j)/16n;
      const hs=[];
      for(const b of B){
        const v=b.r*b.r-(x-b.c[0])**2n-(y-b.c[1])**2n;
        ck(v>0n&&6n*v>=b.r*b.r,"actual physical sphere radicand bound");
        // Max Hessian eigenvalue is rho^2 / v^(3/2);
        // squaring proves the bound <=100/r entirely with integers.
        ck(b.r**4n*r*r<=10000n*v**3n,"exact near-sheet Hessian bound");
        res.physicalHessianChecks++;hs.push(hiRoot(b,x,y));
      }
      fhi[i*17+j]=hs.reduce((a,b)=>a<b?a:b);
    }
    for(let a=0;a<289;a+=3)for(let b=0;b<289;b+=5){
      const x1=Math.floor(a/17),y1=a%17,x2=Math.floor(b/17),y2=b%17;
      if((x1+x2)%2||(y1+y2)%2||a===b)continue;
      const m=(x1+x2)/2*17+(y1+y2)/2, dx=D*BigInt(x1-x2)/16n,dy=D*BigInt(y1-y2)/16n;
      // g=f-100 |v-vQ|^2/(2r). The true midpoint inequality
      // numerator in units 4r has an exact interval from integer roots.
      const delta=100n*(dx*dx+dy*dy);
      const lower=4n*r*(2n*(fhi[m]-1n)-fhi[a]-fhi[b])+delta;
      const upper=4n*r*(2n*fhi[m]-(fhi[a]-1n)-(fhi[b]-1n))+delta;
      ck(upper>=0n,"no violation of concavity of actual sheared lower envelope under rigorous root intervals");
      if(lower>=0n)res.certifiedMidpointInequalities++;
      res.exactMidpointTests++;
    }
 }
 return res;
}
if(typeof module==='object'&&typeof require==='function'&&require.main===module)
 console.log(JSON.stringify(run(),null,2));
