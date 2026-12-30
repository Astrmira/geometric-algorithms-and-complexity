"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(a,b)=>a.cmp(b)<=0?a:b;
function P(t){return v(t,t.pow(2),t.pow(3))}
function bc(m){let n=0;while(m){m&=m-1n;n++}return n}
function bit(i){return 1n<<B(i)}
function block(s,i){return ((1n<<B(s))-1n)<<B(i*s)}
const br=[2,32,2],N=br.reduce((a,b)=>a*b,1),sizes=[N],levels=[[q(1,32)]],delta=[q(1)],steps=[],levelPrecision=[],querySpecs=[];
let inverseBoundChecks=0,levelLeafDistanceChecks=0,designatedQueries=0,designatedPowers=0,designatedHits=0,strictBallPowerChecks=0,partialWidthChecks=0;
for(let j=0;j<br.length;j++){
 let b=br[j],step=delta[j].mul(dyad(22)),ts=[];
 for(let t0 of levels[j])for(let i=0;i<b;i++)ts.push(t0.add(step.mul(q(2*i-(b-1),2))));
 A(ts.every((t,i)=>t.cmp(q(0))>0&&t.cmp(q(1,24))<0&&(i===0||t.cmp(ts[i-1])>0)),'actual moment-curve hierarchy parameters positive distinct and sorted');
 let points=ts.map(P),D=1n;for(let x of points)for(let z of x)if(z.b>D)D=z.b;let Vm=1n,M=q(1);
 for(let x of points){let nums=x.map(z=>z.a*(D/z.b));for(let z of x)M=max(M,z.abs());let R=[D*D,...nums.map(z=>z*D),nums.reduce((s,z)=>s+z*z,0n)];for(let z of R)if(abs(z)>Vm)Vm=abs(z);}
 // All 5 lifted rows are nonsingular by Rolle: polynomial of form c0+c1 t+c2 t²+c3 t³+c4(t^4+t^6) has fourth derivative c4(24+360t²), or degree<=3.
 let Ubound=q(120n*D*D*Vm**4n),L=M.mul(6).add(6),need=L.mul(Ubound).mul(4),e=Math.max(1,bitlen(need.a)-bitlen(need.b)+3),dj=mn(step.mul(dyad(10)),dyad(e));
 A(L.mul(Ubound).mul(dj).cmp(q(1,4))<=0,'analytically nonzero determinant plus exact integer adjugate bound satisfies five-center width condition');inverseBoundChecks++;
 levelPrecision.push({level:j+1,clusters:ts.length,stepBits:bitlen(step.b)-1,deltaBits:bitlen(dj.b)-1});delta.push(dj);steps.push(step);sizes.push(sizes[j]/b);levels.push(ts);
 let k=j===1?16:1;for(let parent=0;parent<levels[j].length;parent++)for(let l=0;l+k<=b;l+=k){let a=ts[parent*b+l],u=ts[parent*b+l+k-1],mid=a.add(u).div(2),c=P(mid),r2=step.mul(q(k,2)).pow(2);querySpecs.push({kind:"designated",level:j+1,first:parent*b+l,last:parent*b+l+k-1,c,r2,threshold:k*sizes[j+1]});}
 // Real balls around the same level center bank, multiple local aperture scales.
 for(let parent=0;parent<levels[j].length;parent+=Math.max(1,levels[j].length/8|0))for(let k0 of [1,Math.min(3,b),Math.max(1,Math.floor(b/2)),b]){
   let l=Math.max(0,Math.floor((b-k0)/2)),u=l+k0-1,mid=ts[parent*b+l].add(ts[parent*b+u]).div(2),c=P(mid),r2=step.mul(q(k0,2)).pow(2);querySpecs.push({kind:"interval",c,r2});
 }
}
const stock=levels[levels.length-1].map(P);
for(let j=1;j<levels.length;j++)for(let i=0;i<levels[j].length;i++){let c=P(levels[j][i]);for(let k=0;k<sizes[j];k++){A(d2(c,stock[i*sizes[j]+k]).cmp(delta[j].pow(2))<=0,'actual leaf contained in certified parent cluster radius at every level');levelLeafDistanceChecks++}}
const gMasks=sizes.map(s=>Array.from({length:N/s},(_,i)=>block(s,i))),traceSet=new Map();
function checkTrace(m){if(!traceSet.has(m.toString())){traceSet.set(m.toString(),m);for(let j=0;j<gMasks.length;j++){let k=gMasks[j].filter(g=>(g&m)!==0n&&(g&m)!==g).length;A(k<=4,'genuine sampled ordinary-ball trace partial width bounded globally at each level');partialWidthChecks++;}}}
const chosenByLevel={};
// Convert all queries and leaf coordinates to common dyadic integer units; direct exact power.
let D=1n;for(let x of stock)for(let z of x)if(z.b>D)D=z.b;for(let q0 of querySpecs){for(let z of q0.c)if(z.b>D)D=z.b;if(q0.r2.b>D*D)D=q0.r2.b;}
let ZZ=stock.map(x=>x.map(z=>z.a*(D/z.b))),DD=D*D;
for(let q0 of querySpecs){let c=q0.c.map(z=>z.a*(D/z.b));A(DD%q0.r2.b===0n,'exact common squared radius denominator');let r2=q0.r2.a*(DD/q0.r2.b),m=0n;
 for(let i=0;i<N;i++){let pow=ZZ[i].reduce((s,z,k)=>s+(z-c[k])**2n,0n)-r2;strictBallPowerChecks++;A(pow!==0n,'strict actual ball sign');if(pow<0n)m|=bit(i);
  if(q0.kind==="designated"){let group=Math.floor(i/sizes[q0.level]),hit=q0.first<=group&&group<=q0.last;A((pow<0n)===hit,'actual designated physical interval witness exactly full child blocks');designatedPowers++;}}
 if(q0.kind==="designated"){A(bc(m)===q0.threshold,'actual selected threshold full block mass');designatedQueries++;designatedHits+=bc(m);if(!chosenByLevel[q0.level])chosenByLevel[q0.level]=[];for(let old of chosenByLevel[q0.level])A((old&m)===0n,'actual selected local witnesses at same level disjoint');chosenByLevel[q0.level].push(m);}
 checkTrace(m);
}
// Add sampled real balls at off-curve centers, choose strict squared radii as exact midpoint of ordered squared site distances.
for(let j=0;j<12;j++){
 let ii=(j*37)%N,c0=ZZ[ii],k0=[1,4,8,16,32,48,64,80,96,112][j%10],off=ZZ[(ii+1)%N][0]-c0[0],c=[c0[0],c0[1]+off*B(j-6),c0[2]-off*3n];let d=ZZ.map((x,i)=>({i,z:x.reduce((s,v,k)=>s+(v-c[k])**2n,0n)})).sort((a,b)=>a.z<b.z?-1:a.z>b.z?1:0);
 // Choose radius squared (d[k-1]+d[k])/2D², verify direct integer powers.
 while(k0<N&&d[k0-1].z===d[k0].z)k0++;if(k0===N)continue;
 let sum=d[k0-1].z+d[k0].z,m=0n;
 for(let a of d){let pw=2n*a.z-sum;A(pw!==0n,'actual off-curve ball strict squared power');strictBallPowerChecks++;if(pw<0n)m|=bit(a.i);}
 A(bc(m)===k0,'exact chosen physical hit cardinality');checkTrace(m);
}
const TR=[...traceSet.values()].map(m=>({m,h:bc(m)}));
function allReps(j){let m=0n;for(let i=0;i<N;i+=sizes[j])m|=bit(i);return m}
let localNetChecks=0,coverChecks=0,nontrivialNonLeafCuts=0,profiles=[],nets=[],nestedInclusionChecks=0,nestedCoverageChecks=0;
function local(reps,k){let sets=[];for(let {m} of TR){let a=0n;for(let i=0;i<reps.length;i++)if(m&bit(reps[i]))a|=bit(i);if(bc(a)>=k)sets.push(a);}
 let out=0n;while(sets.length){let best=-1,n=-1;for(let i=0;i<reps.length;i++){let g=sets.filter(x=>x&bit(i)).length;if(g>n){n=g;best=i}}A(n>0,'finite genuine local representative traces can be hit');sets=sets.filter(x=>(x&bit(best))===0n);out|=bit(reps[best]);}localNetChecks++;return out;
}
for(let rr=1;rr<=N;rr++){
 let net=(1n<<B(N))-1n,j=0;if(rr===N)net=1n;
 else if(rr>=16){j=sizes.findIndex(s=>s<=rr/16);let S=sizes[j-1],s=sizes[j],k=Math.ceil(rr/(8*s)),cand=allReps(j-1);if(k<=S/s)for(let z=0;z<N;z+=S)cand|=local(Array.from({length:S/s},(_,i)=>z+i*s),k);let alt=allReps(j);net=bc(cand)<=bc(alt)?cand:alt;if(j<sizes.length-1)nontrivialNonLeafCuts++;}
 for(let {m,h} of TR)if(h>=rr){A((m&net)!==0n,'actual representative cover hits all sampled true balls at every threshold including internal scale cuts');coverChecks++;}
 nets[rr]=net;if([1,2,16,24,32,48,63,64,95,127,128].includes(rr))profiles.push({rr,chosenLevel:j,cover:bc(net)});
}
let DS=[];for(let t=1;t<=N;t*=2)DS.push(t);if(!DS.includes(N))DS.push(N);
let prev=(1n<<B(N))-1n;for(let rr=1;rr<=N;rr++){let t=1;while(t*2<=rr)t*=2;let Q=0n;for(let u of DS)if(u>=t)Q|=nets[u];if(rr===N)Q=nets[N];A((Q&prev)===Q,'actual nested coverage inclusion');prev=Q;nestedInclusionChecks++;for(let {m,h} of TR)if(h>=rr){A((Q&m)!==0n,'nested representative union hits all sampled physical traces');nestedCoverageChecks++;}let z=profiles.find(a=>a.rr===rr);if(z)z.nested=bc(Q);}
const result={br,N,sizes,levelPrecision,nestedInclusionChecks,nestedCoverageChecks,inverseBoundChecks,levelLeafDistanceChecks,designatedQueries,designatedPowers,designatedHits,strictBallPowerChecks,partialWidthChecks,sampledPhysicalTraces:TR.length,localNetChecks,coverChecks,nontrivialNonLeafCuts,profiles,selectedThresholds:Object.entries(chosenByLevel).map(([j,ms])=>({level:Number(j),threshold:bc(ms[0]),disjointWitnesses:ms.length}))};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
