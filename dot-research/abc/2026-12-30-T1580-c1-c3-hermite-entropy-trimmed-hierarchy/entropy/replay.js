"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}

function size(x){return typeof x==='number'?x:x.reduce((s,a)=>s+size(a),0)}
function mk(spec,par=null,all=[]){let node={id:all.length,S:size(spec),par,depth:par?par.depth+1:0,children:[],desc:[]};all.push(node);if(typeof spec==='number'&&spec>1)spec=Array.from({length:spec},()=>1);if(Array.isArray(spec)){for(let x of spec)node.children.push(mk(x,node,all));node.desc=node.children.flatMap(c=>c.desc)}else node.desc=[node];return node}
function combSpec(n){return n===1?1:[1,combSpec(n-1)]}
function ceilLog2Ratio(a,b){let k=0;while(b<a){b*=2;k++}return k}
const xeps=dyad(72),sp=q(10000),result={banks:[],entropyTelescopingChecks:0,physicalWitnessPowers:0,physicalWitnessQueries:0,localExactNetChecks:0,weightedSamplingProbabilityChecks:0,weightedDistinctChecks:0,childEntropyTermChecks:0,localEntropyChargeChecks:0,largeRepresentativeChecks:0,nestedInclusions:0,actualGlobalCoverageChecks:0,integratedActivationChecks:0};
for(let [spec,L] of [
 [[[2,1,[1,2]],3,[2,[1,2],1]],1],
 [[[[1,2],[1,1],1],[2,3],[[1,2],2]],2],
 [combSpec(16),1],
 [[1,1,2,3,4,5,3,2],2],
]){
 let all=[],root=mk(spec,null,all),leaves=root.desc,N=root.S,idx=new Map(leaves.map((v,i)=>[v,i])),FULL=(1<<N)-1,batches=[],allQ=[];
 for(let n of all){if(n.par){let j=n.par.children.indexOf(n);n.b=v(sp.mul(j),q(rng(101)-50),q(rng(101)-50));n.pos=add(n.par.pos,scale(n.b,xeps.pow(n.depth)))}else n.pos=v(0,0,0);}
 let nt=1n,dt=1n,totalEntropyRounded=0;
 for(let n of all.slice().reverse()){if(!n.children.length){n.rep=idx.get(n);n.mask=1<<n.rep;continue;}
  let ch=n.children,largest=ch.reduce((a,b)=>a.S>=b.S?a:b),li=ch.indexOf(largest);n.rep=largest.rep;n.mask=ch.reduce((a,c)=>a|c.mask,0);nt*=B(n.S)**B(n.S);for(let c of ch)dt*=B(c.S)**B(c.S);let W=n.S-largest.S,entropy0=ch.filter(c=>c!==largest).reduce((s,c)=>s+c.S*ceilLog2Ratio(n.S,c.S),0);totalEntropyRounded+=entropy0;
  let local=[];
  for(let i=0;i<ch.length;i++)for(let j=i;j<ch.length;j++){
   let center=scale(add(ch[i].b,ch[j].b),q(1,2)),radius=sp.mul(q(j-i,2).add(q(1,5))),pc=add(n.pos,scale(center,xeps.pow(n.depth+1))),r2=radius.pow(2).mul(xeps.pow(2*(n.depth+1))),localMask=0,leafMask=0,mass=0;for(let k=i;k<=j;k++){localMask|=1<<k;leafMask|=ch[k].mask;mass+=ch[k].S;}
   for(let a of leaves){let pow=d2(a.pos,pc).sub(r2),hit=(leafMask&(1<<idx.get(a)))!==0;A(pow.cmp(0)!==0&&(pow.cmp(0)<0)===hit,'strict true isolated witness trace exactly complete children');result.physicalWitnessPowers++}
   A(bitCount(leafMask)===mass,'exact local weighted cardinality equals actual leaves');local.push({localMask,leafMask,mass});result.physicalWitnessQueries++;
  }
  let targets=[Math.max(1,Math.ceil(W/3))];if(L>1)targets.push(Math.max(1,Math.ceil(W/2)));
  for(let target of targets){let Q=local.filter(a=>a.mass>=target&&a.mass<=2*target),rem=Q.filter(a=>(a.localMask&(1<<li))===0),best=0;
   if(rem.length){best=(1<<ch.length)-1;for(let m=1;m<(1<<ch.length);m++)if((m&(1<<li))===0&&bitCount(m)<bitCount(best)&&rem.every(a=>(m&a.localMask)!==0))best=m;
    A((best&(1<<li))===0&&rem.every(a=>(best&a.localMask)!==0),'exact other-child representative net');A(rem.length===0||W>=target,'nonlargest batch has adequate weighted mass');result.localExactNetChecks++;
    let M=Math.ceil(8*W/target*Math.max(1,ceilLog2Ratio(2*target+W,target))),active=ch.map((c,i)=>i===li?0:c.S),DP=Array(1<<ch.length).fill(0n);DP[0]=1n;
    for(let j=0;j<M;j++){let nx=Array(DP.length).fill(0n);for(let mask=0;mask<DP.length;mask++)if(DP[mask])for(let i=0;i<active.length;i++)if(active[i])nx[mask|1<<i]+=DP[mask]*B(active[i]);DP=nx}
    let den=B(W)**B(M),succ=0n,emp=0n;for(let m=0;m<DP.length;m++){if(rem.every(a=>(m&a.localMask)!==0))succ+=DP[m];emp+=DP[m]*B(bitCount(m))}
    A(DP.reduce((s,x)=>s+x,0n)===den&&succ*2n>=den,'exact weighted with-replacement net sampling probability at least half');result.weightedSamplingProbabilityChecks++;
    let E=active.reduce((s,w)=>s.add(q(den-(B(W-w)**B(M)),den)),q(0)),upper=active.reduce((s,w)=>s.add(q(Math.min(W,M*w),W)),q(0));
    A(E.eq(q(emp,den))&&E.cmp(upper)<=0&&q(bitCount(best)).cmp(E.mul(2))<=0,'exact distinct count expectation, union upper and successful minimum');result.weightedDistinctChecks++;
    for(let [i,c] of ch.entries())if(i!==li){let term=q(target).mul(q(Math.min(W,M*c.S),W)),budget=q(c.S*(1+ceilLog2Ratio(n.S,c.S))*32);A(term.cmp(budget)<=0,'mass-sensitive sampling charge by each child entropy logarithm');result.childEntropyTermChecks++}
   }
   A(target*bitCount(best)<=32*entropy0,'actual local representative charge dominated by dyadic child entropy');result.localEntropyChargeChecks++;
   let extra=0;for(let i=0;i<ch.length;i++)if(best&(1<<i))extra|=1<<ch[i].rep;
   let b0={node:n,target,max:2*target,Q,extra,best};batches.push(b0);allQ.push(...Q.map(a=>({...a,node:n,target})));
  }
 }
 A(nt===dt*(B(N)**B(N)),'integer product quotient exact Shannon entropy telescoping');result.entropyTelescopingChecks++;
 let previous=FULL,profile=[],backsum=0,extrasum=0,unionsum=0;for(let r=1;r<=N;r++){
  let back=0,extra=0;for(let n of all)if(n.S>=r)back|=1<<n.rep;A(bitCount(back)*r<=N,'all large nodes reuse consistent maximal-child reps');result.largeRepresentativeChecks++;
  for(let b0 of batches)if(r<=b0.max)extra|=b0.extra;
  let net=back|extra;A((net&previous)===net,'literal nested global chosen actual labels');previous=net;result.nestedInclusions++;
  for(let a of allQ)if(a.mass>=r){A((net&a.leafMask)!==0,'all actual designated physical heavy traces hit');result.actualGlobalCoverageChecks++;}
  backsum+=bitCount(back);extrasum+=bitCount(extra);unionsum+=bitCount(net);profile.push({r,back:bitCount(back),extra:bitCount(extra),net:bitCount(net)});
 }
 let charge=batches.reduce((s,b)=>s+Math.min(N,b.max)*bitCount(b.extra),0);A(extrasum<=charge&&unionsum<=backsum+charge,'exact integrated activation bounds and union cost');result.integratedActivationChecks++;
 result.banks.push({N,nodes:all.length,L,depth:Math.max(...all.map(n=>n.depth)),batches:batches.length,designatedTraces:allQ.length,dyadicEntropyBudget:totalEntropyRounded,backsum,extrasum,unionsum,activationCharge:charge,profile});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
