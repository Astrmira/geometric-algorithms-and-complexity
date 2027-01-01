// 296: exact iid and finite biased holdout envelopes, including unknown marked-population maximum.
let assertions=0,enumerated=0,banks=0,cyclic=0,degenerate=0,finiteComparisons=0,finiteNonvacuous=0,atomicComparisons=0,atomicNonvacuous=0,multiplicityVectors=0,extremumChecks=0,binomialThinning=0,conditionalWitnessChecks=0,orderLower=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const pop=x=>{let p=0;while(x){x&=x-1;p++;}return p;};
function* subs(G){for(let R=G;;R=(R-1)&G){yield R;if(!R)break;}}
function bin(n,k){if(k<0||k>n||n<0)return 0n;k=Math.min(k,n-k);let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>{let x=a[0]*b[1]-a[1]*b[0];return x<0n?-1:x>0n?1:0;};
const z=R(0),one=R(1),pow=(a,n)=>a**BigInt(n);
function bcdf(n,a,b,k){
 a=BigInt(a);b=BigInt(b);let sum=0n;for(let j=0;j<=Math.min(n,k);j++)sum+=bin(n,j)*pow(a,j)*pow(b-a,n-j);return R(sum,pow(b,n));
}
function hnum(N,u,m,fn){let sum=0n;for(let j=0;j<=m;j++)if(fn(j))sum+=bin(u,j)*bin(N-u,m-j);return sum;}
function hcdf(N,u,m,k){return R(hnum(N,u,m,j=>j<=k),bin(N,m));}
function htail(N,u,m,h){return R(hnum(N,u,m,j=>j>=h),bin(N,m));}
function pref(T,d,k){let [a,b]=T.map(BigInt);return R(pow(b,d+k),pow(a,d)*pow(b-a,k));}
const TT=[[1,2],[1,3],[2,3],[1,5],[3,5]];
let envelope=new Map();
function mixCDF(n,r,k,h,T,type){
 let key=[n,r,k,h,...T,type].join(",");if(envelope.has(key))return envelope.get(key);
 let [a,b]=T.map(BigInt),s=n-r,out=z;
 for(let m=0;m<=r;m++){
  let g=type==="total"?(h<=m+s?hcdf(m+s,h,m,k):z):htail(m+s,Math.min(m+s,k+h),s,h);
  let w=R(bin(r,m)*pow(b-a,m)*pow(a,r-m),pow(b,r));out=add(out,mul(w,g));
 }
 envelope.set(key,out);return out;
}
// Exact conditional unknown-population extremum, independent hypergeometric brute force.
for(let N=0;N<=24;N++)for(let m=0;m<=N;m++)for(let k=0;k<=Math.min(m+2,7);k++)for(let h=0;h<=N-m;h++){
 let u0=Math.min(N,k+h),den=bin(N,m),best=hnum(N,u0,m,j=>j<=k&&u0-j>=h);
 ok(cmp(R(best,den),htail(N,u0,N-m,h))===0,"joint event at optimum equals complementary hypergeometric tail");
 for(let u=0;u<=N;u++){let x=hnum(N,u,m,j=>j<=k&&u-j>=h);ok(x<=best,"worst unknown population exact at k+h or census");extremumChecks++;}
}
function valid(V){let all=V.length-1;for(let F=0;F<=all;F++){if(F&V[F])return false;for(let G of subs(all^F))if(!((F|G)&V[F])&&V[F|G]!==V[F])return false;}return true;}
function getBanks(V,n){let all=(1<<n)-1,dim=0,B=[],deg=false;
 for(let G=0;G<=all;G++){let bs=[];for(let A of subs(G))if(V[A]===V[G]&&![...subs(A)].some(C=>C!==A&&V[C]===V[A]))bs.push(A);if(bs.length>1)deg=true;bs.forEach(x=>dim=Math.max(dim,pop(x)));B.push(bs[0]);}
 let ids=[...new Set(V)],q=ids.length,M=Array.from({length:q},()=>Array(q).fill(false));
 for(let G=0;G<=all;G++)for(let F of subs(G))if(V[F]!==V[G])M[ids.indexOf(V[F])][ids.indexOf(V[G])]=true;
 for(let k=0;k<q;k++)for(let i=0;i<q;i++)if(M[i][k])for(let j=0;j<q;j++)if(M[k][j])M[i][j]=true;
 if(M.some((a,i)=>a[i]))cyclic++;if(deg)degenerate++;return {dim,B};
}
function checkFinite(V,n,dim,B){
 let all=(1<<n)-1;
 for(let r=1;r<=n;r++)for(let k=0;k<=r;k++){
  let count=Array(n+1).fill(0n),out=Array(n-r+1).fill(0n);
  for(let G of subs(all))if(pop(G)===r){
   let best=0,ex=0,witness=V[G];for(let D of subs(G))if(pop(D)<=k){let W=V[G^D],l=pop(W),o=pop(W&~G);best=Math.max(best,l);if(o>=ex){ex=o;witness=W;}}
   count[best]++;out[ex]++;
   // Check split implication for every Bernoulli mask of this finite witness (no probabilities necessary).
   let K=witness&G,b=B[G^K];ok(pop(K)<=k&&!(b&K)&&V[b]===witness,"actual finite normalized witness basis");
   for(let train of subs(G))if((train&b)===b&&!(train&K)){
    ok(V[train]===witness&&pop(witness&(G^train))<=k&&pop(witness&~G)===ex,"Bernoulli witness preservation exact");conditionalWitnessChecks++;}
  }
  for(let [arr,type] of [[count,"total"],[out,"outside"]]){
   let acc=0n;for(let h=arr.length-1;h>=0;h--){acc+=arr[h];let lhs=R(acc,bin(n,r));for(let T of TT){let rhs=mul(pref(T,dim,k),mixCDF(n,r,k,h,T,type));ok(cmp(lhs,rhs)<=0,"exact finite mixed hypergeom upper");finiteComparisons++;if(cmp(rhs,one)<0)finiteNonvacuous++;}}
  }
 }
}
function* comps(r,n,a=[]){if(n===1){yield [...a,r];return;}for(let j=0;j<=r;j++)yield*comps(r-j,n-1,[...a,j]);}
function checkIID(V,n,dim){
 let weights=[Array(n).fill(1),Array.from({length:n},(_,i)=>(i%3)+1)];
 for(let w of weights){let Wsum=w.reduce((a,b)=>a+b,0),mass=Array.from({length:1<<n},(_,S)=>w.reduce((a,b,i)=>a+(S>>i&1?b:0),0));
  for(let r of [3,5,7]){
   let counts=Array.from({length:r+1},()=>Array(Wsum+1).fill(0n));for(let c of comps(r,n)){
    let G=c.reduce((a,b,i)=>a|(b?1<<i:0),0),q=1n,s=r;for(let i=0;i<n;i++){q*=bin(s,c[i])*pow(BigInt(w[i]),c[i]);s-=c[i];}
    let del=[];for(let D of subs(G)){let cost=c.reduce((a,b,i)=>a+(D>>i&1?b:0),0);del.push([cost,mass[V[G^D]]]);}
    for(let k=0;k<=r;k++){let m=del.reduce((a,x)=>x[0]<=k?Math.max(a,x[1]):a,0);counts[k][m]+=q;}multiplicityVectors++;
   }
   const den=pow(BigInt(Wsum),r);
   for(let k=0;k<=r;k++){let acc=0n;for(let h=Wsum;h>=0;h--){acc+=counts[k][h];for(let T of TT){let [a,b]=T,base=bcdf(r,(b-a)*h,b*Wsum,k),rhs=mul(pref(T,dim,k),base);ok(cmp(R(acc,den),rhs)<=0,"exact atomic iid binomial mixture bound");atomicComparisons++;if(cmp(rhs,one)<0)atomicNonvacuous++;
     if(n===3&&k===0&&h>0){let mix=z;for(let m=0;m<=r;m++)mix=add(mix,mul(R(bin(r,m)*pow(BigInt(b-a),m)*pow(BigInt(a),r-m),pow(BigInt(b),r)),bcdf(m,h,Wsum,k)));ok(cmp(mix,base)===0,"independent exact binomial thinning");binomialThinning++;}
   }}}
  }
 }
}
function check(V,n){ok(valid(V),"actual violator axioms");let {dim,B}=getBanks(V,n);banks++;checkFinite(V,n,dim,B);checkIID(V,n,dim);}
let n=3,all=7,V=Array(8).fill(0);
function gen(i){if(i===8){enumerated++;if(valid(V))check(V,n);return;}for(let W of subs(all^i)){V[i]=W;gen(i+1);}}
gen(0);
let seed=338472;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function randomSpace(n){let all=(1<<n)-1,U=Array(all+1).fill(-1),order=Array.from({length:U.length},(_,i)=>i).sort((a,b)=>pop(a)-pop(b)||a-b);for(let G of order)if(U[G]<0){let choices=[];for(let W of subs(all^G)){let C=[...subs(all^(G|W))].map(x=>G|x);if(C.every(y=>U[y]===-1||U[y]===W))choices.push([W,C]);}let [W,C]=choices[rnd()%choices.length];C.forEach(x=>U[x]=W);}return U;}
for(let n of [4,5])for(let j=0;j<8;j++)check(randomSpace(n),n);
for(let n=3;n<=10;n++)for(let d=1;d<=Math.min(4,n);d++)for(let r=1;r<=n;r++)for(let k=0;k<=r;k++){
 const N=(1<<n)-1;let total=0n,out=0n;
 for(let G of subs(N))if(pop(G)===r){let list=Array.from({length:n},(_,i)=>i).filter(i=>G>>i&1),D=list.slice(0,k).reduce((a,i)=>a|1<<i,0),Y=G^D,W;
  if(pop(Y)<d)W=N^Y;else{let cut=list[k+d-1];W=((1<<cut)-1)&~Y;}
  total+=BigInt(pop(W));out+=BigInt(pop(W&~G));
 }
 let c=bin(n,r);if(r>=d+k){ok(total*BigInt(r+1)===c*BigInt(k*(r+1)+(d+k)*(n-r))&&out*BigInt(r+1)===c*BigInt((d+k)*(n-r)),"order-statistic total/external exact lower");}
 else ok(total===c*BigInt(n-r+k)&&out===c*BigInt(n-r),"fewer-d survivors exact lower");orderLower++;
}
ok(cyclic>0&&degenerate>0&&finiteNonvacuous>0&&atomicNonvacuous>0,"nontrivial cyclic/degenerate exact tail controls");
console.log(JSON.stringify({scope:"296 exact iid biased holdout, finite total and outside hypergeometric envelopes",enumerated,banks,cyclic,degenerate,finiteComparisons,finiteNonvacuous,atomicComparisons,atomicNonvacuous,multiplicityVectors,extremumChecks,binomialThinning,conditionalWitnessChecks,orderLower,assertions}));
