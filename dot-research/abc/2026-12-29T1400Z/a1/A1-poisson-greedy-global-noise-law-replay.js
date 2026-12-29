'use strict';
/* Exact finite graph/Palm conditional terminal probabilities and positive-mixture identity. */
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t;}return a;}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g];}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function sub(a,b){return F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1]);}
function pow(a,n){return F(a[0]**BigInt(n),a[1]**BigInt(n));}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
const one=F(1),zero=F(0);
function assert(x,msg){if(!x)throw Error(msg);}
function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
function conditional(N,j,p,u,e){
  const q=sub(one,p),v=sub(one,u),n=j-1;
  if(e)return mul(pow(v,n),pow(q,n));
  let G=zero,prod=one;
  for(let i=j+1;i<=N;i++){
    G=add(G,mul(mul(u,pow(v,i-2)),prod));
    prod=mul(prod,add(one,mul(p,pow(q,i-1))));
  }
  return mul(mul(p,pow(q,2*n)),G);
}
function controls(N){
  const edges=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)edges.push([i,j]);
  const m=edges.length, size=(m+1)*(N+1);
  const H=Array.from({length:N},()=>[Array(size).fill(0),Array(size).fill(0)]),single=Array.from({length:N},()=>Array(size).fill(0));
  let decisions=0,nonempty=0;
  for(let g=0;g<1<<m;g++){
    let A=Array(N).fill(0);
    for(let e=0;e<m;e++)if(g>>e&1){const[i,j]=edges[e];A[i]|=1<<j;A[j]|=1<<i;}
    let end=Array(N),len=Array(N);
    for(let i=0;i<N;i++){
      let h=-1;for(let j=0;j<i;j++)if(A[i]>>j&1){h=j;break;}
      end[i]=h<0?i:end[h];len[i]=h<0?1:1+len[h];
    }
    const E=pc(g);
    for(let s=0;s<1<<N;s++){
      decisions++;if(!s)continue;nonempty++;
      let h=0;while(!(s>>h&1))h++;
      let j=end[h],e=s>>j&1,ix=E*(N+1)+pc(s);
      H[j][e][ix]++;
      if(len[h]===1)single[j][ix]++;
    }
  }
  function weight(H,p,u){
    let out=zero,q=sub(one,p),v=sub(one,u);
    for(let e=0;e<=m;e++)for(let s=0;s<=N;s++)if(H[e*(N+1)+s])
      out=add(out,mul(F(H[e*(N+1)+s]),mul(mul(pow(p,e),pow(q,m-e)),mul(pow(u,s),pow(v,N-s)))));
    return out;
  }
  const pars=[F(0),F(1,3),F(1,2),F(2,3),F(1)],cases=[];
  for(const p of pars)for(const u of pars)if(N<=5||(eq(p,F(1,2))&&eq(u,F(1,2)))){
    let total=zero;
    for(let j=1;j<=N;j++){
      const a=weight(H[j-1][0],p,u),b=mul(sub(one,u),conditional(N,j,p,u,0));
      const c=weight(H[j-1][1],p,u),d=mul(u,conditional(N,j,p,u,1));
      const o=weight(single[j-1],p,u);
      assert(eq(a,b)&&eq(c,d)&&eq(c,o),'joint conditional/prefix mismatch');
      total=add(add(total,a),c);
      cases.push([j,p.map(String),u.map(String),a.map(String),c.map(String)]);
    }
    assert(eq(total,sub(one,pow(sub(one,u),N))),'mass error');
  }
  return {N,graphs:1<<m,startSets:1<<N,decisions,nonempty,probabilityCases:cases.length,cases};
}
function polynomialControls(){
 let checks=0,positiveCoefficients=0;
 for(const p of [F(1,3),F(1,2),F(2,3)])for(const u of [F(1,3),F(1,2),F(2,3)]){
  const q=sub(one,p),v=sub(one,u);
  for(let L=1;L<=9;L++){
    let coeff=Array(L).fill(zero),prod=[one];
    for(let l=1;l<=L;l++){
      let w=mul(u,pow(v,l-1));
      for(let k=0;k<prod.length;k++)coeff[k]=add(coeff[k],mul(w,prod[k]));
      let a=mul(p,pow(q,l)),next=Array(prod.length+1).fill(zero);
      for(let k=0;k<prod.length;k++){next[k]=add(next[k],prod[k]);next[k+1]=add(next[k+1],mul(a,prod[k]));}
      prod=next;
    }
    for(const c of coeff){assert(c[0]>0n,'nonpositive coefficient');positiveCoefficients++;}
    for(let n=0;n<=12;n++){
      let sum=zero,prod=one;
      for(let l=1;l<=L;l++){sum=add(sum,mul(mul(u,pow(v,l-1)),prod));prod=mul(prod,add(one,mul(p,pow(q,n+l))));}
      let poly=zero;for(let k=0;k<L;k++)poly=add(poly,mul(coeff[k],pow(q,n*k)));
      assert(eq(sum,poly),'positive mixture mismatch');checks++;
    }
  }
 }
 return {checks,positiveCoefficients};
}
function asymptotic(p,u,M=(u>=.2?300:2000)){
 const q=1-p,v=1-u;
 const A1=Math.sqrt(Math.PI/(1-v*q));
 let A0=0,b=1;
 const G=Array(M+1).fill(0);
 for(let j=M-1;j>=1;j--)G[j]=u*v**(j-1)+(1+p*q**j)*G[j+1];
 for(let j=1;j<M;j++){A0+=Math.sqrt(Math.PI)*b*p*q**(2*j-2)*G[j];b*=(j-.5)/j;}
 let lambda=v*q*q;
 const error= Math.E*p*Math.sqrt(Math.PI)*(lambda**(M-1)+M*v**(M-1))/(1-lambda);
 return {p,u,A1,A0,terminalConstantOverPi:(u*A1*A1+v*A0*A0)/Math.PI,pathConstantOverPi:u*A1*A1/Math.PI,A0absoluteTailBound:error,cutoff:M};
}
const data={controls:[2,3,4,5,6].map(controls),mixture:polynomialControls(),numerics:[asymptotic(.5,.5),asymptotic(.2,.05),asymptotic(.8,.2),asymptotic(.05,.05),asymptotic(0,.5),asymptotic(1,.5)]};
if(typeof console!=='undefined')console.log(JSON.stringify(data));
data;