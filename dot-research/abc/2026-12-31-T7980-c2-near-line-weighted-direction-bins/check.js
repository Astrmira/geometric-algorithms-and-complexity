'use strict';
// Exact near-line direction bins, anisotropic dot transfer, weighted bad-block averaging.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,j)=>x-b[j]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let P=Array.from({length:24},(_,i)=>[1000000000n*B(i),B((i*i)%17),B((i*5)%13)]),ch=[];
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if((j-i)*4<=P.length-1)ch.push(sub(P[i],P[j]));
let st={anchors:P.length,shortChords:ch.length,directionBins:0,physicalColumns:0,planeChordChecks:0,nearNormalChecks:0,anisotropicDotChecks:0,tinyRescaledApertureCases:0,safePhysicalTransfer:0};
let A0=100000n,S0=100n,thetaDen=20000n,apDen=100n;
for(let z=0;z<19;z++){let n=[0n,A0,B((z-9)*13000)],nn=norm(n);st.directionBins++;
 for(let e of ch){A(dot(n,e)**2n*thetaDen*thetaDen<=norm(e)*nn,'all actual line chords near all bin planes');st.planeChordChecks++;}
 for(let j=0;j<11;j++){let d=[B(j%3-1),A0+B(j%5)-2n,n[2]+B(j)-5n],dn=norm(d);st.physicalColumns++;
  A(norm(cross(n,d))*thetaDen*thetaDen<=9n*norm(n)*dn,'actual column direction in bin cone');st.nearNormalChecks++;
  let W=d.map((x,h)=>S0*nn*x+(1n-S0)*dot(n,d)*n[h]);
  A(norm(W)<=4n*nn*nn*dn,'rescaled actual longitudinal coefficient bounded');
  for(let e of ch){let E=e.map((x,h)=>nn*x+(S0-1n)*dot(n,e)*n[h]);
   A(dot(W,E)===S0*nn*nn*dot(d,e),'exact anisotropic orthogonal dual pairing');
   A(norm(E)<=4n*nn*nn*norm(e),'actual rescaled chord norm bounded');st.anisotropicDotChecks++;
   if(dot(W,E)**2n*apDen*apDen<norm(W)*norm(E)){A(dot(d,e)**2n*apDen*apDen*S0*S0<16n*dn*norm(e),'exact safe stronger physical dot threshold');st.tinyRescaledApertureCases++;st.safePhysicalTransfer++;}}
 }
}
// Bin weights may vary strongly; no unweighted union bound over their count.
let wt={banks:0,bins:0,blocks:0,weightedExceptions:0,averagingChecks:0,markovChecks:0,removedBlocks:0,perChordQualifyingBounds:0};
for(let r=0;r<23;r++){let M=256,J=140+r,Beta=8,weights=Array.from({length:J},(_,j)=>1+((j*13+r*17)%91)),W=weights.reduce((s,x)=>s+x,0),E=Array(M).fill(0);
 for(let j=0;j<J;j++)for(let l=0;l<Beta;l++){let i=j<Math.floor(J/3)?(r*11+l)%M:(j*19+r*31+l*17)%M;E[i]+=weights[j];wt.weightedExceptions++;}
 A(E.reduce((s,x)=>s+x,0)<=Beta*W,'weighted aggregate badblock mass');wt.averagingChecks++;
 let bad=E.filter(x=>8*x>W).length;A(bad<=8*Beta,'Markov count no bin-number factor');wt.markovChecks++;wt.removedBlocks+=bad;
 for(let i=0;i<M;i++)if(E[i]*8<=W){ // arbitrary per-chord success at most 1/32 in all nonexceptional bins
   let upper=32*E[i]+W-E[i];A(upper*32<=32*W*5,'per-chord weighted sum bound');wt.perChordQualifyingBounds++;}
 wt.banks++;wt.bins+=J;wt.blocks+=M;}
let cap={depths:0,pairs:0,minBits:1e9};for(let m=256;m<=768;m+=32){let Q=e=>16n**B(e),den=2n**B(Math.ceil(m/64)+Math.ceil(m/128))*B(m)**8n;
 for(let i=m/2;i<=5*m/8;i++)for(let j=3*m/4;j<=7*m/8;j++){let low=Q(j)/den,high=2n*Q(i)+(Q(m/16)+1000n*B(m*m))*Q(j-i)+Q(m/16);A(low>high,'direction-bin and aperture density losses below ancestor capacity');cap.pairs++;cap.minBits=Math.min(cap.minBits,low.toString(2).length-high.toString(2).length);}cap.depths++;}
console.log(JSON.stringify({complete:true,physical:st,weightedExceptionOracle:wt,capacity:cap},null,2));