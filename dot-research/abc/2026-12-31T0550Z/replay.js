"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),prod=a=>a.reduce((s,x)=>s*x,1),min=(a,b)=>a.cmp(b)<=0?a:b;
function tuples(sizes,fn){let a=Array(sizes.length).fill(0);function rec(j){if(j===sizes.length){fn([...a]);return}for(let k=0;k<sizes[j];k++){a[j]=k;rec(j+1)}}rec(0)}
function flat(a,dims){let x=0;for(let i=0;i<a.length;i++)x=x*dims[i]+a[i];return x}
function digits(n,b,m){let r=[];for(let k=0;k<m;k++){r.push(n%b);n=Math.floor(n/b)}return r}
function chooseMod(n,k,b){if(k<0||k>n)return 0;let x=Array(k+1).fill(0);x[0]=1;for(let i=1;i<=n;i++)for(let j=Math.min(i,k);j>0;j--)x[j]=(x[j]+x[j-1])%b;return x[k]}
function powMod(a,n,b){let x=1;for(let k=0;k<n;k++)x=x*a%b;return x}
let crtPrefixChecks=0,allPrefixPatterns=0,rankNestingChecks=0,emptyRankBoxChecks=0,fullGridChecks=0;
const digitalBanks=[];
for(let dims of [[5,7,9],[8,4,3],[10,11,13],[2,3,7]]){
 let b=3,K=dims.map(n=>{let k=0;while(b**k<n)k++;return k}),pad=K.map(k=>b**k),M=K.reduce((a,b)=>a+b,0),N=prod(dims),Np=prod(pad);
 let prev=new Set,profiles=[];
 for(let m=0;m<=M;m++){
  let PP=[],Sset=new Set,table=K.map((ki,i)=>range(ki).map(j=>range(m).map(k=>k<j?0:chooseMod(k,j,b)*powMod(i,k-j,b)%b)));
  for(let f=0;f<b**m;f++){
   let cf=digits(f,b,m),R=K.map((ki,i)=>{let r=0;for(let j=0;j<ki;j++)r=r*b+cf.reduce((s,x,k)=>(s+x*table[i][j][k])%b,0);return r});
   PP.push(R);if(R.every((x,i)=>x<dims[i]))Sset.add(flat(R,dims));
  }
  for(let x of prev){A(Sset.has(x),"polynomial rank nets nested");rankNestingChecks++}prev=Sset;
  tuples(K.map(k=>k+1),ls=>{
   if(ls.reduce((s,x)=>s+x,0)>m)return;
   let C=new Set(PP.map(p=>flat(p.map((x,i)=>Math.floor(x/b**(K[i]-ls[i]))),ls.map(j=>b**j))));
   let expect=prod(ls.map(j=>b**j));A(C.size===expect,"all CRT prefix products present");crtPrefixChecks++;allPrefixPatterns+=expect;
  });
  // Three-dimensional summed-volume exact count, then all contiguous rank boxes.
  let pd=dims.map(n=>n+1),S=new Int32Array(prod(pd)),I=(x,y,z)=>flat([x,y,z],pd);
  for(let x=1;x<=dims[0];x++)for(let y=1;y<=dims[1];y++)for(let z=1;z<=dims[2];z++){
   S[I(x,y,z)]=(Sset.has(flat([x-1,y-1,z-1],dims))?1:0)+S[I(x-1,y,z)]+S[I(x,y-1,z)]+S[I(x,y,z-1)]-S[I(x-1,y-1,z)]-S[I(x-1,y,z-1)]-S[I(x,y-1,z-1)]+S[I(x-1,y-1,z-1)];
  }
  let maxEmpty=0;
  for(let x=0;x<dims[0];x++)for(let X=x+1;X<=dims[0];X++)for(let y=0;y<dims[1];y++)for(let Y=y+1;Y<=dims[1];Y++)for(let z=0;z<dims[2];z++)for(let Z=z+1;Z<=dims[2];Z++){
   let c=S[I(X,Y,Z)]-S[I(x,Y,Z)]-S[I(X,y,Z)]-S[I(X,Y,z)]+S[I(x,y,Z)]+S[I(x,Y,z)]+S[I(X,y,z)]-S[I(x,y,z)];
   if(c===0)maxEmpty=Math.max(maxEmpty,(X-x)*(Y-y)*(Z-z));emptyRankBoxChecks++;
  }
  A(maxEmpty*b**m<(2*b)**3*Np,"all sufficiently large rank boxes hit by exact digital net");
  if(m===M){A(Sset.size===N&&maxEmpty===0,"full polynomial rank grid saturated");fullGridChecks++}
  profiles.push({m,marks:Sset.size,maxEmpty});
 }
 digitalBanks.push({dims,pad,profiles});
}
let seed=71237,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let ballCases=0,actualNonemptyBalls=0,incrementalBoxInsideChecks=0,incrementalBoxMassChecks=0,incrementalHitChecks=0,quasiuniformDoublingChecks=0,maxObservedAxisDoubling=0;
for(let group=0;group<24;group++){
 let axes=range(3).map(i=>{let a=-10+rand(7),n=4+rand(8),out=[];for(let j=0;j<n;j++){out.push(q(a));a+=1+rand(5)}return out});
 for(let trial=0;trial<120;trial++){
  let c=range(3).map(()=>q(rand(101)-50,2)),R=q(1+rand(10000),7),cost=axes.map((a,i)=>a.map(x=>x.sub(c[i]).pow(2))),e=cost.map(a=>a.reduce(min)),T=R.sub(sum(e));ballCases++;
  if(T.cmp(0)<=0)continue;actualNonemptyBalls++;
  let outer=cost.map((a,i)=>a.map(x=>x.sub(e[i])).filter(x=>x.cmp(T)<0).length),inner=cost.map((a,i)=>a.map(x=>x.sub(e[i])).filter(x=>x.cmp(T.div(3))<0).length);
  A(inner.every(x=>x>=1),"nearest offsets always give nonempty incremental box");
  let bmass=prod(inner),maxprod=prod(outer),hitN=0,bcount=0;
  tuples(axes.map(a=>a.length),idx=>{
   let u=idx.map((k,i)=>cost[i][k].sub(e[i])),actual=sum(idx.map((k,i)=>cost[i][k])).cmp(R)<0,pred=sum(u).cmp(T)<0;
   A(actual===pred,"actual ball equals incremental sum");incrementalHitChecks++;
   if(actual)hitN++;
   if(u.every(x=>x.cmp(T.div(3))<0)){A(actual,"whole incremental rank box is inside actual ball");bcount++;incrementalBoxInsideChecks++}
  });
  A(bcount===bmass&&hitN<=maxprod,"exact incremental mass product bound");incrementalBoxMassChecks++;
  for(let i=0;i<3;i++){A(outer[i]<=100*inner[i],"bounded-gap empirical doubling control");quasiuniformDoublingChecks++;maxObservedAxisDoubling=Math.max(maxObservedAxisDoubling,outer[i]/inner[i])}
 }
}
// Exact rational logarithm brackets via scaling to [1,2] and the atanh series.
function logSmall(x,K=18){let z=x.sub(1).div(x.add(1)),z2=z.pow(2),p=z,s=q(0);
 for(let k=0;k<K;k++){s=s.add(p.div(2*k+1));p=p.mul(z2)}
 let lo=s.mul(2),tail=p.mul(2).div((2*K+1)).div(q(1).sub(z2));return [lo,lo.add(tail)];
}
const log2=logSmall(q(2));
function logBounds(x){let t=x,e=0;while(t.cmp(2)>0){t=t.div(2);e++}
 let L=logSmall(t);return [L[0].add(log2[0].mul(e)),L[1].add(log2[1].mul(e))]}
function isqrt(n){if(n===0n)return 0n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
let logBoundsChecks=0,divisorBallSigns=0,coordinateStrictChecks=0,rankProductChecks=0,hyperbolicBanks=[];
for(let M of [4,8,16,32,64,128,192]){
 let denom=10000n*B(M)**2n,xs=[],sq=[],maxHeight=0;
 for(let i=1;i<=M;i++){
  let [lo,hi]=logBounds(q(i)),target=lo.mul(q(denom**2n)),X=isqrt(target.a/target.b),xx=q(X,denom),x2=xx.pow(2);
  A(x2.cmp(lo)<=0&&hi.sub(x2).cmp(q(1,50*M))<0,"exact rational sqrt-log coordinate accuracy");logBoundsChecks++;
  if(i>1){A(X>xs[i-2],"strict distinct rank coordinates");coordinateStrictChecks++}
  xs.push(X);sq.push(X*X);maxHeight=Math.max(maxHeight,abs(xx.a).toString(2).length,xx.b.toString(2).length);
 }
 let [rlo,rhi]=logBounds(q(2*M+1,2)),scaled=rlo.mul(q(denom)),Rnum=scaled.a/scaled.b,R=q(Rnum,denom);
 A(R.cmp(rlo)<=0&&rhi.sub(R).cmp(q(1,50*M))<0,"exact rational squared radius accuracy");logBoundsChecks++;
 maxHeight=Math.max(maxHeight,R.a.toString(2).length,R.b.toString(2).length);
 // All coordinates share denominator. Compare actual Euclidean squared distances by integer powers.
 let power=sq.map(x=>x*denom),rhs=Rnum*denom*denom,count=0,maxBox=0;
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)for(let k=0;k<M;k++){
  let hit=power[i]+power[j]+power[k]<rhs,target=(i+1)*(j+1)*(k+1);
  A(hit===(target<=M),"true rational ball equals hyperbolic cross");divisorBallSigns++;
  if(hit){count++;maxBox=Math.max(maxBox,target);rankProductChecks++}
 }
 let divisor=0,H=q(0);for(let i=1;i<=M;i++){H=H.add(q(1,i));for(let j=1;j<=Math.floor(M/i);j++)divisor+=Math.floor(M/(i*j))}
 A(count===divisor&&maxBox===M&&q(count).cmp(H.pow(2).mul(M))<=0,"exact divisor count and largest-box deficit");
 hyperbolicBanks.push({M,N:M**3,actualHits:count,maxBox,boxDeficit:q(count,M).str(),coordinateMaxBits:maxHeight});
}
const result={crtPrefixChecks,allPrefixPatterns,rankNestingChecks,emptyRankBoxChecks,fullGridChecks,digitalBanks,ballCases,actualNonemptyBalls,incrementalBoxInsideChecks,incrementalBoxMassChecks,incrementalHitChecks,quasiuniformDoublingChecks,maxObservedAxisDoubling,logBoundsChecks,divisorBallSigns,coordinateStrictChecks,rankProductChecks,hyperbolicBanks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
