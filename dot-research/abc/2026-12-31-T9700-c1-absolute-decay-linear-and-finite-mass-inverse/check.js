// Exact quantile-shell geometry and volume controls for 108/109.
// Tests finite stocks with intentional distance ties and mass jumps;
// this is not a claim that the mass-jump toy obeys absolute decay.
'use strict';
function run(){
 const res={assertions:0,banks:[],firstRadiusJumps:0,openDoubleRadiusChecks:0,
  approximateReverseCases:0,approximateReverseConsequences:0,
  largeRadiusFallbackIncidences:0,genuineShellIncidences:0,
  bucketIncidences:0,shiftCenterBalls:0,
  exactShellVolumeBounds:0,exactDistanceEvaluations:0,extendedGridReverseChecks:0};
 function ck(x,m){res.assertions++;if(!x)throw Error(m)}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
 const dist=(p,q)=>{res.exactDistanceEvaluations++;return p.reduce((s,x,i)=>s+(x-q[i])**2n,0n)};
 const count=(ds,r2)=>ds.reduce((n,z)=>n+(z<r2?1:0),0);
 const floorDiv=(a,b)=>{let q=a/b;if(a%b<0n)q--;return q};
 const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
 const frac=(a,b)=>{let g=gcd(a,b);return [String(a/g),String(b/g)]};
 // exact radical test sqrt(u)+sqrt(v)>sqrt(w), u,v,w nonnegative integers
 function radicalsGreater(u,v,w){if(u+v>w)return true;let h=w-u-v;return 4n*u*v>h*h}
 function box(a,b,c,step,off=[0n,0n,0n]){
    const p=[];for(let x=0;x<a;x++)for(let y=0;y<b;y++)for(let z=0;z<c;z++)
      p.push([off[0]+BigInt(x)*step,off[1]+BigInt(y)*step,off[2]+BigInt(z)*step]);return p
 }
 const banks=[
  {name:"tied cubic grid",P:box(4,4,4,4n)},
  {name:"product base-five Cantor",P:(()=>{let p=[],a=[0n,4n,20n,24n].map(x=>4n*x);for(const x of a)for(const y of a)for(const z of a)p.push([x,y,z]);return p})()},
  {name:"deliberate large mass jump",P:box(4,4,4,4n).concat([[200n,200n,200n]])}
 ];
 for(const bank of banks){
   const P=bank.P,lists=[];
   let diam2=0n, maxNum=1n,maxDen=1n;
   for(const x of P){
     const ds=P.map(y=>dist(x,y)).sort((a,b)=>a<b?-1:a>b?1:0);lists.push(ds);
     ck(ds[1]>0n,"distinct actual support labels");
     if(ds[ds.length-1]>diam2)diam2=ds[ds.length-1];
     let i=0,t=0;
     while(i<ds.length){let j=i+1;while(j<ds.length&&ds[j]===ds[i])j++;
       while(t<ds.length&&4n*ds[t]<=ds[i])t++;
       if(BigInt(j)*maxDen>maxNum*BigInt(t)){maxNum=BigInt(j);maxDen=BigInt(t)}
       i=j;
     }
   }
   // Radius cutoff r0 = a fixed integer enclosing the complete stock
   // diameter; exact squared tests below also use it as the scale limit.
   let r0=4n;while(r0*r0<diam2)r0*=2n;
   const start={jump:res.firstRadiusJumps,rev:res.approximateReverseCases,sh:res.genuineShellIncidences,
                fb:res.largeRadiusFallbackIncidences,inc:res.bucketIncidences};
   for(let i=0;i<P.length;i+=Math.max(1,Math.floor(P.length/8))){
     const x=P[i],ds=lists[i],entries=[];
     for(let p=2;p<=P.length;p*=2){
       const a2=ds[p-1];
       ck(a2>0n&&count(ds,a2)<p&&count(ds,4n*a2)>=p,
         "open first-radius infimum can jump; doubled open radius restores threshold");
       res.firstRadiusJumps++;res.openDoubleRadiusChecks++;
       // Truncated reverse doubling with M=1, L1=4 applies only
       // when the two actual inequalities hold. Never assume it for
       // the mass-jump bank or for all radii in the controls.
       if(p>=4){
         const n0=count(ds,4n*a2),n1=count(ds,64n*a2),n2=count(ds,1024n*a2);
         if(4*n0<=n1+4 && 4*n1<=n2+4){
           res.approximateReverseCases++;
           ck(n2>=4*p,"two approximate reverse doublings yield ≥4p despite ties");
           res.approximateReverseConsequences++;
         }
       }
       const L=[2n,4n,8n,16n,32n].find(l=>count(ds,l*l*a2)>=4*p);
       entries.push({p,a2,L:L||32n,hasGrowth:!!L});
     }
     // Actual lattice-centered D_Q. For exact tests use two shifts per
     // coordinate. All incidence implications are checked pointwise; the
     // genuine continuous shift expectation is tested algebraically below.
     for(let r=4n;r<=2n*r0;r*=2n)for(let sm=0;sm<8;sm++){
       const U=[0,1,2].map(j=>((sm>>j)&1)?r/2n:0n),C=2n,cr=C*r,w=cr*cr;
       const c0=x.map((v,j)=>floorDiv(v-U[j],r)*r+U[j]);
       for(let j=-2;j<=3;j++)for(let l=-2;l<=3;l++)for(let m=-2;m<=3;m++){
         const c=[c0[0]+BigInt(j)*r,c0[1]+BigInt(l)*r,c0[2]+BigInt(m)*r],
           u=dist(x,c);
         if(u>=w)continue;
         const mass=P.reduce((n,y)=>n+(dist(y,c)<w?1:0),0);
         res.shiftCenterBalls++;
         for(const E of entries){
           if(mass<E.p||mass>=2*E.p)continue;
           res.bucketIncidences++;
           ck(4n*w>=E.a2,"actual containing D_Q implies r≥first-mass radius/(2C)");
           const va=E.L*E.L*E.a2;
           if(va>r0*r0){
             // No mass-growth premise is needed for the coarse-radius
             // fallback. Its exact implication follows from r≥a/(2C).
             ck(4n*C*C*E.L*E.L*r*r>r0*r0,"fixed coarse-scale fallback");
             res.largeRadiusFallbackIncidences++;
           } else if(E.hasGrowth){
             ck(radicalsGreater(u,va,w),"actual mass-bucket incidence must lie in boundary shell of thickness L a");
             res.genuineShellIncidences++;
           }
         }
       }
     }
   }
   res.banks.push({name:bank.name,points:P.length,exactMaxDoubling:frac(maxNum,maxDen),
     firstRadiusJumpsTested:res.firstRadiusJumps-start.jump,
     approximateReverseCases:res.approximateReverseCases-start.rev,
     actualBucketIncidences:res.bucketIncidences-start.inc,
     genuineShellIncidences:res.genuineShellIncidences-start.sh,
     largeRadiusFallbackIncidences:res.largeRadiusFallbackIncidences-start.fb});
 }
 // Separate large regular tied-distance bank: actual local reverse
 // comparisons at scales 2a,4a,8a, with additive cutoff M=1.
 const RGrid=box(25,25,25,4n), center=[48n,48n,48n], ds=RGrid.map(y=>dist(center,y)).sort((a,b)=>a<b?-1:a>b?1:0);
 for(let p of [4,8,16,32]){
    const a2=ds[p-1],n0=count(ds,4n*a2),n1=count(ds,16n*a2),n2=count(ds,64n*a2);
    ck(count(ds,a2)<p&&n0>=p,"large grid atomic first-radius jump");
    ck(4*n0<=n1+4&&4*n1<=n2+4,"actual two approximate reverse comparisons");
    ck(n2>=4*p,"actual reverse growth conclusion with M=1");
    res.approximateReverseCases++;res.approximateReverseConsequences++;res.extendedGridReverseChecks++;
 }
 // Exact shell-volume inequality: normalized volume of the inner shell
 // is V_d[(Cr)^d-(max(Cr-t,0))^d]/r^d.  Use V_d≤2^d, a rational
 // majorizer, and test the continuous expectation bound against
 // C_d min(1,t/r) including shells thicker than the entire ball.
 for(let d=2;d<=6;d++)for(const C0 of [2,4,16])for(let r=1;r<=257;r+=7)
 for(let t=1;t<=3*C0*r;t+=Math.max(1,Math.floor(r/7))){
   const C=BigInt(C0),R=BigInt(r),T=BigInt(t),dB=BigInt(d),
    inner=C*R>T?C*R-T:0n,
    num=(1n<<dB)*((C*R)**dB-inner**dB),
    den=R**dB,constant=(1n<<dB)*BigInt(d)*C**dB;
   if(T<R) ck(num*R<=constant*T*den,"rational continuous shell bound linear in thickness/r");
   else ck(num<=constant*den,"thicker-shell constant rational bound");
   res.exactShellVolumeBounds++;
 }
 ck(res.genuineShellIncidences>0&&res.approximateReverseConsequences>0,"nontrivial shell and truncated reverse controls exercised");
 return res;
}
if(typeof module==='object'&&typeof require==='function'&&require.main===module)
 console.log(JSON.stringify(run(),null,2));
