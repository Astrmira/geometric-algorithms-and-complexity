
const I={internalDimBanks:0,internalRankRows:0,internalStepChecks:0,hypergeomMassRows:0,internalMasks:0,actualInternalTargetRows:0,regularWeightBanks:0,exactRankDP:0,exactLayerProbabilityRows:0,bernoulliDominanceRows:0,tiltBanks:0,tiltMomentRows:0,zeroProjectionRows:0,hardComparisonRows:0};let assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function q(a,b=1n){if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const qa=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qs=(a,b)=>q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qm=(a,b)=>q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v>0n?1:v<0n?-1:0;};
const Z=q(0n),O=q(1n);
function row(n){let A=[1n];for(let i=1;i<=n;i++)A.push(A[i-1]*BigInt(n-i+1)/BigInt(i));return A;}
function log2Big(n){if(n<=0n)return -Infinity;let b=n.toString(2).length,s=Math.max(0,b-52);return Math.log2(Number(n>>BigInt(s)))+s;}
const bc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
let rec=[],seed=827391;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function ceildiv(a,b){return Math.floor((a+b-1)/b);}
for(let d of [8,12,16,32,64,128,256,512,1024]){
 let rows=Array.from({length:d+1},(_,i)=>row(i)),R=[0n];for(let i=0;i<d;i++)R.push(R.at(-1)+rows[d][i]);
 let jopts=[...new Set([...Array.from({length:16},(_,i)=>i+1).filter(i=>i<=d),...Array.from({length:Math.floor(Math.log2(d))+1},(_,i)=>2**i)])];
 let minNum=1n,minDen=1n,minK=0,minJ=0,maxH=0;
 for(let k=1;k<=d;k++){
  let l=k-1;while(l>0&&2n*R[l]>R[k])l--;chk(2n*R[l]<=R[k]&&(l===k-1||2n*R[l+1]>R[k]),"exact accepted Hamming cutoff");
  I.internalRankRows++;maxH=Math.max(maxH,k-l);
  if(3*k<=d){chk(2n*R[k-1]<=R[k],"single flip low rank");I.internalStepChecks++;}
  let delta=(d-2*k)/d;if(delta>0){let h=0;
   // Exact min h for the geometric binomial-ratio proof (no floating rounding used for certification).
   let num=BigInt(k-1),den=BigInt(d-k+2),a=1n,b=1n;while(2n*a>b&&h<k){h++;a*=num;b*=den;}
   chk(2n*R[Math.max(0,k-h)]<=R[k],"geometric exact h sufficient");I.internalStepChecks++;
  }
  // Best among full uniform and small/dyadic uniform sizes.
  let bestN=R[l]+rows[d][l],bestD=1n<<BigInt(d),bestJ=0;
  for(let j of jopts){let need=Math.ceil((k+j-l)/2),s=0n;for(let x=Math.max(0,j-(d-k),need);x<=Math.min(k,j);x++)s+=rows[k][x]*rows[d-k][j-x];let D=rows[d][j];if(s*bestD>bestN*D){bestN=s;bestD=D;bestJ=j;}I.hypergeomMassRows++;}
  chk(bestN>0n&&bestN<=bestD,"positive size-ladder hit");if(3*k>d&&bestN*minDen<minNum*bestD){minNum=bestN;minDen=bestD;minK=k;minJ=bestJ;}
 }
 rec.push({internal:d,worstProbability:2**(log2Big(minNum)-log2Big(minDen)),worstK:minK,winningSize:minJ,maxRequiredDistanceReduction:maxH});I.internalDimBanks++;
 if(d<=12){
  let lib=new Set;for(let j=0;j<d;j++)lib.add(1<<j);let opts=[...jopts,0];
  for(let j of opts)for(let z=0;z<20*d;z++){
   if(j===0){lib.add(rnd(1<<d));continue;}let P=Array.from({length:d},(_,i)=>i),mask=0;for(let t=0;t<j;t++){let x=t+rnd(d-t);[P[t],P[x]]=[P[x],P[t]];mask|=1<<P[t];}lib.add(mask);
  }
  let L=[...lib];for(let M=1;M<1<<d;M++){
   let k=bc(M),best=k;for(let F of L){let t=bc(M^F);if(t<best)best=t;if(!t)break;}chk(2n*R[best]<=R[k],"actual library all internal targets");I.actualInternalTargetRows++;
  }I.internalMasks+=lib.size;
 }
}
function DP(A){let dp=[new Map([[0,1n]])];for(let a of A){let next=Array.from({length:dp.length+1},()=>new Map);for(let j=0;j<dp.length;j++)for(let [s,c] of dp[j]){for(let [J,S] of [[j,s],[j+1,s+a]])next[J].set(S,(next[J].get(S)||0n)+c);}dp=next;}
 let total=new Map;for(let D of dp)for(let [s,c] of D)total.set(s,(total.get(s)||0n)+c);
 chk([...total.values()].reduce((a,b)=>a+b,0n)===(1n<<BigInt(A.length)),"DP exact total");
 return {dp,total};
}
function testWeight(A,hard=false,withTilt=false){
 let d=A.length,k=A.filter(x=>x>0).length,{dp,total}=DP(A),r=[...total].filter(([s])=>s>0).reduce((a,[s,c])=>a+c,0n);I[hard?"hardComparisonRows":"regularWeightBanks"]++;I.exactRankDP++;
 if(r===0n)return null;
 let lim=r/2n,acc=0n,t=null;for(let s of [...total.keys()].sort((a,b)=>b-a)){if(acc>lim)break;t=s;acc+=total.get(s);}
 chk(t>0&&acc>lim,"actual cutoff exact");let ar=dp.map(M=>[...M].filter(([s])=>s>=t).reduce((a,[s,c])=>a+c,0n));chk(ar.reduce((a,b)=>a+b,0n)===acc,"rank layer exact");
 let D=row(d),P=Z;for(let j=0;j<=d;j++)P=qa(P,q(ar[j],BigInt(d+1)*D[j]));chk(P[0]>0n&&cmp(P,O)<=0,"universal layer probability");I.exactLayerProbabilityRows++;
 for(let [u,v] of [[1n,BigInt(d)],[2n,BigInt(d)],[1n,4n],[1n,2n],[3n,4n],[BigInt(k),BigInt(d)]])if(u<=v){
  let s=0n;for(let j=0;j<=d;j++)s+=ar[j]*u**BigInt(j)*(v-u)**BigInt(d-j);let P_s=q(s,v**BigInt(d));chk(cmp(P_s,q(P[0]*BigInt(d+1),P[1]))<=0,"exact Bernoulli dominance");I.bernoulliDominanceRows++;
 }
 if(A.includes(0)){
  let z=A.filter(x=>x===0).length,nozero=A.filter(x=>x!==0),T=DP(nozero).total,N=1n<<BigInt(z);
  chk([...T].every(([s,c])=>total.get(s)===c*N),"zero projection rank mult");I.zeroProjectionRows++;
 }
 if(withTilt&&A.reduce((a,b)=>a+b,0)<0&&k>0){
  // Rational bracket x=e^l. Evaluate exact product tilt moments at dyadic x.
  let nonzero=A.filter(x=>x!==0),c=Math.max(...nonzero.map(Math.abs));
  function moments(x){let mean=Z,V=Z,plus=Z,minus=Z;for(let a of nonzero){let y=q(x[0]**BigInt(Math.abs(a)),x[1]**BigInt(Math.abs(a))),p=a>0?q(y[0],y[0]+y[1]):q(y[1],y[0]+y[1]);let u=qm(q(BigInt(a)),p);mean=qa(mean,u);if(a>0)plus=qa(plus,u);else minus=qs(minus,u);V=qa(V,qm(q(BigInt(a*a)),qm(p,qs(O,p))));}return {mean,V,plus,minus};}
  let lo=O,hi=q(2n),M=moments(hi);while(cmp(M.mean,Z)<=0){hi=qm(hi,q(2n));M=moments(hi);}
  for(let i=0;i<28;i++){let mid=qd(qa(lo,hi),q(2n)),z=moments(mid);if(cmp(z.mean,Z)<0)lo=mid;else hi=mid;}
  let L=moments(lo),H=moments(hi);chk(cmp(L.mean,Z)<=0&&cmp(H.mean,Z)>=0,"exact tilt bracket");chk(cmp(H.V,q(BigInt(k),4n))>=0&&cmp(L.V,q(BigInt(5*c*c*k),4n))<=0,"tilted variance bounds exact bracket");
  // Exact tilted histogram at rational midpoint, cross-check independent Bernoulli moments.
  let mid=qd(qa(lo,hi),q(2n)),min=Math.min(...total.keys()),den=0n,first=0n,second=0n,max=Math.max(...total.keys());
  for(let [s,cnt] of total){let w=cnt*mid[0]**BigInt(s-min)*mid[1]**BigInt(max-s);den+=w;first+=BigInt(s)*w;second+=BigInt(s*s)*w;}
  let mu=q(first,den),V=qs(q(second,den),qm(mu,mu)),m0=moments(mid);chk(cmp(mu,m0.mean)===0&&cmp(V,m0.V)===0,"tilted histogram exact moments");I.tiltMomentRows++;I.tiltBanks++;
 }
 return {prob:2**(log2Big(P[0])-log2Big(P[1])),t,k,rLog:log2Big(r)};
}
for(let d of [8,16,32,64]){
 let arr=[],min=1,maxHard=0;
 for(let C of [1,2,4,8])for(let k of [...new Set([1,Math.max(1,Math.floor(d/8)),Math.floor(d/3),Math.floor(d/2)-1,Math.floor(d/2),d-1])]){
  let A=Array.from({length:d},(_,i)=>i<k?1+rnd(C):-(1+rnd(C)));let res=testWeight(A,false,d<=16&&C<=4);if(res){min=Math.min(min,res.prob);arr.push({C,k,...res});}
  let Z=A.map((a,i)=>i%3===0?0:a);let zr=testWeight(Z,false,d===8&&C<=4);if(zr){min=Math.min(min,zr.prob);arr.push({C,k,zeros:true,...zr});}
 }
 let H=Array.from({length:d},(_,i)=>i<Math.floor(2*d/5)?1:-d-1),r=testWeight(H,true,false);
 rec.push({regular:d,minLayerHit:min,hardLayerHit:r.prob,hardCutoff:r.t,weightBanks:arr.length,lowExamples:arr.sort((a,b)=>a.prob-b.prob).slice(0,3)});
}

const H=x=>x<=0||x>=1?0:-x*Math.log2(x)-(1-x)*Math.log2(1-x);
for(let d of [8,12,20,40,80,128])for(let [u,v] of [[1,4],[1,2],[3,4]]){
 let rows=Array.from({length:d+1},(_,i)=>row(i)),maxLN=0n,maxLD=1n,maxUN=0n,maxUD=1n,K=0,J=0;
 for(let k=1;k<=d;k++){
  let m=ceildiv(u*k,v)-1,vol=rows[d].slice(0,m+1).reduce((a,b)=>a+b,0n),target=rows[d][k];
  if(target*maxLD>maxLN*vol){maxLN=target;maxLD=vol;}
  let best=0n,bj=0;
  for(let j=0;j<=d;j++){let hit=0n;for(let x=Math.max(0,k-(d-j),Math.ceil((k+j-m)/2));x<=Math.min(k,j);x++)hit+=rows[j][x]*rows[d-j][k-x];if(hit>best){best=hit;bj=j;}}
  chk(best>0n&&best<=vol&&best<=target,"fixed layer exact Hamming coverage");
  if(target*maxUD>maxUN*best){maxUN=target;maxUD=best;K=k;J=bj;}I.siteGapLayerRows=(I.siteGapLayerRows||0)+1;
  if(d<=12){
   let cnt=0;for(let M=0;M<1<<d;M++)if(bc(M)===k&&bc(M^((1<<bj)-1))<=m)cnt++;chk(BigInt(cnt)===best,"actual mask layer coverage");I.siteGapActualLayers=(I.siteGapActualLayers||0)+1;
  }
 }
 let b=u/v,l=0,r=.5;for(let h=0;h<60;h++){let a=(l+r)/2,g=Math.log2((1-a)/a)-b*Math.log2((1-b*a)/(b*a));if(g>0)l=a;else r=a;}let a=(l+r)/2,E=H(a)-H(b*a);
 rec.push({siteGap:d,b,lowerExponent:(log2Big(maxLN)-log2Big(maxLD))/d,bestLayerCoverExponent:(log2Big(maxUN)-log2Big(maxUD))/d,hardK:K,optimalMaskSize:J,analyticLimit:E});
}
console.log(JSON.stringify({I,assertions,rec},null,2));
