// Exact alternating weighted score crossings -> actual fixed parallel-plane k-ball trace products.
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>sg(a[0]*b[1]-a[1]*b[0]),min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function profile(W,K){
 let M=Math.max(W,K),v2=Array(K+1).fill(0),rows=[];
 for(let d=1;d<=M;d++)for(let p=0;p<2;p++){
  let q=(p+d)%2,delta=q-p,dep=0,B=4*(W+K+1),tied=0;
  for(let h=-B;h<=B;h++){
   let hp=((h+p)%2+2)%2,S=d*h*h-h*d*d+W*(d*(hp-p)-h*delta);if(S===0)tied++;else if(S<0)dep++;
  }
  assert(tied===2,'infinite crossing triple tie');let r=dep+1;if(d>W)assert(r===d,'gap large rank');else assert(r<=W,'small gap crosses high rank');
  if(r<=K)v2[r]++;rows.push({d,p,r})
 }
 if(K>=W)assert(v2.slice(1,W+1).reduce((x,y)=>x+y,0)===2*W,'cumulative levels');
 if(W>=4&&K>=W)assert(v2[W]>=4,'missing spike');
 return {v2,rows}
}
function table(N,W,K,L){
 let {v2,rows}=profile(W,K),M=Math.max(W,K),breaks=new Map([['0/1',[0n,1n]],[String(N-1)+'/1',[BigInt(N-1),1n]]]),crosses=Array(K+1).fill(0),rankChecks=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<=Math.min(N-1,i+M);j++){
   let x=R(BigInt(j*j-i*i+W*(j%2-i%2)),BigInt(2*(j-i))),[a,b]=x,at=-2n*BigInt(i)*a+BigInt(i*i+W*(i%2))*b,d=0,tie=0;
   for(let t=0;t<N;t++){let z=-2n*BigInt(t)*a+BigInt(t*t+W*(t%2))*b-at;if(z<0n)d++;else if(!z)tie++;rankChecks++}
   assert(tie===2,'finite triple tie');let r=d+1;
   if(r>K||cmp(x,[0n,1n])<=0||cmp(x,[BigInt(N-1),1n])>=0)continue;
   crosses[r]++;breaks.set(a+'/'+b,x);
 }
 let keys=[...breaks.values()].sort(cmp),sets=Array.from({length:K+1},()=>new Map),margin=null,rankWitnessChecks=0;
 for(let j=1;j<keys.length;j++){
  let a=keys[j-1],b=keys[j],X=a[0]*L/a[1]+1n;assert(X*b[1]<b[0]*L,'grid too coarse');
  let scores=Array.from({length:N},(_,i)=>({i,s:-2n*BigInt(i)*X+BigInt(i*i+W*(i%2))*L})).sort((a,b)=>sg(a.s-b.s)||a.i-b.i);
  for(let r=1;r<=K;r++){
   let gap=scores[r].s-scores[r-1].s;assert(gap>0n,'top-r tie at witness');margin=margin===null?gap:min([margin,gap]);rankWitnessChecks+=N;
   let J=scores.slice(0,r).map(x=>x.i).sort((a,b)=>a-b),key=J.join(',');if(!sets[r].has(key))sets[r].set(key,{X,J});
  }
 }
 let counts=sets.map(x=>x.size);
 for(let r=1;r<=K;r++)assert(counts[r]===crosses[r]+1,'rank count vs crossing identity');
 let boundary=8*(W+K+1)+M+3;for(let r=1;r<=K;r++)assert(2*counts[r]>=v2[r]*(N-boundary),'finite crossing lower bound');
 return {v2,rows,crosses,counts,sets,rankChecks,rankWitnessChecks,margin:String(margin),gridIntervals:keys.length-1}
}

function joint(N){
 let K=4,W=2,M=4,L=BigInt(16*(M+1)**2),H=1000n*BigInt(N+1)*3n*L,D=2n*H*L,D2=D*D,A=table(N,W,K,L),B=table(N,W,K,L),coords=[];
 for(let i=0;i<N;i++)coords.push([BigInt(i)*D,H*D+BigInt(W*(i%2))*L,0n]);for(let i=0;i<N;i++)coords.push([H*D+BigInt(W*(i%2))*L,BigInt(i)*D,D]);
 let counts=[],seen=new Set,physicalChecks=0,minMargin=null,examples=[];
 function threshold(G,J,x,y){let ds=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),inc=max(J.map(i=>ds[i])),out=min(ds.filter((_,i)=>!J.includes(i)));assert(inc<out,'physical rank fail');let m=out-inc;minMargin=minMargin===null?m:min([minMargin,m]);return inc+out}
 for(let k=3;k<=5;k++){
  let prod=0;
  for(let i=1;i<k;i++){
   let j=k-i,part=0,Ai=[...A.sets[i].values()],Bj=[...B.sets[j].values()];
   for(let u of Ai)for(let v of Bj){
    let J=u.J.concat(v.J.map(x=>x+N)),key=J.join(',');assert(!seen.has(key),'duplicate trace');seen.add(key);
    let x=u.X*D/L,y=v.X*D/L,sa=threshold(coords.slice(0,N),u.J,x,y),sb=threshold(coords.slice(N),v.J,x,y),Z=sb+2n*D2-sa,R2=8n*D2*sa+Z*Z;assert(R2>0n,'radius');
    for(let h=0;h<coords.length;h++){let p=coords[h],xy=(p[0]-x)**2n+(p[1]-y)**2n,zp=4n*D*p[2],pow=16n*D2*xy+(zp-Z)**2n-R2;
     assert(sg(pow)===(J.includes(h)?-1:1),'literal spherical sign');physicalChecks++
    }part++;if(part===1||part===Ai.length*Bj.length)examples.push({k,J,c:[String(x),String(y),String(Z)],D:String(D),R2:String(R2)});
   }prod+=part;assert(part===Ai.length*Bj.length,'tensor product count')
  }
  counts.push(prod);
 }
 let v=A.v2.slice(1);assert(JSON.stringify(v)==='[1,3,2,2]','wrong rank profile');let asym=[3,4,5].map(k=>v.slice(0,k-1).reduce((s,x,i)=>s+x*v[k-2-i],0));assert(JSON.stringify(asym)==='[6,13,16]','wrong convolution');
 return {N,n:2*N,L:String(L),H:String(H),D:String(D),rankCounts:A.counts,counts,asymNumerators:asym,asymDenominator:16,mixed4Times2:2*counts[1]+counts[0],mixed5Times4:4*counts[2]+2*counts[1]+counts[0],physicalChecks,rankChecks:A.rankChecks+B.rankChecks,rankWitnessChecks:A.rankWitnessChecks+B.rankWitnessChecks,minPhysicalMargin:String(minMargin),examples,P:coords.map(p=>p.map(String))}
}
let out=[8,16,32,64].map(joint);

console.log(JSON.stringify(out,null,2));
