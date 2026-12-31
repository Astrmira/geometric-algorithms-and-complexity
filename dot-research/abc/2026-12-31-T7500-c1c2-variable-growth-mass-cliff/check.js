'use strict';
const ok=(c)=>{if(!c)throw Error('assertion');};
const choose=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;};
function run(){
 let hyper=0,byH={},sizeCases=0,ghost=0;
 for(let H of [1,2,4,8,16]){let checks=0;for(let K of [4,8,12])for(let n=Math.ceil(K/2);n<=2*H*K;n+=Math.max(1,Math.floor(K/3)))
 for(let t of [...new Set([Math.ceil(K/2),Math.min(K,n),n])])for(let m=1;m<=Math.min(7,n);m++){
    // Miss chance of m distinct physical samples is at most miss chance for
    // m replacement draws, by exact integer cross multiplication.
    ok(choose(n-t,m)*BigInt(n)**BigInt(m)<=choose(n,m)*BigInt(n-t)**BigInt(m));hyper++;checks++;
    if(m*2>=3&&m<=Math.min(n,7)){for(let z=1;z<=Math.min(2*m,m+1);z++){
       // A fixed z witnesses in combined 2m sample all falling in the ghost half.
       ok(choose(m,z)*(2n**BigInt(z))<=choose(2*m,z));ghost++;}}
    for(let U of [1,2,3,4,5])if(2*m*K>=U*n&&m*K<=2*U*n){ // mu/2≤m≤2mu
       // eps*m=t*m/n >= U/4 despite n varying over an H-scaled range.
       ok(4*t*m>=U*n);sizeCases++;}
 }byH[H]=checks;}
 let counts=[],physical=0,all=0,smallFamily=0,mixed=0,logBand=0;
 for(let M of [4,8,16,32,64]){let k=12,R=M*M,N=k*R,Q=BigInt(M);
   // One actual physical unit-ball query, R=M² and eta=1/M=R^-1/2.
   // One deep label; k-1 at r=1−1/(4M); exactly Mk labels at 1+1/(2M).
   // Other stock labels are true far misses, and the hard-looking single ball
   // remains trivial to hit: this is not a lower-bound construction.
   let P=[];function pos(id,a,b){
    let s=BigInt(id+1),t=BigInt(1+id%7),D=1n+s*s+t*t;
    let X=2n*s,Y=2n*t,Z=s*s+t*t-1n;ok(X*X+Y*Y+Z*Z===D*D);
    P.push([a*X,a*Y,a*Z,b*D]);}
   P.push([0n,0n,0n,1n]);for(let i=0;i<k-1;i++)pos(i,4n*Q-1n,4n*Q);
   for(let i=0;i<M*k;i++)pos(i+50,2n*Q+1n,2n*Q);
   while(P.length<N)P.push([BigInt(10+P.length),0n,0n,1n]);
   let w=0,win=0,wout=0;for(let [x,y,z,d] of P){let a=x*x+y*y+z*z,b=d*d;
     win+=Number(a*(Q+1n)**2n<b*Q**2n);w+=Number(a<b);wout+=Number(a*Q**2n<b*(Q+1n)**2n);physical+=3;}
   ok(w===k&&win===1&&wout===(M+1)*k&&wout>M*w);
   let sub=[];for(let H of [1,2,4,8,16,32,64,128]){sub.push(wout<=H*w?1:0);all++;}
   counts.push({R,eta:'1/'+M,H:M,N,contracted:win,actual:w,expanded:wout,classifiedLowGrowthByCap:sub});
 }
 return {varyingGrowthCaps:[1,2,4,8,16],hypergeometricCouplingChecks:hyper,checksByCap:byH,ghostHalfBounds:ghost,goodSizeExponentCancelsCap:sizeCases,exactPhysicalRadialComparisons:physical,growthClassifications:all,polynomialCliffControls:counts};
}
console.log(JSON.stringify(run(),null,2));