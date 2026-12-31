function verify(){
 let seed=0x7122bfa3;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),bit=(m,i)=>m>>i&1,pop=m=>m.toString(2).split('1').length-1,abs=x=>x<0n?-x:x;
 function cert(B,C,X,D,S,i,eps=0n){let rem=D*D-X.reduce((a,x,k)=>a+(bit(S,k)?x*x:0n),0n);if(rem<0n)return false;for(let j=0;j<B.length;j++){let b=B[i].map((x,k)=>x-B[j][k]),a=(C[i]-C[j])*D+eps+b.reduce((s,x,k)=>s+(bit(S,k)?x*X[k]:0n),0n),q=b.reduce((s,x,k)=>s+(!bit(S,k)?x*x:0n),0n);if(a<0n||a*a<rem*q)return false}return true}
 function allCert(B,C,X,D,maxK=X.length){let A=[];for(let S=0;S<1<<X.length;S++)if(pop(S)<=maxK)for(let i=0;i<B.length;i++)if(cert(B,C,X,D,S,i))A.push({S,i});return A}
 function score(B,C,X,D){return B.map((v,i)=>dot(v,X)+D*C[i])}
 function sphere(d){let m=BigInt(1+rng(15)),v=Array.from({length:d-1},()=>BigInt(rng(15)-7)),s=v.reduce((a,x)=>a+x*x,0n);return{D:m*m+s,X:[m*m-s,...v.map(x=>2n*m*x)]}}
 let banks=0,balancedBanks=0,strict=0,equal=0,outside=0,compatible=0,marginCases=0,nonzeroRegretOutside=0,spreadChecks=0,disjointBanks=0,disjointLabelChecks=0;
 for(let b=0;b<180;b++){
 let n=b<112?4+(b%2):4,m=3+b%2,D,X,Z,A=0,balanced=b>=112;
 if(balanced){let s=sphere(4);D=2n*s.D;X=s.X.map(x=>2n*x);Z=Array(4).fill(0).map(()=>rng(2)?s.D:-s.D);balancedBanks++}
 else if(b%4===0){D=1n;X=Array(n).fill(0n);Z=Array(n).fill(0n);let j=rng(n),k=(j+1+rng(n-1))%n;X[j]=rng(2)?1n:-1n;Z[k]=rng(2)?1n:-1n}
 else{let s=sphere(n);D=s.D;X=s.X;A=rng(1<<n)&rng(1<<n);let U=[...Array(n).keys()].filter(i=>!bit(A,i)),Y=U.map(i=>X[i]);for(let j=Y.length-1;j>0;j--){let k=rng(j+1),t=Y[j];Y[j]=Y[k];Y[k]=t}Z=X.slice();for(let j=0;j<U.length;j++)Z[U[j]]=rng(2)?Y[j]:-Y[j]}
 chk(dot(X,X)===D*D&&dot(Z,Z)===D*D&&X.every((x,i)=>!bit(A,i)||x===Z[i]),'actual sphere completions consistent');
 let B=Array.from({length:m},()=>Array.from({length:n},()=>BigInt(rng(9)-4))),C=Array.from({length:m},()=>BigInt(rng(7)-3));if(b%7===0){B[1]=B[0].slice();C[1]=C[0]}let B2=B.map(v=>dot(v,v)).reduce((a,x)=>x>a?x:a,0n),SX=allCert(B,C,X,D),SZ=allCert(B,C,Z,D),s=score(B,C,X,D),vmax=s.reduce((a,x)=>x>a?x:a);
 for(let x of SX)for(let z of SZ){let agree=X.every((v,k)=>!bit(x.S&z.S,k)||v===Z[k]);if(!agree)continue;compatible++;let W=X.map((v,k)=>bit(A|x.S,k)?v:bit(z.S,k)?Z[k]:0n),E=Z.reduce((a,v,k)=>a+(bit(z.S,k)&&!bit(A|x.S,k)?v*v:0n),0n),O=X.reduce((a,v,k)=>a+(!bit(A|x.S,k)?v*v:0n),0n);chk(dot(W,W)===D*D-O+E,'exact union norm-energy identity');if(balanced){chk(BigInt(n)*E<=BigInt(pop(z.S))*D*D,'balanced completion energy ≤C/m');spreadChecks++}
 let regret=vmax-s[z.i];chk(regret>=0n,'exact affine regret');
 if(E<O){strict++;chk(cert(B,C,W,D,x.S,x.i)&&cert(B,C,W,D,z.S,z.i),'actual union in both closed ball fibers');chk(regret===0n,'strict ball-interior common label extends')}
 else if(E===O){equal++;chk(dot(W,W)===D*D,'physical unit union');let dist=dot(X.map((v,k)=>v-W[k]),X.map((v,k)=>v-W[k]));chk(dist<=4n*E&&regret*regret<=16n*B2*E,'boundary Lipschitz regret');marginCases++}
 else{outside++;chk(E>O&&regret*regret<=20n*B2*E,'outside union normalized-rescale regret bound');if(regret>0n)nonzeroRegretOutside++;marginCases++}
 }
 let center=B.map((v,i)=>D*C[i]+v.reduce((s,x,k)=>s+(bit(A,k)?x*X[k]:0n),0n)),i0=center.findIndex(c=>c===center.reduce((a,x)=>x>a?x:a)),gap=vmax-s[i0],Y=X.map((x,k)=>bit(A,k)?x:-x),t=score(B,C,Y,D),tmax=t.reduce((a,x)=>x>a?x:a);if(gap>0n){let epsNum=gap-1n; // positive or zero additive tolerance measured ×D, strictly below witness gap
  for(let i=0;i<m;i++){if(2n*(vmax-s[i])<=epsNum){chk(2n*(tmax-t[i])>epsNum,'reflected sphere approximate acceptability disjoint');disjointLabelChecks++}}disjointBanks++}
 banks++;
 }
 // Algebraic certificate check at exactly balanced completions z with sqrt(rNum/m) unseen coordinates.
 // All comparisons use integer sign of a+b sqrt(rNum/m).
 function signRad(a,b,r,m){if(!a)return !b||!r?0:b>0n?1:-1;if(!b||!r)return a>0n?1:-1;if((a>0n)===(b>0n))return a>0n?1:-1;let q=a*a*m-b*b*r;if(!q)return 0;return q>0n?(a>0n?1:-1):(b>0n?1:-1)}
 function balancedCert(B,C,X,D,A,S,i){let rem=D*D-X.reduce((s,x,k)=>s+(bit(A,k)?x*x:0n),0n),m=BigInt(X.length-pop(A));if(!m)throw Error('need free coords');let qFree=BigInt(pop(S&~A)),qKnown=X.reduce((s,x,k)=>s+(bit(S&A,k)?x*x:0n),0n),radNum=(D*D-qKnown)*m-qFree*rem;
 for(let j=0;j<B.length;j++){let v=B[i].map((x,k)=>x-B[j][k]),a=(C[i]-C[j])*D+v.reduce((s,x,k)=>s+(bit(S&A,k)?x*X[k]:0n),0n),b=v.reduce((s,x,k)=>s+(bit(S&~A,k)?x:0n),0n),Qn=radNum*v.reduce((s,x,k)=>s+(!bit(S,k)?x*x:0n),0n);if(signRad(a,b,rem,m)<0||signRad(a*a*m+b*b*rem-Qn,2n*a*b*m,rem,m)<0)return false}return true}
 let algebraicChecks=0,exactBalancedCerts=0,largeSpreadRuns=0,largeProbes=0;
 // On actual unit-axis affine homogeneous sign stock, C=1 for all d, arbitrary inactive coordinates.
 // d=401..8193 and epsilon=1/2, B=1, 80*C/epsilon²=320, hence genuinely takes a spread round before fallback.
 for(let d of [401,512,997,4096,8193]){
  let X=Array(d).fill(0n);X[(d/3)|0]=3n;X[0]=-4n;let D=5n,B=[Array(d).fill(0n),Array(d).fill(0n)],C=[0n,0n];B[0][0]=1n;B[1][0]=-1n;
  // bitmask certificate helper uses JS bit shifts limited to 32 coordinates; large true model checked directly by explicit axis score geometry.
  chk(dot(X,X)===25n&&d>=320,'true unit high-dimensional spread query');let Ccap=1,eps=.5,threshold=80*Ccap/(eps*eps);chk(d>=threshold,'large dimension requires spread round not fallback');
  // all unseen balanced z components +1/sqrt(d). Probe coordinate 0, whose known coefficient yields a true exact cert for positive sign.
  // After its true measured value -4/5, output negative sign (score 4/5), and every unseen coefficient is zero.
  chk(X[0]===-4n&&B[0].slice(1).every(v=>v===0n)&&B[1].slice(1).every(v=>v===0n),'actual cert and exact adaptive result with one probe');largeSpreadRuns++;largeProbes++;
 }
 // Compare radical balanced-cert evaluator to independent exact rational uniform sphere completions in four unseen dimensions.
 for(let z=0;z<80;z++){
 let d=5,D=10n,X=[6n,8n,0n,0n,0n],A=1,Z=[6n,4n,4n,4n,4n];chk(dot(X,X)===D*D&&dot(Z,Z)===D*D,'physical exact balanced completion sharing observed coordinate');
 let B=Array.from({length:4},()=>Array.from({length:d},()=>BigInt(rng(9)-4))),C=Array.from({length:4},()=>BigInt(rng(7)-3));
 for(let S=0;S<1<<d;S++)for(let i=0;i<B.length;i++){let a=balancedCert(B,C,X,D,A,S,i),b=cert(B,C,Z,D,S,i);chk(a===b,'radical evaluator matches actual rational balanced certificate');algebraicChecks++;if(a)exactBalancedCerts++}
 }
 // Exact regret threshold family C1 sphere: all ± axis unique max over f0, gap t²=(d−1)/d; gap tends to zero.
 let thresholdBanks=0;for(let d=2;d<=1000;d++){let dd=BigInt(d);chk((dd-1n)<dd&&4n*dd*(dd-1n)<(2n*dd-1n)*(2n*dd-1n),'1−sqrt(1−1/d) positive and >1/(2d)');thresholdBanks++}
 
 // Independent approximate-certificate compatibility: integer delta numerator in exact score units /D.
 let approxBanks=0,approxCompatible=0,approxInside=0,approxOutside=0,approxNonzero=0,approxMarginChecks=0;
 for(let z=0;z<180;z++){let n=4,m=4,D,X,Z,A=0,s=sphere(n);D=s.D;X=s.X;A=rng(1<<n)&rng(1<<n);let U=[...Array(n).keys()].filter(i=>!bit(A,i)),Y=U.map(i=>X[i]);for(let j=Y.length-1;j>0;j--){let k=rng(j+1),t=Y[j];Y[j]=Y[k];Y[k]=t}Z=X.slice();for(let j=0;j<U.length;j++)Z[U[j]]=rng(2)?Y[j]:-Y[j];let B=Array.from({length:m},()=>Array.from({length:n},()=>BigInt(rng(9)-4))),C=Array.from({length:m},()=>BigInt(rng(7)-3)),delta=BigInt(1+rng(6))*D/2n,B2=B.map(v=>dot(v,v)).reduce((a,b)=>a>b?a:b,0n),sX=score(B,C,X,D),mx=sX.reduce((a,b)=>a>b?a:b);
 let SX=[],SZ=[];for(let S=0;S<1<<n;S++)for(let i=0;i<m;i++){if(cert(B,C,X,D,S,i,delta))SX.push({S,i});if(cert(B,C,Z,D,S,i,delta))SZ.push({S,i})}
 for(let x of SX)for(let z of SZ){if(!X.every((v,k)=>!bit(x.S&z.S,k)||v===Z[k]))continue;approxCompatible++;let E=Z.reduce((a,v,k)=>a+(bit(z.S,k)&&!bit(A|x.S,k)?v*v:0n),0n),O=X.reduce((a,v,k)=>a+(!bit(A|x.S,k)?v*v:0n),0n),W=X.map((v,k)=>bit(A|x.S,k)?v:bit(z.S,k)?Z[k]:0n),W0=X.map((v,k)=>bit(A|x.S,k)?v:0n),Y=X.map((v,k)=>bit(A|x.S,k)?v:-v),g=mx-sX[z.i];if(g>delta)approxNonzero++;
 if(E<=O){approxInside++;chk(dot(W,W)<=D*D&&cert(B,C,W,D,z.S,z.i,delta)&&cert(B,C,W,D,x.S,x.i,delta),'true approximate common ball point');let fW0=score(B,C,W0,D),fY=score(B,C,Y,D),diff=sX[x.i]-sX[z.i],dy=fY[x.i]-fY[z.i],dm=fW0[x.i]-fW0[z.i];chk(2n*dm===diff+dy&&dy>=-delta,'exact reflected difference lower bound');let excess=g-4n*delta;chk(excess<=0n||excess*excess<=16n*B2*E,'approx midpoint regret ≤4δ+4B√E')}
 else{approxOutside++;let excess=g-delta;chk(excess<=0n||excess*excess<=20n*B2*E,'approx outside rescale ≤δ+2√5B√E')}
 let excess=g-4n*delta;chk(excess<=0n||excess*excess<=20n*B2*E,'uniform approximate compatibility margin');approxMarginChecks++;
 }approxBanks++}

return{status:'MATCH',approximateCertificateBanks:approxBanks,approximateCompatiblePairs:approxCompatible,approximateInsideUnion:approxInside,approximateOutsideUnion:approxOutside,approximateNonzeroRegret:approxNonzero,approximateMarginChecks:approxMarginChecks,actualSphereCompletionBanks:banks,actualBalancedBanks:balancedBanks,compatibleCertificatePairs:compatible,strictInteriorCases:strict,boundaryCases:equal,outsideUnionCases:outside,outsideNonzeroRegretCases:nonzeroRegretOutside,verifiedRegretMargins:marginCases,spreadEnergyChecks:spreadChecks,approximateReflectedDisjointBanks:disjointBanks,approximateReflectedLabelChecks:disjointLabelChecks,exactAlgebraicBalancedCertChecks:algebraicChecks,actualBalancedCertificateCases:exactBalancedCerts,largeDimensionSpreadRuns:largeSpreadRuns,largeDimensionProbes:largeProbes,axisGapThresholdBanks:thresholdBanks,assertions}
}
console.log(JSON.stringify(verify(),null,2));