function verify(){
 let seed=0x673b1b0a;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(v,w)=>{assertions++;if(!v)throw Error(w)},bit=(m,i)=>m>>i&1,pop=m=>m.toString(2).split('1').length-1,abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
 function subsetSums(W){let S=[0n];for(let x of W)S=S.concat(S.map(s=>s+x));return S}
 let boxes=0,actualFaces=0,alphaBanks=0,actualQueries=0,subsetGapChecks=0,minimalFaceControls=0,boxTieQueries=0;
 for(let d=2;d<=9;d++)for(let z=0;z<10;z++){
  let a=Array.from({length:d},()=>BigInt(1+rng(7))),P=Array.from({length:1<<d},(_,s)=>a.map((v,i)=>bit(s,i)?v:-v)),N=dot(a,a);chk(P.every(p=>dot(p,p)===N),'true common-normalized unit box');
  // all actual exposed proper coordinate faces and face capacities.
  let largest=Array(d).fill(0);for(let code=1;code<3**d;code++){let tmp=code,w=Array(d).fill(0n),f=0;for(let i=0;i<d;i++){let b=tmp%3;tmp=Math.floor(tmp/3);if(b===0)f++;else w[i]=b===1?-1n:1n}if(f===d)continue;
    // actual face from exact sign restrictions; sample count rather than full score enumeration on every huge bank.
    let count=0;for(let i=0;i<1<<d;i++)if(w.every((s,k)=>s===0n||(s>0n?bit(i,k):!bit(i,k))))count++;chk(count===1<<f,'actual box face capacity');largest[f]=Math.max(largest[f],count);actualFaces++;
  }
  for(let r=2;r<=1<<d;r++){let alpha=largest.findIndex(x=>x>=r);chk(alpha===(r<=1<< (d-1)?Math.ceil(Math.log2(r)):-1),'exact box minimum face tie rank');alphaBanks++}
  for(let b=0;b<24;b++){let w=Array.from({length:d},()=>BigInt(rng(21)-10));if(!dot(w,w))w[0]=1n;let V=P.map((p,i)=>({i,s:dot(p,w)})).sort((a,b)=>a.s>b.s?-1:a.s<b.s?1:a.i-b.i),top=V[0].s,W=a.map((x,i)=>2n*x*abs(w[i])),F=subsetSums(W).sort((a,b)=>a<b?-1:a>b?1:0);if(V[0].s===V[1].s)boxTieQueries++;
   for(let r=1;r<V.length;r++){let gap=top-V[r].s;chk(gap===F[r],'actual box normal score gap exact subset sum');subsetGapChecks++;if(r<30){let ids=V.slice(0,r+1).map(v=>v.i),vary=ids.reduce((m,i)=>m|(i^ids[0]),0);chk(pop(vary)>=Math.ceil(Math.log2(r+1)),'actual minimal containing box face dimension');for(let j=0;j<d;j++)if(bit(vary,j))chk(W[j]<=gap,'near tied top-r forces every varying coordinate small');minimalFaceControls++}}
   actualQueries++;
  }
  boxes++;
 }
 // Exact positive orthant subset-order regions for f=2,3 on all grid points.
 let f2=0,f3=0,r3Cases=0,r4Cases=0,r5Cases=0,r6Cases=0,r7Cases=0,r8Cases=0;
 for(let x=0;x<=24;x++)for(let y=0;y<=24;y++){let S=subsetSums([BigInt(x),BigInt(y)]).sort((a,b)=>a<b?-1:a>b?1:0);chk(S[2]===BigInt(Math.max(x,y))&&S[3]===BigInt(x+y),'square transverse exact third/fourth subset levels');r3Cases+=Number(S[2]<=24n);r4Cases+=Number(S[3]<=24n);f2++}
 for(let x=0;x<=20;x++)for(let y=0;y<=20;y++)for(let z=0;z<=20;z++){let A=[x,y,z].sort((a,b)=>a-b),[a,b,c]=A,S=subsetSums(A.map(BigInt)).sort((a,b)=>a<b?-1:a>b?1:0);chk(S[4]===BigInt(Math.max(c,a+b))&&S[5]===BigInt(a+c)&&S[6]===BigInt(b+c)&&S[7]===BigInt(a+b+c),'cube transverse exact fifth/eighth subset levels');r5Cases+=Number(S[4]<=20n);r6Cases+=Number(S[5]<=20n);r7Cases+=Number(S[6]<=20n);r8Cases+=Number(S[7]<=20n);f3++}
 // Additional actual nonsimplicial unit stock: cuboctahedron, triangles and squares.
 let P=[];for(let z=0;z<3;z++)for(let a of [-1n,1n])for(let b of [-1n,1n]){let v=[0n,0n,0n];v[(z+1)%3]=a;v[(z+2)%3]=b;P.push(v)}chk(P.every(v=>dot(v,v)===2n),'true normalized cuboctahedron');let normals=[];for(let i=0;i<3;i++)for(let s of [-1n,1n])normals.push(Array.from({length:3},(_,j)=>i===j?s:0n));for(let i=0;i<8;i++)normals.push(Array.from({length:3},(_,j)=>bit(i,j)?1n:-1n));let squares=0,triangles=0;for(let w of normals){let V=P.map(p=>dot(p,w)),m=V.reduce((a,b)=>a>b?a:b),k=V.filter(v=>v===m).length;if(k===4)squares++;else if(k===3)triangles++;else throw Error('actual cubocta face');}chk(squares===6&&triangles===8,'actual cubocta square/triangle exposed facets');
 // Weighted subset-sum exact symmetry, moments and heavy/regular central interval upper check.
 let weightedBanks=0,exactSubsetSums=0,complementChecks=0,momentChecks=0,centralShiftChecks=0;
 for(let f=2;f<=16;f++)for(let z=0;z<6;z++){
  let W=Array.from({length:f},()=>BigInt(1+rng(80))),S=subsetSums(W).sort((a,b)=>a<b?-1:a>b?1:0),N=BigInt(S.length),T=W.reduce((a,b)=>a+b,0n),sq=W.reduce((a,b)=>a+b*b,0n);
  for(let j=0;j<S.length;j++){chk(S[j]+S[S.length-1-j]===T,'exact subset complement distribution symmetry');complementChecks++}
  chk(S.reduce((a,b)=>a+b,0n)*2n===N*T&&S.reduce((a,b)=>a+(2n*b-T)**2n,0n)===N*sq,'exact weighted Bernoulli mean and variance');momentChecks+=2;
  let r=Math.ceil(0.75*S.length);chk(2n*S[r-1]>=T,'upper-half subset quantile ≥half');
  // Split regular/heavy integer weights; convolution central measure bounded by maximal shifted regular interval.
  let A=W.filter(x=>x<=40n),B=W.filter(x=>x>40n),SA=subsetSums(A),SB=subsetSums(B),TA=A.reduce((a,b)=>a+b,0n),TB=B.reduce((a,b)=>a+b,0n),bound=BigInt(1+rng(30)),cnt=0,maxShift=0;
  for(let h of SB){let c=SA.filter(v=>abs(2n*v-TA+2n*h-TB)<=bound).length;cnt+=c;maxShift=Math.max(maxShift,c)}
  let actual=S.filter(v=>abs(2n*v-T)<=bound).length;chk(actual===cnt&&cnt<=maxShift*SB.length,'exact heavy/regular symmetry convolution interval bound');centralShiftChecks++;exactSubsetSums+=S.length;weightedBanks++;
 }
 return{status:'MATCH',trueUnitBoxBanks:boxes,actualBoxExposedFaces:actualFaces,exactFaceCapacityAlphaChecks:alphaBanks,actualNormalizedBoxQueries:actualQueries,actualSubsetScoreGapChecks:subsetGapChecks,actualMinimumFaceRankAndEnergyChecks:minimalFaceControls,actualBoxTieQueries:boxTieQueries,squareRangeGridBanks:f2,cubeRangeGridBanks:f3,r3InsideGrid:r3Cases,r4InsideGrid:r4Cases,r5InsideGrid:r5Cases,r6InsideGrid:r6Cases,r7InsideGrid:r7Cases,r8InsideGrid:r8Cases,actualCuboctaSquareFaces:squares,actualCuboctaTriangleFaces:triangles,weightedIntegerSubsetBanks:weightedBanks,exactWeightedSubsetSums:exactSubsetSums,exactComplementChecks:complementChecks,exactMomentChecks:momentChecks,exactHeavyRegularConvolutionChecks:centralShiftChecks,assertions}
}
console.log(JSON.stringify(verify(),null,2));