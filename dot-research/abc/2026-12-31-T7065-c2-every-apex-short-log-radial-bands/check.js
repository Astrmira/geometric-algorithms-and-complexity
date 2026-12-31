// Exact rational-coordinate controls for snapping arbitrary real (here rational)
// apices and mapping dominant-coordinate x-bins to physical Euclidean bins.
// All coordinates have a common denominator Q=1000, squared distances exact.
function assert(x,m){if(!x)throw Error(m)}
const Q=1000n,B=16n;
const abs=a=>a<0n?-a:a;
const sq=x=>x*x;
const norm2=v=>v.reduce((s,x)=>s+x*x,0n);
const sub=(p,q)=>p.map((x,i)=>x-q[i]);
const floorDiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
const nearest=(a,g)=>floorDiv(2n*a+g,2n*g)*g;
function distBin(d2){let lo=Q*Q,i=0;
 while(d2<lo){lo/=B*B;i--;assert(lo>0n&&i>=0,"selected controls radius >=1")}
 while(d2>=lo*B*B){lo*=B*B;i++}return i;}
function xBin(x){return distBin(x*x)}
function chart(v){let j=0;for(let i=1;i<3;i++)if(abs(v[i])>abs(v[j]))j=i;
 let s=v[j]<0n?-1n:1n,other=[0,1,2].filter(i=>i!==j);
 return {j,s,tuple:[s*v[j],v[other[0]],v[other[1]]],other,key:j+":"+String(s)};}
let S=15743;function rnd(n){S=(Math.imul(1664525,S)+1013904223)>>>0;return S%n}
const stats=[];
for(const mesh of [1n,2n,16n,64n,256n,1024n]){
 const g=mesh*Q,l=137n*g;let total=0,ratioChecks=0,gridChecks=0,angularChecks=0,powers=0,hits=0,misses=0,maxBins=0,binGroups=0,coverChecks=0;
 for(let trial=0;trial<12;trial++){
  const a=[0,1,2].map(()=>BigInt(rnd(2001)-1000)*g+BigInt(rnd(Number(g)))-g/2n);
  const ap=a.map(z=>nearest(z,g));
  assert(norm2(sub(a,ap))*40000n < sq(l)*4n,"snap distance < l/100");
  const factor=1n<<BigInt(8+rnd(12)),h=factor*l,stock=[];
  for(let j=0;j<15;j++){
   const nominal=Q*B**BigInt(j);
   for(let t=0;t<15;t++){
    const u=BigInt(rnd(7)-3),x=nominal+u;if(x<=0n)continue;
    const axis=rnd(3),sign=rnd(2)?1n:-1n,v=[0n,0n,0n];v[axis]=sign*x;
    for(let i=0;i<3;i++)if(i!==axis)v[i]=x*BigInt(rnd(2001)-1000)/1000n;
    const p=v.map((z,i)=>z+ap[i]),d2=norm2(sub(p,a));
    if(d2<l*l||d2>h*h)continue;
    stock.push({p,d2})
   }
  }
  // Add exact boundary/nearly boundary stock positions with common dominant axis.
  for(let j=2;j<10;j++)for(const u of [-1n,0n,1n]){
   const x=Q*B**BigInt(j)+u,p=[ap[0]+x,ap[1]+x/2n,ap[2]-x/3n],d2=norm2(sub(p,a));
   if(d2>=l*l&&d2<=h*h)stock.push({p,d2})}
  const G=new Map(),keys=new Map(),orig=new Map();
  for(let z=0;z<stock.length;z++){
   const {p,d2}=stock[z],v=sub(p,ap),dp2=norm2(v),C=chart(v),[x,y,w]=C.tuple,b=xBin(x),ob=distBin(d2);total++;
   assert(dp2*10000n>=d2*9801n&&dp2*10000n<=d2*10201n,"radius distortion");
   assert(x*x*10000n<=d2*10201n&&3n*x*x*10000n>=d2*9801n,"dominant chart radial bound");ratioChecks+=2;
   assert(dp2<=sq(202n*factor*g),"snap stock membership");for(const e of v){assert(abs(e)<=202n*factor*g,"key coordinate");gridChecks++}
   const k=C.key+":"+String(b),set=G.get(k)||new Set();set.add(ob);G.set(k,set);
   const classkey=C.key+":"+String(b%2);let A=keys.get(classkey)||new Map(),L=A.get(b)||[];
   L.push(z);A.set(b,L);keys.set(classkey,A);orig.set(z,ob);
   for(let tt=0;tt<4;tt++){
    const center=a.map((e,i)=>e+BigInt(rnd(2001)-1000)*g*BigInt(1+tt));
    const rr=(tt%2?factor*l:l*BigInt(3+tt)),r2=rr*rr;
    const cc=sub(center,ap),cx=C.s*cc[C.j],cy=cc[C.other[0]],cz=cc[C.other[1]],c0=norm2(cc)-r2;
    const F=r2-norm2(sub(p,center)),Fn=2n*cx*x+2n*cy*y+2n*cz*w-(x*x+y*y+w*w)-c0;
    assert(F===Fn,"exact actual divided score algebra");powers++;if(F>0n)hits++;else misses++;
    assert(abs(y)<=x&&abs(w)<=x&&x>0n,"chart");angularChecks++
   }
  }
  for(const b of G.values()){assert(b.size<=3,"at most 3 original bins");maxBins=Math.max(maxBins,b.size);binGroups++}
  // Choose the top few snapped x bins per class, then transfer their cover.
  const covered=new Set(),origBins=new Set();let totalUncovered=0,used=0;
  for(const A of keys.values()){
   const top=[...A].sort((x,y)=>y[1].length-x[1].length).slice(0,3);used+=top.length;
   for(const [b,L] of top)for(const z of L){covered.add(z);origBins.add(orig.get(z))}
   totalUncovered+=[...A.values()].flat().length-top.reduce((s,x)=>s+x[1].length,0);
  }
  assert(origBins.size<=3*used&&stock.filter((x,i)=>!origBins.has(orig.get(i))).length<=totalUncovered,"cover transfer");coverChecks++;
 }
 stats.push({mesh:String(mesh),total,ratioChecks,gridChecks,angularChecks,powers,hits,misses,maxBins,binGroups,coverChecks});
}
// Exact discrete equal-mass pool bookkeeping with arbitrary residual bin masses.
// This is a count-interface control, not a geometric hard-bank realization.
let poolCases=0,poolLabels=0;
for(const m of [3,5,9,17,31])for(const denom of [2,3,7]){
 const k=2000000,xiNum=1,xiDen=denom,omegaDen=200*m*xiDen;
 const M=Math.ceil(omegaDen),target=Math.floor(k/(100*m*xiDen)),cap=Math.max(1,Math.floor((k-1)/omegaDen));
 const bins=[];let residual=0;
 while(residual<Math.floor(k/(24*xiDen))+1){const w=1+rnd(cap);assert(w*omegaDen<k,"sparse");bins.push(w);residual+=w}
 let off=0,used=0;
 for(let c=0;c<m;c++){let p=0,j0=off;while(p<target){assert(off<bins.length,"pool exists");p+=bins[off++]}assert(off>j0&&p*m*200*xiDen>=k,"density");used+=p;poolCases++}
 assert(used<=residual,"disjoint");poolLabels+=used;
}
const answer={stats,poolCases,poolLabels};
if(typeof module!=="undefined")module.exports=answer;if(typeof console!=="undefined")console.log(JSON.stringify(answer,null,2));
