// Exact rational check for fixed-shell zonal-harmonic transfers.
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;
const sq=a=>mul(a,a), str=a=>a.map(String).join("/"), Z=R(0), O=R(1);
const fact=n=>{let v=1n;for(let i=2n;i<=BigInt(n);i++)v*=i;return v};
const bin=(n,k)=>k<0||k>n?0n:fact(n)/(fact(k)*fact(n-k));
const cache=new Map();
function exactZ(d,n,t){if(!n)return O;if(cmp(t,O)===0)return O;if(cmp(t,neg(O))===0)return n%2?neg(O):O;
const key=d+","+n+","+str(t);if(cache.has(key))return cache.get(key);const k=BigInt(d-2),p=t[0],q=t[1];let a=1n,b=p*k,den=q*k;
for(let j=1n;j<BigInt(n);j++){const c=(2n*j+k)*p*b-j*q*q*(j+k-1n)*a;a=b;b=c;den*=q*(j+k)}
const out=R(b,den);cache.set(key,out);return out}
function exactD(d,n,t){return mul(R(n*(n+d-2),d-1),exactZ(d+2,n-1,t))}
const proposals={3:[15570,30080],4:[19420,26910],5:[22710,28840],6:[25630,31170],7:[28270,33530],8:[30710,35810],9:[32970,38000]};
function propose(d){return proposals[d]}
function getT(x,n){return sub(O,R(BigInt(x)*BigInt(x),2n*100000000n*BigInt(n)*BigInt(n)))}
function derivCert(d,n,u){const N=n-1,D=d+2,M=19;let term=O,a=[term];for(let j=1;j<=M+2;j++){term=mul(term,mul(neg(u),R((N-j+1)*(N+D+j-3),j*(D+2*j-3))));a.push(term)}
if(cmp(mul(u,R((N-(M+1)+1)*(N+D+(M+1)-3),(M+1)*(D+2*(M+1)-3))),O)>=0)throw Error("tail too large");
a=a.slice(0,M+1);
const b=[];for(let i=0;i<=M;i++){let s=Z;for(let j=0;j<=i;j++)s=add(s,mul(a[j],R(bin(i,j),bin(M,j))));b.push(s)}
let leaf=0,maxDepth=0,minNum=null;
function rec(v,depth){if(v.every(x=>cmp(x,Z)>0)){leaf++;maxDepth=Math.max(maxDepth,depth);for(const x of v)if(!minNum||cmp(x,minNum)<0)minNum=x;return}
if(depth>=16)throw Error("derivative certificate failed");let L=[v[0]],U=[v.at(-1)];while(v.length>1){v=v.slice(1).map((x,i)=>div(add(x,v[i]),R(2)));L.push(v[0]);U.push(v.at(-1))}rec(L,depth+1);rec(U.reverse(),depth+1)}
rec(b,0);return {leaves:leaf,depth:maxDepth,min:str(minNum)}
}
function stereo(d,p,q){const t=R(p,q),u=sq(t),den=add(O,u);return [div(sub(O,u),den),div(mul(R(2),t),den),...Array(d-2).fill(Z)]}
const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),Z)
const out=[];
for(let d=3;d<=9;d++){const [xs,xc]=propose(d);for(const n of [301,701]){
const thr=getT(xs,n),cut=getT(xc,n),u=sub(O,cut);
const level=exactZ(d,n,thr),val=exactZ(d,n,cut),der=exactD(d,n,cut),E=add(sq(val),div(mul(sub(O,sq(cut)),sq(der)),R(n*(n+d-2))));
if(cmp(level,R(46,100))<=0||cmp(level,R(1,2))>=0||cmp(E,R(1,5))>=0||cmp(der,Z)<=0)throw Error("cut failure d="+d+" n="+n+" xs="+xs+" xc="+xc);
const cert=derivCert(d,n,u);
let S=[stereo(d,0,1),stereo(d,1,n),stereo(d,2,n),stereo(d,4,n),stereo(d,-1,n),stereo(d,-2,n),stereo(d,-4,n),stereo(d,1,1),stereo(d,-1,1),stereo(d,3,1),stereo(d,-3,1)];
for(let j=2;j<d;j++)for(const s of [-1,1]){const v=Array(d).fill(Z);v[j]=R(s);S.push(v)}
let yes=0,no=0,ties=0;
for(let i=0;i<S.length;i++){if(cmp(dot(S[i],S[i]),O)!==0)throw Error("not unit");for(let j=0;j<S.length;j++){if(cmp(dot(S[i],S[j]),thr)!==cmp(exactZ(d,n,dot(S[i],S[j])),level))throw Error("table mismatch");const c=cmp(dot(S[i],S[j]),thr);if(c>0)yes++;else if(c<0)no++;else ties++}}
const dim=bin(n+d-1,d-1)-bin(n+d-3,d-1)+1n;
out.push({d,n,xs,xc,threshold:str(thr),cut:str(cut),level: str(level),energy: str(E),derivativeCert:cert,sites:S.length,comparisons:S.length*S.length,yes,no,ties,ambientDim:String(dim)})
}}
const result={banks:out.length,sites:out.reduce((s,x)=>s+x.sites,0),comparisons:out.reduce((s,x)=>s+x.comparisons,0),yes:out.reduce((s,x)=>s+x.yes,0),no:out.reduce((s,x)=>s+x.no,0),ties:out.reduce((s,x)=>s+x.ties,0),data:out};
function besselControl(){
  const t=R(9,4), bounds=[];
  for(let kind=0;kind<=1;kind++){let a=O,lo=Z,hi=Z,s=O;for(let j=1;j<=14;j++){a=mul(a,div(neg(t),R(j*(j+kind))));s=add(s,a);if(j===13)lo=s;if(j===14)hi=s}
    if(kind){lo=mul(R(3,2),lo);hi=mul(R(3,2),hi)}
    bounds.push([lo,hi])}
  const [[j0l,j0h],[j1l,j1h]]=bounds;
  const E=add(sq(j0l),sq(j1h));
  if(cmp(j0l,R(-27,100))<=0||cmp(j0h,R(-25,100))>=0||cmp(j1l,R(33,100))<=0||cmp(j1h,R(35,100))>=0||cmp(E,R(19,100))>=0)throw Error("Bessel bounds");
  const poly=sub(add(sub(O,div(t,R(2))),div(sq(t),R(12))),div(mul(sq(t),t),R(144)));
  if(cmp(poly,R(21,100))<=0)throw Error("Bessel derivative positivity");
  return {J0interval:[str(j0l),str(j0h)],J1interval:[str(j1l),str(j1h)],energyUpper:str(E),cubicMinimum:str(poly)}
}
result.bessel=besselControl();

function floor12(s){const [p,q]=s.split("/").map(BigInt);return String(p*1000000000000n/q)}
for(const b of result.data){b.levelFloor12=floor12(b.level);b.energyFloor12=floor12(b.energy);b.derivativeCert.minFloor12=floor12(b.derivativeCert.min);delete b.level;delete b.energy;delete b.derivativeCert.min}

if(typeof process!=='undefined')console.log(JSON.stringify(result,null,2));
