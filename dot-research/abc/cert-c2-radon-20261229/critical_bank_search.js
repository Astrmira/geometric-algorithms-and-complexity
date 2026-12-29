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

// Two-phase simplex in double precision; all returned witnesses/dual
// directions are independently rounded and checked with integer arithmetic below.
function simplex(A,b,c){
 const m=b.length,n=c.length,eps=1e-9,B=Array(m),N=Array(n+1),D=Array.from({length:m+2},()=>new Float64Array(n+2));
 for(let i=0;i<m;i++){for(let j=0;j<n;j++)D[i][j]=A[i][j];B[i]=n+i;D[i][n]=-1;D[i][n+1]=b[i]}
 for(let j=0;j<n;j++){N[j]=j;D[m][j]=-c[j]}N[n]=-1;D[m+1][n]=1;
 function pivot(r,s){let inv=1/D[r][s];for(let i=0;i<m+2;i++)if(i!==r){let a=D[i][s]*inv;if(Math.abs(a)>0)for(let j=0;j<n+2;j++)if(j!==s)D[i][j]-=D[r][j]*a}
  for(let j=0;j<n+2;j++)if(j!==s)D[r][j]*=inv;for(let i=0;i<m+2;i++)if(i!==r)D[i][s]*=-inv;D[r][s]=inv;[B[r],N[s]]=[N[s],B[r]]
 }
 function phase(k){let x=k===1?m+1:m;for(let it=0;it<100000;it++){let s=-1;for(let j=0;j<=n;j++){if(k===2&&N[j]===-1)continue;if(s<0||D[x][j]<D[x][s]-eps||(Math.abs(D[x][j]-D[x][s])<=eps&&N[j]<N[s]))s=j}
  if(D[x][s]>=-eps)return true;let r=-1;for(let i=0;i<m;i++)if(D[i][s]>eps){let v=D[i][n+1]/D[i][s],w=r<0?0:D[r][n+1]/D[r][s];if(r<0||v<w-eps||Math.abs(v-w)<=eps&&B[i]<B[r])r=i}
  if(r<0)return false;pivot(r,s)}throw Error('simplex iteration cap')}
 let r=0;for(let i=1;i<m;i++)if(D[i][n+1]<D[r][n+1])r=i;
 if(m&&D[r][n+1]<-eps){pivot(r,n);if(!phase(1)||D[m+1][n+1]<-eps||Math.abs(D[m+1][n+1])>eps)return null;
  for(let i=0;i<m;i++)if(B[i]===-1){let s=0;for(let j=1;j<=n;j++)if(Math.abs(D[i][j])>Math.abs(D[i][s])+eps)s=j;if(Math.abs(D[i][s])>eps)pivot(i,s)}
 }
 if(!phase(2))return {unbounded:true};let x=Array(n).fill(0);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][n+1];
 let dual=Array(m).fill(0);for(let j=0;j<=n;j++)if(N[j]>=n&&N[j]<n+m)dual[N[j]-n]=D[m][j];return {value:D[m][n+1],x,dual}
}
function optimize(stock,W,p,threshold=0,onlyPairs=false,label,chosen=null){
 let n=stock.n,F=feasible(stock,W),full=profile(stock,F,p),requirements=new Map(),target=[],state=states(stock,W),den=p? p.reduce((a,b)=>a+b,0):n,weights=p||Array(n).fill(1);
 for(let h=0;h<F.length;h++)if(F[h]&&(chosen?chosen.has(h):(onlyPairs?stock.pc[h]===2:weights.reduce((a,w,i)=>a+(h>>i&1?w:0),0)>=threshold))){
  target.push(h);if(F[h]===2)continue;let e=F[h];
  for(let k of stock.lists[h]){let ci=abs(k)-1,dir=(k>0?1:-1)*e;ck(state[ci]===dir,'original witness circuit sign');if(requirements.has(ci))ck(requirements.get(ci)===dir,'sign consistency');else requirements.set(ci,dir)}
 }
 if(!requirements.size)return null;
 let req=[...requirements].map(([ci,d])=>({...stock.C[ci],d,ci})),A=req.map(r=>{let row=Array(n).fill(0);for(let j=0;j<5;j++)row[r.S[j]]=r.d*r.cc[j]/r.m;return row.map(x=>-x).concat(row)}),b=Array(req.length).fill(-2),objective=weights.map(w=>-w/den).concat(weights.map(w=>-w/den));
 let lp=simplex(A,b,objective);ck(lp&&!lp.unbounded,'original W feasible bounded LP');let x=lp.x.slice(0,n).map((v,i)=>v-lp.x[n+i]),Qden=1000000n,num=x.map(v=>BigInt(Math.round(v*Number(Qden))));
 // Scale up the rounded affine height difference so that every signed circuit is rigorously >=2.
 let scaleN=1n,scaleD=1n;for(let r of req){let v=r.S.reduce((a,i,j)=>a+BigInt(r.d*r.cc[j])*num[i],0n),rhs=2n*BigInt(r.m)*Qden;ck(v>0n,'rounded primal positive');if(v*scaleN<rhs*scaleD){scaleN=rhs;scaleD=v}}
 let N=num.map(v=>v*scaleN),D=Qden*scaleD;for(let r of req){let v=r.S.reduce((a,i,j)=>a+BigInt(r.d*r.cc[j])*N[i],0n);ck(v>=2n*BigInt(r.m)*D,'exact rational primal feasible')}
 let mN=N.reduce((a,v,i)=>a+(v<0n?-v:v)*BigInt(weights[i]),0n),mD=D*BigInt(den),upper=Number(mN)/Number(mD);
 // Check rational dual loads in units of normalized circuit vector c/M. To avoid huge common denominators
 // round the dual weights divided by M directly. Resulting signed loads are integer sums.
 let Uden=1000000000000n,dual=req.map((r,i)=>BigInt(Math.max(0,Math.floor((lp.dual[i]||0)*Number(Uden)/r.m)))),loads=Array(n).fill(0n);
 for(let j=0;j<req.length;j++){let r=req[j];for(let i=0;i<5;i++)loads[r.S[i]]+=BigInt(r.d*r.cc[i])*dual[j]}
 let downN=1n,downD=1n;for(let i=0;i<n;i++){let a=loads[i]<0n?-loads[i]:loads[i];if(a*BigInt(den)*downN>BigInt(weights[i])*Uden*downD){downN=BigInt(weights[i])*Uden;downD=a*BigInt(den)}}
 for(let i=0;i<n;i++){let a=loads[i]<0n?-loads[i]:loads[i];ck(a*BigInt(den)*downN<=BigInt(weights[i])*Uden*downD,'dual signed loads')}
 let loN=req.reduce((a,r,i)=>a+2n*BigInt(r.m)*dual[i],0n)*downN,loD=Uden*downD,lower=Number(loN)/Number(loD);
 ck(loN*mD<=mN*loD,'weak dual exact');
 // Recompute all traces under the exact optimized rational W by comparing literal circuit gaps.
 let st=new Int8Array(stock.C.length);for(let i=0;i<st.length;i++){let r=stock.C[i],v=r.S.reduce((a,k,j)=>a+BigInt(r.cc[j])*N[k],0n),q=2n*BigInt(r.m)*D;st[i]=v>=q?1:v<=-q?-1:0}
 let NF=new Int8Array(F.length);for(let h=0;h<F.length;h++){let L=stock.lists[h];if(!L.length){NF[h]=2;continue}let v=L[0],sg=st[abs(v)-1]*(v>0?1:-1);if(!sg)continue;let yes=true;for(let i=1;i<L.length;i++){let k=L[i];if(st[abs(k)-1]*(k>0?1:-1)!==sg){yes=false;break}}if(yes)NF[h]=sg}
 for(let h of target)ck(NF[h]!==0,'all target traces survive rational LP');
 let np=profile(stock,NF,p);
 return {label,threshold,onlyPairs,targetTraces:target.length,circuits:req.length,initialMean:weights.reduce((a,w,i)=>a+w*abs(W[i]),0)/den,lpValue:-lp.value,lower,upper,primalNumerators:N.map(String),primalDenominator:String(D),dualNonzero:dual.filter(x=>x>0n).length,exactDualLower:[String(loN),String(loD)],exactPrimalUpper:[String(mN),String(mD)],initialProfile:full,newProfile:np}
}

function greedyBank(stock,W,p,threshold,s,trials){
 let n=stock.n,F=feasible(stock,W),weights=p||Array(n).fill(1),univ=subsets(n,s).map(a=>a.reduce((m,i)=>m|(1<<i),0)),maskList=[];
 for(let h=0;h<F.length;h++)if(F[h]&&weights.reduce((a,w,i)=>a+(h>>i&1?w:0),0)>=threshold){
  let covers=[];for(let i=0;i<univ.length;i++)if(!(h&univ[i]))covers.push(i);
  if(covers.length)maskList.push({h,covers,C:[...new Set(stock.lists[h].map(k=>Math.abs(k)-1))]})
 }
 ck(univ.every(m=>maskList.some(v=>!(v.h&m))),'given target lower');
 let best=null,bestMask=null,all=[];
 for(let trial=0;trial<trials;trial++){
  let uncovered=new Uint8Array(univ.length);uncovered.fill(1);let left=univ.length,chosen=[],usedC=new Set(),bias=(trial%5)*0.4;
  while(left){let top=null,val=-1,topGain=0;
   for(let x of maskList){let gain=0;for(let i of x.covers)gain+=uncovered[i];if(!gain)continue;
    let extra=x.C.filter(c=>!usedC.has(c)).length,score=gain/(1+bias*Math.log2(1+extra))*(trial?0.72+0.56*rng()/2**32:1);
    if(score>val){val=score;top=x;topGain=gain}
   }
   ck(top,'cover progress');chosen.push(top);for(let i of top.covers)uncovered[i]=0;left-=topGain;for(let c of top.C)usedC.add(c)
  }
  // reverse greedy removal of redundant families
  let counts=new Int16Array(univ.length);for(let x of chosen)for(let i of x.covers)counts[i]++;
  chosen=chosen.sort(()=>int(3)-1);let actual=[];for(let x of chosen){if(x.covers.every(i=>counts[i]>=2)){for(let i of x.covers)counts[i]--}else actual.push(x)}
  ck(counts.every(x=>x>0),'reduced exact cover');let masks=new Set(actual.map(x=>x.h)),lp=optimize(stock,W,p,threshold,false,'critical cover',masks);
  if(!lp)continue;
  all.push({trial,queries:masks.size,circuits:lp.circuits,lower:lp.lower,upper:lp.upper});
  if(!best||lp.upper<best.upper){best=lp;bestMask=[...masks]}
 }
 return {universe:univ.length,candidates:maskList.length,best,bestMask,trials:all}
}
let ds={"records":[{"type":"exhaustive","T":[-4,-3,-2,-1,0,1,2,3],"Y":[88,119,50,-899,866,1117,-100,-555],"K":1,"maxW":2,"evals":58225,"base":{"num":14,"den":8,"ratio":1.75,"s":1,"threshold":7,"witnessComplement":127,"count":128,"pairs":18,"agg":77,"tau":[8,5,4,3,2,2,2,1],"mins":[8,7,4,3,2,1,1,1,0]},"best":{"num":15,"den":8,"ratio":1.875,"s":2,"threshold":5,"witnessComplement":111,"count":136,"pairs":19,"agg":86,"tau":[8,6,4,3,3,2,2,1],"mins":[8,7,5,3,2,2,1,1,0]},"bestW":[0,0,0,0,0,0,2,-2],"maxPair":23,"maxPairW":[2,-2,0,0,0,-2,2,0],"maxTau":[8,6,4,3,3,2,2,1]},{"type":"search","n":12,"kind":0,"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-713,114,-165,1121,-133,1369,-1421,1396,128,1399,546,-615],"uniform":[{"K":1,"evals":700,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]},"best":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":522,"pairs":34,"agg":194,"tau":[12,9,6,5,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,4,3,2,2,2,1,1,1,0]},"bestW":[1,-2,1,-1,3,0,1,0,0,0,2,-1],"maxPair":34,"maxPairW":[1,-3,0,0,0,0,0,-2,1,-1,2,-1]},{"K":2,"evals":450,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]},"best":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":670,"pairs":40,"agg":201,"tau":[12,9,7,5,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,4,3,3,2,2,1,1,1,0]},"bestW":[0,-1,2,-7,0,-5,0,0,2,-5,0,-2],"maxPair":40,"maxPairW":[0,-1,2,-7,0,-5,0,0,2,-4,0,-1]}],"weighted":{"K":2,"weights":[6,8,9,7,6,9,6,8,12,6,9,10],"meanNumerator":178,"best":{"num":180,"den":96,"ratio":1.875,"s":3,"threshold":45,"witnessComplement":2807,"count":652,"pairs":40,"agg":1487,"tau":[],"mins":[96,84,51,45,30,24,20,15,12,9,6,6,0]},"base":{"num":168,"den":96,"ratio":1.75,"s":1,"threshold":84,"witnessComplement":3839,"count":464,"pairs":30,"agg":1349,"tau":[],"mins":[96,84,51,35,26,22,17,14,9,8,6,6,0]}},"weightedW":[0,-1,2,-7,0,-5,0,0,2,-4,0,-1]},{"type":"search","n":12,"kind":1,"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-143,-77,-100,-8,54,-18,59,-2,10,-16,11,20],"uniform":[{"K":1,"evals":700,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":182,"tau":[12,8,6,5,4,3,2,2,2,2,2,1],"mins":[12,11,6,5,4,3,2,2,1,1,1,1,0]},"best":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":508,"pairs":31,"agg":194,"tau":[12,9,6,5,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,4,3,2,2,2,1,1,1,0]},"bestW":[1,-1,1,0,1,-1,1,0,2,0,3,-1],"maxPair":34,"maxPairW":[1,-1,0,0,3,-1,1,0,0,-1,3,-1]},{"K":2,"evals":450,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":182,"tau":[12,8,6,5,4,3,2,2,2,2,2,1],"mins":[12,11,6,5,4,3,2,2,1,1,1,1,0]},"best":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":634,"pairs":35,"agg":201,"tau":[12,9,7,5,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,4,3,3,2,2,1,1,1,0]},"bestW":[1,-4,2,-1,0,-1,1,-2,3,-3,1,-3],"maxPair":39,"maxPairW":[1,-1,3,-1,4,0,1,-1,4,-1,5,-1]}],"weighted":{"K":2,"weights":[12,8,8,5,6,3,8,6,7,10,9,14],"meanNumerator":190,"best":{"num":183,"den":96,"ratio":1.90625,"s":2,"threshold":61,"witnessComplement":3039,"count":634,"pairs":35,"agg":1376,"tau":[],"mins":[96,82,61,35,30,23,16,15,9,9,6,3,0]},"base":{"num":164,"den":96,"ratio":1.7083333333333333,"s":1,"threshold":82,"witnessComplement":2047,"count":464,"pairs":30,"agg":1295,"tau":[],"mins":[96,82,53,35,29,20,16,12,9,8,6,3,0]}},"weightedW":[1,-4,2,-1,0,-1,1,-2,3,-3,1,-3]},{"type":"search","n":12,"kind":2,"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-530,11,-264,-361,96,-239,-202,-127,-123,306,175,249],"uniform":[{"K":1,"evals":700,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]},"best":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":532,"pairs":33,"agg":194,"tau":[12,9,6,5,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,4,3,2,2,2,1,1,1,0]},"bestW":[0,-1,0,-4,0,-3,0,-2,0,-2,0,0],"maxPair":36,"maxPairW":[0,-1,0,-1,1,-4,0,-1,0,-1,1,-2]},{"K":2,"evals":450,"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]},"best":{"num":24,"den":12,"ratio":2,"s":3,"threshold":6,"witnessComplement":1527,"count":710,"pairs":35,"agg":198,"tau":[12,9,6,5,4,4,3,2,2,2,2,1],"mins":[12,11,7,6,4,3,2,2,2,1,1,1,0]},"bestW":[3,0,4,0,0,-2,4,-1,7,0,3,0],"maxPair":40,"maxPairW":[2,-2,0,-5,0,-3,2,0,2,-4,2,-1]}],"weighted":{"K":2,"weights":[10,13,10,8,6,4,9,7,8,8,5,8],"meanNumerator":192,"best":{"num":184,"den":96,"ratio":1.9166666666666667,"s":3,"threshold":46,"witnessComplement":3054,"count":710,"pairs":35,"agg":1472,"tau":[],"mins":[96,83,58,46,31,26,20,16,10,8,5,4,0]},"base":{"num":166,"den":96,"ratio":1.7291666666666667,"s":1,"threshold":83,"witnessComplement":4093,"count":464,"pairs":30,"agg":1312,"tau":[],"mins":[96,83,54,37,27,21,16,13,10,7,5,4,0]}},"weightedW":[3,0,4,0,0,-2,4,-1,7,0,3,0]},{"type":"search","n":14,"kind":0,"T":[-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"Y":[1112,-347,-1320,-962,178,400,701,-965,602,708,-122,-844,875,803],"uniform":[{"K":1,"evals":380,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":251,"tau":[14,10,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,2,1,1,1,1,0]},"best":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":858,"pairs":42,"agg":265,"tau":[14,10,8,6,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,4,3,3,2,2,1,1,1,1,0]},"bestW":[0,-1,0,-2,3,0,0,0,0,-3,1,-2,0,0],"maxPair":43,"maxPairW":[0,-2,0,-2,3,-1,0,0,0,-3,1,-2,0,0]},{"K":2,"evals":220,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":251,"tau":[14,10,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,2,1,1,1,1,0]},"best":{"num":27,"den":14,"ratio":1.9285714285714286,"s":2,"threshold":9,"witnessComplement":12271,"count":1210,"pairs":50,"agg":284,"tau":[14,11,8,6,5,4,3,3,3,2,2,2,2,1],"mins":[14,13,9,6,5,4,3,3,2,2,2,1,1,1,0]},"bestW":[2,-1,4,-3,2,-1,3,0,4,-3,4,-1,0,0],"maxPair":51,"maxPairW":[2,-3,2,-3,0,-4,1,0,1,-1,4,-5,0,-2]}],"weighted":{"K":2,"weights":[4,10,4,3,2,7,4,9,12,13,6,3,13,6],"meanNumerator":180,"best":{"num":189,"den":96,"ratio":1.96875,"s":2,"threshold":63,"witnessComplement":15869,"count":1210,"pairs":50,"agg":1553,"tau":[],"mins":[96,83,63,42,33,22,20,14,10,9,6,6,3,2,0]},"base":{"num":166,"den":96,"ratio":1.7291666666666667,"s":1,"threshold":83,"witnessComplement":12287,"count":756,"pairs":36,"agg":1359,"tau":[],"mins":[96,83,53,36,30,22,16,10,10,6,5,4,3,2,0]}},"weightedW":[2,-1,4,-3,2,-1,3,0,4,-3,4,-1,0,0]},{"type":"search","n":14,"kind":1,"T":[-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"Y":[-158,-113,-21,-21,39,-78,26,-63,34,37,87,69,106,145],"uniform":[{"K":1,"evals":380,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":241,"tau":[14,9,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,1,1,1,1,1,0]},"best":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":864,"pairs":42,"agg":251,"tau":[14,10,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,2,1,1,1,1,0]},"bestW":[0,0,0,-3,1,0,0,-4,2,-1,0,-1,2,0],"maxPair":42,"maxPairW":[0,0,0,-3,1,0,0,-4,2,-1,0,-1,2,0]},{"K":2,"evals":220,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":241,"tau":[14,9,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,1,1,1,1,1,0]},"best":{"num":27,"den":14,"ratio":1.9285714285714286,"s":2,"threshold":9,"witnessComplement":12279,"count":1040,"pairs":42,"agg":260,"tau":[14,10,7,6,4,4,3,3,3,2,2,2,2,1],"mins":[14,13,9,6,4,4,3,2,2,2,1,1,1,1,0]},"bestW":[1,-4,1,-2,0,-3,2,-2,3,-3,1,-3,0,-3],"maxPair":46,"maxPairW":[1,-2,3,-1,0,0,0,-2,5,-2,5,0,3,0]}],"weighted":{"K":2,"weights":[6,8,4,4,12,9,10,7,7,5,6,4,5,9],"meanNumerator":192,"best":{"num":186,"den":96,"ratio":1.9375,"s":2,"threshold":62,"witnessComplement":12279,"count":1040,"pairs":42,"agg":1555,"tau":[],"mins":[96,84,62,34,28,22,20,14,11,9,8,5,4,4,0]},"base":{"num":168,"den":96,"ratio":1.75,"s":1,"threshold":84,"witnessComplement":16367,"count":756,"pairs":36,"agg":1445,"tau":[],"mins":[96,84,56,34,25,19,16,14,10,9,6,5,4,4,0]}},"weightedW":[1,-4,1,-2,0,-3,2,-2,3,-3,1,-3,0,-3]},{"type":"search","n":14,"kind":2,"T":[-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"Y":[-95,-81,33,-353,44,-164,66,-36,-47,150,-103,-57,154,282],"uniform":[{"K":1,"evals":380,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":241,"tau":[14,9,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,1,1,1,1,1,0]},"best":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":906,"pairs":41,"agg":257,"tau":[14,10,7,6,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,4,3,2,2,2,1,1,1,1,0]},"bestW":[2,0,1,0,0,0,2,0,5,0,3,0,1,0],"maxPair":43,"maxPairW":[0,-2,1,0,0,0,0,-4,2,0,3,-1,1,0]},{"K":2,"evals":220,"base":{"num":26,"den":14,"ratio":1.8571428571428572,"s":1,"threshold":13,"witnessComplement":8191,"count":756,"pairs":36,"agg":241,"tau":[14,9,7,5,4,4,3,3,2,2,2,2,2,1],"mins":[14,13,8,6,4,3,3,2,2,1,1,1,1,1,0]},"best":{"num":27,"den":14,"ratio":1.9285714285714286,"s":2,"threshold":9,"witnessComplement":14271,"count":1110,"pairs":46,"agg":255,"tau":[14,9,7,6,5,4,3,3,3,2,2,2,2,1],"mins":[14,13,9,6,5,4,3,2,2,1,1,1,1,1,0]},"bestW":[1,-2,1,-2,0,-6,3,0,2,-4,2,-3,1,0],"maxPair":47,"maxPairW":[0,-6,1,-5,0,-1,0,-1,1,-6,0,-2,0,-5]}],"weighted":{"K":2,"weights":[5,6,11,3,2,5,11,6,4,7,5,8,13,10],"meanNumerator":180,"best":{"num":186,"den":96,"ratio":1.9375,"s":2,"threshold":62,"witnessComplement":8063,"count":1110,"pairs":46,"agg":1561,"tau":[],"mins":[96,83,62,38,32,26,21,14,10,9,6,5,4,2,0]},"base":{"num":166,"den":96,"ratio":1.7291666666666667,"s":1,"threshold":83,"witnessComplement":12287,"count":756,"pairs":36,"agg":1476,"tau":[],"mins":[96,83,55,38,30,23,17,13,10,9,6,5,4,2,0]}},"weightedW":[1,-2,1,-2,0,-6,3,0,2,-4,2,-3,1,0]}],"special":{"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-530,11,-264,-361,96,-239,-202,-127,-123,306,175,249],"W":[3,0,4,0,0,-2,4,-1,7,0,3,0],"profile":{"num":24,"den":12,"ratio":2,"s":3,"threshold":6,"witnessComplement":1527,"count":710,"pairs":35,"agg":198,"tau":[12,9,6,5,4,4,3,2,2,2,2,1],"mins":[12,11,7,6,4,3,2,2,2,1,1,1,0]},"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]}},"cofactorChecks":33752},rec=ds.records.find(x=>x.n===12&&x.kind===2),S=prepare(rec.T,rec.Y),a=rec.uniform[1],ex=ds.records[0],E=prepare(ex.T,ex.Y);
let results=[
 {n:12,T:S.T,Y:S.Y,originalW:a.bestW,threshold:a.best.threshold,s:a.best.s,...greedyBank(S,a.bestW,null,a.best.threshold,a.best.s,45)},
 {n:8,T:E.T,Y:E.Y,originalW:ex.bestW,threshold:ex.best.threshold,s:ex.best.s,...greedyBank(E,ex.bestW,null,ex.best.threshold,ex.best.s,25)}
];
let result={results};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
