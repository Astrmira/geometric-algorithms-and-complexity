
const BASE=[[22,-7,-19],[-19,5,2],[-8,-26,31],[21,6,15],[15,-11,-16],[4,-16,5],[36,4,27],[2,7,4],[-9,10,1],[5,7,7],[-35,25,-16],[15,6,12],[7,-14,-4],[23,-9,-35],[8,-5,5]];
function auditLine(P0,Z){
 const req=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},frac=(p,q)=>{if(q<0n){p=-p;q=-q};let d=gcd(p,q);return [p/d,q/d]},cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 function sqrt(x){let lo=0n,hi=1n<<BigInt(Math.ceil(x.toString(2).length/2)+1);while(hi-lo>1n){let m=(lo+hi)>>1n;if(m*m<=x)lo=m;else hi=m}return lo}
 function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){let a=A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));s+=j%2?-a:a}return s}
 const n=P0.length,all=1<<n,P=P0.map(p=>p.map(BigInt)),v=Z.v.map(BigInt),L=Z.lambda.map(BigInt),mask=L.reduce((s,x,i)=>x?s|1<<i:s,0);
 const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out},pc=new Uint8Array(all);for(let i=1;i<all;i++)pc[i]=pc[i>>1]+(i&1);
 const norm=p=>p.reduce((s,x)=>s+x*x,0n),row=(i,t)=>{let p=P[i].map((x,j)=>x+t*L[i]*v[j]);return [1n,...p,norm(p)]};
 const Q4=comb(4),Q5=comb(5),T=comb(3),S=comb(6),coverMap=new Map(T.map(([_,t])=>[t,[]]));for(let i=0;i<S.length;i++)for(let t=S[i][1];t;t=(t-1)&S[i][1])if(pc[t]===3)coverMap.get(t).push(i);
 let A=new Map();for(let [I,m] of Q4){let d=det(I.map(i=>row(i,0n).slice(0,4))),b=0n;for(let h of I)if(L[h])b+=det(I.map(i=>i===h?[0n,...v.map(x=>x*L[i])]:row(i,0n).slice(0,4)));req(det(I.map(i=>row(i,2n).slice(0,4)))===d+2n*b,'affine collinear coefficient');A.set(m,[d,b])}
 let circuits=[],roots=new Map();
 function add(R,k){let key=R.Q?["Q",...R.Q,R.sign].join(":"):"R/"+R.r.join("/");let e=roots.get(key);if(e)e.ids.add(k);else roots.set(key,{...R,ids:new Set([k]),key})}
 function register(a,b,c,k){
  if(!a){if(b)add({r:frac(-c,b)},k);return}
  if(a<0n){a=-a;b=-b;c=-c};let g=gcd(a,gcd(b,c));a/=g;b/=g;c/=g;
  let D=b*b-4n*a*c;if(D<0n)return;let d=sqrt(D);
  if(d*d===D){add({r:frac(-b-d,2n*a)},k);add({r:frac(-b+d,2n*a)},k)}
  else for(let sign of [-1n,1n])add({Q:[a,b,c],D,sign},k);
 }
 for(let [I,m] of Q5){
  let W=I.map((i,j)=>A.get(m^(1<<i)).map(x=>j%2?-x:x)),d0=det(I.map(i=>row(i,0n))),d1=0n,d2=0n;
  if(m&mask){let ep=det(I.map(i=>row(i,1n))),em=det(I.map(i=>row(i,-1n)));req((ep-em)%2n===0n&&(ep+em)%2n===0n,"not quadratic");d1=(ep-em)/2n;d2=(ep+em)/2n-d0}
  // Independently verify the determinant residue interpolation at an additional parameter.
  if(m&mask)req(det(I.map(i=>row(i,2n)))===d0+2n*d1+4n*d2,"wrong squared-norm polynomial");
  let k=circuits.length;circuits.push({I,W,D:[d0,d1,d2]});
  if(m&mask){for(let w of W)register(0n,w[1],w[0],k);register(d2,d1,d0,k)}
 }
 const E=[...roots.values()];let bits=32;
 for(;;bits*=2){
  let H=1n<<BigInt(bits);
  for(let r of E)if(r.r){r.lo=r.r;r.hi=r.r}else{let [a,b]=r.Q,d=sqrt(r.D*H*H),p=-b*H,q=2n*a*H;r.lo=r.sign>0n?[p+d,q]:[p-d-1n,q];r.hi=r.sign>0n?[p+d+1n,q]:[p-d,q]}
  E.sort((x,y)=>cmp(x.lo,y.lo));if(E.every((r,i)=>i===0||cmp(E[i-1].hi,r.lo)<0))break;req(bits<2048,"root isolation failed");
 }
 req(E.length===Z.events&&E.filter(r=>r.r).length===Z.rationalEvents&&E.filter(r=>r.Q).length===Z.irrationalEvents,"root count mismatch");
 function status(C,t){
  let [u,v]=t,W=C.W.map(w=>w[0]*v+w[1]*u),p=0,q=0;
  for(let j=0;j<W.length;j++){if(W[j]>0n)p|=1<<C.I[j];else if(W[j]<0n)q|=1<<C.I[j]}
  if(!p&&!q)return [];
  let r=C.D[0]*v*v+C.D[1]*u*v+C.D[2]*u*u,out=[];
  // Different method from constructor: filter all candidate triples directly.
  // Generic supports are size 5; use fast listing only for the common 2+3 case.
  const put=(a,b)=>{
   let k=pc[a];if(k===3){out.push(a);return}if(k>3||k===0)return;
   if(k===2){let rest=(all-1)^(a|b);for(let m=rest;m;m&=m-1)out.push(a|(m&-m));return}
   for(const [_,t] of T)if((t&a)===a&&!(t&b))out.push(t)
  };
  if(r>=0n)put(p,q);if(r<=0n)put(q,p);return out;
 }
 const tc=new Int32Array(all),cov=new Int16Array(S.length),current=[];cov.fill(20);let safe=0,banks=560;
 function update(t,s){let old=tc[t];tc[t]+=s;req(tc[t]>=0,"negative count");if(!old&&tc[t]){banks--;for(let i of coverMap.get(t)){cov[i]--;if(!cov[i])safe++}}else if(old&&!tc[t]){banks++;for(let i of coverMap.get(t)){if(!cov[i])safe--;cov[i]++}}}
 function mediant(a,b){return frac(a[0]+b[0],a[1]+b[1])}
 let t0=E.length?frac(E.at(-1).hi[0]+2n*E.at(-1).hi[1],E.at(-1).hi[1]):[0n,1n];
 for(let c of circuits){let L=status(c,t0);current.push(L);for(let t of L)update(t,1)}
 let hist={},min=Infinity,minCount=0;
 function record(){hist[safe]=(hist[safe]||0)+1;if(safe<min){min=safe;minCount=0}if(safe===min)minCount++}
 record();for(let i=E.length-1;i>=0;i--){
  let e=E[i],t=i?mediant(E[i-1].hi,e.lo):frac(e.lo[0]-2n*e.lo[1],e.lo[1]);
  for(let j of e.ids){for(let x of current[j])update(x,-1);let L=status(circuits[j],t);current[j]=L;for(let x of L)update(x,1)}
  record();
 }
 req(min===Z.min&&minCount===Z.minIntervals,'independent reverse sweep mismatch');
 const sample=Z.best.t.map(BigInt),forbidden=new Set();for(let c of circuits)for(let m of status(c,sample))forbidden.add(m);
 const traces=T.map(x=>x[1]).filter(t=>!forbidden.has(t)),safe5=S.map(x=>x[1]).filter(m=>!traces.some(t=>(m&t)===t));
 req(traces.length===Z.best.traces&&JSON.stringify(safe5)===JSON.stringify(Z.best.safe5)&&safe5.length===min,"independent best sample mismatch");
 return {kind:Z.kind,idx:Z.idx,axis:Z.axis,rootCount:E.length,minimum:min,minIntervals:minCount,traceCount:traces.length,isolatingBits:bits};
}
function audit(Z){return Z.records.map(R=>auditLine(Z.P,R))}

function auditBase(Z){
 const P=Z.P.map(p=>p.map(BigInt)),n=P.length,req=(b,s)=>{if(!b)throw Error(s)},V=P.map(p=>[1n,...p]),H=P.map(p=>p.reduce((s,x)=>s+x*x,0n));
 function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){let x=A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));s+=j%2?-x:x}return s}
 const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out},T=comb(3).map(x=>x[1]),D=new Map();
 for(let [I,m] of comb(4))D.set(m,det(I.map(i=>V[i])));
 const bad=new Set();let relations=0,coordinates=0,zeroR=0;
 for(let [I,m] of comb(5)){
  let W=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n));
  if(W.every(x=>!x))continue;let p=0,q=0,r=0n;
  for(let j=0;j<5;j++){if(W[j]>0n)p|=1<<I[j];if(W[j]<0n)q|=1<<I[j];r+=W[j]*H[I[j]]}
  req(p&&q,"one-sided");
  for(let k=0;k<4;k++){req(W.reduce((s,x,i)=>s+x*V[I[i]][k],0n)===0n,"relation");coordinates++}
  relations++;if(!r)zeroR++;
  if(r>=0n)for(let t of T)if((t&p)===p&&!(t&q))bad.add(t);
  if(r<=0n)for(let t of T)if((t&q)===q&&!(t&p))bad.add(t);
 }
 const traces=T.filter(t=>!bad.has(t)),safe5=comb(5).map(x=>x[1]).filter(m=>!traces.some(t=>(m&t)===t)),safe6=comb(6).map(x=>x[1]).filter(m=>!traces.some(t=>(m&t)===t));
 req(traces.length===157&&safe5.length===217&&JSON.stringify(safe6)==="[40032]","base actual masks");
 const B=P.slice(0,8).map((p,i)=>p.map((x,j)=>(x+P[i+8][j])/2n)),a=P[0].map((x,j)=>(x-P[8][j])/2n);
 req(P.slice(0,8).every((p,i)=>p.every((x,j)=>x-P[i+8][j]===2n*a[j])),"not translated pair");
 let U=[],L=[];for(let i=0;i<8;i++){if(safe6[0]&(1<<i))U.push(i);if(safe6[0]&(1<<(i+8)))L.push(i)}
 const proj=p=>p.reduce((s,x,j)=>s+x*a[j],0n),u=U.map(i=>proj(B[i])).reduce((x,y)=>x<y?x:y),l=L.map(i=>proj(B[i])).reduce((x,y)=>x>y?x:y);
 req(u<l,"ordered-cut method would suffice");
 return {traces:traces.length,safe5:safe5.length,safe6,relations,coordinates,zeroR,upper:U,lower:L,orderedCutFails:true};
}

function runAudit(Z){return {base:auditBase(Z),lines:audit(Z)}}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(runAudit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));