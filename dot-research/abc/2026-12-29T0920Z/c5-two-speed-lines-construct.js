
const P15=[[22,-7,-19],[-19,5,2],[-8,-26,31],[21,6,15],[15,-11,-16],[4,-16,5],[36,4,27],[2,7,4],[-9,10,1],[5,7,7],[-35,25,-16],[15,6,12],[7,-14,-4],[23,-9,-35],[8,-5,5]];
function censusVelocity(P0,lambda,v0,K=5){
const P=P0.map(p=>p.map(BigInt)),v=v0.map(BigInt),n=P.length,all=1<<n,mask=lambda.reduce((s,x,i)=>x?s|1<<i:s,0),L=lambda.map(BigInt);
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},rat=(a,b=1n)=>{if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0};
const mid=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]);
const isqrt=n=>{if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}};
const pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
const Q4=comb(4),Q5=comb(5),T=comb(3),S=comb(K),covers=new Map(T.map(([_,t])=>[t,[]]));
for(let i=0;i<S.length;i++){let m=S[i][1];for(let t=m;t;t=(t-1)&m)if(pc[t]===3)covers.get(t).push(i)}
function vol(A,B,C,D){let x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=C[0]-A[0],y2=C[1]-A[1],z2=C[2]-A[2],x3=D[0]-A[0],y3=D[1]-A[1],z3=D[2]-A[2];return x1*(y2*z3-z2*y3)-y1*(x2*z3-z2*x3)+z1*(x2*y3-y2*x3)}
const square=a=>a.reduce((s,x)=>s+x*x,0n),N=P.map(square),n1=P.map((p,i)=>2n*L[i]*p.reduce((s,x,j)=>s+x*v[j],0n)),n2=P.map((p,i)=>L[i]*L[i]*square(v)),p1=P.map((p,i)=>p.map((x,j)=>x+L[i]*v[j]));
let D=new Map();for(let [I,m] of Q4){let a=vol(...I.map(i=>P[i])),b=0n;if(m&mask)b=vol(...I.map(i=>p1[i]))-a;D.set(m,[a,b])}
const C=[],rootMap=new Map();
function addRoot(q,j){
 let key=q.ty===0?"R:"+q.r.join("/"):["Q",q.A,q.B,q.C,q.s].join(":");
 let R=rootMap.get(key);if(R)R.ids.add(j);else rootMap.set(key,{...q,key,ids:new Set([j])});
}
function roots(A,B,C,j){
 if(A===0n){if(B!==0n)addRoot({ty:0,r:rat(-C,B)},j);return}
 if(A<0n){A=-A;B=-B;C=-C}let g=gcd(gcd(A,B),C);A/=g;B/=g;C/=g;let delta=B*B-4n*A*C;if(delta<0n)return;
 let s=isqrt(delta);if(s*s===delta){addRoot({ty:0,r:rat(-B+s,2n*A)},j);addRoot({ty:0,r:rat(-B-s,2n*A)},j)}
 else for(let sign of [-1n,1n])addRoot({ty:1,A,B,C,s:sign,delta},j);
}
for(let [I,m] of Q5){
 let a=[],b=[],r0=0n,r1=0n,r2=0n,r3=0n;
 for(let j=0;j<5;j++){let [A,B]=D.get(m^(1<<I[j])),s=j%2?-1n:1n;A*=s;B*=s;a.push(A);b.push(B);r0+=A*N[I[j]];r1+=B*N[I[j]]+A*n1[I[j]];r2+=A*n2[I[j]]+B*n1[I[j]];r3+=B*n2[I[j]]}
 if(r3!==0n)throw Error('block cubic coefficient');let i=C.length;C.push({I,m,a,b,r0,r1,r2});
 if(m&mask){for(let j=0;j<5;j++)roots(0n,b[j],a[j],i);roots(r2,r1,r0,i)}
}
const events=[...rootMap.values()];
function bounds(q,k){if(q.ty===0)return [q.r,q.r];let s=1n<<BigInt(k),z=isqrt(q.delta*s*s),A=-q.B*s,den=2n*q.A*s;return q.s>0n?[[A+z,den],[A+z+1n,den]]:[[A-z-1n,den],[A-z,den]]}
let precision=8;for(;;precision*=2){for(let e of events)[e.lo,e.hi]=bounds(e,precision);events.sort((x,y)=>cmp(x.lo,y.lo));if(events.every((e,i)=>i===0||cmp(events[i-1].hi,e.lo)<0))break;if(precision>4096)throw Error("root isolation");}
const empty=[];
function forbid(p,q){let k=pc[p];if(k>3)return empty;if(k===3)return [p];let L=[],r=(all-1)^(p|q);if(k===2){for(let m=r;m;m&=m-1)L.push(p|(m&-m))}else if(k===1){for(let m=r;m;m&=m-1)for(let j=m&(m-1);j;j&=j-1)L.push(p|(m&-m)|(j&-j))}return L}
function stat(c,t){
 let [x,y]=t,p=0,q=0;
 for(let j=0;j<5;j++){let W=c.a[j]*y+c.b[j]*x;if(W>0n)p|=1<<c.I[j];else if(W<0n)q|=1<<c.I[j]}
 if(!p&&!q)return empty;if(!p||!q)throw Error("one-sided relation");
 let r=c.r0*y*y+c.r1*x*y+c.r2*x*x;
 if(r>0n)return forbid(p,q);if(r<0n)return forbid(q,p);return [...forbid(p,q),...forbid(q,p)];
}
const count=new Int32Array(all),cover=new Int16Array(S.length),prev=[];cover.fill(K*(K-1)*(K-2)/6);let score=0,traces=T.length;
function change(t,d){let old=count[t];count[t]+=d;if(count[t]<0)throw Error("negative");if(old===0&&count[t]>0){traces--;for(let i of covers.get(t)){cover[i]--;if(!cover[i])score++}}if(old>0&&!count[t]){traces++;for(let i of covers.get(t)){if(!cover[i])score--;cover[i]++}}}
let t0=events.length?rat(events[0].lo[0]-events[0].lo[1],events[0].lo[1]):[0n,1n];
for(let c of C){let L=stat(c,t0);prev.push(L);for(let t of L)change(t,1)}
let min=Infinity,hist={},best=null,minIntervals=0;function record(t){
 hist[score]=(hist[score]||0)+1;if(score<min){min=score;minIntervals=0;best={t:t.map(String),traces,safe5:S.filter((_,i)=>!cover[i]).map(x=>x[1])}}if(score===min)minIntervals++;
}
record(t0);for(let i=0;i<events.length;i++){
 let e=events[i],t=i+1<events.length?mid(e.hi,events[i+1].lo):rat(e.hi[0]+e.hi[1],e.hi[1]);
 for(let j of e.ids){for(let m of prev[j])change(m,-1);let L=stat(C[j],t);prev[j]=L;for(let m of L)change(m,1)}record(t);
}
return {P:P0,lambda,v:v0,K,events:events.length,rationalEvents:events.filter(e=>e.ty===0).length,irrationalEvents:events.filter(e=>e.ty===1).length,precision,min,minIntervals,best,hist};
}

function run(){
 const B=[[6016,-466,-2748],[-6402,17356,1974],[-4623,-18702,8140],[12923,4552,4159],[4926,11863,-14644],[1309,10654,1962],[32458,-7501,29211],[3759,3211,2553]],P=[...B.map(p=>[p[0],p[1],p[2]+10000]),...B.map(p=>[p[0],p[1],p[2]-10000])],records=[];
 function save(kind,idx,j,lambda){let v=[0,0,0];v[j]=1;let R=censusVelocity(P,lambda,v,6);records.push({kind,idx,axis:j,lambda,v,events:R.events,rationalEvents:R.rationalEvents,irrationalEvents:R.irrationalEvents,min:R.min,minIntervals:R.minIntervals,best:R.best})}
 for(let i=0;i<8;i++)for(let j=0;j<3;j++)save("one",[i],j,Array.from({length:16},(_,k)=>k%8===i?1:0));
 for(let i=0;i<8;i++)for(let l=i+1;l<8;l++)for(let j=0;j<3;j++)save("two",[i,l],j,Array.from({length:16},(_,k)=>k%8===i||k%8===l?1:0));
 for(let j=0;j<3;j++)save("shift",[],j,Array.from({length:16},(_,k)=>k<8?1:-1));
 return {P,records};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
