function verify(){
 let seed=0x54e8b13a;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},bit=(m,i)=>m>>i&1,pop=m=>m.toString(2).split('1').length-1,dot=(a,b)=>a.reduce((s,x,k)=>s+x*b[k],0n),sub=(a,b)=>a.map((x,k)=>x-b[k]),norm=a=>dot(a,a),abs=x=>x<0n?-x:x;
 function cert(B,w,S,i){let W=w.map((x,k)=>bit(S,k)?0n:x),r=norm(W);for(let j=0;j<B.length;j++){let v=sub(B[i],B[j]),V=v.map((x,k)=>bit(S,k)?0n:x),a=dot(v,w)-dot(V,W);if(a<0n||a*a<r*norm(V))return false}return true}

 function generic(V,w){let d=w.length;for(let U=1;U<1<<d;U++){if(pop(U)<2)continue;let W=w.map((x,k)=>bit(U,k)?x:0n),n=norm(W);if(!n)continue;let active=false,notParallel=false;for(let v of V){let A=v.map((x,k)=>bit(U,k)?x:0n),a=norm(A),b=dot(A,W);if(a)active=true;if(a*n>b*b)notParallel=true}if(active&&!notParallel)return false}return true}
 let faceBanks=0,fullFaces=0,rankDef=0,normalSearch=0,faceMaskChecks=0,smallCerts=0,excludedNoncoordinate=0,genericNull=0,nonzeroResidual=0,tiedProjectionChecks=0,maxDim=0;
 // Actual integer simplices under unimodular triangular transforms, with exact arbitrary exposed face normals.
 for(let d=3;d<=8;d++)for(let b=0;b<45;b++){
   let r=1+rng(d),T=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:i>j?BigInt(rng(7)-3):0n)),columns=Array.from({length:d},(_,j)=>T.map(row=>row[j])),B=[Array(d).fill(0n),...columns.slice(0,r)],f=rng(r+1),F=Array.from({length:f+1},(_,i)=>i),V=F.slice(1).map(i=>sub(B[i],B[0]));
   let k=d-f-1;if(k<1)k=1;if(k>d-2)k=d-2;let w=null;
   for(let trial=0;trial<500;trial++){normalSearch++;let s=Array.from({length:d},(_,i)=>i<r?(i<f?0n:-BigInt(1+rng(50))):BigInt(rng(101)-50));let a=Array(d).fill(0n);for(let j=d-1;j>=0;j--){a[j]=s[j];for(let i=j+1;i<d;i++)a[j]-=T[i][j]*a[i]}if(norm(a)&&a.filter(x=>x).length>k&&generic(V,a)){w=a;break}}
   if(!w)continue;
   let score=B.map(v=>dot(v,w)),m=score.reduce((a,x)=>x>a?x:a);chk(score.every((x,i)=>(x===m)===F.includes(i)),'true exposed simplex face exact');chk(generic(V,w),'generic projected-alignment normal');
   let faceSupport=V.reduce((s,v)=>v.reduce((s,x,i)=>x?s|(1<<i):s,s),0);if(f===r)genericNull++;if(r===d)fullFaces++;else rankDef++;
   let found=false;
   for(let S=0;S<1<<d;S++)if(pop(S)<=k){let W=w.map((x,i)=>bit(S,i)?0n:x);chk(norm(W)>0n,'actual nonzero residual normal');nonzeroResidual++;for(let i of F)if(cert(B,w,S,i)){found=true;smallCerts++;chk((faceSupport&~S)===0,'generic-normal actual physical face support captured');for(let v of V){let U=v.map((x,j)=>bit(S,j)?0n:x);chk(norm(U)===0n,'tied face projection zero');tiedProjectionChecks++}}faceMaskChecks++}
   if(pop(faceSupport)>k){chk(!found,'noncoordinate active face excludes all small certificates');excludedNoncoordinate++}
   faceBanks++;maxDim=Math.max(maxDim,d)
 }
 // Axis boxes all faces: coordinate tangent support and sign-flip necessity at generic full-support unit queries.
 let boxBanks=0,allMaskChecks=0,signFlipControls=0,boxFaces=0;
 for(let d=2;d<=7;d++)for(let b=0;b<16;b++){let r=1+rng(d),active=[...Array(d).keys()].slice(0,r),lo=Array.from({length:d},()=>BigInt(rng(5)-6)),hi=lo.map((x,k)=>active.includes(k)?x+BigInt(1+rng(5)):x),B=Array.from({length:1<<r},(_,s)=>lo.map((v,i)=>i<r&&bit(s,i)?hi[i]:v)),w=Array.from({length:d},()=>BigInt((1+rng(9))*(rng(2)?1:-1))),best=Infinity;let m=B.map(x=>dot(x,w)).reduce((a,b)=>a>b?a:b),i=B.findIndex(x=>dot(x,w)===m);
   for(let S=0;S<1<<d;S++){if(cert(B,w,S,i))best=Math.min(best,pop(S));allMaskChecks++}chk(best===r,'generic homogeneous box needs all active coords');
   for(let k=0;k<r;k++){let W=w.map((x,i)=>i===k?-x:x);chk(norm(W)===norm(w)&&B.every((b,j)=>j!==i||B.some(other=>dot(other,W)>dot(b,W))),'actual sign flip changes unique vertex');signFlipControls++}
   // Exposed faces of axis box: prescribe each active coordinate fixed low/high or free, true supporting directions.
   let N=3**r;for(let z=0;z<N;z++){let a=z,W=Array(d).fill(0n),support=0,free=0;for(let k=0;k<r;k++){let s=a%3;a=Math.floor(a/3);if(s===0){support|=1<<k;free++}else W[k]=s===1?-1n:1n}let score=B.map(x=>dot(x,W)),h=score.reduce((a,b)=>a>b?a:b),F=B.filter((x,i)=>score[i]===h);chk(F.length===1<<free,'actual box coordinate face');let V=F.slice(1).map(x=>sub(x,F[0])),S=V.reduce((s,v)=>v.reduce((s,x,i)=>x?s|(1<<i):s,s),0);chk(S===support,'axis coordinate tangent face');boxFaces++}
   boxBanks++;
 }
 // Tight C=1 homogeneous circle cross-polytope and dense homogeneous cross-polytope lower.
 let circles=0,denseCross=0;for(let d=2;d<=12;d++){let B=Array.from({length:d},(_,i)=>[-1n,1n].map(s=>Array.from({length:d},(_,j)=>i===j?s:0n))).flat();if(d===2)for(let k=0;k<200;k++){let w=[BigInt(rng(101)-50),BigInt(rng(101)-50)];if(!norm(w))continue;let h=B.map(v=>dot(v,w)).reduce((a,b)=>a>b?a:b),i=B.findIndex(b=>dot(b,w)===h);chk(cert(B,w,1,i)||cert(B,w,2,i),'circle homogeneous C1 actual certificate');circles++}let w=Array(d).fill(1n),best=d;for(let S=0;S<1<<d;S++)for(let i=1;i<B.length;i+=2)if(cert(B,w,S,i))best=Math.min(best,pop(S));chk(best===d-1,'balanced true homogeneous cross-polytope needs d−1');denseCross++}
 return{status:'MATCH',trueSimplexExposedFaceBanks:faceBanks,fullRankFaceBanks:fullFaces,rankDeficientFaceBanks:rankDef,genericNullFaceBanks:genericNull,normalSearchAttempts:normalSearch,faceMaskChecks,smallCertificates:smallCerts,excludedNoncoordinateFaceBanks:excludedNoncoordinate,positiveResidualMaskChecks:nonzeroResidual,tiedProjectionZeroChecks:tiedProjectionChecks,largestFaceAmbientDimension:maxDim,trueAxisBoxBanks:boxBanks,actualBoxFaces:boxFaces,allBoxCertificateMaskChecks:allMaskChecks,physicalSignFlipControls:signFlipControls,homogeneousCircleBanks:circles,balancedHomogeneousCrossPolytopeBanks:denseCross,assertions}
}
console.log(JSON.stringify(verify(),null,2));