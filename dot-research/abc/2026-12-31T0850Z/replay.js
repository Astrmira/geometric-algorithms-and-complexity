"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x,sq=x=>x*x,bits=x=>abs(x).toString(2).length;
let banks=[],lineChecks=0,nonparallelChecks=0,footDistinctChecks=0,scalarStockChecks=0,actualPowerChecks=0,actualDistanceIdentities=0,actualStrictHits=0,actualStrictMisses=0,exactCodegreeChecks=0,pairRecoveryChecks=0,unitDirectionChecks=0,cancellationChecks=0,strictRadiusChecks=0,allQueryTargets=0,exactDistinctTraces=0;
for(let qq of [4,8,17,32,64,128,512]){
 let q=B(qq),r=Math.ceil(Math.log2(qq)),Dmax=1n+B(r*r),Dmax2=sq(Dmax),etaDen=64n*q*q*Dmax2,Rden=etaDen,LL=[],footKeys=new Set(),maxBits=0;
 for(let k=1;k<=r;k++){
  let l=B(k),D=1n+l*l,aa=1n-l*l,bb=2n*l,D2=sq(D),den=4n*D2;
  A(sq(aa)+sq(bb)===D2,"actual rational unit direction");unitDirectionChecks++;
  let foot=[0n,0n,-(sq(aa)-sq(bb)),-2n*aa*bb];
  A(sq(foot[2])+sq(foot[3])===D2*D2,"exact foot norm^2=1/16");lineChecks++;
  for(let old of LL){A(aa*old.bb-bb*old.aa!==0n,"distinct nonparallel carrier directions");nonparallelChecks++;
   A(foot[2]*old.den!==old.foot[2]*den||foot[3]*old.den!==old.foot[3]*den,"different last-two-coordinate feet, so lines disjoint");footDistinctChecks++}
  let m0=aa*q+bb,m1=aa+bb*q;A(m1>=m0&&m1-m0+1n===(q-1n)*(abs(aa)+bb)+1n,"exact padded label count");
  let stock=[];
  for(let m=m0;m<=m1;m++){
   let P=[4n*m*aa,4n*m*bb,foot[2],foot[3]];
   A(P[0]*aa+P[1]*bb===4n*m*D2,"exact site projection scalar = m/D");scalarStockChecks++;
   maxBits=Math.max(maxBits,bits(den),...P.map(bits));stock.push({m,P});
  }
  LL.push({aa,bb,D,D2,den,foot,m0,m1,stock});
 }
 let N=LL.reduce((s,L)=>s+L.stock.length,0),full=qq<=32,queries=[];
 let targetsSeen=new Set(),pairSeen=new Set(),pairComplete=qq<=64;
 for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){
   if(pairComplete){
    let ii=B(i),jj=B(j),ms=LL.map(L=>L.aa*ii+L.bb*jj);
    for(let k=0;k<r;k++){A(ms[k]>=LL[k].m0&&ms[k]<=LL[k].m1,"target label in stock");allQueryTargets++}
    let sig=ms.join(",");A(!targetsSeen.has(sig),"distinct exact actual trace tuple");targetsSeen.add(sig);exactDistinctTraces++;
    for(let k=0;k<r;k++)for(let l=k+1;l<r;l++){
      let a=LL[k],b=LL[l],det=a.aa*b.bb-a.bb*b.aa;
      A(ms[k]*b.bb-ms[l]*a.bb===ii*det&&a.aa*ms[l]-b.aa*ms[k]===jj*det,"exact pair recovers unique grid index");pairRecoveryChecks++;
      let key=k+"/"+l+"/"+ms[k]+"/"+ms[l];A(!pairSeen.has(key),"literal pair codegree one in entire inventory");pairSeen.add(key);exactCodegreeChecks++;
    }
   }
   if(full)queries.push([i,j]);
 }
 if(!full){
  let seed=qq,n=qq===64?120:qq===128?40:8;for(let z=0;z<n;z++){seed=(1664525*seed+1013904223)>>>0;let i=1+(seed%qq);seed=(1664525*seed+1013904223)>>>0;let j=1+((seed>>>7)%qq);queries.push([i,j])}
  queries.push([1,1],[qq,qq],[1,qq],[qq,1]);
 }
 let querySeen=new Set();
 for(let [i0,j0] of queries){
  let ii=B(i0),jj=B(j0),s=sq(ii)+sq(jj),c=[ii,jj,sq(ii)-sq(jj),2n*ii*jj],b4=4n*s+1n,Rnum=b4*(Rden/4n)+1n;
  // Positive rational increment and less than 1/(4 Dmax²) squared inflation.
  let inflNum=16n*sq(Rnum)-sq(b4)*sq(Rden);
  A(inflNum>0n&&inflNum*4n*Dmax2<16n*sq(Rden),"strict common radius inflation cap");strictRadiusChecks++;
  maxBits=Math.max(maxBits,...c.map(bits),bits(Rnum),bits(Rden));
  let trace=[];
  for(let k=0;k<r;k++){
   let L=LL[k],target=L.aa*ii+L.bb*jj,D2=L.D2,den2=sq(L.den),hits=[];
   A(target>=L.m0&&target<=L.m1,"actual target in padded stock");
   // t_u² + 2p(u)·c = (i²+j²)/2, checked on exact rational numerators.
   let pDot=L.foot[2]*c[2]+L.foot[3]*c[3];
   A(2n*sq(target)+pDot===s*D2,"independent exact traceless quadratic cancellation");cancellationChecks++;
   for(let obj of L.stock){
    let {m,P}=obj,sd=0n;
    for(let a=0;a<4;a++)sd+=sq(P[a]-L.den*c[a]);
    A((16n*sd-sq(b4)*den2)*D2===16n*den2*sq(m-target),"exact actual Euclidean squared distance tangent identity");actualDistanceIdentities++;
    let power=sd*sq(Rden)-sq(Rnum)*den2;
    A(power!==0n&&(power<0n)===(m===target),"actual strict true ball hits exactly designated scalar label");actualPowerChecks++;
    if(power<0n){hits.push(m);actualStrictHits++}else actualStrictMisses++;
   }
   A(hits.length===1,"one strict actual hit on each physical line");trace.push(hits[0]);
  }
  for(let k=0;k<r;k++)for(let l=k+1;l<r;l++){
    let a=LL[k],b=LL[l],det=a.aa*b.bb-a.bb*b.aa;A(trace[k]*b.bb-trace[l]*a.bb===ii*det&&a.aa*trace[l]-b.aa*trace[k]===jj*det,"actual physical trace pair identifies unique query");pairRecoveryChecks++;
  }
  querySeen.add(trace.join(","));
 }
 banks.push({q:qq,r,N,qSquaredTraces:qq*qq,pairEnumerationComplete:pairComplete,physicalQueriesChecked:queries.length,distinctPhysicalTracesChecked:querySeen.size,allPowersChecked:queries.length*N,avgIncidenceNumerator:r*qq*qq,avgIncidenceDenominator:N,maxUnreducedCoordinateRadiusBitLength:maxBits,minGapReciprocal:Dmax.toString()});
}
const result={banks,lineChecks,unitDirectionChecks,nonparallelChecks,footDistinctChecks,scalarStockChecks,actualPowerChecks,actualDistanceIdentities,actualStrictHits,actualStrictMisses,exactCodegreeChecks,pairRecoveryChecks,cancellationChecks,strictRadiusChecks,allQueryTargets,exactDistinctTraces};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
