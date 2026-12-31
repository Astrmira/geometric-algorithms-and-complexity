function controls(){
 const R=(n,d=1n)=>[BigInt(n),BigInt(d)],A=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],M=(a,b)=>[a[0]*b[0],a[1]*b[1]],N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>[a[0]*b[1],a[1]*b[0]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),sum=xs=>xs.reduce(A,R(0)),ceil=a=>(a[0]+a[1]-1n)/a[1],chk=(b,w)=>{if(!b)throw Error(w)},isqrt=n=>{let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a};
 let stats={gaps:0,physical:0,boundaryK:0,oddM:0,evenM:0,checks:0,maxH:0,maxK:"0",examples:[]},hs=Array.from({length:64},(_,i)=>BigInt(i+1)).concat([100n,250n,1000n,5000n,10000n,50000n,100000n]);
 for(let h of hs){let Q0=10n**20n,rlo0=isqrt((2n*h+4n)*Q0*Q0),alphaHi=R((h+4n)*Q0+2n*(rlo0+1n),Q0),B0=times(alphaHi,1,4),diff=S(R(7n*h),times(B0,2));chk(cmp(alphaHi,R(10n*h))<=0n&&diff[0]>0n&&cmp(sq(diff),times(B0,h))>=0n,'uniform lower constants');stats.checks++;
 for(let K of [64n*(h+1n),64n*(h+1n)+1n,100n*h*h+128n*(h+1n),100n*h*h+128n*(h+1n)+1n]){
 let Q=K**3n,rlo=isqrt((2n*h+4n)*Q*Q),alphaLo=R((h+4n)*Q+2n*rlo,Q),thetaH=R(2n*rlo-4n*Q,h*Q),eps=R(32n*(h+1n),K),theta=M(thetaH,S(one,eps)),target=A(R(1,2),R(h+1n,K)),c=2n*ceil(D(times(target,8n*K,h*h),sq(theta))),M0=K+h,r=M0/2n,rp=M0-r,kap=times(A(R(r,rp),R(rp,r)),1,2),RR=times(sq(theta),c*h*h,16n*K),height=times(theta,h,2n*K),ss=times(sq(theta),h*h,16n*M0*K),Z=sum([R(M0-1n,K),N(height),N(M(kap,RR)),N(ss)]),U=sum([R(-1,K),N(height),RR,N(ss)]),L=times(sq(A(one,times(theta,h,4))),K-2n,K*(h+2n)),alpha=R(c*h*h,K);
 chk(theta[0]>0n&&cmp(theta,one)<=0n,'true theta enclosure');chk(cmp(RR,target)>=0n&&cmp(RR,A(target,R(h,K)))<=0n,'even rounding uniform');
 chk(Z[0]>0n&&cmp(Z,U)<0n&&cmp(Z,L)>0n,'true physical positive margins');chk(cmp(Z,S(R(1,2),R(3n*h+6n,2n*K)))>=0n&&cmp(L,S(R(1,2),R(2n*h+3n,K)))<=0n,'explicit individual margin bounds');
 chk(cmp(alpha,M(alphaLo,A(one,R(208n*(h+1n),K))))<=0n,'uniform upper ratio certified despite root enclosure');
 stats.physical++;stats.boundaryK+=+(K<=64n*(h+1n)+1n);stats.oddM+=Number(M0%2n);stats.evenM+=Number(1n-M0%2n);stats.checks+=5;stats.maxK=(BigInt(stats.maxK)<K?K:BigInt(stats.maxK)).toString();
 if(h===1n||h===100n||h===1000n||h===100000n)stats.examples.push({h:h.toString(),K:K.toString(),c:c.toString()});
 }
 stats.gaps++;stats.maxH=Number(h);
 }
 return stats;
}
console.log(JSON.stringify(controls(),null,2))