'use strict';
/* Independent finite exact controls for critical marked-Poisson greedy output.
   Run with Node or eval in standard JS; all probabilities use BigInt rationals. */
function gcd(a,b){a=a<0n?-a:a;while(b){const t=a%b;a=b;b=t;}return a;}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g];}
function add(a,b){return F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}
function sub(a,b){return F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1]);}
function pow(a,n){return F(a[0]**BigInt(n),a[1]**BigInt(n));}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
const one=F(1),zero=F(0),two=F(2);
function assert(x,msg){if(!x)throw Error(msg);}
function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
function formula(N,j,p,pb,fullPath=false){
  const q=sub(one,p),qb=sub(one,pb),L=j+1,n=j-1;
  let K=zero;
  for(let r=1;r<=n;r++){let a=mul(p,pow(q,r-1));K=add(mul(add(one,mul(two,a)),K),mul(a,a));}
  const D=mul(p,pow(q,n)),Dab=fullPath?one:sub(one,K);
  const pair=(x,xb)=>add(mul(mul(mul(two,x),xb),D),mul(mul(x,x),Dab));
  let G=zero,prod=one;
  for(let i=L+1;i<=N;i++){
    G=add(G,mul(mul(pb,pow(qb,i-1)),prod));
    prod=mul(prod,add(one,mul(p,pow(q,i-1))));
  }
  return add(mul(pow(qb,n),pair(pb,qb)),mul(mul(G,pow(q,n)),pair(p,q)));
}
function calc(N){
 const edges=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)edges.push([i,j]);
 const m=edges.length, size=(m+1)*(N+1);
 const terminal=Array.from({length:N-1},()=>Array(size).fill(0)),path=Array.from({length:N-1},()=>Array(size).fill(0));
 const orders=[Array.from({length:N},(_,i)=>i)];
 for(let j=0;j<N-1;j++){const a=orders[0].slice();[a[j],a[j+1]]=[a[j+1],a[j]];orders.push(a);}
 const starts=orders.map(o=>Array.from({length:1<<N},(_,s)=>o.find(x=>(s>>x)&1)??-1));
 const base=N+1;
 let visits=0,pathOnly=0;
 for(let g=0;g<1<<m;g++){
   const A=Array(N).fill(0);for(let e=0;e<m;e++)if(g>>e&1){const[i,j]=edges[e];A[i]|=1<<j;A[j]|=1<<i;}
   const T=[],P=[];
   for(const o of orders){
     const t=Array(N),v=Array(N),length=Array(N);
     for(let r=0;r<N;r++){
       const i=o[r],h=o.slice(0,r).find(j=>A[i]>>j&1);
       if(h===undefined){t[i]=i;v[i]=i+1;length[i]=1;}else{t[i]=t[h];v[i]=(i+1)*base**length[h]+v[h];length[i]=1+length[h];}
     }T.push(t);P.push(v);
   }
   const E=pc(g);
   for(let s=0;s<1<<N;s++){const h0=starts[0][s],t0=h0<0?-1:T[0][h0],v0=h0<0?0:P[0][h0],ix=E*(N+1)+pc(s);
     for(let j=1;j<N;j++){let h=starts[j][s],t=h<0?-1:T[j][h],v=h<0?0:P[j][h];visits++;
       if(t!==t0)terminal[j-1][ix]++;
       if(v!==v0)path[j-1][ix]++;
       if(v!==v0&&t===t0)pathOnly++;
     }
   }
 }
 function weighted(H,p,pb){
   let out=zero,q=sub(one,p),qb=sub(one,pb);
   for(let e=0;e<=m;e++)for(let s=0;s<=N;s++)if(H[e*(N+1)+s])
     out=add(out,mul(F(H[e*(N+1)+s]),mul(mul(pow(p,e),pow(q,m-e)),mul(pow(pb,s),pow(qb,N-s)))));
   return out;
 }
 const cases=[];
 const pars=[F(1,2),F(1,3),F(2,3),F(1),F(0)];
 for(const p of pars)for(const pb of pars)if(N<=5||(eq(p,F(1,2))&&eq(pb,F(1,2)))){
   for(let j=1;j<N;j++){
     const a=weighted(terminal[j-1],p,pb),b=formula(N,j,p,pb),c=weighted(path[j-1],p,pb),d=formula(N,j,p,pb,true);
     assert(eq(a,b),'terminal mismatch N='+N+' j='+j+' '+a+' '+b);
     assert(eq(c,d),'path mismatch N='+N+' j='+j+' '+c+' '+d);
     cases.push({j,p:p.map(String),pb:pb.map(String),terminal:a.map(String),path:c.map(String)});
   }
 }
 return {N,edges:m,graphs:1<<m,startSets:1<<N,comparisons:visits,pathOnly,exactCases:cases.length,cases};
}
function numerical(p,pb,M=(pb>=.2?300:1500)){
  let q=1-p,qb=1-pb,K=0,s=0,sp=0;
  // Backward recurrence G_j = pb qb^(j+1) + (1+p q^(j+1))G_(j+1).
  const G=Array(M+1).fill(0);
  for(let j=M-1;j>=1;j--)G[j]=pb*qb**(j+1)+(1+p*q**(j+1))*G[j+1];
  for(let j=1;j<M;j++){let D=p*q**(j-1),Dab=1-K;
    let S=qb**(j-1)*(2*pb*qb*D+pb*pb*Dab)+G[j]*q**(j-1)*(2*p*q*D+p*p*Dab);
    let P=qb**(j-1)*(2*pb*qb*D+pb*pb)+G[j]*q**(j-1)*(2*p*q*D+p*p);
    s+=j*S;sp+=j*P;
    let a=p*q**(j-1);K=(1+2*a)*K+a*a;
  }
  return {p,pb,sumTerminal:s,sumPath:sp,terminalCoefficient:s/Math.sqrt(Math.PI),pathCoefficient:sp/Math.sqrt(Math.PI),nearestCoefficient:1/Math.sqrt(Math.PI),cutoff:M,absoluteTailUnscaled:(qb**(M-1))*(M/(1-qb)+qb/(1-qb)**2)+Math.E*qb**(M+1)*M*M/2};
}
const controls=[2,3,4,5,6].map(calc);
const data={controls,numerics:[numerical(.5,.5),numerical(.2,.05),numerical(.8,.2),numerical(.05,.05),numerical(0,.5),numerical(1,.5),numerical(.5,1)]};
if(typeof console!=='undefined')console.log(JSON.stringify(data));
data;