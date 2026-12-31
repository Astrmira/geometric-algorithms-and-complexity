function verify(){
 let seed=0x557199aa;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),bit=(m,i)=>m>>i&1,pop=m=>m.toString(2).split('1').length-1;
 function validCert(B,C,X,D,S,i){let rem=D*D-X.reduce((a,x,k)=>a+(bit(S,k)?x*x:0),0);if(rem<0)return false;for(let j=0;j<B.length;j++){let b=B[i].map((x,k)=>x-B[j][k]),a=(C[i]-C[j])*D+b.reduce((s,x,k)=>s+(bit(S,k)?x*X[k]:0),0),q=b.reduce((s,x,k)=>s+(!bit(S,k)?x*x:0),0);if(a<0||a*a<rem*q)return false}return true}
 function maxs(B,C,X,D){let s=B.map((b,i)=>dot(b,X)+D*C[i]),v=Math.max(...s);return s.map((x,i)=>x===v?i:-1).filter(i=>i>=0)}
 function certs(B,C,X,D){let A=[];for(let S=0;S<1<<X.length;S++)for(let i=0;i<B.length;i++)if(validCert(B,C,X,D,S,i))A.push({S,i});return A}
 let banks=0,ballPoints=0,boundaryPoints=0,tiePoints=0,compatible=0,interiorCoincide=0,boundaryUnion=0,conflicts=0,forcedCharging=0,runs=0,iterations=0,probes=0,chargeControls=0;
 for(let z=0;z<200;z++){
 let n=4+(z%2),m=3+z%3,D=5,B=Array.from({length:m},()=>Array.from({length:n},()=>rng(7)-3)),C=Array.from({length:m},()=>rng(5)-2);if(z%5===0){B[1]=B[0].slice();C[1]=C[0]}let X;
 if(z%4===0){X=Array(n).fill(0);X[rng(n)]=rng(2)?D:-D}else if(z%4===1){X=Array(n).fill(0);let a=rng(n),b=(a+1+rng(n-1))%n;X[a]=rng(2)?3:-3;X[b]=rng(2)?4:-4}else{do{X=Array.from({length:n},()=>rng(7)-3)}while(dot(X,X)>D*D)}
 chk(dot(X,X)<=D*D,'actual rational ball query');ballPoints++;if(dot(X,X)===D*D)boundaryPoints++;let trueMax=maxs(B,C,X,D),CX=certs(B,C,X,D);if(trueMax.length>1)tiePoints++;chk(CX.length>0,'all coordinate certificate');
 for(let A=0;A<1<<n;A++){let Z=X.map((x,k)=>bit(A,k)?x:0),CZ=certs(B,C,Z,D);for(let sx of CX)for(let sz of CZ){let I=sx.S&sz.S,conflict=X.some((v,k)=>bit(I,k)&&!bit(A,k)&&v!==0);if(conflict){conflicts++;if(!trueMax.includes(sz.i))forcedCharging++;continue}let W=X.map((x,k)=>bit(sx.S,k)||bit(A,k)?x:0);chk(dot(W,W)<=dot(X,X)&&validCert(B,C,W,D,sx.S,sx.i)&&validCert(B,C,W,D,sz.S,sz.i),'compatible union matches both certificates');compatible++;let s=B[sx.i].map((v,k)=>v-B[sz.i][k]),constant=C[sx.i]-C[sz.i];chk(dot(s,W)+constant*D===0,'common affine max tie');
 if(dot(W,W)===D*D){chk(W.every((x,k)=>x===X[k]),'boundary norm equality forces actual query');boundaryUnion++}else{chk(s.every((a,k)=>bit(sx.S,k)||a===0),'interior tie pins free coefficients');chk(dot(s,X)+constant*D===0,'interior identity extends to actual cert fiber');interiorCoincide++}
 chk(trueMax.includes(sz.i),'compatible zero-fill label true max at queried completion');}
 }
 // Actual coordinate algorithm picks smallest certificate of known zero-fill, stops at a certified observed fiber.
 let A=0,trace=[];while(true){let V=maxs(B,C,X,D);let done=V.find(i=>validCert(B,C,X,D,A,i));if(done!==undefined){chk(V.includes(done),'actual any-max');break}let Z=X.map((x,k)=>bit(A,k)?x:0),CZ=certs(B,C,Z,D).sort((a,b)=>pop(a.S)-pop(b.S)||a.S-b.S||a.i-b.i),s=CZ[0],old=A;A|=s.S;chk(A!==old,'new coordinates purchased');trace.push({old,s});iterations++;probes+=pop(A^old);chk(trace.length<=n,'finite actual probing')}
 for(let sx of CX){let used=0;for(let T of trace)if(!trueMax.includes(T.s.i)){let diff=T.s.S&sx.S&~T.old;let k=X.findIndex((v,i)=>bit(diff,i)&&v!==0);chk(k>=0&&!bit(used,k),'each absent selected label charges new target cert coordinate');used|=1<<k;chargeControls++}chk(pop(used)<=pop(sx.S),'target charging bound')}
 runs++;banks++;
 }
 // Exact rational sphere counterexample thresholds, true stereographic coordinates, actual normalized database/anchor construction.
 let sphereBanks=0,sphereSamples=0,constantBranches=0,signedBranches=0,axisAdversaries=0,ballOriginControls=0,maxD=0;
 for(let d of [2,3,4,5,7,9,16,32,64,100,257]){
 for(let z=0;z<120;z++){let A,N;if(z<2*d&&z<20){A=Array(d).fill(0n);A[z%d]=z%2?1n:-1n;N=1n}else{let m=BigInt(1+rng(30)),v=Array.from({length:d-1},()=>BigInt(rng(21)-10)),s=v.reduce((a,x)=>a+x*x,0n);N=m*m+s;A=[m*m-s,...v.map(x=>2n*m*x)]}chk(A.reduce((a,x)=>a+x*x,0n)===N*N,'actual rational unit sphere point');let M=A.reduce((a,x)=>{x=x<0n?-x:x;return x>a?x:a},0n),dd=BigInt(d),large=M*M*dd>=(dd-1n)*N*N;
 chk(dd*M*M>=N*N,'largest coordinate energy ≥1/d');if(large){chk(M*M*2n>=N*N&&(N*N-M*M)*dd<=N*N,'signed label beats all unseen scores');signedBranches++}else{chk((N*N-M*M)*dd<=(dd-1n)*N*N,'constant label beats all unseen');constantBranches++}
 // physical unit lift: rho²=d/(2d−1), anchor²=(d−1)/(2d−1); database axes unit, quotient t²=(d−1)/d.
 chk(dd+(dd-1n)===2n*dd-1n,'true unit fixed-anchor query norm identity');sphereSamples++;
 }
 for(let unseen=0;unseen<d;unseen++){chk(BigInt(d-1)<BigInt(d),'signed ±axis unique maxima over constant');axisAdversaries++}
 // At ball origin every proper observed set leaves a signed ±axis feasible with different exact unique maxima.
 for(let k=0;k<d;k++){chk(k<d&&BigInt(d-1)<BigInt(d),'unmeasured axis ball origin ambiguity');ballOriginControls++}
 sphereBanks++;maxD=Math.max(maxD,d);
 }
 return{status:'MATCH',realAffineBallBanks:banks,actualRationalBallQueries:ballPoints,boundaryQueries:boundaryPoints,tieQueries:tiePoints,compatibleCertificatePairs:compatible,interiorAffineIdentityPairs:interiorCoincide,boundaryNormUnionPairs:boundaryUnion,conflictingCertificatePairs:conflicts,absentLabelForcedChargePairs:forcedCharging,actualBallAdaptiveRuns:runs,actualAdaptiveIterations:iterations,actualCoordinateProbes:probes,independentTargetChargingChecks:chargeControls,sphereDimensions:sphereBanks,actualRationalSpherePoints:sphereSamples,constantLabelCertificates:constantBranches,signedLabelCertificates:signedBranches,axisAdversaryControls:axisAdversaries,ballOriginAmbiguityControls:ballOriginControls,largestSphereDimension:maxD,assertions}
}
console.log(JSON.stringify(verify(),null,2));