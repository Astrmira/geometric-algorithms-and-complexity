
function gaps(P0){
const P=P0.map(p=>p.map(BigInt)),n=P.length,all=1<<n,pc=new Uint8Array(all);for(let i=1;i<all;i++)pc[i]=pc[i>>1]+(i&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),sub=(a,b)=>a.map((x,j)=>x-b[j]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],N=P.map(p=>dot(p,p));
function vol(A,B,C,D){return dot(sub(B,A),cross(sub(C,A),sub(D,A)))}
const Q4=comb(4),Q5=comb(5),T=comb(3),D=new Map(),bank=new Map();
for(let [I,m] of Q4){let z=vol(...I.map(i=>P[i]));if(!z)throw Error("requires generic four");D.set(m,z)}
for(let [I,m] of Q5){let w=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n)),r=w.reduce((s,x,j)=>s+x*N[I[j]],0n);
 for(let s of [1n,-1n]){
  let W=w.map(x=>s*x),p=0,q=0,sum=0n;for(let j=0;j<5;j++){if(W[j]>0n){p|=1<<I[j];sum+=W[j]}else q|=1<<I[j]}
  let R=r*s,k=pc[p];if(k>3)continue;
  for(let [_,t] of T)if((t&p)===p&&!(t&q)){let x=bank.get(t);if(!x||R*x.den>x.num*sum)bank.set(t,{num:R,den:sum,I,W})}
 }
}
let traceMask=T.filter(([_,m])=>!bank.has(m)||bank.get(m).num<0n).map(x=>x[1]),safe5=comb(5).map(x=>x[1]).filter(m=>!traceMask.some(t=>(t&m)===t));
// Obtain an exact rational primal minimizer from a maximizing circuit.
function center(t){
 let Z=bank.get(t);if(!Z)throw Error("no intersection circuit");let pos=Z.I.filter((i,j)=>Z.W[j]>0n),neg=Z.I.filter((i,j)=>Z.W[j]<0n),rows=[];
 for(let i of pos)for(let j of neg)rows.push({a:sub(P[i],P[j]).map(x=>2n*Z.den*x),v:Z.den*(N[i]-N[j])-Z.num});
 const det3=(a,b,c)=>dot(a,cross(b,c));
 let A=null,d=null,vals=null;for(let i=0;i<rows.length&&!A;i++)for(let j=i+1;j<rows.length&&!A;j++)for(let k=j+1;k<rows.length;k++){
  let R=[rows[i],rows[j],rows[k]],q=det3(...R.map(x=>x.a));if(q){A=R.map(x=>x.a);d=q;vals=R.map(x=>x.v);break}
 }
 if(!A)throw Error("no rank3 cross equations");
 let c=[0,1,2].map(j=>det3(...A.map((r,i)=>r.map((x,k)=>k===j?vals[i]:x))));
 if(d<0n){d=-d;c=c.map(x=>-x)}
 let s=P.map((p,i)=>d*N[i]-2n*dot(c,p)),maxT=null,minN=null;
 for(let i=0;i<n;i++)if(t&(1<<i)){if(maxT===null||s[i]>maxT)maxT=s[i]}else if(minN===null||s[i]<minN)minN=s[i];
 if((maxT-minN)*Z.den!==Z.num*d)throw Error("dual/primal gap mismatch");
 let r2num=d*(maxT+minN)+2n*dot(c,c),r2den=2n*d*d;
 return {...Z,c,d,maxT,minN,r2num,r2den};
}
return {P,N,bank,safe5,traceMask,center};
}

function exact16(P0){
const P=P0.map(p=>p.map(BigInt)),n=P.length,all=1<<n;
const sq=x=>x.reduce((s,a)=>s+a*a,0n);
const norm=P.map(sq),pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
function vol(A,B,C,D){let x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=C[0]-A[0],y2=C[1]-A[1],z2=C[2]-A[2],x3=D[0]-A[0],y3=D[1]-A[1],z3=D[2]-A[2];return x1*(y2*z3-z2*y3)-y1*(x2*z3-z2*x3)+z1*(x2*y3-y2*x3)}
const D=new Map(),bad=new Uint8Array(all),T=comb(3),F=comb(5);
for(let [I,m] of comb(4))D.set(m,vol(...I.map(i=>P[i])));
let zeros=0,rank=0;
function reject(p,q){let k=pc[p],r=(all-1)^(p|q);if(k===3){bad[p]=1;return}if(k===2)for(let m=r;m;m&=m-1)bad[p|(m&-m)]=1;else if(k===1)for(let m=r;m;m&=m-1)for(let j=m&(m-1);j;j&=j-1)bad[p|(m&-m)|(j&-j)]=1}
for(let [I,m] of F){let p=0,q=0,r=0n;for(let j=0;j<5;j++){let W=D.get(m^(1<<I[j]))*(j%2?-1n:1n);if(W>0)p|=1<<I[j];if(W<0)q|=1<<I[j];r+=W*norm[I[j]]}if(!p&&!q){rank++;continue}if(!p||!q)throw Error("bad circuit");if(r>=0n)reject(p,q);if(r<=0n)reject(q,p);if(r===0n)zeros++}
let traces=T.filter(([_,m])=>!bad[m]).map(x=>x[1]),safe5=[];
for(let [_,m] of F){let s=true;for(let t=m;t;t=(t-1)&m)if(pc[t]===3&&!bad[t]){s=false;break}if(s)safe5.push(m)}
return {score:safe5.length,traces:traces.length,safe5,zeroR:zeros,rankDeficient:rank};
}

function run(){
 const P0=[[22382394,-7377924,-19364486],[-15884220,3951786,3461947],[-11777540,-28400161,31950523],[19627532,2943502,15343619],[15964775,-10474637,-18396715],[4137261,-16593826,2760208],[46394507,4222564,33720648],[1164725,7444034,3703987],[-9560094,10558304,1146558],[5239851,6240606,6894398],[-32875766,27274804,-20417048],[13396406,4668405,10193327],[6034263,-14907272,-1433420],[24668015,-7947626,-35279543],[7831905,-7998876,3142932],[11404810,-14767666,-7001125]],G=gaps(P0),targets=[...new Set(G.safe5.flatMap(m=>{let out=[];for(let t=m;t;t=(t-1)&m)if(t.toString(2).replaceAll("0","").length===3)out.push(t);return out}))].sort((a,b)=>a-b);
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},Q=1000000n;
 let signs={positive:0,negative:0,zero:0,disjoint:560-G.bank.size},primalChecks=0;
 for(let [t,z] of G.bank){G.center(t);primalChecks+=39;signs[z.num>0n?"positive":z.num<0n?"negative":"zero"]++}
 let smallest=null;for(let t of targets){let z=G.bank.get(t);if(!smallest||z.num*smallest.den<smallest.num*z.den)smallest={t,num:z.num,den:z.den}}
 let C=G.center(smallest.t),minimumGap={target:smallest.t,numerator:String(smallest.num),denominator:String(smallest.den),center:C.c.map(String),centerDen:String(C.d),support:C.I,W:C.W.map(String)};
 let hist={},controls=[],count=0,min=Infinity,first=null;
 for(let t of targets){
  let r=G.center(t),P=[],ks=[],mv=0n;
  for(let i=0;i<16;i++){
   let v=G.P[i].map((x,k)=>r.d*x-r.c[k]),N=v.reduce((s,x)=>s+x*x,0n),k=Q,w=Boolean(t&(1<<i));
   if(w&&2n*N>=r.r2num)k=sqrt((Q*Q*r.r2num-1n)/(2n*N));
   if(!w&&2n*N<=r.r2num){if(!N)throw Error("zero outside distance");k=sqrt(Q*Q*r.r2num/(2n*N))+1n}
   let z=2n*k*k*N-Q*Q*r.r2num;if(!z||(z<0n)!==w)throw Error("radial strictness");
   let d=(k-Q)*(k-Q)*N;if(d>mv)mv=d;
   P.push(v.map((x,j)=>Q*r.c[j]+k*x));ks.push(String(k));
  }
  let den=Q*r.d,d=P.flat().reduce((s,x)=>gcd(s,x),0n);if(d>1n)P=P.map(p=>p.map(x=>x/d));
  if(new Set(P.map(p=>p.join(","))).size!==16)throw Error("coincident correction");
  let R=exact16(P);count++;hist[R.score]=(hist[R.score]||0)+1;
  if(R.score<min){min=R.score;first={t,score:R.score,traces:R.traces,ks,delta:[String(r.num),String(r.den)],c:r.c.map(String),d:String(r.d),maxMoveSquared:[String(mv),String(den*den)],physicalP:P.map(p=>p.map(String))}}
  controls.push({t,score:R.score,traces:R.traces});
 }
 return {P:P0,reference:{traces:G.traceMask.length,safe5:G.safe5,signs,primalChecks,minimumGap},corrections:{targets:targets.length,count,min,hist,first,controls}};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
