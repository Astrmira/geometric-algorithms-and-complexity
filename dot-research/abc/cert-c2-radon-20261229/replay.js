"use strict";
function ck(x,m){if(!x)throw Error(m)}
const abs=Math.abs;
let seed=0x9d317f22;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(n){return rng()%n}
function subsets(n,k){let a=[];function go(j,v){if(v.length===k){a.push(v);return}for(let i=j;i<=n-k+v.length;i++)go(i+1,[...v,i])}go(0,[]);return a}
function det(A){if(A.length===0)return 1n;let s=0n;for(let j=0;j<A.length;j++)if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function popTable(N){let a=new Uint8Array(1<<N);for(let i=1;i<a.length;i++)a[i]=a[i>>1]+(i&1);return a}
function prepare(T,Y){
 let n=T.length,B=T.map((t,i)=>[1,t,t*t,Y[i]]),BI=B.map(r=>r.map(BigInt));
 if(!subsets(n,4).every(I=>det(I.map(i=>BI[i]))!==0n))return null;
 let C=[],lists=Array.from({length:1<<n},()=>[]),pairData=[],all=(1<<n)-1,pc=popTable(n),checks=0;
 for(let S of subsets(n,5)){let cof=S.map((_,j)=>(j%2?-1n:1n)*det(S.filter((_,k)=>k!==j).map(i=>BI[i]))),pos=0,neg=0,M=0n;
  for(let j=0;j<5;j++){ck(cof[j]!==0n,'general position circuit');if(cof[j]>0){pos|=1<<S[j];M+=cof[j]}else neg|=1<<S[j]}
  for(let k=0;k<4;k++)ck(S.reduce((a,i,j)=>a+cof[j]*BI[i][k],0n)===0n,'cofactor identity');
  let a=cof.filter(v=>v>0n).length;ck(a===2||a===3,'no one-vs-four variance circuit');let sw=0;for(let j=1;j<5;j++)if((cof[j]>0n)!==(cof[j-1]>0n))sw++;ck(sw>=3,'quadratic moment sign variation');
  let cc=cof.map(Number),m=Number(M);ck(cc.every(Number.isSafeInteger)&&Number.isSafeInteger(m*100000),'safe exact circuit integer');
  let ci=C.length;C.push({S,cc,m,pos,neg,sw});checks+=4;
  let rest=all^(pos|neg);for(let sub=rest;;sub=(sub-1)&rest){lists[pos|sub].push(-(ci+1));lists[neg|sub].push(ci+1);if(!sub)break}
 }
 return {n,T,Y,B,BI,C,lists,pc,checks};
}
function gen(n,kind){for(let tryN=0;tryN<70;tryN++){let T=Array.from({length:n},(_,i)=>i-Math.floor(n/2)),Y=T.map((t,i)=>kind===0?int(3001)-1500:kind===1?Math.floor(t*t*t/2)+(int(153)-76):Math.sign(t)*(t*t*7)+int(601)-300);let s=prepare(T,Y);if(s)return s}throw Error('stock generation')}
function states(stock,W,eta=1){let out=new Int8Array(stock.C.length);for(let i=0;i<out.length;i++){let {S,cc,m}=stock.C[i],v=cc[0]*W[S[0]]+cc[1]*W[S[1]]+cc[2]*W[S[2]]+cc[3]*W[S[3]]+cc[4]*W[S[4]];ck(Number.isSafeInteger(v),'weighted safe');out[i]=v>=2*eta*m?1:v<=-2*eta*m?-1:0}return out}
function feasible(stock,W,eta=1){let s=states(stock,W,eta),a=new Int8Array(1<<stock.n);for(let h=0;h<a.length;h++){let L=stock.lists[h];if(!L.length){a[h]=2;continue}let k=L[0],sg=s[abs(k)-1]*(k>0?1:-1);if(!sg)continue;let yes=true;for(let i=1;i<L.length;i++){let v=L[i];if(s[abs(v)-1]*(v>0?1:-1)!==sg){yes=false;break}}if(yes)a[h]=sg}return a}
function profile(stock,F,weights=null){
 let n=stock.n,pc=stock.pc,N=1<<n,norm=weights?weights.reduce((a,b)=>a+b,0):n,ms=new Int32Array(N),a=new Int32Array(N),cnt=0,pairs=0;
 if(weights)for(let i=1;i<N;i++){let bit=i&-i,j=31-Math.clz32(bit);ms[i]=ms[i^bit]+weights[j]}
 else for(let i=0;i<N;i++)ms[i]=pc[i];
 for(let i=0;i<N;i++)if(F[i]){a[i]=ms[i];cnt++;if(pc[i]===2)pairs++}
 for(let b=1;b<N;b*=2)for(let l=0;l<N;l+=2*b)for(let i=0;i<b;i++){let j=l+b+i,k=l+i;if(a[k]>a[j])a[j]=a[k]}
 let mins=Array(n+1).fill(norm+1),wit=Array(n+1).fill(0);
 for(let i=0;i<N;i++){let s=n-pc[i];if(a[i]<mins[s]){mins[s]=a[i];wit[s]=i}}
 let best=0,bs=0,agg=0,tau=[];for(let s=0;s<n;s++){let o=(s+1)*mins[s];if(o>best){best=o;bs=s}agg+=(s+1)*mins[s]}
 if(!weights)for(let r=1;r<=n;r++){let s=0;while(s<=n&&mins[s]>=r)s++;tau.push(s)}
 return {num:best,den:norm,ratio:best/norm,s:bs,threshold:mins[bs],witnessComplement:wit[bs],count:cnt,pairs,agg,tau,mins};
}
function better(a,b){return a.num>b.num||(a.num===b.num&&a.agg>b.agg)}
function mutate(W,Bmax,level){let out=W.slice(),n=W.length;for(let k=0;k<level;k++){let i=int(n),x=out[i],d=int(2)?1:-1;out[i]=x+d;if(out.reduce((a,b)=>a+abs(b),0)>Bmax)out[i]=x}return out}
function randomW(n,Bmax){let W=Array(n).fill(0),b=int(Bmax+1);for(let i=0;i<b;i++)W=mutate(W,Bmax,1);return W}
function search(stock,K,trials){
 let n=stock.n,base=feasible(stock,Array(n).fill(0)),bp=profile(stock,base),best=bp,bestW=Array(n).fill(0),maxPair=bp.pairs,mpW=bestW.slice(),current=best,currentW=bestW.slice(),evals=0;
 for(let i=0;i<trials;i++){
  let W=i%20===0?randomW(n,K*n):mutate(currentW,K*n,1+int(4)),F=feasible(stock,W),p=profile(stock,F);evals++;
  if(better(p,best)){best=p;bestW=W.slice()}if(p.pairs>maxPair){maxPair=p.pairs;mpW=W.slice()}
  if(better(p,current)||p.pairs>current.pairs||int(30)===0||i%20===0){current=p;currentW=W}
 }
 return {K,evals,base:bp,best,bestW,maxPair,maxPairW:mpW};
}
function exhaustive(stock,K,maxW){
 let W=Array(stock.n).fill(0),b=profile(stock,feasible(stock,W)),best=b,bw=W.slice(),maxPair=b.pairs,mpW=W.slice(),evals=0,maxTau=b.tau.slice();
 function go(i,cost,sign){if(i===W.length){let p=profile(stock,feasible(stock,W));evals++;if(better(p,best)){best=p;bw=W.slice()}if(p.pairs>maxPair){maxPair=p.pairs;mpW=W.slice()}for(let j=0;j<maxTau.length;j++)maxTau[j]=Math.max(maxTau[j],p.tau[j]);return}
  for(let w=-maxW;w<=maxW;w++){if(cost+abs(w)>K*W.length||(!sign&&w<0))continue;W[i]=w;go(i+1,cost+abs(w),sign||w>0)}
 }go(0,0,false);return {K,maxW,evals,base:b,best,bestW:bw,maxPair,maxPairW:mpW,maxTau};
}
function weightedSearch(stock,W,K,iters){
 const n=stock.n,F=feasible(stock,W),F0=feasible(stock,Array(n).fill(0)),units=96;let best=null,bestP=null,bestBase=null,cur=null,curP=null;
 function makeP(){let p=Array(n).fill(1),cost=p.reduce((a,b,i)=>a+b*abs(W[i]),0);if(cost>K*units)return null;for(let j=n;j<units;j++){let can=[];for(let i=0;i<n;i++)if(cost+abs(W[i])<=K*units)can.push(i);if(!can.length)return null;let i=can[int(can.length)];p[i]++;cost+=abs(W[i])}return p}
 for(let i=0;i<iters;i++){
  let p;
  if(!curP||i%15===0)p=makeP();else{p=curP.slice();for(let k=0;k<1+int(5);k++){let a=int(n),b=int(n);if(p[a]>1){p[a]--;p[b]++;if(p.reduce((s,w,j)=>s+w*abs(W[j]),0)>K*units){p[a]++;p[b]--}}}}
  if(!p)continue;let z=profile(stock,F,p),base=profile(stock,F0,p);if(!best||z.num>best.num||(z.num===best.num&&z.num-base.num>best.num-bestBase.num)){best=z;bestP=p.slice();bestBase=base}
  if(!cur||better(z,cur)||int(15)===0||i%15===0){cur=z;curP=p}
 }
 return best?{K,weights:bestP,meanNumerator:bestP.reduce((a,v,i)=>a+v*abs(W[i]),0),best,base:bestBase}:null
}

let data={results:[...require('./certificate_0.json'),...require('./certificate_1.json'),...require('./certificate_2.json')]},checks={traceCircuit:0,primal:0,dualLoad:0,heavyTarget:0,smallSelection:0},out=[];
for(let row of data.results){
 let S=prepare(row.T,row.Y),P=row.p||Array(row.n).fill(1),PD=P.reduce((a,b)=>a+b,0),N=row.primalNumerators.map(BigInt),D=BigInt(row.primalDenominator),m=new Map(row.certificate.req),dual=row.certificate.dual.map(BigInt),ud=BigInt(row.certificate.Uden),dn=BigInt(row.certificate.downN),dd=BigInt(row.certificate.downD),load=Array(row.n).fill(0n),dualSum=0n,parent=new Map();
 function root(i){if(!parent.has(i))parent.set(i,i);let r=i;while(parent.get(r)!==r)r=parent.get(r);while(i!==r){let j=parent.get(i);parent.set(i,r);i=j}return r}
 for(let h of row.certificate.targets){let L=S.lists[h];if(L.length){let dir=m.get(abs(L[0])-1)*(L[0]>0?1:-1),a=root(abs(L[0])-1);ck(dir===1||dir===-1,'known circuit orientation');for(let v of L){let ci=abs(v)-1,d=m.get(ci);ck(d!==undefined&&d*(v>0?1:-1)===dir,'all mixed circuit constraints covered');let r=root(ci);if(r!==a)parent.set(r,a);checks.traceCircuit++}}}
 let components=new Map();for(let i of parent.keys()){let a=root(i);components.set(a,(components.get(a)||0)+1)}
 ck(parent.size===m.size,'all requirements are used');
 for(let [j,[ci,d]] of row.certificate.req.entries()){let r=S.C[ci],v=r.S.reduce((a,i,k)=>a+BigInt(d*r.cc[k])*N[i],0n);ck(v>=2n*BigInt(r.m)*D,'exact primal requirement');checks.primal++;for(let k=0;k<5;k++)load[r.S[k]]+=BigInt(d*r.cc[k])*dual[j];dualSum+=2n*BigInt(r.m)*dual[j]}
 for(let i=0;i<row.n;i++){let v=load[i]<0n?-load[i]:load[i];ck(v*BigInt(PD)*dn<=BigInt(P[i])*ud*dd,'exact signed dual label load');checks.dualLoad++}
 let lowN=dualSum*dn,lowD=ud*dd,upN=N.reduce((a,v,i)=>a+(v<0n?-v:v)*BigInt(P[i]),0n),upD=D*BigInt(PD);ck(lowN*upD<=upN*lowD,'weak dual');ck(lowN*BigInt(row.exactDualLower[1])===BigInt(row.exactDualLower[0])*lowD,'reported exact lower');ck(upN*BigInt(row.exactPrimalUpper[1])===BigInt(row.exactPrimalUpper[0])*upD,'reported exact upper');
 if(!row.onlyPairs){for(let h of row.certificate.targets){ck(P.reduce((t,w,i)=>t+(h>>i&1?w:0),0)>=row.threshold,'heavy target');checks.heavyTarget++}
  for(let I of subsets(row.n,row.originalNetS)){let a=I.reduce((m,i)=>m|(1<<i),0);ck(row.certificate.targets.some(h=>!(h&a)),'all smaller selections covered');checks.smallSelection++}
 }
 out.push({label:row.label,n:row.n,targets:row.certificate.targets.length,circuits:m.size,components:[...components.values()].sort((a,b)=>b-a),globalOrientationsCertified:components.size<=1,lower:row.lower,upper:row.upper})
}
let result={out,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
