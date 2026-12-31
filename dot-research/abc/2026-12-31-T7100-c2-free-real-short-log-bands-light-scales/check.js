// Precision-free light-scale and shifted-dyadic stock controls.
//
// Coordinates are exact integers (hence rational). Overall bit spreads grow
// to thousands of bits at fixed small stock size. No floating point geometry.
function assert(ok,m){if(!ok)throw Error(m)}
const abs=a=>a<0n?-a:a, norm2=v=>v.reduce((s,x)=>s+x*x,0n);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const bitlen=x=>abs(x).toString(2).length;
const bin=d2=>{assert(d2>0n,"positive radius");return Math.floor((bitlen(d2)-1)/8)};
function fd(a,b){return a>=0n?a/b:-((-a+b-1n)/b)}
function cell1(x,t,j){const s=1n<<BigInt(j),q=BigInt(t)*(j%2?-1n:1n);return fd(3n*x-q*s,3n*s)}
function key(p,t,j){return p.map((x,i)=>cell1(x,t[i],j).toString()).join(",")}
function nextPowerGt(x){return bitlen(x)}
function floorPow(x){return bitlen(x)-1}
function countAt(P,t,j){const map=new Map(),ks=[];for(const p of P){const k=key(p,t,j);ks.push(k);map.set(k,(map.get(k)||0)+1)}return {map,ks}}
let seed=49085;function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
function make(e,mode){
 const U=1n<<BigInt(e),l=137n*U,R=1n<<36n,h=l*R;
 const a=[11n*U+123n,-93n*U+27n,71n*U-53n],P=[],seen=new Set();
 function add(v){const p=v.map((x,i)=>a[i]+x),k=p.join(",");if(!seen.has(k)){seen.add(k);P.push(p)}}
 // Fixed minimum spacing at most 1; many tiny-stock labels at a distance
 // of order l, and outer labels across a finite-ratio band.
 if(mode==="heavy"){
    for(let m=0;m<100;m++)add([256n*U+BigInt(m-50),BigInt(m*m),BigInt(m%7)])
 }else if(mode==="split"){
    for(let axis=0;axis<3;axis++)for(let s of [-1n,1n])for(let m=0;m<18;m++){
       const p=[BigInt(m),BigInt(m*m),BigInt(m%5)];p[axis]+=s*3n*l;add(p)
    }
 }else{
    for(let m=0;m<48;m++)add([l+BigInt(m),BigInt(m*m),BigInt(m%7)]);
    for(let m=0;m<48;m++)add([-l-BigInt(m),BigInt(m*m),-BigInt(m%7)])
 }
 for(let j=2;j<35;j+=2)for(let m=0;m<3;m++){
   const x=l*(1n<<BigInt(j))+BigInt(m),axis=rnd(3),sign=rnd(2)?1n:-1n,p=[0n,0n,0n];p[axis]=sign*x;
   for(let b=0;b<3;b++)if(b!==axis)p[b]=x*BigInt(rnd(1001)-500)/1000n;add(p)
 }
 // Background stock extremely far in arbitrary directions; Q excludes it.
 for(let m=0;m<19;m++)add([((1n<<BigInt(e+150+m))*BigInt(m%2?1:-1)),BigInt(m),1n<<BigInt(e+90)])
 // A tiny near-apex stock below the band; not dropped from stock masses.
 for(let m=0;m<11;m++)add([BigInt(m+1),BigInt(7*m+2),BigInt(m*m+1)])
 return {P,a,l,h,R}
}
function trial(e,mode){
 const {P,a,l,h,R}=make(e,mode),N=P.length;
 const top=nextPowerGt(6n*h),low=floorPow(l/16n),snap=floorPow(l/100n),s=1n<<BigInt(snap);
 assert((1n<<BigInt(top))>6n*h&&(1n<<BigInt(top))<=12n*h,"top scale");
 assert((1n<<BigInt(low))*32n>l&&(1n<<BigInt(low))*16n<=l,"lower scale");
 assert(s*100n<=l&&s*200n>l,"snap scale");
 const shifts=[];let topChecks=0;
 for(let i=0;i<3;i++){
   const eligible=[-1,0,1].filter(t=>cell1(a[i]-h,t,top)===cell1(a[i]+h,t,top));
   assert(eligible.length>=2,"one-third grid padding");shifts.push(eligible[rnd(eligible.length)]);topChecks+=3;
 }
 const root=key(a,shifts,top),D=P.map(p=>norm2(sub(p,a))),radius=h+1n;
 const hits=D.map((d,i)=>radius*radius>d?i:-1).filter(i=>i>=0);
 const band=hits.filter(i=>D[i]>=l*l&&D[i]<=h*h);
 assert(band.every(i=>key(P[i],shifts,top)===root),"actual band hit in top cube");
 // Compute all nontrivial levels for the selected grid. Integer stock has
 // singleton cells at side <=1; a top above 3 max absolute coordinates is
 // already stable for each chosen coordinate grid, including fixed t=0 roots.
 const mx=P.flat().reduce((m,x)=>abs(x)>m?abs(x):m,0n);
 const jMax=bitlen(mx)+4,light=P.map(()=>[]),levels=new Map();let nests=0,edgeChecks=0;
 let prev=countAt(P,shifts,0);levels.set(0,prev);
 for(let j=1;j<=jMax;j++){
   const A=countAt(P,shifts,j);if(j>=low&&j<=top)levels.set(j,A);
   const parents=new Map();
   for(let i=0;i<N;i++){
      const ch=prev.ks[i],pa=A.ks[i];assert(!parents.has(ch)||parents.get(ch)===pa,"nested shifted grid");parents.set(ch,pa);nests++;
      const u=prev.map.get(ch),v=A.map.get(pa);assert(u<=v,"monotone stock mass");
      if(2*u<=v)light[i].push(j-1);edgeChecks++;
   }
   prev=A;
 }
 for(const L of light)assert(2n**BigInt(L.length)<=BigInt(N),"light edges halve along arbitrary scale path");
 const maxLight=Math.max(...light.map(x=>x.length));
 // Explicit heavy-child descent on stock, not just band hits.
 let active=P.map((p,i)=>i).filter(i=>levels.get(top).ks[i]===root),desc=0,stopped=false;
 for(let j=top-1;j>=low;j--){
   const child=new Map();for(const i of active){const k=levels.get(j).ks[i],A=child.get(k)||[];A.push(i);child.set(k,A)}
   const H=[...child.values()].filter(A=>2*A.length>active.length);assert(H.length<=1,"unique heavy");
   if(!H.length){stopped=true;active=[];break} active=H[0];desc++
 }
 const bottom=new Set(active),coveredBins=new Set();
 for(const i of band)if(bottom.has(i))coveredBins.add(bin(D[i]));
 assert(coveredBins.size<=2,"tiny bottom covers at most two bins");
 const survivors=band.filter(i=>!coveredBins.has(bin(D[i])));
 let accessibility=0,libraryChecks=0,maxAccessible=0,chartChecks=0;
 const ap=a.map(x=>fd(2n*x+s,2n*s)*s);assert(norm2(sub(a,ap))*10000n<l*l,"snap");
 for(const i of survivors){
   assert(light[i].some(j=>j>=low&&j<top),"each survivor sees light edge in band scales");
   assert(light[i].some(j=>j>snap&&(1n<<BigInt(j-snap))<=1200n*R),"snap is accessible");accessibility++;
   const L=new Set();for(const j of light[i])for(let z=1;(1n<<BigInt(z))<=1200n*R;z++)L.add(j-z);
   assert(L.has(snap),"finite accessible level list");maxAccessible=Math.max(maxAccessible,L.size);
   const v=sub(P[i],ap),d=norm2(v);assert(d>=(99n*s)**2n&&d<=(202n*R*s)**2n,"lower and upper annular stock cutoff");libraryChecks++;
   const x=v.reduce((m,z)=>abs(z)>m?abs(z):m,0n);assert(x>50n*s&&x<=202n*R*s,"bounded occupied x-bin range");chartChecks++;
 }
 const countRange=bin((202n*R*s)**2n)-bin((50n*s)**2n)+1;
 assert(countRange<=2+Math.ceil(Math.log2(Number(R))/4)+2,"logarithmic bin span");
 return {e,mode,N,bandHits:band.length,actualHits:hits.length,levels:jMax+1,nests,edgeChecks,maxLight,desc,stopped,bottomMass:bottom.size,bottomBins:coveredBins.size,survivors:survivors.length,accessibility,libraryChecks,chartChecks,maxAccessible,snapBinSpan:countRange,topChecks}
}
const answer={banks:[trial(64,"heavy"),trial(256,"split"),trial(1024,"heavy"),trial(2048,"split"),trial(3072,"paired")]};
if(typeof module!=="undefined")module.exports=answer;if(typeof console!=="undefined")console.log(JSON.stringify(answer,null,2));
