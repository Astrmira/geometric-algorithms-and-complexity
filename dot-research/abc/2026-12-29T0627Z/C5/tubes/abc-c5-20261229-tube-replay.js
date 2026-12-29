// Exact finite control for the C5 duplicated-tube midpoint threshold.
function run(){
  let triples=0,pointTests=0,strict=0,near=0;
  for(let eta=1;eta<=5;eta++)for(let gap=2*eta;gap<=2*eta+10;gap++){
    // Sites (-gap,+eta),(0,-eta),(gap,+eta).
    // In squared distance units 1/(4 eta)^2 the circumcenter normal is gap^2.
    const D=4*eta, z=gap*gap, Rnum=gap*gap+4*eta*eta;
    const q=(x,y,h)=>(D*x)*(D*x)+(D*y-h)*(D*y-h);
    if(q(-gap,eta,z)!==Rnum*Rnum || q(0,-eta,z)!==Rnum*Rnum || q(gap,eta,z)!==Rnum*Rnum)throw Error('sharp radius');
    for(let h=z+1;h<=z+4;h++)if(!(q(-gap,eta,h)<q(0,-eta,h)&&q(gap,eta,h)<q(0,-eta,h)))throw Error('outside shell');
    strict+=4;near++;
    for(let l=gap;l<=gap+2;l++)for(let r=gap;r<=gap+2;r++)
     for(let ea=-eta;ea<=eta;ea++)for(let eb=-eta;eb<=eta;eb++)for(let em=-eta;em<=eta;em++){
      // weighted interpolation; midpoint drift, radial denominator cleared
      const a=r*ea+l*eb-(l+r)*em;
      if(Math.abs(a)>2*eta*(l+r))throw Error('tube drift');
      const separation=(l+r)*(l+r)+(ea-eb)*(ea-eb);
      if(l*r*separation<gap*gap*(l+r)*(l+r))throw Error('Jensen budget');triples++;
      for(let cx=-2;cx<=2;cx++)for(let cy=-3;cy<=3;cy++){
       // test every integer center: a radius strictly <= target can contain both
       // endpoints and exclude middle only if endpoint max < min(mid², target²).
       const l2=(cx+l)**2+(cy-ea)**2,r2=(cx-r)**2+(cy-eb)**2,m2=cx*cx+(cy-em)**2;
       if(Math.max(l2,r2)<m2&&Math.max(l2,r2)*D*D<Rnum*Rnum)throw Error('threshold violated');pointTests++;
      }
     }
  }
  return {tubeTriples:triples,centerChecks:pointTests,exactCircumradii:near,strictPostThresholdTests:strict}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(run(),null,2));