let assertions=0,banks=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)};let seed=3177593;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},sum=a=>a.reduce((s,x)=>s+x,0),sq=A=>A.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0),0),gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,eu=(M,T)=>{let z=0;while(T){z+=Math.floor(M/T)*T**3;[M,T]=[T,M%T]}return z};
for(let n=2;n<=10;n++)for(let d=2;d<=12;d++)for(let rep=0;rep<20;rep++){let k=1+rand(3*d),M=Math.ceil(n*k/d)+1+rand(4),A=Array.from({length:M},()=>Array(n).fill(0)),caps=Array(M).fill(d);for(let i=0;i<n;i++){let left=k;while(left){let cand=caps.flatMap((x,j)=>x?[j]:[]),j=cand[rand(cand.length)],x=1+rand(Math.min(left,caps[j]));A[j][i]+=x;left-=x;caps[j]-=x;}}
 banks++;let mass=A.map(sum),r=n*k/M,V=sum(mass.map(x=>(x-r)**2)),dp=sum(mass.map(x=>Math.max(0,x-r)));ok(Math.abs(dp-.5*sum(mass.map(x=>Math.abs(x-r))))<1e-8);ok(4*dp*dp<=M*V+1e-8);
 // Work at integer common scale F divisible by M and each nonzero overfull row's mass; initial original units per entry multiplied by F.
 // Use BigInt to avoid overflow due to many row denominators.
 let F=BigInt(M);function G(x,y){while(y)[x,y]=[y,x%y];return x}for(let aj of mass)if(aj*M>n*k)F=F/G(F,BigInt(aj*M))*BigInt(aj*M);
 let target=F*BigInt(n*k)/BigInt(M),B=A.map((row,i)=>row.map(x=>mass[i]*M>n*k?BigInt(x)*F*BigInt(n*k)/BigInt(mass[i]*M):BigInt(x)*F)),bsq=X=>X.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0n),0n),bsum=a=>a.reduce((s,x)=>s+x,0n);ok(B.every(row=>bsum(row)<=target));let dr=B.map(row=>target-bsum(row)),dc=Array.from({length:n},(_,i)=>BigInt(k)*F-B.reduce((s,r)=>s+r[i],0n));ok(dr.every(x=>x>=0n)&&dc.every(x=>x>=0n));ok(bsum(dr)===bsum(dc));let old=BigInt(sq(A))*F*F,pre=bsq(B),loss=old-pre;
 let bound=mass.reduce((s,aj)=>s+(aj*M>n*k?(BigInt(aj)*F)**2n-target*target:0n),0n);ok(loss<=bound);let i=0,j=0;while(i<M&&j<n){let x=dr[i]<dc[j]?dr[i]:dc[j];B[i][j]+=x;dr[i]-=x;dc[j]-=x;if(dr[i]===0n)i++;if(dc[j]===0n)j++;}
 ok(B.every(row=>bsum(row)===target));for(let i=0;i<n;i++)ok(B.reduce((s,r)=>s+r[i],0n)===BigInt(k)*F);
 // Completed row-target uniform bound = E(M,n)*target²/n², compare without divisibility.
 let U=BigInt(eu(M,n))*target*target,nn=BigInt(n*n);ok(bsq(B)*nn<=U);ok(old*nn<=U+bound*nn);
}
console.log(JSON.stringify({assertions,banks}));