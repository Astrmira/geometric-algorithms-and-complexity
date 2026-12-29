"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const B=BigInt,pow=(a,b)=>B(a)**B(b);
function entropyInequality(w,c,a){
 let b=w-c,e=Math.max(0,w-a),drop=Math.min(e,c);
 assert(w<=2*a&&c>0&&c<=b);
 let lhs=pow(w,w),rhs=pow(2,a)*pow(3,drop)*pow(b,b)*pow(c,c);
 assert(lhs<=rhs,"exact exponential entropy inequality");return drop;
}
function allSplits(){
 let checks=0,large=0,smallDrop=0;
 for(let a=1;a<=36;a++)for(let w=2;w<=2*a;w++)for(let c=1;2*c<=w;c++){let d=entropyInequality(w,c,a);checks++;if(w>a){large++;if(c<w-a)smallDrop++;}}
 return {checks,large,smallDrop};
}
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}}
function largest(A){A=A.slice().sort((a,b)=>b-a);return A[0]+(A[1]||0)}
function potential(N,mode){
 let I=[0,N+1],R=rng(N+17),U=Array.from({length:N},(_,i)=>i+1),checks=0,sumDrop=0,sameTop=0,excessDrop=0;
 if(mode==="random")for(let i=N-1;i;i--){let j=R()%(i+1);[U[i],U[j]]=[U[j],U[i]]}
 function gaps(){return I.slice(1).map((x,i)=>x-I[i]);}
 let first=mode==="random"?U.shift():mode==="left"?1:Math.floor((N+1)/2);I.splice(1,0,first);let E_start=Math.max(0,2*Math.max(...gaps())-largest(gaps()));
 while(I.length<N+2){
  let gap=gaps(),a=largest(gap),mx=Math.max(...gap),E=Math.max(0,2*mx-a),z;
  if(mode==="random")z=U.shift();
  else if(mode==="left")z=I.length-1;
  else {let j=gap.indexOf(mx);z=I[j]+Math.floor(mx/2);}
  let h=I.findIndex(x=>x>z);assert(h>0&&I[h-1]<z);let w=2*(I[h]-I[h-1]),c=2*Math.min(z-I[h-1],I[h]-z),drop=entropyInequality(w,c,a);
  I.splice(h,0,z);let H=gaps(),a2=largest(H),m2=Math.max(...H),same=Math.max(0,2*m2-a),E2=Math.max(0,2*m2-a2);
  assert(a2<=a&&drop===E-same,"exact one-step excess drop");assert(E2-same<=a-a2,"threshold decline Lipschitz");checks++;sameTop+=a2===a?1:0;sumDrop+=drop;excessDrop+=a-a2;
 }
 assert(sumDrop<=E_start+excessDrop,"global telescoping bound");return {N,mode,checks,sameTop,sumDrop,excessDrop,E_start};
}
function leafCount(k,Q0){
 let Q=10n**B(Q0),p=B(k),q=p+1n,d=p+q,D=1n,max=1n,P=[1n],R=[1n],inside=0n,states=0,dep=0;
 let bin=[1n];
 while(Q*max>D){
  for(let a=0;a<=dep;a++){if(Q*P[a]*R[dep-a]>D)inside+=bin[a];states++;}
  dep++;D*=d;max*=q;P.push(P.at(-1)*p);R.push(R.at(-1)*q);
  bin=Array.from({length:dep+1},(_,j)=>(j?bin[j-1]:0n)+(j<bin.length?bin[j]:0n));
 }
 let L=inside+1n,pr=k/(2*k+1),mu=-pr*Math.log(pr)-(1-pr)*Math.log(1-pr);
 return {k,QExponent:Q0,depth:dep,states,leafCount:L.toString(),epsilonTimesLeaves:Number(L)/Number(Q),target:1/mu};
}
function indiv(N,r){let u=Math.floor(r/2);return r%2?Math.ceil((N+1)/(u+1))-1:Math.ceil(N/u)-1}
function rounded(N,k){
 let rMin=Math.ceil(Math.pow(N,.35)),rMax=Math.floor(Math.pow(N,.65)),M=B(2*k+1),p=B(k),records=[];
 function build(a,b,d){if(2n*(b-a)<=B(rMin-1)*d)return;
  let x=a*M+p*(b-a),dd=d*M,rounded=(2n*x+dd)/(2n*dd);
  assert(rounded>=1n&&rounded<=B(N));records.push({ln:b-a,ld:d,z:Number(rounded)});
  build(a*M,x,dd);build(x,b*M,dd);
 }
 build(0n,B(N+1),1n);
 assert(new Set(records.map(z=>z.z)).size===records.length,"no rounded collisions");
 records.sort((a,b)=>{let d=b.ln*a.ld-a.ln*b.ld;return d>0n?1:d<0n?-1:a.z-b.z});
 function at(r){let n=0;for(let q of records)if(2n*q.ln>B(r-1)*q.ld)n++;return n;}
 function gtop(A){let prev=0,a=0,b=0;for(let x of [...A].sort((a,b)=>a-b).concat(N+1)){let g=x-prev-1;if(g>a){b=a;a=g}else if(g>b)b=g;prev=x;}return a+b;}
 let max=[1,1],worst=0,sizePrev=Infinity,thresholdChecks=0,jumps=0,ties=0;
 for(let r=rMin;r<=rMax;r++){
  let n=at(r);if(n<sizePrev-1&&sizePrev<Infinity)jumps++;if(n===sizePrev)ties++;
  assert(n<=sizePrev,"nested size");sizePrev=n;
  assert(gtop(records.slice(0,n).map(q=>q.z))<r,"rounded actual two-gap feasibility");
  let tau=indiv(N,r);if(n*max[1]>max[0]*tau){max=[n,tau];worst=r}thresholdChecks++;
 }
 let alpha=max[0]/max[1],umin=Math.ceil(rMin/2),umax=Math.floor(rMax/2),m1=Math.ceil(alpha*N/(umax-1)),m2=Math.floor(alpha*N/umin),midChecks=0;
 let chosen=new Set(records.map(q=>q.z)),order=records.map(q=>q.z);for(let j=1;j<=N;j++)if(!chosen.has(j))order.push(j);
 for(let m=m1;m<=m2;m++){
  let u=Math.ceil(max[0]*N/(max[1]*m));assert(u>=umin&&u<=umax,"intermediate threshold in window");
  let n=at(2*u);assert(n<=m,"specified set prefix included after arbitrary jumps");
  assert(gtop(order.slice(0,m))<=2*u-1,"actual intermediate prefix guarantee");
  midChecks++;
 }
 return {N,k,rMin,rMax,totalCuts:records.length,thresholdChecks,jumps,ties,maxNum:max[0],maxDen:max[1],ratio:alpha,worst,m1,m2,midChecks,target:1/Math.log(2)};
}
let out={oneStep:allSplits(),potential:[potential(61,"random"),potential(128,"balanced"),potential(233,"left")],renewal:[],rounded:[]};
for(let k of [2,5,10,50])for(let Q of [3,6,12,24,48,96])out.renewal.push(leafCount(k,Q));
for(let N of [2000,10000])for(let k of [2,5,10])out.rounded.push(rounded(N,k));
console.log(JSON.stringify(out,null,2));