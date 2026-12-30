
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b)=>{if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>sg(a[0]*b[1]-a[1]*b[0]),min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function weight(w,i){return w[(i%w.length+w.length)%w.length]}
function profile(w,den,K,M){let v=Array(K+1).fill(0),rows=[],checks=0;for(let d=1;d<=M;d++)for(let p=0;p<w.length;p++){let a=w[p],b=weight(w,p+d),D=BigInt(d),r=1,ties=0;for(let h=-M-1;h<=d+M+1;h++){let H=BigInt(h),z=den*D*H*(H-D)+D*(weight(w,p+h)-a)-H*(b-a);if(z<0n)r++;else if(!z)ties++;checks++;}assert(ties===2,'infinite tie');if(r<=K)v[r]++;rows.push({d,p,r})}return {v,rows,checks}}
function table(N,w,den,K,M,L){let {v,rows,checks}=profile(w,den,K,M),breaks=new Map([['0/1',[0n,1n]],[String(N-1)+'/1',[BigInt(N-1),1n]]]),crosses=Array(K+1).fill(0),rankChecks=0,rankWitnessChecks=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<=Math.min(N-1,i+M);j++){
  let x=R(den*BigInt(j*j-i*i)+weight(w,j)-weight(w,i),2n*den*BigInt(j-i)),[a,b]=x,at=-2n*den*BigInt(i)*a+(den*BigInt(i*i)+weight(w,i))*b,d=0,tie=0;
  for(let t=0;t<N;t++){let z=-2n*den*BigInt(t)*a+(den*BigInt(t*t)+weight(w,t))*b-at;if(z<0n)d++;else if(!z)tie++;rankChecks++}
  assert(tie===2,'finite tie');let r=d+1;if(r>K||cmp(x,[0n,1n])<=0||cmp(x,[BigInt(N-1),1n])>=0)continue;crosses[r]++;breaks.set(a+'/'+b,x)
 }
 let keys=[...breaks.values()].sort(cmp),sets=Array.from({length:K+1},()=>new Map),margin=null;
 for(let j=1;j<keys.length;j++){let a=keys[j-1],b=keys[j],X=a[0]*L/a[1]+1n;assert(X*b[1]<b[0]*L,'grid coarse');let scores=Array.from({length:N},(_,i)=>({i,s:-2n*den*BigInt(i)*X+(den*BigInt(i*i)+weight(w,i))*L})).sort((a,b)=>sg(a.s-b.s)||a.i-b.i);
  for(let r=1;r<=K;r++){let gap=scores[r].s-scores[r-1].s;assert(gap>0n,'strict');margin=margin===null?gap:min([margin,gap]);rankWitnessChecks+=N;let J=scores.slice(0,r).map(e=>e.i).sort((a,b)=>a-b),key=J.join(',');if(!sets[r].has(key))sets[r].set(key,{X,J});}
 }
 let counts=sets.map(x=>x.size);for(let r=1;r<=K;r++)assert(counts[r]===crosses[r]+1,'rank count');return {v,rows,profileChecks:checks,counts,crosses,sets,rankChecks,rankWitnessChecks,margin:String(margin)}
}
function test(j,A0,N){let W=8*j+5,k=A0+(W+1)/2,K=k-1,Q=BigInt(10*(W+2)),den=100n*BigInt(W+2)*Q**3n,WA=[0n,BigInt(A0)*den],WB=[1n,Q,BigInt(W)*den+Q**2n,BigInt(W)*den+Q**3n],M=Math.max(K,A0+1,W+2),L=16n*(2n*den*BigInt(M+1))**2n,H=1000n*den*BigInt(N+1)*BigInt(W+3)*L,D=2n*den*H*L,D2=D*D,A=table(N,WA,den,K,M,L),B=table(N,WB,den,K,M,L),coords=[];
 for(let i=0;i<N;i++)coords.push([BigInt(i)*D,H*D+weight(WA,i)*L,0n]);for(let i=0;i<N;i++)coords.push([H*D+weight(WB,i)*L,BigInt(i)*D,D]);
 let prod=0,seen=new Set,physicalChecks=0,minMargin=null,examples=[];
 function threshold(G,J,x,y){let ds=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),inc=max(J.map(i=>ds[i])),out=min(ds.filter((_,i)=>!J.includes(i)));assert(inc<out,'physical rank');let m=out-inc;minMargin=minMargin===null?m:min([minMargin,m]);return inc+out}
 for(let i=1;i<=K;i++){let r=k-i,part=0,Ai=[...A.sets[i].values()],Bj=[...B.sets[r].values()];for(let u of Ai)for(let v of Bj){let J=u.J.concat(v.J.map(x=>x+N)),key=J.join(',');assert(!seen.has(key),'duplicate');seen.add(key);let x=u.X*D/L,y=v.X*D/L,sa=threshold(coords.slice(0,N),u.J,x,y),sb=threshold(coords.slice(N),v.J,x,y),Z=sb+2n*D2-sa,R2=8n*D2*sa+Z*Z;assert(R2>0n,'radius');
  for(let h=0;h<coords.length;h++){let p=coords[h],xy=(p[0]-x)**2n+(p[1]-y)**2n,pow=16n*D2*xy+(4n*D*p[2]-Z)**2n-R2;assert(sg(pow)===(J.includes(h)?-1:1),'physical sphere power');physicalChecks++}
  part++;if(part===1||part===Ai.length*Bj.length)examples.push({J,c:[String(x),String(y),String(Z)],D:String(D),R2:String(R2)});
 }prod+=part;assert(part===Ai.length*Bj.length,'count')}
 let asym=0;for(let i=1;i<=K;i++)asym+=A.v[i]*B.v[k-i];assert(asym>=8*k+4,'higher odd coefficient');
 const compact=o=>{let {sets,...z}=o;return z};return {j,A0,W,k,N,n:2*N,den:String(den),WA:WA.map(String),WB:WB.map(String),H:String(H),D:String(D),L:String(L),A:compact(A),B:compact(B),witnessed:prod,asymNumerator:asym,asymDenominator:32,minMargin:String(minMargin),physicalChecks,examples,P:coords.map(p=>p.map(String))}
}
let out=[[3,20,44],[3,22,48],[4,26,56],[5,34,72]].map(x=>test(...x));

console.log(JSON.stringify(out,null,2));
