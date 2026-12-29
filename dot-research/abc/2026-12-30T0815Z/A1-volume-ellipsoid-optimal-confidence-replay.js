'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}


function binom(n,k){if(k<0||k>n)return 0n;let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-k+i)/BigInt(i);return c;}
function pow(a,n){return Q(a[0]**BigInt(n),a[1]**BigInt(n));}
function checkBlockCoverage(){
 let examples=0,patterns=0;
 for(let p=1;p<=5;p++)for(let n=2*p;n<=Math.min(24,6*p);n++){
  const l=Math.floor(n/(2*p)),m=2*p*l;
  // Compression support represented only by the ordinary blocks it touches;
  // remainder indices are retained for all choices. Every subset of <=p
  // touched blocks can be extended to a p-block subset.
  for(let mask=0;mask<(1<<(2*p));mask++){
   let v=0;for(let j=0;j<2*p;j++)if(mask&(1<<j))v++;
   if(v>p)continue;patterns++;
   let ext=mask;
   for(let j=0;j<2*p&&v<p;j++)if(!(ext&(1<<j))){ext|=1<<j;v++;}
   assert(v===p&&(ext&mask)===mask,'pad touched blocks');
   let hold=0;for(let j=0;j<2*p;j++)if(!(ext&(1<<j)))hold+=l;
   assert(hold===p*l&&hold>(n-2*p)/2-1&&m<=n,'fixed holdout count');
  }
  examples++;
 }
 return {examples,patterns};
}
function contactTail(p,N,eps,oneOnly=false){
 // One active group, or p equiprobable contact types of mass 2eps/p.
 // Dynamic program counts the number of distinct seen labels. All
 // integer numerator weights share a fixed denominator per sample.
 const K=oneOnly?1:p,theta=div(mul(Q(2),eps),Q(K)),den=theta[1],num=theta[0];
 let f=Array(K+1).fill(0n);f[0]=1n;
 for(let t=0;t<N;t++){
  let g=Array(K+1).fill(0n);
  for(let d=0;d<=K;d++){
   let unseen=BigInt(K-d)*num;
   g[d]+=f[d]*(den-unseen);
   if(d<K)g[d+1]+=f[d]*unseen;
  }
  f=g;
 }
 assert(f.reduce((a,b)=>a+b,0n)===den**BigInt(N),'mass');
 let bad=0n;
 for(let d=0;d<=K;d++)if(cmp(mul(Q(K-d),theta),eps)>0)bad+=f[d];
 return Q(bad,den**BigInt(N));}
function run(){
 const block=checkBlockCoverage(),epses=[Q(1,4),Q(1,5),Q(1,8),Q(1,10),Q(1,20)],dims=[1,3,6,10,15,28],upper=[],lower=[],single=[];
 for(let p of dims)for(let eps of epses){
  for(let N of new Set([2*p,4*p,10*p,25*p,50*p,Math.ceil(p/(8*Number(eps[0])/Number(eps[1])))])){
   if(N<2*p)continue;
   const tail=contactTail(p,N,eps),bound=mul(Q(binom(2*p,p)),pow(sub(ONE,eps),p*Math.floor(N/(2*p))));
   assert(cmp(tail,bound)<=0,'tail bound');
   upper.push({p,N,eps:eps.join('/'),nontrivial:cmp(bound,ONE)<0,tailDigits:tail.map(z=>z.toString().length),boundDigits:bound.map(z=>z.toString().length)});
  }
  const N=Number(BigInt(p)*eps[1]/(8n*eps[0]));
  const tail=contactTail(p,N,eps);assert(cmp(tail,HALF)>=0,'dimension lower');
  lower.push({p,N,eps:eps.join('/'),tail:tail.join('/')});
  for(let N of [1,5,10,25]){
   const tail=contactTail(p,N,eps,true),formula=pow(sub(ONE,mul(Q(2),eps)),N);assert(eq(tail,formula),'rare single contact identity');
   single.push({p,N,eps:eps.join('/'),tail:tail.join('/')});
  }
 }
 return {block,upper,lower,single,stats:{blockBanks:block.examples,supportBlockPatterns:block.patterns,upperExact:upper.length,upperNontrivial:upper.filter(x=>x.nontrivial).length,dimensionLower:lower.length,oneContactLower:single.length}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));