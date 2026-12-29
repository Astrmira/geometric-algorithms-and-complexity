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

function adjugate(A){let n=A.length;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>((i+j)%2?-1n:1n)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,l)=>l!==i)))))}
function gcdR(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcdR(a,b);return [a/g,b/g]}
const Z=Q(0),one=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),ab=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sum=a=>a.reduce(add,Z),sq=a=>mul(a,a),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),pow2=e=>e>=0?Q(2n**BigInt(e)):Q(1,2n**BigInt(-e)),fmt=a=>String(a[0])+'/'+String(a[1]);
let checks={activeCandidates:0,optimizedTraceMasks:0,actualScore:0,actualMargin:0,actualNorm:0,optimizedNet:0,mixture:0,chainPhysical:0,chainLoads:0,parity:0};
function physical(T,Y,W,q,s=pow2(-32)){
 let [a,b,c,d,e]=q,s2=sq(s),s3=mul(s,s2),s4=sq(s2),s5=mul(s,s4),t=mul(s2,T),y=mul(s4,Y),z=mul(s5,W),L=sum([sq(t),sq(y),sq(z)]),den=add(one,L),normal=[div(mul(s3,b),Q(2)),div(mul(s,d),Q(2)),div(e,Q(2)),div(sub(mul(s5,a),mul(s,c)),Q(2))],offset=div(add(mul(s5,a),mul(s,c)),Q(2)),x=[div(mul(Q(2),t),den),div(mul(Q(2),y),den),div(mul(Q(2),z),den),div(sub(one,L),den)],score=add(offset,dot(normal,x)),table=dot(q,[one,T,sq(T),Y,W]);
 ck(cmp(sum(normal.map(sq)),one)<=0n,'unit physical norm');checks.actualNorm++;
 ck((score[0]<0n)===(table[0]<0n)&&score[0]!==0n,'actual sphere strict sign');checks.actualScore++;
 ck(cmp(ab(score),div(s5,Q(4)))>=0n,'actual separated margin');checks.actualMargin++;return score
}
function optimizeVerify(rec){
 let S=prepare(rec.T,rec.Y),n=S.n,N=rec.best.primalNumerators.map(BigInt),D0=BigInt(rec.best.primalDenominator),wit=new Map(),target=new Set(rec.bestMask);
 for(let I of subsets(n,4)){let A=I.map(i=>S.BI[i]),D=det(A),adj=adjugate(A);if(D<0n){D=-D;adj=adj.map(r=>r.map(x=>-x))}
  let den=D*D0;
  for(let e of [-1,1])for(let bits=0;bits<16;bits++){
   checks.activeCandidates++;let rhs=I.map((i,j)=>(bits>>j&1?-D0:D0)-BigInt(e)*N[i]),q=adj.map(r=>r.reduce((x,v,j)=>x+v*rhs[j],0n)),vals=S.BI.map((r,i)=>r.reduce((x,v,j)=>x+v*q[j],BigInt(e)*N[i]*D));
   for(let j=0;j<4;j++)ck(vals[I[j]]===(bits>>j&1?-den:den),'active eq');
   if(vals.some(v=>v>-den&&v<den))continue;let mask=0;for(let i=0;i<n;i++)if(vals[i]<=-den)mask|=1<<i;if(!wit.has(mask))wit.set(mask,{q:q.map(v=>Q(v,den)).concat([Q(e)]),vals,den});
  }
 }
 let st=new Int8Array(S.C.length);for(let i=0;i<st.length;i++){let r=S.C[i],v=r.S.reduce((a,k,j)=>a+BigInt(r.cc[j])*N[k],0n),m=2n*BigInt(r.m)*D0;st[i]=v>=m?1:v<=-m?-1:0}
 for(let h=0;h<1<<n;h++){let L=S.lists[h],ok=true;if(L.length){let v=L[0],sg=st[abs(v)-1]*(v>0?1:-1);ok=!!sg&&L.every(k=>st[abs(k)-1]*(k>0?1:-1)===sg)}ck(ok===wit.has(h),'optimized exact all trace masks');checks.optimizedTraceMasks++}
 for(let h of target){ck(wit.has(h),'optimized target witness');let {q}=wit.get(h);for(let i=0;i<n;i++)physical(Q(rec.T[i]),Q(rec.Y[i]),Q(N[i],D0),q)}
 for(let I of subsets(n,rec.s)){let mask=I.reduce((m,i)=>m|(1<<i),0);ck([...target].some(h=>!(h&mask)),'every smaller selection missed by actual target');checks.optimizedNet++}
 return {n,threshold:rec.threshold,extent:rec.s+1,target:target.size,recoveredAll:wit.size,meanUpper:rec.best.upper,meanLower:rec.best.lower,ratio:rec.best.newProfile.ratio}
}
let bank={"results":[{"n":12,"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-530,11,-264,-361,96,-239,-202,-127,-123,306,175,249],"originalW":[3,0,4,0,0,-2,4,-1,7,0,3,0],"threshold":6,"s":3,"universe":220,"candidates":361,"best":{"label":"critical cover","threshold":6,"onlyPairs":false,"targetTraces":31,"circuits":201,"initialMean":2,"lpValue":0.89669973778523,"lower":0.8966996182,"upper":0.8966998041441229,"primalNumerators":["0","0","280335326760000000","0","0","-508417559352000000","0","-421594882776000000","51717557160000000","0","0","0"],"primalDenominator":"117287982018000000","dualNonzero":4,"exactDualLower":["896699618200","1000000000000"],"exactPrimalUpper":["1262065326048000000","1407455784216000000"],"initialProfile":{"num":24,"den":12,"ratio":2,"s":3,"threshold":6,"witnessComplement":1527,"count":710,"pairs":35,"agg":198,"tau":[12,9,6,5,4,4,3,2,2,2,2,1],"mins":[12,11,7,6,4,3,2,2,2,1,1,1,0]},"newProfile":{"num":24,"den":12,"ratio":2,"s":3,"threshold":6,"witnessComplement":1527,"count":620,"pairs":34,"agg":189,"tau":[12,8,6,5,4,4,3,2,2,2,2,1],"mins":[12,11,7,6,4,3,2,2,1,1,1,1,0]}},"bestMask":[1000,543,2016,190,2529,3591,3335,237,335,2505,3603,126,2409,1714,3908,429,3984,350,3552,3746,2079,125,3858,2349,187,1874,3745,246,2583,3792,2000],"trials":[{"trial":0,"queries":29,"circuits":324,"lower":1.535632378508,"upper":1.5356333095449088},{"trial":1,"queries":28,"circuits":207,"lower":1.0352893680844832,"upper":1.0352900377364962},{"trial":2,"queries":31,"circuits":201,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":3,"queries":28,"circuits":221,"lower":1.0187900894772148,"upper":1.0187906042584558},{"trial":4,"queries":30,"circuits":231,"lower":0.99740706316,"upper":0.997407796675766},{"trial":5,"queries":28,"circuits":287,"lower":1.26076217224,"upper":1.2607631659602112},{"trial":6,"queries":30,"circuits":254,"lower":1.289590213344,"upper":1.2895915514857463},{"trial":7,"queries":26,"circuits":237,"lower":1.2301266022291124,"upper":1.2301275361672348},{"trial":8,"queries":27,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":9,"queries":27,"circuits":230,"lower":1.54175547542,"upper":1.5417560689523027},{"trial":10,"queries":26,"circuits":309,"lower":1.547287688728994,"upper":1.5472883722214177},{"trial":11,"queries":27,"circuits":201,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":12,"queries":30,"circuits":207,"lower":1.0352893680844832,"upper":1.0352900377364962},{"trial":13,"queries":32,"circuits":226,"lower":1.0187900894772148,"upper":1.0187906042584558},{"trial":14,"queries":28,"circuits":241,"lower":1.2301266022291124,"upper":1.2301275361672348},{"trial":15,"queries":27,"circuits":304,"lower":1.5341073504253648,"upper":1.5341081656310127},{"trial":16,"queries":28,"circuits":211,"lower":1.047417766692,"upper":1.0474183041041514},{"trial":17,"queries":30,"circuits":241,"lower":1.2301266022291124,"upper":1.2301275361672348},{"trial":18,"queries":28,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":19,"queries":30,"circuits":201,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":20,"queries":26,"circuits":324,"lower":1.5341073504253648,"upper":1.5341081656310127},{"trial":21,"queries":30,"circuits":201,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":22,"queries":30,"circuits":207,"lower":1.0352893680844832,"upper":1.0352900377364962},{"trial":23,"queries":30,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":24,"queries":27,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":25,"queries":26,"circuits":296,"lower":1.291208732016496,"upper":1.291209560031625},{"trial":26,"queries":29,"circuits":291,"lower":1.545658314975009,"upper":1.545658880337144},{"trial":27,"queries":29,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":28,"queries":30,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":29,"queries":26,"circuits":237,"lower":1.2301266022291124,"upper":1.2301275361672348},{"trial":30,"queries":30,"circuits":270,"lower":1.4158219031056563,"upper":1.4158226262167457},{"trial":31,"queries":28,"circuits":201,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":32,"queries":29,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":33,"queries":30,"circuits":230,"lower":1.54175547542,"upper":1.5417560689523027},{"trial":34,"queries":30,"circuits":206,"lower":0.8966996182,"upper":0.8966998041441229},{"trial":35,"queries":28,"circuits":301,"lower":1.5469988786471833,"upper":1.5469996357624625},{"trial":36,"queries":27,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":37,"queries":31,"circuits":212,"lower":1.0352893680844832,"upper":1.0352900377364962},{"trial":38,"queries":28,"circuits":237,"lower":1.2301266022291124,"upper":1.2301275361672348},{"trial":39,"queries":28,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":40,"queries":25,"circuits":309,"lower":1.585610823396,"upper":1.5856113393970934},{"trial":41,"queries":27,"circuits":211,"lower":1.047417766692,"upper":1.0474183041041514},{"trial":42,"queries":32,"circuits":216,"lower":1.076445458524,"upper":1.0764458804766919},{"trial":43,"queries":27,"circuits":227,"lower":0.99740706316,"upper":0.997407796675766},{"trial":44,"queries":29,"circuits":207,"lower":1.0352893680844832,"upper":1.0352900377364962}]},{"n":8,"T":[-4,-3,-2,-1,0,1,2,3],"Y":[88,119,50,-899,866,1117,-100,-555],"originalW":[0,0,0,0,0,0,2,-2],"threshold":5,"s":2,"universe":28,"candidates":45,"best":{"label":"critical cover","threshold":5,"onlyPairs":false,"targetTraces":13,"circuits":8,"initialMean":0.5,"lpValue":0.36236090953072037,"lower":0.3623608072,"upper":0.36236090953072086,"primalNumerators":["0","0","0","0","0","0","347402618080000000","0"],"primalDenominator":"119839988580000000","dualNonzero":1,"exactDualLower":["362360807200","1000000000000"],"exactPrimalUpper":["347402618080000000","958719908640000000"],"initialProfile":{"num":15,"den":8,"ratio":1.875,"s":2,"threshold":5,"witnessComplement":111,"count":136,"pairs":19,"agg":86,"tau":[8,6,4,3,3,2,2,1],"mins":[8,7,5,3,2,2,1,1,0]},"newProfile":{"num":15,"den":8,"ratio":1.875,"s":2,"threshold":5,"witnessComplement":111,"count":132,"pairs":18,"agg":80,"tau":[8,5,4,3,3,2,2,1],"mins":[8,7,5,3,2,1,1,1,0]}},"bestMask":[124,31,205,188,115,203,179,241,167,79,151,242,206],"trials":[{"trial":0,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":1,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":2,"queries":15,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":3,"queries":15,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":4,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":5,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":6,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":7,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":8,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":9,"queries":15,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":10,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":11,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":12,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":13,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":14,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":15,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":16,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":17,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":18,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":19,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":20,"queries":14,"circuits":10,"lower":0.3730261044,"upper":0.37302613970916226},{"trial":21,"queries":14,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":22,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":23,"queries":13,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086},{"trial":24,"queries":16,"circuits":8,"lower":0.3623608072,"upper":0.36236090953072086}]}]},optimized=bank.results.map(optimizeVerify);
let chain=[];
for(let H of [4,7,12,25]){
 let groups=[];for(let j=0;j<H;j++){let a=Q(j+1),b=div(one,a),p=div(b,add(a,b)),q=sub(one,p),Y=Q(j+2),Y2=neg(div(mul(p,Y),q)),w=Q(2*j-H+1),G=[{T:neg(a),Y,W:w,p},{T:b,Y:Y2,W:w,p:q}];
  ck(cmp(sum(G.map(v=>mul(v.p,v.T))),Z)===0n&&cmp(sum(G.map(v=>mul(v.p,sq(v.T)))),one)===0n&&cmp(sum(G.map(v=>mul(v.p,v.Y))),Z)===0n,'same base barycenter');checks.mixture+=3;groups.push(G)
 }
 let alpha=Array.from({length:H+1},(_,j)=>Q(Math.min(j,H-j),H)),mean=div(sum(groups.map(G=>sum(G.map(v=>mul(v.p,ab(v.W)))))),Q(H)),lb=mul(Q(2),sum(alpha));ck(cmp(lb,mean)===0n,'signed chain lower exact');
 for(let j=0;j<H;j++){let load=sub(alpha[j],alpha[j+1]);for(let v of groups[j]){ck(cmp(ab(mul(load,v.p)),div(v.p,Q(H)))<=0n,'signed load per label');checks.chainLoads++}}
 for(let k=0;k<H-1;k++){let a=neg(Q(2*k-H+2)),q=[a,Z,Z,Z,one];for(let j=0;j<H;j++)for(let v of groups[j]){let score=physical(v.T,v.Y,v.W,q);ck((score[0]<0n)===(j<=k),'true prefix chain');checks.chainPhysical++}}
 chain.push({H,labels:2*H,meanExact:fmt(mean),dualExact:fmt(lb),physicalQueries:H-1})
}
let special={"T":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],"Y":[-530,11,-264,-361,96,-239,-202,-127,-123,306,175,249],"W":[3,0,4,0,0,-2,4,-1,7,0,3,0],"profile":{"num":24,"den":12,"ratio":2,"s":3,"threshold":6,"witnessComplement":1527,"count":710,"pairs":35,"agg":198,"tau":[12,9,6,5,4,4,3,2,2,2,2,1],"mins":[12,11,7,6,4,3,2,2,2,1,1,1,0]},"base":{"num":22,"den":12,"ratio":1.8333333333333333,"s":1,"threshold":11,"witnessComplement":2047,"count":464,"pairs":30,"agg":180,"tau":[12,8,6,4,4,3,3,2,2,2,2,1],"mins":[12,11,7,5,3,3,2,2,1,1,1,1,0]}},S=prepare(special.T,special.Y),pair=null;
for(let a of S.C){for(let b of S.C)if(!((a.pos|a.neg)&(b.pos|b.neg))){pair=[a,b];break}if(pair)break}
ck(pair!==null,'disjoint parity circuits');
let H=pair[0].pos|pair[1].pos,G=pair[0].pos|pair[1].neg;
for(let h of [H,G]){let W=S.T.map((_,i)=>Q(h>>i&1?-1:1));for(let i=0;i<S.n;i++){let sc=physical(Q(S.T[i]),Q(S.Y[i]),W[i],[Z,Z,Z,Z,one]);ck((sc[0]<0n)===!!(h>>i&1),'individually feasible parity trace');checks.parity++}}
let parity={H,G,circuits:pair.map(c=>({S:c.S,pos:c.pos,neg:c.neg,cc:c.cc})),contradictoryRelativeSigns:[1,-1]};
let result={optimized,chain,parity,checks};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;
