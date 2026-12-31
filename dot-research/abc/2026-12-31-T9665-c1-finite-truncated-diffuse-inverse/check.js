// Exact finite-stock control for empirical doubling, truncated diffuse
// product stocks, and the known genuine high-bit PT sphere bank (main note48).
'use strict';
function run(){
 const res={assertions:0,matchedProductBanks:[],knownHardSphereBanks:[],
  exactDistanceEvaluations:0,exactDoublingEvents:0,
  diffuseRadiusIntervals:0,physicalSphereSigns:0};
 const ck=(v,m)=>{res.assertions++;if(!v)throw Error(m)}
 const dist=(p,q)=>{res.exactDistanceEvaluations++;return p.reduce((s,x,i)=>s+(x-q[i])**2n,0n)};
 function gcd(a,b){while(b){const t=a%b;a=b;b=t}return a}
 function frac(n,d){let g=gcd(n,d);return [String(n/g),String(d/g)]}
 function analyze(P,prod){
   let diam2=0n,maxNum=1n,maxDen=1n,events=0,lists=[];
   for(let j=0;j<P.length;j++){
     const d2=P.map(q=>dist(P[j],q)).sort((a,b)=>a<b?-1:a>b?1:0);
     ck(d2[0]===0n&&d2[1]>0n,"distinct actual stock and self-distance");
     if(d2[d2.length-1]>diam2)diam2=d2[d2.length-1];
     lists.push(d2);
     let i=0,h=0;
     while(i<d2.length){
       let e=i+1;while(e<d2.length&&d2[e]===d2[i])e++;
       // Immediately after the outer-distance jump 4r²=d²,
       // the exact inner count uses 4*d_inside²≤d².
       while(h<d2.length&&4n*d2[h]<=d2[i])h++;
       ck(h>=1&&h<=e,"exact nested doubling counts on real Euclidean ball radii");
       if(BigInt(e)*maxDen>maxNum*BigInt(h)){maxNum=BigInt(e);maxDen=BigInt(h)}
       events++;i=e;
     }
   }
   res.exactDoublingEvents+=events;
   let intervalTests=0;
   if(prod){
     const {w,q,mask,pos}=prod;
     // For every center and every actual radius interval with ≥2 labels,
     // use a scale digit whose single-coordinate alternatives are all
     // strictly inside that physical ball and comparable to its radius.
     for(let j=0;j<P.length;j++){
       const d2=lists[j];let i=1;
       while(i<d2.length){
         let e=i+1;while(e<d2.length&&d2[e]===d2[i])e++;
         let lev=-1;for(let l=0;l<w.length;l++)if(w[l]*w[l]<=d2[i]){lev=l;break}
         ck(lev!==-1,"actual positive-radius ball can flip a digit");
         const next=e<d2.length?d2[e]:diam2;
         ck(next<=16n*q*q*w[lev]*w[lev],"whole open radial interval has a comparable digit step");
         for(let axis=0;axis<3;axis++){
           const m=mask[j].map((v,l)=>l===axis?v^(1<<lev):v),y=pos(m);
           ck(dist(P[j],y)===w[lev]*w[lev]&&w[lev]*w[lev]<=d2[i],"independent coordinate flip lies inside actual radius interval");
         }
         // Simplex width at least w/√3, therefore any hyperplane misses
         // one actual point by ≥(radius)/(8√3 q), with exact ratio above.
         intervalTests++;i=e;
       }
     }
   }
   res.diffuseRadiusIntervals+=intervalTests;
   let halfDiamOccupancy=0;for(const d2 of lists){
     let count=0;while(count<d2.length && 4n*d2[count]<diam2)count++;
     if(count>halfDiamOccupancy)halfDiamOccupancy=count;
   }
   return {maxDouble:frac(maxNum,maxDen),diam2,halfDiamOccupancy,events,intervalTests};
 }
 for(const q0 of [3,5,8,16]){
   const q=BigInt(q0),depth=3;
   const w=Array.from({length:depth},(_,i)=>(q-1n)*q**BigInt(depth-1-i));
   const vals=Array.from({length:1<<depth},(_,m)=>w.reduce((s,v,i)=>s+(((m>>i)&1)?v:0n),0n));
   const mask=Array.from({length:1<<(3*depth)},(_,m)=>[m&7,(m>>3)&7,(m>>6)&7]);
   const pos=m=>m.map(i=>vals[i]);const P=mask.map(pos);
   const A=analyze(P,{w,q,mask,pos});
   res.matchedProductBanks.push({q:q0,depth,points:P.length,exactMaxDoubling:A.maxDouble,
     diffuseRadiusIntervals:A.intervalTests,certifiedDiffuseBetaSquared:["1",String(192n*q*q)],
     diameterSquared:String(A.diam2)});
 }
 function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
 function baseCode(s,b,k){let x=0n;for(let i=k-1;i>=0;i--)x=x*b+BigInt((s>>i)&1);return x}
 for(const k of [3,4,5,6]){
   const N=1<<k,D=4n**BigInt(k),B=4096n*D*D,H=B**BigInt(k),L=4096n*D*D*H;
   const rows=[];const pts=[];
   for(let i=0;i<=k;i++){
      const U=B**BigInt(i),V=4n**BigInt(k-i);
      for(let u=0;u<N;u+=1<<i)for(let w=0;w<N;w+=1<<(k-i)){
        const T=D+baseCode(w,4n,k),A=baseCode(u,B,k);
        const qm=isqrt((4n*T*T-V*V)*(128n*D)**2n);
        const p=[L*A+H*U*qm,16n*U*U*T,16n*U*U];
        rows.push({i,u,w,p});pts.push(p);
      }
   }
   const stride=k<5?1:k===5?17:29;
   for(let a=0;a<N*N;a+=stride){
     const s=Math.floor(a/N),t=a%N;const T=D+baseCode(t,4n,k),A=baseCode(s,B,k);
     const c=[L*A,L*H*T,-L*H*T*T/2n],rsq=c[1]*c[1]+c[2]*c[2];
     for(const row of rows){
       const pwr=rsq-dist(row.p,c),hit=s>=row.u&&s<row.u+(1<<row.i)&&t>=row.w&&t<row.w+(1<<(k-row.i));
       ck(pwr!==0n&&(pwr>0n)===hit,"genuine strict original Pach-Tardos bank physical sphere");
       res.physicalSphereSigns++;
     }
   }
   const A=analyze(pts,null);
   const maxz=pts.reduce((a,p)=>p[2]>a?p[2]:a,0n),num=4n*maxz*maxz,den=A.diam2;
   let b=Math.max(0,den.toString(2).length-num.toString(2).length);
   while(b>0 && (num<<BigInt(b))>den)b--;
   ck((num<<BigInt(b))<=den,"all actual stock points lie in thin affine slab relative to half-diameter radius");
   ck(A.halfDiamOccupancy>0,"actual support-centered radius packing");
   res.knownHardSphereBanks.push({depth:k,points:pts.length,exactMaxDoubling:A.maxDouble,
     halfDiameterActualBallCount:A.halfDiamOccupancy,
     planeZZeroRelativeSquaredAtMostPowerOfTwoExponent:-b,
     exactPhysicalSignsChecked:Math.ceil(N*N/stride)*rows.length});
 }
 return res;
}
if(typeof module==='object'&&typeof require==='function'&&require.main===module)
 console.log(JSON.stringify(run(),null,2));
