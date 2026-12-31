function main(){
let stats={asserts:0,vectors:0,components:0,splitChecks:0,splitNonzero:0,tailCases:0,tailInsertions:0,maxTailParts:0,exactProducts:0,normBounds:0,dotBounds:0,denominatorBounds:0,quotientBounds:0,roundedIntervalBounds:0,rn32Checks:0,exactRN32MidpointChecks:0,zeroCases:0,negativeZeroCanonicalized:0,clampCases:0,forcedF32Scores:0,candidateCutoffs:0,candidateExcludedChecks:0,candidateExactTopKChecks:0,candidateFullRadius:0,realCutoffTieMiss:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,max=(a,b)=>rc(a,b)>=0?a:b,min=(a,b)=>rc(a,b)<=0?a:b,sq=a=>mu(a,a),clamp=x=>max(R(-1),min(R(1),x)),N=x=>Number(x[0])/Number(x[1]);
const view=new DataView(new ArrayBuffer(8)),f32bits=x=>{view.setFloat32(0,x,false);return view.getUint32(0,false)},from32=x=>{view.setUint32(0,x>>>0,false);return view.getFloat32(0,false)};
function f32integer(x){
 let b=f32bits(x),e=(b>>>23)&255,f=BigInt(b&0x7fffff);ass(e!==255,"nonfinite f32 input");if(e)f=(f+(1n<<23n))<<BigInt(e-1);return b>>>31?-f:f
}
function parts64(x){view.setFloat64(0,x,false);let b=view.getBigUint64(0,false),e=Number((b>>52n)&2047n),m=b&((1n<<52n)-1n);ass(e!==2047,"nonfinite f64 control");if(e)m+=1n<<52n;return{m:b>>63n?-m:m,e:e?e-1023-52:-1074}}
function rational64(x){let z=parts64(x);return z.e>=0?R(z.m<<BigInt(z.e)):R(z.m,1n<<BigInt(-z.e))}
function scaled64(x){if(x===0)return 0n;let z=parts64(x),e=z.e+298;if(e>=0)return z.m<<BigInt(e);let d=1n<<BigInt(-e);ass(z.m%d===0n,"split lost stock product quantum");return z.m/d}
function round32(a){
 if(!a[0])return R(0);let n=abs(a[0]),d=a[1],sign=a[0]<0n?-1n:1n,e=0,shift;
 ass(n<=d,"round32 range");
 if((n<<126n)<d)shift=149;else{while((n<<BigInt(-e))<d)e--;shift=23-e}
 let z=n<<BigInt(shift),k=z/d,r=z%d;if(2n*r>d||2n*r===d&&k%2n)k++;
 return R(sign*k,1n<<BigInt(shift))
}
function rat32(x){return R(f32integer(x),1n<<149n)}
function pred32(x){let v=N(x),b=f32bits(v);if(v===0)return rat32(from32(0x80000001));return rat32(from32(v>0?b-1:b+1))}
function split(a,b){let sum=a+b,error=Math.abs(a)>=Math.abs(b)?(a-sum)+b:(b-sum)+a;ass(scaled64(sum)+scaled64(error)===scaled64(a)+scaled64(b),"EFT split nonexact");stats.splitChecks++;if(error!==0)stats.splitNonzero++;return[sum,error]}
function accumulate(P,value){let kept=0;for(let i=0;i<P.length;i++){let [sum,error]=split(value,P[i]);if(error!==0)P[kept++]=error;value=sum}P.length=kept;P.push(value);stats.maxTailParts=Math.max(stats.maxTailParts,P.length)}
function dotModel(a,b){
 let sum=0,residual=0,tail=[],activeTail=false;
 for(let i=0;i<a.length;i++){let [s,error]=split(sum,a[i]*b[i]);sum=s;if(error!==0){let [r,t]=split(residual,error);residual=r;if(t!==0){accumulate(tail,t);stats.tailInsertions++;activeTail=true}}}
 let decomposition=scaled64(sum)+scaled64(residual)+tail.reduce((s,v)=>s+scaled64(v),0n);
 if(!tail.length)return{dot:sum+residual,decomposition,activeTail};
 accumulate(tail,residual);accumulate(tail,sum);ass(tail.reduce((s,v)=>s+scaled64(v),0n)===decomposition,"tail finish decomposition");
 return{dot:tail.reduce((a,b)=>a+b,0),decomposition,activeTail}
}
const unit=R(1,1n<<53n),one=R(1),Q52=1n<<52n,Q53=1n<<53n,cache=new Map;
function constants(n){
 if(cache.has(n))return cache.get(n);
 let v=BigInt(n),S=2n*v+(v+1n)*(v+2n)/2n;ass(S<Q52&&v+2n<Q53,"control dimension outside proof");
 let gn=R(v,Q53-v),gd=R(v+2n,Q53-v-2n),amp=R(Q52,Q52-S),Ed=mu(gd,amp),up=ad(one,unit),down=su(one,unit);
 let Dlo=mu(mu(mu(down,down),down),su(one,gn)),Dhi=mu(mu(mu(up,up),up),ad(one,gn)),rhoLo=dv(down,Dhi),rhoHi=dv(up,Dlo),E64=ad(mu(rhoHi,Ed),max(su(one,rhoLo),su(rhoHi,one)));
 let z={S,gn,Ed,Dlo,Dhi,E64};cache.set(n,z);return z
}
// Compare exact real normalized cosine D/sqrt(A B) to rational r.
function cosCmp(D,AB,r){let u=D<0n?-1:D>0n?1:0,v=r[0]<0n?-1:r[0]>0n?1:0;if(u!==v)return cmp(u,v);if(!u)return 0;let z=cmp(D*D*r[1]*r[1],r[0]*r[0]*AB);return u>0?z:-z}
function bracket(D,AB){let Q=1n<<82n,l=-Q,h=Q;while(l<h){let m=(l+h+1n)>>1n;if(cosCmp(D,AB,R(m,Q))>=0)l=m;else h=m-1n}
 return[R(l,Q),R(l===Q?Q:l+1n,Q)]
}
function evaluate(a,b,name){
 ass(a.length===b.length&&a.length>0,"bad vector dim");let n=a.length,z=constants(n),AI=a.map(f32integer),BI=b.map(f32integer),D=0n,A=0n,B=0n,P=0n,na=0,nb=0;
 for(let i=0;i<n;i++){let x=AI[i],y=BI[i],p=x*y,aa=x*x,bb=y*y;D+=p;A+=aa;B+=bb;P+=abs(p);ass(scaled64(a[i]*b[i])===p&&scaled64(a[i]*a[i])===aa&&scaled64(b[i]*b[i])===bb,"widened exact product");stats.exactProducts+=3;na+=a[i]*a[i];nb+=b[i]*b[i]}
 let v=dotModel(a,b),Dh=scaled64(v.dot),Ah=scaled64(na),Bh=scaled64(nb);stats.vectors++;stats.components+=n;if(v.activeTail)stats.tailCases++;ass(v.decomposition===D,"exact dot decomposition wrong");
 ass(rc(R(abs(Dh-D)),mu(z.Ed,R(P)))<=0,"dot error bound");stats.dotBounds++;
 ass(rc(R(abs(Ah-A)),mu(z.gn,R(A)))<=0&&rc(R(abs(Bh-B)),mu(z.gn,R(B)))<=0,"norm bound");stats.normBounds+=2;
 if(!A||!B){ass((!na||!nb)&&D===0n,"zero norm detection");stats.zeroCases++;return{name,n,D,A,B,score:R(0),scoreBits:0,zero:true,E64:z.E64}}
 let den=Math.sqrt(na)*Math.sqrt(nb),q=v.dot/den,denR=rational64(den),N2=R(A*B,1n<<596n);
 ass(rc(sq(denR),mu(sq(z.Dlo),N2))>=0&&rc(sq(denR),mu(sq(z.Dhi),N2))<=0,"denominator bound");stats.denominatorBounds++;
 let qr=rational64(q),lo=su(qr,z.E64),hi=ad(qr,z.E64);ass(cosCmp(D,A*B,lo)>=0&&cosCmp(D,A*B,hi)<=0,"quotient error");stats.quotientBounds++;
 let cl=Math.min(1,Math.max(-1,q));if(cl!==q)stats.clampCases++;
 let wide=Math.fround(cl),rawBits=f32bits(wide),actual=wide===0?0:wide;if(rawBits===0x80000000)stats.negativeZeroCanonicalized++;
 let score=rat32(actual);ass(rc(score,round32(rational64(cl)))===0,"exact RN32 mismatch");stats.rn32Checks++;
 let [sl,su0]=bracket(D,A*B),L=round32(clamp(su(sl,z.E64))),U=round32(clamp(ad(su0,z.E64)));
 ass(rc(L,score)<=0&&rc(score,U)<=0,"widened f32 interval");stats.roundedIntervalBounds++;if(rc(L,U)===0)stats.forcedF32Scores++;
 return{name,n,D,A,B,score,scoreBits:f32bits(actual),zero:false,sl,su:su0,E64:z.E64}
}
let rng=0x9e3779b9,rand=()=>rng=(Math.imul(rng,1664525)+1013904223)>>>0;
function random32(){let v=rand(),e=rand()%255,m=rand()&0x7fffff;return from32(((v&0x80000000)|(e<<23)|m)>>>0)}
let mx=from32(0x7f7fffff),mn=from32(1),targets=[
 ["positive-zero",[0,0],[1,2]],["negative-zero-cast",[mn,mx],[-mx,0]],["positive-tiny",[mn,mx],[mx,0]],["max-dot",[mx,mx],[mx,mx]],["cancel-max",[mx,mx],[mx,-mx]],
 ["clamp-positive",[1,5],[1,5]],["clamp-negative",[1,5],[-1,-5]],
 ["near-one-a",[1,0],[1,Math.fround(2**-14)]],["near-one-b",[1,0],[1,Math.fround(2**-15)]],["half-extremes",[65504,2**-24,1],[2**-24,-65504,0]],
 ["tail-cancel",[2**100,2**50,1,-(2**100),-(2**50)],[2**100,2**50,1,2**100,2**50]],
 ["tail-tiny-cancel",[2**120,2**20,2**-80, -(2**120), -(2**20)],[2**120,2**20,2**-80,2**120,2**20]]
],samples=[];
function compact(z){return{name:z.name,n:z.n,scoreBits:z.scoreBits,score:N(z.score),E64:N(z.E64),zero:z.zero}}
for(let [name,a,b] of targets)samples.push(compact(evaluate(a.map(Math.fround),b.map(Math.fround),name)));
for(let i=0;i<180;i++){let n=[1,2,3,5,7,8,15,16,31,63][i%10],a=Array.from({length:n},()=>random32()),b=Array.from({length:n},()=>random32());evaluate(a,b,"random-short")}
for(let n of [128,384,768,1536,3072,65536]){
 let a=Array.from({length:n},(_,i)=>i%4===0?mx:i%4===1?mn:i%4===2?Math.fround(2**-80):Math.fround(2**80)),b=a.map((x,i)=>i%6===0?-x:x);
 samples.push(compact(evaluate(a,b,"wide-repeat-"+n)));
 let c=Array.from({length:n},()=>random32()),d=Array.from({length:n},()=>random32());evaluate(c,d,"wide-random-"+n)
}
function realOrder(a,b){let u=a.D<0n?-1:a.D>0n?1:0,v=b.D<0n?-1:b.D>0n?1:0;if(u!==v)return cmp(v,u);if(!u)return a.id-b.id;let z=cmp(a.D*a.D*b.B,b.D*b.D*a.B);return (u>0?-z:z)||a.id-b.id}
function engineOrder(a,b){return -rc(a.score,b.score)||a.id-b.id}
let cutoffBanks=[
 {name:"rounded-tie-ID",q:[1,0],P:[[1,2**-14],[1,2**-15],[0,1],[-1,0],[0,0]]},
 {name:"zero-score-tie",q:[mn,mx],P:[[-mx,0],[0,0],[mx,0],[0,mx],[0,-mx]]},
 {name:"angle-mix",q:[1,1,0],P:[[1,1,0],[1,-1,0],[0,0,0],[2,1,1],[-1,-1,0],[1,1,2**-18],[1,1,2**-20]]},
];
for(let t=0;t<30;t++){let n=4+(t%5),q=Array.from({length:n},()=>random32()),P=Array.from({length:10},()=>Array.from({length:n},()=>random32()));P.push(Array(n).fill(0));cutoffBanks.push({name:"random-cutoff",q,P})}
for(let {name,q,P} of cutoffBanks){
 let Z=P.map((p,id)=>({...evaluate(q.map(Math.fround),p.map(Math.fround),name),id})),real=Z.filter(z=>!z.zero).sort(realOrder),actual=Z.slice().sort(engineOrder),E=constants(q.length).E64;
 for(let k=1;k<=Z.length;k++){
  if(k>real.length){stats.candidateFullRadius++;continue}
  let kth=real[k-1],sL=kth.sl,tau=round32(clamp(su(sL,E))),rr=rc(tau,R(-1))<=0?R(4):mu(R(2),su(ad(one,E),pred32(tau)));
  if(rc(rr,R(4))>=0)stats.candidateFullRadius++;
  let full=rc(rr,R(4))>=0,threshold=su(one,dv(rr,R(2))),C=new Set;
  for(let z of Z){if(z.zero||full||cosCmp(z.D,z.A*z.B,threshold)>=0)C.add(z.id);else{ass(rc(z.score,tau)<0,"outside rounded score tie not strictly excluded");stats.candidateExcludedChecks++}}
  for(let j=0;j<k;j++){ass(C.has(actual[j].id),"rounded top-k candidate lost");stats.candidateExactTopKChecks++}
  stats.candidateCutoffs++
 }
 if(name==="rounded-tie-ID"){ass(real[0].id===1&&actual[0].id===0&&rc(real[0].score,actual[0].score)===0,"real cutoff tie miss absent");stats.realCutoffTieMiss++}
}
for(let [a,b] of [
 [su(R(1),R(1,1n<<25n)),R(1)],
 [su(R(1),R(3,1n<<25n)),su(R(1),R(2,1n<<24n))],
 [R(1,1n<<150n),R(0)],[R(-1,1n<<150n),R(0)],
 [su(R(1,1n<<126n),R(1,1n<<150n)),R(1,1n<<126n)]
]){ass(rc(round32(a),b)===0,"exact midpoint tie-to-even wrong");stats.exactRN32MidpointChecks++}
return{stats,samples,constants:[1,2,384,768,1536,3072,65536,1048576].map(n=>{let z=constants(n);return{n,S:String(z.S),Ed:N(z.Ed),E64:N(z.E64)}})}
}
console.log(JSON.stringify(main(),null,2));