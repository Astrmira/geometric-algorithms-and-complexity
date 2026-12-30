"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x,sq=x=>x*x,bits=x=>abs(x).toString(2).length;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
function rat(n,d){if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
let banks=[],circleGeometryChecks=0,circleOriginChecks=0,strictRootBrackets=0,radiusInflationChecks=0,actualUnitPowerChecks=0,unitStrictHits=0,unitStrictMisses=0,unitMarginChecks=0,exactCodegreeChecks=0,pairRecoveryChecks=0,targetLabelChecks=0,rationalCenterChecks=0,commonRadiusChecks=0;
for(let qq of [4,8,16,32,64,128]){
 let q=B(qq),r=Math.ceil(Math.log2(qq)),Dstar=1n+B(r*r),D2=sq(Dstar),T=100n*q*D2,smin=2n*sq(T+1n),smax=2n*sq(T+q),bmin4=4n*smin+1n,bmax4=4n*smax+1n;
 // kappa = 1/2 - 3/(4*(4*smin+1)) - 4/(100*Dstar^2*(4*smax+1)).
 let kDen0=4n*bmin4*100n*D2*bmax4,kNum0=kDen0/2n-3n*(kDen0/(4n*bmin4))-4n*(kDen0/(100n*D2*bmax4));
 let [kapNum,kapDen]=rat(kNum0,kDen0);
 A(4n*kapNum>kapDen&&2n*kapNum<kapDen,"common rational target pre-scale radius 2<K<4");commonRadiusChecks++;
 let LL=[],maxBits=0;
 for(let l=1;l<=r;l++){
  let k=B(l),D=1n+k*k,aa=1n-k*k,bb=2n*k,den=4n*sq(D),foot=[0n,0n,-(sq(aa)-sq(bb)),-2n*aa*bb];
  A(sq(aa)+sq(bb)===sq(D)&&sq(foot[2])+sq(foot[3])===sq(D)*sq(D),"actual rational unit direction and norm1/4 foot");
  let base=(aa+bb)*T,lo=base+aa*q+bb,hi=base+aa+bb*q,stock=[];
  for(let m=lo;m<=hi;m++){
   let P=[4n*m*aa,4n*m*bb,foot[2],foot[3]],P2=P.reduce((s,z)=>s+sq(z),0n);
   // Y=κ * P*den / ||P||². All coordinates share one rational denominator.
   let Ynum=P.map(x=>kapNum*den*x),Yden=kapDen*P2;
   A(P2>0n,"nonzero inversion source label");
   // Circle center is κ*8*foot/den, radius squared=4κ², and circle contains origin.
   let cc=foot.map(z=>8n*kapNum*z),ccDen=kapDen*den;
   A(cc.reduce((s,z)=>s+sq(z),0n)*sq(kapDen)===4n*sq(kapNum)*sq(ccDen),"actual target circle radius equals its center norm");circleOriginChecks++;
   let circDist=Ynum.reduce((s,z,a)=>s+sq(z*ccDen-cc[a]*Yden),0n);
   A(circDist*sq(kapDen)===4n*sq(kapNum)*sq(Yden*ccDen),"actual inverted target point lies on its common-origin circle");circleGeometryChecks++;
   maxBits=Math.max(maxBits,bits(Yden),...Ynum.map(bits));stock.push({m,Ynum,Yden});
  }
  LL.push({aa,bb,D,lo,hi,stock});
 }
 let N=LL.reduce((s,L)=>s+L.stock.length,0),pairs=new Set(),full=qq<=16,queries=[];
 for(let i=1;i<=qq;i++)for(let j=1;j<=qq;j++){
  if(qq<=64){let x=T+B(i),y=T+B(j),m=LL.map(L=>L.aa*x+L.bb*y);
   for(let k=0;k<r;k++){A(m[k]>=LL[k].lo&&m[k]<=LL[k].hi,"actual tangent target scalar label exists");targetLabelChecks++}
   for(let a=0;a<r;a++)for(let b=a+1;b<r;b++){
    let L=LL[a],K=LL[b],det=L.aa*K.bb-L.bb*K.aa;
    A(m[a]*K.bb-m[b]*L.bb===x*det&&L.aa*m[b]-K.aa*m[a]===y*det,"exact cross-pair unique source query");pairRecoveryChecks++;
    let key=a+"/"+b+"/"+m[a]+"/"+m[b];A(!pairs.has(key),"complete designated pair codegree one");pairs.add(key);exactCodegreeChecks++;
   }
  }
  if(full)queries.push([i,j]);
 }
 if(!full){
  let nn=qq===32?64:qq===64?32:12,seed=qq+111;for(let j=0;j<nn;j++){seed=(1664525*seed+1013904223)>>>0;let i=1+seed%qq;seed=(1664525*seed+1013904223)>>>0;queries.push([i,1+(seed>>>5)%qq])}
  queries.push([1,1],[qq,qq],[1,qq],[qq,1]);
 }
 let EpsDen=10000000n*D2*sq(smax),S=1n;while(S<EpsDen)S*=2n;
 let actualTraceSet=new Set();
 for(let [i,j] of queries){
  let x=T+B(i),y=T+B(j),s=sq(x)+sq(y),c=[x,y,sq(x)-sq(y),2n*x*y],c2=sq(s)+s,b4=4n*s+1n;
  const poly=k=>kapDen*sq(k)+kapNum*k*S-kapDen*c2*sq(S);
  let lo=(b4*S)/4n,hi=2n*smax*S;A(poly(lo)<0n&&poly(hi)>0n,"exact positive adjusted radius root bracket");
  while(hi-lo>1n){let m=(lo+hi)>>1n;if(poly(m)<=0n)lo=m;else hi=m}
  A(poly(lo)<=0n&&poly(lo+1n)>0n&&S>=EpsDen,"adjacent dyadic rational bracket for positive adjusted sphere root");strictRootBrackets++;
  // Source squared inflation lower/upper from exact dyadic root bracket (slightly relaxed constants for rounding).
  let den16=16n*sq(S),lowDelta=16n*sq(lo)-sq(b4)*sq(S),highDelta=16n*sq(hi)-sq(b4)*sq(S);
  A(lowDelta*1000n*D2>=den16&&highDelta*32n*D2<=den16,"actual exact nonspecific source inflation still inside strict singleton margin");radiusInflationChecks++;
  // Rational approximate unit-ball center C=c/(lo/S).
  let Cnum=c.map(z=>z*S),Cden=lo;A(Cden>0n,"rational approximate target center");rationalCenterChecks++;
  maxBits=Math.max(maxBits,bits(Cden),...Cnum.map(bits));
  let sig=[];
  for(let k=0;k<r;k++){
   let L=LL[k],m=L.aa*x+L.bb*y,H=[];
   A(m>=L.lo&&m<=L.hi,"actual target stock includes selected label");
   for(let a of L.stock){
    let Rnum=a.Ynum.reduce((sum,z,i)=>sum+sq(z*Cden-Cnum[i]*a.Yden),0n)-sq(a.Yden*Cden),Rden=sq(a.Yden*Cden);
    A(Rnum!==0n&&(Rnum<0n)===(a.m===m),"actual rational query radius exactly one preserves strict true trace");actualUnitPowerChecks++;
    A(abs(Rnum)*25600n*D2*sq(smax)>=Rden,"actual rational unit sphere margin >= guaranteed half exact margin");unitMarginChecks++;
    if(Rnum<0n){H.push(a.m);unitStrictHits++}else unitStrictMisses++;
   }
   A(H.length===1,"exactly one hit on each physical inverted circle");sig.push(H[0]);
  }
  actualTraceSet.add(sig.join(","));
  for(let a=0;a<r;a++)for(let b=a+1;b<r;b++){let L=LL[a],K=LL[b],det=L.aa*K.bb-L.bb*K.aa;A(sig[a]*K.bb-sig[b]*L.bb===x*det&&L.aa*sig[b]-K.aa*sig[a]===y*det,"actual target strict unit-ball pair identifies query");pairRecoveryChecks++}
 }
 banks.push({q:qq,r,N,sourceBaseT:T.toString(),trueUnitTraces:qq*qq,exactPairInventoryComplete:qq<=64,actualUnitQueriesChecked:queries.length,distinctActualUnitQueriesChecked:actualTraceSet.size,maxUnreducedSiteCenterBitLength:maxBits,commonPreScaleKNum:kapDen.toString(),commonPreScaleKDen:kapNum.toString()});
}
const result={banks,circleGeometryChecks,circleOriginChecks,strictRootBrackets,radiusInflationChecks,actualUnitPowerChecks,unitStrictHits,unitStrictMisses,unitMarginChecks,exactCodegreeChecks,pairRecoveryChecks,targetLabelChecks,rationalCenterChecks,commonRadiusChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
