/* Unate sign-bank flatness and signed-wedge modulator controls, exact integer probabilities. */
const ck=(x,m)=>{if(!x)throw Error(m)},pow=(a,b)=>BigInt(a)**BigInt(b);
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function traces(n){let T=[];for(let p=0;p<3**n;p++){let c=p,a=0,b=0,d=0;for(let i=0;i<n;i++){let z=c%3;c=Math.floor(c/3);if(z!==2){d++;if(z)a|=1<<i;else b|=1<<i}}let S=[];for(let x=0;x<1<<n;x++)if((x&a)===a&&!(x&b))S.push(x);T.push({d,S})}return T}
// Capacitated endpoint assignment by exact augmenting paths; assigned endpoint is tail.
function orient(n,E,D){
 let slot=Array(n*D).fill(-1),tail=Array(E.length).fill(-1);
 function aug(i,seen){for(let v of E[i])for(let j=v*D;j<(v+1)*D;j++)if(!seen.has(j)){seen.add(j);if(slot[j]<0||aug(slot[j],seen)){slot[j]=i;tail[i]=v;return true}}return false}
 for(let i=0;i<E.length;i++)if(!aug(i,new Set()))return null;
 let N=Array(n).fill(0);for(let i=0;i<E.length;i++){let [a,b]=E[i],v=tail[i];N[v]|=1<<(v===a?b:a)}
 ck(N.every(s=>pc(s)<=D),'orientation capacity');return N
}
function qRatio(D){return D===0?[2n,1n]:[pow(D+1,D+1),pow(D,D)]}
function indSampler(n,E,D){
 let N=orient(n,E,D);ck(N!==null,'orientation unavailable');
 let r=D===0?2:D+1,s=D===0?1:D,den=pow(r,n),mass=Array(1<<n).fill(0n);
 for(let marks=0;marks<1<<n;marks++){let x=0;for(let i=0;i<n;i++)if((marks&(1<<i))&&!(marks&N[i]))x|=1<<i;
  ck(E.every(([a,b])=>!((x&(1<<a))&&(x&(1<<b)))),'not independent');mass[x]+=pow(s,n-pc(marks))}
 ck(mass.reduce((a,b)=>a+b,0n)===den,'mass one');
 for(let x=0;x<1<<n;x++)ck(!!mass[x]===E.every(([a,b])=>!((x&(1<<a))&&(x&(1<<b)))),'support equality');
 return {mass,den}
}

function majority(W,n){let X=[];for(let x=0;x<1<<n;x++)if(W&(1<<x))X.push(x);
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)for(let k=j+1;k<X.length;k++){let [a,b,c]=[X[i],X[j],X[k]],m=(a&b)|(a&c)|(b&c);if(!(W&(1<<m)))return false}return true}
function literalGraph(W,n){
 let Q=new Set();for(let i=0;i<n;i++)for(let b=0;b<2;b++){let S=0;for(let x=0;x<1<<n;x++)if((W&(1<<x))&&((x>>i)&1)===b)S|=1<<x;if(S&&S!==W)Q.add(S)}
 let P=[...Q],E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(!(P[i]&P[j]))E.push([i,j]);return {P,E}
}
let controls=[],totalHelly=0,totalTraceChecks=0;
for(let n=1;n<=4;n++){
 let T=traces(n),banks=0,helly=0,checks=0,maxD=0;
 for(let W=1;W<(1<<(1<<n));W++)if(majority(W,n)){
  banks++;const {P,E}=literalGraph(W,n),m=P.length;let D=0,N;while((N=orient(m,E,D))===null)D++;maxD=Math.max(maxD,D);
  for(let A=0;A<1<<m;A++)if(E.every(([i,j])=>!((A&(1<<i))&&(A&(1<<j))))){let R=W;for(let i=0;i<m;i++)if(A&(1<<i))R&=P[i];ck(R,'pairwise compatibility did not extend');helly++}
  let r=D===0?2:D+1,s=D===0?1:D,den=pow(r,m),mass=Array(1<<n).fill(0n);
  for(let marks=0;marks<1<<m;marks++){let A=0,R=W;for(let i=0;i<m;i++)if((marks&(1<<i))&&!(marks&N[i])){A|=1<<i;R&=P[i]}
   ck(R,'selected literals unsatisfiable');let x=31-Math.clz32(R&-R);mass[x]+=pow(s,m-pc(marks))
  }
  ck(mass.reduce((a,b)=>a+b,0n)===den,'completion sampler probability');
  const [a,b]=qRatio(D);
  for(let t of T){if(!t.S.some(x=>W&(1<<x)))continue;let z=t.S.reduce((s,x)=>s+mass[x],0n);ck(z*pow(a,t.d)>=den*pow(b,t.d),'implied incompatibility flatness');checks++}
 }
 totalHelly+=helly;totalTraceChecks+=checks;controls.push({n,banks,helly,checks,maxD})
}
let chain=[];
for(let k=1;k<=64;k++){
 let E=[];for(let i=0;i<k;i++)for(let j=i;j<k;j++)E.push([i,k+j]);
 let best=0,ba=0,bb=0,be=0;
 for(let a=0;a<=k;a++)for(let b=0;b<=k;b++)if(a+b){let z=Math.max(0,a+b-k),e=a*b-z*(z-1)/2;if(ba+bb===0||e*(ba+bb)>be*(a+b)){ba=a;bb=b;be=e}}
 let D=Math.floor((be+ba+bb-1)/(ba+bb));ck(orient(2*k,E,D)!==null,'chain orientation upper');if(D>0)ck(orient(2*k,E,D-1)===null,'chain orientation lower');
 chain.push({k,edges:E.length,bestDensityNumerator:be,bestDensityDenominator:ba+bb,bestPlus:ba,bestMinus:bb,minimumOutdegree:D})
}
console.log(JSON.stringify({controls,totalHelly,totalTraceChecks,chain},null,2));