function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);A(b!==0n,'division');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,str=x=>x.map(String),approx=x=>Number(x[0])/Number(x[1]);
 const bin=(n,k)=>{let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-k+j)/BigInt(j);return a},powList=(x,n)=>{let L=[Q(1n)];for(let i=0;i<n;i++)L.push(mul(L[i],x));return L};
 function bounds(variance,sigma,maxEven){
  let x=variance,y=sub(Q(5n),x),aa=div(y,Q(4n)),bb=div(x,Q(4n)),cc=div(sub(mul(x,y),Q(4n)),Q(4n));A(cmp(cc,Q(0n))>=0,'PSD orbit');
  let alpha=div(Q(1n),mul(Q(2n),mul(sigma,sigma))),N=maxEven+1,Ap=powList(aa,N),Bp=powList(bb,N),Cp=powList(cc,N),Bp2=powList(Q(9n,4n),N),Xm=Array.from({length:N+1},(_,i)=>Q(1n,BigInt(2*i+1))),Ym=Bp2.map((x,i)=>div(x,Q(BigInt(2*i+1))));
  let moments=[],terms=[],factor=Q(1n),S=Q(0n),upper=null,lower=null,comb=0;
  for(let k=0;k<=N;k++){
   let m=Q(0n);for(let r=0;r*2<=k;r++)for(let i=0;i<=k-2*r;i++){let l=k-2*r-i,c=Q(bin(k,2*r)*bin(k-2*r,i)),z=mul(c,mul(Ap[i],mul(Bp[l],mul(Cp[r],mul(Xm[i+r],Ym[l+r])))));m=add(m,z);comb++;}
   if(k)factor=div(mul(factor,alpha),Q(BigInt(k)));let term=mul(factor,m);moments.push(m);terms.push(term);S=k&1?sub(S,term):add(S,term);if(k===maxEven)upper=S;if(k===maxEven+1)lower=S;
  }
  A(cmp(lower,upper)<=0,'Taylor interval');
  let scale=10n**12n; const floorScaled=v=>v[0]>=0n?v[0]*scale/v[1]:-((-v[0]*scale+v[1]-1n)/v[1]); const ceilScaled=v=>-floorScaled([-v[0],v[1]]); return {variance:str(x),sigma:str(sigma),degree:maxEven,lower:str(lower),upper:str(upper),intervalUnits:[String(floorScaled(lower)),String(ceilScaled(upper))],firstMoment:str(moments[1]),terms:comb};
 }
 const B=Q(20n,13n),aligned=Q(1n),cases=[];
 for(let [sig,z,n]of [[Q(1n),Q(1n),18],[Q(1n,2n),Q(1n),36],[Q(1n,3n),Q(5n,4n),54],[Q(8n),Q(1n),8]]){
  let p=bounds(B,sig,n),q=bounds(z,sig,n);
  let better=cmp(q.lower.map(BigInt),p.upper.map(BigInt))>0;
  A(better,'exact finite probability reversal');const clean=({lower,upper,...p})=>p;cases.push({sigma:str(sig),candidate:str(z),balanced:clean(p),alternative:clean(q),strictBetter:better});
 }
 // Closed-form large-sigma difference certificate at sigma=8.
 const delta=Q(35n,624n),alpha=Q(1n,128n),term=mul(alpha,Q(169n,32n));A(cmp(delta,term)>0,'large finite noise inequality');
 const Ader=Q(169n,400n),Bder=Q(169n,900n),ratio=div(Bder,Ader);A(cmp(ratio,Q(4n,9n))===0,'small noise shift');
 return {cases,largeSigma:{delta:str(delta),alpha:str(alpha),errorTerm:str(term),positiveDifference:str(sub(delta,term))},smallNoise:{rStarSquared:str(Q(13n,20n)),xStar:str(B),A:str(Ader),B:str(Bder),coefficientBeforeLog:str(div(Q(2n),add(Ader,Bder))),logArgument:str(ratio)}};
}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));