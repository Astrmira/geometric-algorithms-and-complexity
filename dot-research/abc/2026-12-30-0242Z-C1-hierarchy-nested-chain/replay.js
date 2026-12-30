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
let levelBanks=[],separationChecks=0,physicalHierarchyPowers=0,physicalHierarchyHits=0,simultaneousWitnessQueries=0,simultaneousDisjointChecks=0;
let determinantTraceMasks=0,traceRayChecks=0,traceDetSigns=0,partialWidthChecks=0,upperTraceChecks=0,upperCoverageChecks=0,localNetChecks=0,exactTauProfiles=[];
const results=[];
for(let br of [[3,5],[5,3],[2,2,3],[2,3,3]]){
 const N=br.reduce((x,y)=>x*y,1),levels=[[v(0,0,0)]],sizes=[N],delta=[q(1)],witnesses=[],di=[];
 let levelNodes=levels[0];
 for(let j=0;j<br.length;j++){
  let b=br[j],step=delta[j].mul(dyad(24)),candidates=null,baseChildren=null;
  for(let attempt=0;attempt<30;attempt++){
   candidates=[];baseChildren=[];
   for(let pa of levelNodes)for(let i=0;i<b;i++){
    let baseline=add(pa,v(step.mul((2*i-(b-1))*10000),0,0)),off=v(step.mul(rng(101)-50),step.mul(rng(101)-50),step.mul(rng(101)-50));
    baseChildren.push(baseline);candidates.push(add(baseline,off));
   }
   if(generic(candidates))break;
   candidates=null;
  }
  A(candidates!==null,'actual recursively separated lifted centers generic');
  let {U,D}=rows(candidates),Vmax=1n;for(let rr of U)for(let x of rr)if(abs(x)>Vmax)Vmax=abs(x);
  let bound=B(120)*D*D*Vmax**4n,M=q(1);for(let a of candidates)for(let x of a)M=max(M,x.abs());let L=M.mul(6).add(6),need=L.mul(q(bound)).mul(4);
  let e=Math.max(1,bitlen(need.a)-bitlen(need.b)+3),dj=mn(step.mul(dyad(10)),dyad(e));
  A(L.mul(q(bound)).mul(dj).cmp(q(1,4))<=0,'certified level-five inverse-norm condition via integer determinant lower bound and adjugate');separationChecks++;
  A(step.mul(100000).cmp(delta[j].div(2))<0&&dj.cmp(delta[j].div(2))<0,'subsequent child positions and radii fit in prior separation scale');
  delta.push(dj);sizes.push(sizes[j]/b);levels.push(candidates);di.push({level:j+1,centers:candidates.length,bits:e,deltaBits:bitlen(dj.b)-1});
  let k=b>=3?2:1;for(let z=0;z<levelNodes.length;z++)for(let l=0;l+k<=b;l+=k){
    let left=baseChildren[z*b+l],right=baseChildren[z*b+l+k-1],c=scale(add(left,right),q(1,2)),r2=step.mul(10000*k).pow(2);
    A(d2(c,levelNodes[z]).cmp(delta[j].pow(2).div(4))<0&&r2.cmp(delta[j].pow(2).div(4))<0,'designated local interval witness fits inside inherited parent neighborhood');
    witnesses.push({level:j+1,first:z*b+l,last:z*b+l+k-1,k,c,r2,threshold:k*sizes[j+1]});
  }
  levelNodes=candidates;
 }
 const stock=levels[levels.length-1],gMasks=sizes.map(s=>Array.from({length:N/s},(_,i)=>((1<<s)-1)<<(i*s)));
 for(let j=1;j<levels.length;j++)for(let i=0;i<levels[j].length;i++)for(let a=0;a<sizes[j];a++){A(d2(stock[i*sizes[j]+a],levels[j][i]).cmp(delta[j].pow(2))<=0,'every real leaf lies in certified level cluster');separationChecks++}
 let qByLevel={};
 for(let w of witnesses){let H=0;for(let i=0;i<N;i++){let group=Math.floor(i/sizes[w.level]),pw=d2(stock[i],w.c).sub(w.r2),hit=w.first<=group&&group<=w.last;
   A(pw.cmp(0)!==0&&(pw.cmp(0)<0)===hit,'actual strict local designated witness contains exact desired descendants, no other parent');physicalHierarchyPowers++;if(hit){physicalHierarchyHits++;H|=1<<i}
  }
  A(bitCount(H)===w.threshold,'actual prescribed level threshold hit count');
  if(!qByLevel[w.level])qByLevel[w.level]=[];for(let old of qByLevel[w.level]){A((old&H)===0,'simultaneous witnesses at one selected threshold pairwise disjoint');simultaneousDisjointChecks++}qByLevel[w.level].push(H);simultaneousWitnessQueries++;
 }
 let {U}=rows(stock);U.push([0n,0n,0n,0n,1n]);let traces=new Set();
 for(let ix of comb(N+1,4)){let W=ix.map(i=>U[i]),ray=[];for(let k=0;k<5;k++)ray.push((k%2?-1n:1n)*det(W.map(r=>r.filter((_,j)=>j!==k))));A(ray.some(x=>x!==0n),'arrangement four-basis null ray nonzero');traceRayChecks++;
   let pos=0;
   for(let j=0;j<N+1;j++){let f=U[j].reduce((s,x,k)=>s+x*ray[k],0n),isIn=ix.includes(j);A(f===0n===isIn,'generic arrangement exact zero exactly 4 basis hyperplanes');if(f>0n)pos|=1<<j;traceDetSigns++;}
   let free=ix.reduce((m,j)=>m|1<<j,0),known=((1<<(N+1))-1)^free;
   for(let sign=0;sign<2;sign++){let start=sign?(known^pos):pos;for(let m=0;m<16;m++){let f=start;for(let j=0;j<4;j++)if((m>>j)&1)f|=1<<ix[j];if((f&(1<<N))===0)traces.add(f)}}
 }
 function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x}
 A(traces.size===Array.from({length:5},(_,i)=>choose(N,i)).reduce((x,y)=>x+y,0),'complete generic central arrangement chamber count with negative squared coefficient');determinantTraceMasks+=traces.size;
 let TR=[...traces].map(m=>({m,h:bitCount(m)}));for(let {m} of TR)for(let j=0;j<gMasks.length;j++){let h=gMasks[j].filter(g=>(g&m)!==0&&(g&m)!==g).length;A(h<=4,'all exact true ball traces obey globally at most four partial clusters');partialWidthChecks++}
 // Max true trace cardinality among all submasks by exact subset DP to find each actual optimum tau.
 let F=new Uint8Array(1<<N);for(let {m,h} of TR)F[m]=h;for(let i=0;i<N;i++)for(let m=0;m<(1<<N);m++)if(m&(1<<i)){let z=F[m^(1<<i)];if(z>F[m])F[m]=z;}
 let omit=Array(N+1).fill(0);for(let m=0;m<(1<<N);m++){let t=F[m]+1;if(t<=N)omit[t]=Math.max(omit[t],bitCount(m));}
 for(let r=1;r<=N;r++)omit[r]=Math.max(omit[r],omit[r-1]||0);
 let tau=omit.map(o=>N-o),profile=[],nets=[]; exactTauProfiles.push({br,N,tau:tau.slice(1)});
 function localNet(reps,k){let b=reps.length,T=new Set();for(let {m} of TR){let a=0;for(let i=0;i<b;i++)if(m&(1<<reps[i]))a|=1<<i;if(bitCount(a)>=k)T.add(a)}let best=null;
  for(let m=1;m<(1<<b);m++){if(best!==null&&bitCount(m)>=bitCount(best))continue;if([...T].every(a=>(a&m)!==0))best=m;}
  if(!T.size)return 0;A(best!==null&&[...T].every(a=>(a&best)!==0),'exact child representative true trace family net');localNetChecks++;
  return reps.reduce((a,x,i)=>best&(1<<i)?a|(1<<x):a,0);
 }
 function allReps(j){let s=sizes[j],m=0;for(let i=0;i<N;i+=s)m|=1<<i;return m;}
 for(let rr=1;rr<=N;rr++){
  let net=(1<<N)-1,chosenLevel=0,p=4;
  if(rr===N)net=1;
  else if(rr>=4*p){
   let j=sizes.findIndex(s=>s<=rr/(4*p));A(j>=1,'first child level with small enough cluster');chosenLevel=j;let S=sizes[j-1],s=sizes[j],k=Math.ceil(rr/(2*p*s)),cand=allReps(j-1);
   for(let a=0;a<N;a+=S){let reps=Array.from({length:S/s},(_,t)=>a+t*s);if(k<=reps.length)cand|=localNet(reps,k);}
   let alt=allReps(j);net=bitCount(cand)<=bitCount(alt)?cand:alt;
  }
  for(let {m,h} of TR)if(h>=rr){A((net&m)!==0,'proved representative cover hits every exact true ball trace at threshold');upperCoverageChecks++;}
  A(bitCount(net)>=tau[rr],'cover count compared to independently exact minimum');upperTraceChecks++;
  nets[rr]=net;profile.push({r:rr,tau:tau[rr],cover:bitCount(net),chosenLevel});
 }
 let DS=[];for(let t=1;t<=N;t*=2)DS.push(t);if(!DS.includes(N))DS.push(N);
 let prev=(1<<N)-1;for(let rr=1;rr<=N;rr++){let t=1;while(t*2<=rr)t*=2;let Q=0;for(let u of DS)if(u>=t)Q|=nets[u];if(rr===N)Q=nets[N];A((Q&prev)===Q,'literal nested inclusion of actual representative covers');prev=Q;nestedInclusionChecks++;
 for(let {m,h} of TR)if(h>=rr){A((Q&m)!==0,'nested representative union hits every complete physical trace at threshold');nestedCoverageChecks++}profile[rr-1].nested=bitCount(Q);}
 results.push({br,N,sizes,traces:TR.length,levelPrecision:di,designatedThresholds:Object.entries(qByLevel).map(([j,ms])=>({level:Number(j),r:bitCount(ms[0]),disjointWitnesses:ms.length})),profile});
}
const result={results,exactDetChecks,separationChecks,physicalHierarchyPowers,physicalHierarchyHits,simultaneousWitnessQueries,simultaneousDisjointChecks,determinantTraceMasks,traceRayChecks,traceDetSigns,partialWidthChecks,upperTraceChecks,upperCoverageChecks,localNetChecks,exactTauProfiles,nestedInclusionChecks,nestedCoverageChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
