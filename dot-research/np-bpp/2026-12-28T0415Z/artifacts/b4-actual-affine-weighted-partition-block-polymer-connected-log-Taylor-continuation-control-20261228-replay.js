// Fixed tiny analytic rational controls; uses prior verified logical response class, no actual raw stock run.
const result = (()=>{
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a}
function F(a,b=1n){if(b===0n)throw Error("zero denom");if(b<0n){a=-a;b=-b}if(a===0n)return[0n,1n];const g=gcd(a,b);return[a/g,b/g]}
const Z=F(0n),O=F(1n);
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function sc(a,n){return F(a[0]*BigInt(n),a[1])}
function div(a,b){return F(a[0]*b[1],a[1]*b[0])}
function pow(a,n){return F(a[0]**BigInt(n),a[1]**BigInt(n))}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}
function abs(a){return a[0]<0n?neg(a):a}
function dec(a,k=12){let n=a[0],s="";if(n<0n){n=-n;s="-"}let j=n/a[1],r=n%a[1];return s+j+"."+String(r*10n**BigInt(k)/a[1]).padStart(k,"0")}
function logCoeff(p,K){let d=Array(K).fill(Z),l=[Z];for(let n=0;n<K;n++){let z=n+1<p.length?sc(p[n+1],n+1):Z;for(let j=1;j<=n&&j<p.length;j++)z=sub(z,mul(p[j],d[n-j]));d[n]=z;l.push(div(z,F(BigInt(n+1))))}return l}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function binom(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
const q=4,L=10,edges=[[0,1],[1,2],[2,3],[3,0]],scopes=edges.flatMap(([i,j])=>[0,1,2].map(a=>[i,j,a])),m=scopes.length;
const r=F(99n,100n),theta=sub(O,r),localWeight=L+2,states=[1,2,4,7]; // actual master physical indicator tuples
const a=pow(r,2*localWeight),den=a[1],num=a[0],massDen=(3n*den+num)**4n,counts=Array(1<<m).fill(0n),words=[];
for(let mask=0;mask<256;mask++){let S=Array.from({length:4},(_,i)=>states[mask>>(2*i)&3]),n3=S.filter(x=>x===7).length,wt=num**BigInt(n3)*den**BigInt(4-n3),v=0;for(let i=0;i<m;i++){const[x,y,j]=scopes[i];if((S[x]>>j&1)===(S[y]>>j&1))v|=1<<i}counts[v]+=wt;words.push({S,E:localWeight*S.reduce((a,z)=>a+pop(z),0)+pop(v)})}
if(counts.reduce((a,b)=>a+b,0n)!==massDen)throw Error("mass");
const supers=counts.slice();for(let i=0;i<m;i++)for(let j=0;j<(1<<m);j++)if(!(j>>i&1))supers[j]+=supers[j|(1<<i)];
function poly(s,max=m){let K=Array(max+1).fill(0n);for(let T=s;;T=(T-1)&s){const d=pop(T);if(d<=max)K[d]+=supers[T];if(!T)break}return K.map((v,k)=>mul(F(v,massDen),pow(neg(theta),k)))}
const full=(1<<m)-1,P=poly(full),D=logCoeff(P,5),cache=new Map;
function lc(s){if(!cache.has(s))cache.set(s,logCoeff(poly(s,5),5));return cache.get(s)}
const adj=Array(m).fill(0);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(scopes[i].slice(0,2).some(a=>scopes[j].slice(0,2).includes(a))){adj[i]|=1<<j;adj[j]|=1<<i}
function conn(s){if(!s)return false;let z=s&-s,old=0;while(z!==old){old=z;for(let i=0;i<m;i++)if(z>>i&1)z|=adj[i]&s}return z===s}
let mm=[];
for(let t=1;t<=5;t++){let ans=Z,nconn=0;for(let s=1;s<=full;s++)if(pop(s)<=t&&conn(s)){nconn++;let a=Z;for(let v=s;;v=(v-1)&s){const b=lc(v)[t];a=add(a,(pop(s^v)&1)?neg(b):b);if(!v)break}ans=add(ans,a)}if(!eq(ans,D[t]))throw Error("Mobius mismatch");mm.push(nconn)}
// True four-block partition ratio: E values integer and exact rational finite sums.
function part(r,pins=[]){let c=Z,w=Z;for(const o of words)if(pins.every(([i,s])=>o.S[i]===s)){const a=pow(r,o.E);c=add(c,a);w=add(w,sc(a,o.E))}return{Z:c,mean:div(w,c)}}
const whole=part(r),h=F(1n,10000n),r2=mul(r,sub(O,h)),whole2=part(r2),ratio=div(whole2.Z,whole.Z),F0=div(sub(O,ratio),h),Gamma=3*q*localWeight+m,err=mul(h,F(BigInt(Gamma*Gamma),2n));
if(lt(whole.mean,F0)||lt(add(F0,err),whole.mean))throw Error("mean interval");
let pins=[];for(let i=0;i<4;i++){let z=null;for(const s of states){const a=pins.concat([[i,s]]),x=part(r,a),v=part(r2,a),f=div(sub(O,div(v.Z,x.Z)),h);if(!z||lt(f,z.f))z={s,f}}pins.push([i,z.s])}
const fin=words.find(o=>pins.every(([i,s])=>o.S[i]===s)).E;
if(lt(add(whole.mean,sc(err,4)),F(BigInt(fin))))throw Error("conditional expectation bound");
// Independent analytic Taylor continuation on positive 3-circuit P=1+(z/8)^3.
const rho=F(4n),steps=2,hstep=F(1n,2n),thetaStep=div(hstep,rho),T=20,K0=(1<<steps)*T;
let A=Array(K0+1).fill(Z);for(let j=1;3*j<=K0;j++)A[3*j]=mul(F(BigInt(j%2?1:-1),BigInt(j)),pow(F(1n,512n),j));A=A.map((v,k)=>mul(v,pow(rho,k)));
let K=K0;
for(let i=0;i<steps;i++){let next=K/2,B=Array(next+1).fill(Z);for(let k=0;k<=next;k++)for(let j=0;j<=K-k;j++)B[k]=add(B[k],mul(sc(A[k+j],binom(k+j,k)),pow(thetaStep,j)));A=B;K=next}
// Independently interval log(513/512) via arctanh, exact rational remainder bound.
let v=F(1n,1025n),lo=Z,J=8;for(let j=0;j<J;j++)lo=add(lo,mul(F(2n,BigInt(2*j+1)),pow(v,2*j+1)));let rem=div(mul(F(2n,BigInt(2*J+1)),pow(v,2*J+1)),sub(O,pow(v,2))),hi=add(lo,rem);
// Conservative proved continuation bound 2*m*steps * 2^{-3T/4+steps/4}; replace half exponent upward.
const bound=F(12n,1n<<14n);
if(lt(A[0],sub(lo,bound))||lt(add(hi,bound),A[0]))throw Error("Taylor continuation");
return{logicalColorBlocks:q,logicalCrossFactors:m,localL:L,rationalQ:"99/100",connectedSetsByOrder:mm,mobiusChecks:5,fullGibbsMean:dec(whole.mean),ratioLower:dec(F0),ratioErrorBound:dec(err),conditionalFinalEnergy:fin,conditionalPins:pins,taylor:{rho:4,steps,T,K0,approx:dec(A[0],18),independentLogLower:dec(lo,18),upperRemainder:dec(rem,18),provedErrorBound:dec(bound,12)}}
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
