function check(){
 const mod=(x,p)=>(x%p+p)%p;function field(p,s){
  const Q=p**s,digit=(x,m=s)=>Array.from({length:m},(_,i)=>Math.floor(x/p**i)%p),enc=a=>a.reduce((z,v,i)=>z+v*p**i,0);
  function rem(a,b){a=a.slice();const l=b.length-1;for(let i=a.length-1;i>=l;i--){let c=a[i];if(c)for(let j=0;j<=l;j++)a[i-l+j]=mod(a[i-l+j]-c*b[j],p)}return a.slice(0,l)}
  let poly;for(let x=1;x<Q;x++){let a=digit(x).concat(1);if(!a[0])continue;let ok=true;for(let d=1;2*d<=s&&ok;d++)for(let y=0;y<p**d;y++){let b=digit(y,d).concat(1);if(!rem(a,b).some(Boolean)){ok=false;break}}if(ok){poly=a;break}}if(!poly)throw Error("irreducible");
  function mul(a,b){a=digit(a);b=digit(b);let z=Array(2*s-1).fill(0);for(let i=0;i<s;i++)for(let j=0;j<s;j++)z[i+j]=mod(z[i+j]+a[i]*b[j],p);return enc(rem(z,poly))}
  const add=(a,b)=>enc(digit(a).map((x,i)=>mod(x+digit(b)[i],p)));function pow(x,k){let y=1;while(k){if(k%2)y=mul(y,x);x=mul(x,x);k=Math.floor(k/2)}return y}
  function trace(x){let a=0;for(let i=0;i<s;i++){a=add(a,x);x=pow(x,p)}if(a>=p)throw Error("trace");return a}
  return{p,s,Q,poly,mul,add,pow,trace,digit,enc}
 }
 let state=0x5dc5127;function rand(k){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%k}
 function solve(A,r,p,n){A=A.map((x,i)=>x.concat(r[i]));let k=0,piv=[];for(let j=0;j<n;j++){let i=A.findIndex((a,i)=>i>=k&&a[j]);if(i<0)continue;[A[i],A[k]]=[A[k],A[i]];let c=A[k][j]===1?1:p===3?2:1;A[k]=A[k].map(z=>mod(z*c,p));for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let c=A[i][j];A[i]=A[i].map((z,j)=>mod(z-c*A[k][j],p))}piv.push(j);k++}if(A.slice(k).some(x=>x[n]))return null;let x=Array(n).fill(0);piv.forEach((j,i)=>x[j]=A[i][n]);return{rank:k,x}}
 let panels=[];
 for(let [p,s,d,r]of [[2,10,18,3],[3,6,12,2]]){
  let F=field(p,s),A;do{A=Array.from({length:r},()=>Array.from({length:d},()=>rand(p)))}while(solve(A,Array(r).fill(0),p,d).rank<r||A.some(row=>row.filter(Boolean).length<d/3));let rhs=Array.from({length:r},()=>rand(p));if(!rhs.some(Boolean))rhs[0]=1;
  let tally=0,witness=null,betaRanks=Array(r+1).fill(0);
  for(let beta=0;beta<F.Q;beta++){let powers=Array(d).fill(1);for(let j=1;j<d;j++)powers[j]=F.mul(powers[j-1],beta);
   let evals=A.map(row=>row.reduce((z,c,j)=>F.add(z,F.mul(c,powers[j])),0));
   const E=evals.map(z=>Array.from({length:s},(_,j)=>F.trace(F.mul(z,p**j))));let sol=solve(E,rhs,p,s);if(!sol)continue;betaRanks[sol.rank]++;tally+=p**(s-sol.rank);
   if(!witness){let a=F.enc(sol.x),x=powers.map(z=>F.trace(F.mul(a,z)));if(A.some((row,i)=>mod(row.reduce((z,c,j)=>z+c*x[j],0),p)!==rhs[i]))throw Error("invalid witness");witness={a,beta,x}}
  }
  let uniform=1/p**r,sample=tally/F.Q**2,eps=(d-1)/F.Q;if(Math.abs(uniform-sample)>eps+1e-15)throw Error("bias");
  panels.push({p,s,d,r,Q:F.Q,poly:F.poly,A,rhs,tally,den:F.Q**2,sample,uniform,eps,betaRanks,witness})
 }
 const den=panels.reduce((d,x)=>d*BigInt(x.den),1n),num=panels.reduce((d,x)=>d*BigInt(x.tally),1n),gamma=1/72,k=8;const tiltNumer=num*(2n**BigInt(k)+1n)-den; // 4 * 2^k times mean of F for b=1/4; q=.5 outside, 0 inside
 if(tiltNumer<=0)throw Error("tilt");
 return{panels,combinedNumer:num.toString(),combinedDen:den.toString(),sample:Number(num)/Number(den),gamma,k,tiltNumer:tiltNumer.toString(),target:"mixed dense affine gate; q=0 on gate and 1/2 elsewhere"};
}if(typeof require!=="undefined")console.log(JSON.stringify(check(),null,2));