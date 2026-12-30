// Exact alternating weighted score crossings -> actual fixed parallel-plane k-ball trace products.
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>sg(a[0]*b[1]-a[1]*b[0]),min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);

const DEN=100,weight=(w,i)=>w[((i%w.length)+w.length)%w.length],Wmax=w=>Math.ceil((Math.max(...w)-Math.min(...w))/DEN);
function profile(w,K){
 let W=Wmax(w),M=Math.max(W+1,K),v6=Array(K+1).fill(0),rows=[];
 for(let d=1;d<=M;d++)for(let p=0;p<w.length;p++){
  let delta=weight(w,p+d)-weight(w,p),dep=0,tied=0,B=4*(W+K+1);
  for(let h=-B;h<=B;h++){let S=DEN*(d*h*h-h*d*d)+d*(weight(w,p+h)-weight(w,p))-h*delta;if(S===0)tied++;else if(S<0)dep++}
  assert(tied===2,'triple tie');let r=dep+1;if(d>W+1)assert(r===d,'gap large rank');
  if(r<=K)v6[r]+=4/w.length;rows.push({d,p,r})
 }
 if(w.length===4)assert(v6.every((x,i)=>x===(i<=5?[0,1,3,3,5,8][i]:4)),'quaternary profile');
 return {v6,rows}
}
function table(N,w,K,L){
 let W=Wmax(w),{v6,rows}=profile(w,K),M=Math.max(W+1,K),breaks=new Map([['0/1',[0n,1n]],[String(N-1)+'/1',[BigInt(N-1),1n]]]),crosses=Array(K+1).fill(0),rankChecks=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<=Math.min(N-1,i+M);j++){
   let x=R(BigInt(DEN*(j*j-i*i)+weight(w,j)-weight(w,i)),BigInt(2*DEN*(j-i))),[a,b]=x,at=-2n*BigInt(DEN*i)*a+BigInt(DEN*i*i+weight(w,i))*b,d=0,tie=0;
   for(let t=0;t<N;t++){let z=-2n*BigInt(DEN*t)*a+BigInt(DEN*t*t+weight(w,t))*b-at;if(z<0n)d++;else if(!z)tie++;rankChecks++}
   assert(tie===2,'finite triple tie');let r=d+1;
   if(r>K||cmp(x,[0n,1n])<=0||cmp(x,[BigInt(N-1),1n])>=0)continue;
   crosses[r]++;breaks.set(a+'/'+b,x);
 }
 let keys=[...breaks.values()].sort(cmp),sets=Array.from({length:K+1},()=>new Map),margin=null,rankWitnessChecks=0;
 for(let j=1;j<keys.length;j++){
  let a=keys[j-1],b=keys[j],X=a[0]*L/a[1]+1n;assert(X*b[1]<b[0]*L,'grid too coarse');
  let scores=Array.from({length:N},(_,i)=>({i,s:-2n*BigInt(DEN*i)*X+BigInt(DEN*i*i+weight(w,i))*L})).sort((a,b)=>sg(a.s-b.s)||a.i-b.i);
  for(let r=1;r<=K;r++){
   let gap=scores[r].s-scores[r-1].s;assert(gap>0n,'top-r tie');margin=margin===null?gap:min([margin,gap]);rankWitnessChecks+=N;
   let J=scores.slice(0,r).map(x=>x.i).sort((a,b)=>a-b),key=J.join(',');if(!sets[r].has(key))sets[r].set(key,{X,J});
  }
 }
 let counts=sets.map(x=>x.size);for(let r=1;r<=K;r++)assert(counts[r]===crosses[r]+1,'rank count vs crossing identity');
 let boundary=8*(W+K+1)+M+5;for(let r=1;r<=K;r++)assert(4*counts[r]>=v6[r]*(N-boundary),'finite crossing lower bound');
 return {v6,rows,crosses,counts,sets,rankChecks,rankWitnessChecks,margin:String(margin),gridIntervals:keys.length-1}
}
function test(k,N){
 let K=k-1,WA=[0,DEN*(k-5)],WB=[0,503,1007,609],M=Math.max(K,Wmax(WA)+1,Wmax(WB)+1),L=BigInt(16*(2*DEN*(M+1))**2),H=1000n*BigInt(DEN*(N+1))*BigInt(Math.max(Wmax(WA),Wmax(WB))+1)*L,D=2n*BigInt(DEN)*H*L,D2=D*D,A=table(N,WA,K,L),B=table(N,WB,K,L),coords=[];
 for(let i=0;i<N;i++)coords.push([BigInt(i)*D,H*D+BigInt(weight(WA,i))*L,0n]);for(let i=0;i<N;i++)coords.push([H*D+BigInt(weight(WB,i))*L,BigInt(i)*D,D]);
 let prod=0,seen=new Set,physicalChecks=0,minMargin=null,examples=[];
 function threshold(G,J,x,y){let ds=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),inc=max(J.map(i=>ds[i])),out=min(ds.filter((_,i)=>!J.includes(i)));assert(inc<out,'physical rank fail');let m=out-inc;minMargin=minMargin===null?m:min([minMargin,m]);return inc+out}
 for(let i=1;i<=K;i++){
   let j=k-i,part=0,Ai=[...A.sets[i].values()],Bj=[...B.sets[j].values()];
   for(let u of Ai)for(let v of Bj){
     let J=u.J.concat(v.J.map(x=>x+N)),key=J.join(',');assert(!seen.has(key),'duplicate requested k trace');seen.add(key);
     let x=u.X*D/L,y=v.X*D/L,sa=threshold(coords.slice(0,N),u.J,x,y),sb=threshold(coords.slice(N),v.J,x,y),Z=sb+2n*D2-sa,R2=8n*D2*sa+Z*Z;assert(R2>0n,'radius');
     for(let h=0;h<coords.length;h++){let p=coords[h],xy=(p[0]-x)**2n+(p[1]-y)**2n,zp=4n*D*p[2],power=16n*D2*xy+(zp-Z)**2n-R2;
       assert(sg(power)===(J.includes(h)?-1:1),'literal spherical sign');physicalChecks++
     }part++;
     if(part===1||part===Ai.length*Bj.length)examples.push({J,c:[String(x),String(y),String(Z)],D:String(D),R2:String(R2)});
   }prod+=part;assert(part===Ai.length*Bj.length,'tensor product count')
 }
 let asym2=0;for(let i=1;i<=K;i++)asym2+=A.v6[i]*B.v6[k-i];assert(asym2>=16*k,'leading coefficient');
 function compact(t){let {sets,...s}=t;return s}
 return {k,N,n:2*N,WA,WB,L:String(L),H:String(H),D:String(D),A:compact(A),B:compact(B),witnessed:prod,baseline:(k-1)*N*N,asymNumerator:asym2,asymDenominator:64,minMarginNumerator:String(minMargin),physicalChecks,examples,P:coords.map(p=>p.map(String))}
}
const specs=typeof process!=='undefined'&&process.argv[2]?JSON.parse(process.argv[2]):[[9,32],[9,64],[11,32],[11,64],[13,48],[15,48],[17,48]];
console.log(JSON.stringify(specs.map(x=>test(...x)),null,2));
