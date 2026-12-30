"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],physicalQueries:0,physicalPowerChecks:0,chainHalfWeightChecks:0,exactEntropyTelescopes:0,chainMarkThresholds:0,chainMarkChargeChecks:0,heavyChildHits:0,localBandMassChecks:0,localBandHits:0,allThresholdTraceChecks:0,wholeNetChecks:0,exactBalancedMinChecks:0,integralIdentityChecks:0,localBandIntegralUpperChecks:0};
function run(kind,N,h,weighted){
 let w=range(N).map(i=>weighted===0?1:weighted===1?(i*7+3)%9+1:i===0?N*2+1:1),W=w.reduce((a,b)=>a+b,0),nodes=[],roots=[],leaves=[];
 function split(n){
  if(kind==="binary")return [Math.floor(n/2),Math.ceil(n/2)];
  if(kind==="comb")return [1,n-1];
  if(kind==="multi"){if(n<=4)return Array(n).fill(1);let A=Math.ceil(n*.7),B=n-A,K=Math.min(3,B);return [A,...range(K).map(i=>Math.floor(B/K)+(i<B%K?1:0))]}
  let b=Math.min(8,n),q0=Math.floor(n/b);return range(b).map(i=>q0+(i<n%b?1:0));
 }
 function node(lo,hi,par=null){
  let v0={id:nodes.length,lo,hi,W:w.slice(lo,hi).reduce((a,b)=>a+b,0),par,children:[],heavy:null,root:null,rep:null,light:[]};nodes.push(v0);
  if(hi-lo===1){leaves[lo]=v0;return v0}
  let A=split(hi-lo),at=lo;for(let d of A){let c=node(at,at+d,v0);v0.children.push(c);at+=d}Aassert(at===hi,"exact node partition");
  v0.heavy=v0.children.reduce((a,b)=>a.W>=b.W?a:b);v0.light=v0.children.filter(c=>c!==v0.heavy);
  for(let c of v0.light)Aassert(2*c.W<=v0.W,"light child half mass");
  return v0;
 }
 const Aassert=(x,m)=>A(x,m),root=node(0,N);
 function chains(v0,R){
  if(!R){R=v0;roots.push(R)}v0.root=R;
  if(!v0.children.length){R.rep=v0.lo;return}
  for(let c of v0.children)chains(c,c===v0.heavy?R:null);
 }
 chains(root,null);
 for(let v0 of nodes)if(v0.heavy)Aassert(v0.heavy.lo<=v0.root.rep&&v0.root.rep<v0.heavy.hi,"terminal leaf lies in each heavy child");
 for(let i=0;i<N;i++){
  let v0=leaves[i],a=q(1),b=q(1),chain=[],prev=null;
  while(v0){if(v0.root!==prev){chain.push(v0.root);prev=v0.root}if(v0.par){let rat=q(v0.par.W,v0.W);a=a.mul(rat);if(v0.par.heavy!==v0)b=b.mul(rat)}v0=v0.par}
  Aassert(a.eq(q(W,w[i]))&&b.cmp(a)<=0,"exact all/light entropy telescopes");result.exactEntropyTelescopes++;
  for(let j=1;j<chain.length;j++){Aassert(2*chain[j-1].W<=chain[j].W,"chain-root masses halve down path");result.chainHalfWeightChecks++}
 }
 let Qry=[],pref=[0];for(let x of w)pref.push(pref[pref.length-1]+x);
 for(let v0 of nodes){
  if(!v0.children.length){Qry.push({v:v0,lo:v0.lo,hi:v0.hi,mass:v0.W,leaf:true,C:[]});continue}
  v0.h=Math.min(h,v0.children.length);
  for(let j=0;j<v0.children.length;j++)for(let k=j;k<Math.min(v0.children.length,j+v0.h);k++){
   let C=v0.children.slice(j,k+1),lo=C[0].lo,hi=C[C.length-1].hi,b=hi-1,rr=4*(b-lo)**2+1;
   for(let x=0;x<N;x++){let f=rr-4*(2*x-lo-b)**2;Aassert((f>0)===(lo<=x&&x<hi)&&f!==0,"literal original ball full whole-child interval trace");result.physicalPowerChecks++}
   result.physicalQueries++;Qry.push({v:v0,lo,hi,mass:pref[hi]-pref[lo],C,leaf:false});
  }
 }
 let J=0,chainI=0,largeI=0,bandI=0,bandEnvelope=0,exactMinI=0;
 // Evaluate at midpoints t=k-1/2. With integer weights all algorithm breakpoints here are integers:
 // child band at w and 2h*w, chain mass and v-light mass, and greedy threshold t/2 at even integer masses.
 for(let k=1;k<=W;k++){
  let t2=2*k-1,net=new Set(),chainSet=new Set();
  for(let R of roots)if(2*R.W>=t2){net.add(R.rep);chainSet.add(R.rep)}
  Aassert(chainSet.size*t2<=4*W,"literal heavy chain count <=2W/t");result.chainMarkThresholds++;result.chainMarkChargeChecks++;
  chainI+=chainSet.size;
  let localData=new Map(),nlarge=0,nband=0;
  for(let v0 of nodes)if(v0.heavy){
   let wl=v0.light.reduce((a,c)=>a+c.W,0);if(2*wl<t2)continue;
   let heavy=new Set(),band=[],marked=new Set();
   for(let c of v0.light)if(2*c.W>=t2){heavy.add(c);net.add(c.rep??c.root.rep);Aassert(c.lo<=c.root.rep&&c.root.rep<c.hi,"light root representative inside child");nlarge++}
   else if(4*v0.h*c.W>=t2)band.push(c);
   let wb=band.reduce((a,c)=>a+c.W,0),acc=0;for(let c of band){acc+=c.W;if(4*acc>=t2){marked.add(c);net.add(c.root.rep);acc=0;nband++}}
   Aassert(marked.size*t2<=4*wb,"weighted band interval marks cost");
   localData.set(v0.id,{heavy,band,marked,wb,wl});
  }
  largeI+=nlarge;bandI+=nband;
  for(let Q of Qry)if(Q.mass>=k){
    let has=[...net].some(i=>Q.lo<=i&&i<Q.hi);Aassert(has,"literal threshold whole-child query hit");result.allThresholdTraceChecks++;
    if(Q.leaf||Q.C.includes(Q.v.heavy)){Aassert(chainSet.has(Q.v.root.rep),"heavy-child trace hit by shared chain rep");result.heavyChildHits++;continue}
    let D=localData.get(Q.v.id);Aassert(D,"residual local weight at least threshold");
    if(Q.C.some(c=>D.heavy.has(c)))continue;
    let bm=Q.C.filter(c=>D.band.includes(c)).reduce((a,c)=>a+c.W,0);
    Aassert(4*bm>=t2,"actual residual heavy trace half-weight in narrow band");result.localBandMassChecks++;
    Aassert(Q.C.some(c=>D.marked.has(c)),"actual band interval weighted greedy intersects local trace");result.localBandHits++;
  }
  // Exact integral of mark count from integer midpoints; overcount unions only.
  Aassert(net.size<=chainSet.size+nlarge+nband,"local costs bound union");J+=net.size;result.wholeNetChecks++;
  if(kind==="binary"&&weighted===0&&h===1&&k<=N/2){let d=1;while(d<k)d*=2;let cost=N/d;let minimal=nodes.filter(v=>v.par&&v.W===d);Aassert(minimal.length===cost&&minimal.every(v=>Qry.some(Q=>Q.lo===v.lo&&Q.hi===v.hi)),"exact disjoint threshold dyadic traces");Aassert(net.size>=cost,"true minimum balanced dyadic net lower");exactMinI+=cost;result.exactBalancedMinChecks++}
 }
 let rootsMass=roots.reduce((a,v)=>a+v.W,0);
 Aassert(chainI===rootsMass,"exact integrated shared chain marks identity");result.integralIdentityChecks++;
 let H=w.reduce((a,x)=>a+(x/W)*Math.log(W/x),0),Es=0,E2=0,Et=0,Lbound=0,Lsum=0;
 for(let v0 of nodes)if(v0.heavy){let wl=v0.light.reduce((a,c)=>a+c.W,0);for(let c of v0.light){let a=Math.log(v0.W/c.W),a0=Math.log(wl/c.W),m=Math.min(a0,Math.log(2*v0.h));Es+=c.W*a;E2+=c.W*a*a;Et+=c.W*a*Math.min(a,Math.log(2*v0.h));Lbound+=c.W*(1+(1+a0)*m);Lsum+=c.W}}
 Aassert(Es<=W*H+1e-7*W&&rootsMass<=W*(1+H/Math.log(2))+1e-7*W,"global weighted entropy chain inequalities");
 // Integer midpoint integration of greedy local costs is bounded by the continuous weighted band envelope up to the unit jump in log; use exact Lsum and conservative constant.
 Aassert(largeI<=Lsum&&bandI<=4*Lbound+1e-7*W,"local band integrated upper control");result.localBandIntegralUpperChecks++;
 Aassert(J<=chainI+largeI+bandI&&J<=10*(W*(1+H)+Et),"global refined model integral upper");
 result.banks.push({kind,N,h,weighted,W,nodes:nodes.length,queries:Qry.length,J,chainI,largeI,bandI,entropy:+H.toFixed(8),lightEntropy:+Es.toFixed(8),lightSquares:+E2.toFixed(8),bandTerm:+Et.toFixed(8),exactBalancedMinI:exactMinI})
}
for(let cfg of [["binary",32,1,0],["binary",128,1,0],["binary",64,2,1],["comb",32,1,0],["comb",64,2,2],["multi",64,3,1],["multi",128,4,0],["balanced8",64,3,1],["balanced8",128,8,0]])run(...cfg);
text(JSON.stringify(result,null,2));
