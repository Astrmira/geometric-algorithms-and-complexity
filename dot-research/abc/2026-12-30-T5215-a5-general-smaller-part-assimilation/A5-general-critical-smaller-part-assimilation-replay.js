'use strict';const result=(()=>{
let stats={asserts:0,thresholdCases:0,exactDivisible:0,integerEqualityCases:0,nondivisibleEquality:0,nearLargestCases:0,physicalBanks:0,formulaOldLabelCount:0,formulaNewLabelCount:0,packetRows:0,packetGram:0,formulaRepeatedOldNewMultiplicity:0,actualFullGramPairs:0,mixedBanks:0,mixedParts:0,mixedCross:0,divisorTaxonomy:0,sharedMixedBanks:0,sharedMixedParts:0,sharedMixedSlots:0,sharedMixedPacketChecks:0,sharedMixedGramChecks:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);
function solveR(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<n&&!sgn(M[j][k]))j++;if(j===n)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<n;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}return M.map(x=>x[n])}

function combinations(n,k){let L=[];function f(A,j){if(A.length===k){L.push(A);return}for(let i=j;i<=n-k+A.length;i++)f([...A,i],i+1)}f([],0);return L}
function rectangular(A,b){let n=A[0].length,m=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<m&&!sgn(M[j][k]))j++;if(j===m)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<m;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}for(let j=n;j<m;j++)if(sgn(M[j][n]))return null;return range(n).map(i=>M[i][n])}
function canonical(a,b,s){let P=[...a,b],l=P.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=P.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);if(g===0n)g=1n;let c=v.map(x=>x/g);return {a:c.slice(0,-1).map(x=>R(x)),b:R(c.at(-1)),s,key:c.join(',')}}
function fm(A,d){stats.fmCalls++;function rec(A,d){stats.fmRows+=A.length;if(d===0)return A.every(R=>sgn(R.b)>0||!R.s&&!sgn(R.b))?[]:null;let P=A.filter(r=>sgn(r.a[d-1])>0),N=A.filter(r=>sgn(r.a[d-1])<0),Z=A.filter(r=>!sgn(r.a[d-1])).map(r=>canonical(r.a.slice(0,-1),r.b,r.s)),L=[];
for(let p of P)for(let n of N){let a=p.a.slice(0,-1).map((x,i)=>add(mul(neg(n.a[d-1]),x),mul(p.a[d-1],n.a[i]))),b=add(mul(neg(n.a[d-1]),p.b),mul(p.a[d-1],n.b));L.push(canonical(a,b,p.s||n.s))}
let map=new Map();for(let r of [...Z,...L]){let t=map.get(r.key);if(!t||r.s&&!t.s)map.set(r.key,r)}let x=rec([...map.values()],d-1);if(x===null)return null;let lo=null,hi=null,sl=false,sh=false;for(let r of A){let a=r.a[d-1],b=sub(r.b,D(r.a.slice(0,-1),x));if(!sgn(a)){if(sgn(b)<0||!sgn(b)&&r.s)return null;continue}let q=div(b,a);if(sgn(a)>0){if(hi===null||cmp(q,hi)<0){hi=q;sh=r.s}else if(!cmp(q,hi))sh=sh||r.s}else{if(lo===null||cmp(q,lo)>0){lo=q;sl=r.s}else if(!cmp(q,lo))sl=sl||r.s}}
let y=zero;if(lo!==null&&hi!==null){if(cmp(lo,hi)>0||!cmp(lo,hi)&&(sl||sh))return null;y=div(add(lo,hi),two)}else if(lo!==null)y=add(lo,one);else if(hi!==null)y=sub(hi,one);let v=[...x,y];assert(A.every(r=>cmp(D(r.a,v),r.b)<0||!r.s&&!cmp(D(r.a,v),r.b)),'exact FM reconstruction satisfies every original inequality');return v}return rec(A.map(r=>canonical(r.a,r.b,r.s)),d)}

const sq=x=>mul(x,x),B=(a,b=1n)=>R(a,b),minR=A=>A.reduce((a,b)=>cmp(a,b)<=0?a:b),isqrt=x=>{if(x<0n)throw Error('negative sqrt');if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let w=(z+x/z)>>1n;if(w>=z)return z;z=w}},sqrtR=x=>{let a=isqrt(x[0]),b=isqrt(x[1]);return a*a===x[0]&&b*b===x[1]?R(a,b):null};
let thresholds=[],near=[],equal=[],physical=[],mixed=[];
function par(m,t){let H=R(m,2*m-1),L=R(m-1,2*m-1),A=add(L,div(H,R(t))),Bn=sub(one,A),K=div(L,R((m-1)*t)),m0=t*Math.floor(m/t);return {H,L,A,Bn,K,m0}}
function pred(P,r,upper=false){let K=upper?mul(P.K,R(P.m,P.m0)):P.K,F=sub(add(P.A,P.H),div(K,R(r)));return sgn(F)>=0?cmp(sq(F),mul(R(4),mul(P.A,P.H))):-1}
function threshold(m,t,upper=false,min=2n){let P={...par(m,t),m,t};if(pred(P,min,upper)>=0)return min;let lo=min,hi=lo*2n;while(pred(P,hi,upper)<0){lo=hi;hi*=2n}while(hi-lo>1n){let r=(hi+lo)>>1n;if(pred(P,r,upper)>=0)hi=r;else lo=r}assert(pred(P,hi,upper)>=0&&pred(P,hi-1n,upper)<0,'exact minimal integer sufficient/necessary threshold');return hi}
for(let m=3;m<=64;m++)for(let t=2;t<m;t++){let P=par(m,t),lo=threshold(m,t),hi=threshold(m,t,true),record={m,t,m0:P.m0,lo:String(lo),hi:String(hi),divisible:m%t===0};
assert(lo<=hi&&P.m0*2>m);if(m%t===0){assert(lo===hi);stats.exactDivisible++;let k=m/t,expect=k===2?9n:k===3?4n:k===4&&m===8?3n:2n;assert(lo===expect,'uniform exact divisor ratio taxonomy');stats.divisorTaxonomy++}
if(pred({...P,m,t},lo)===0){stats.integerEqualityCases++;if(m%t){stats.nondivisibleEquality++;record.strictEqualityObstruction=true}}
stats.thresholdCases++;if(m<=28||t===2||t>=m-3||m%t===0)thresholds.push(record)}
for(let m of [16,32,64,128,256,512,1024])for(let k of [1,2,3,4,8]){if(m-k<2)continue;let t=m-k,P=par(m,t),lo=threshold(m,t),hi=threshold(m,t,true),norm=R(4n*BigInt(m*m),BigInt(k*k));assert(lo<=hi);near.push({m,k,t,lo:String(lo),hi:String(hi),ratioLow:ser(div(R(lo),norm)),ratioHigh:ser(div(R(hi),norm))});stats.nearLargestCases++}
for(let m=3;m<=200;m++)for(let t=2;t<m;t++){let P=par(m,t),s=sqrtR(mul(P.H,P.A));if(!s)continue;let r=div(P.K,sub(add(P.A,P.H),mul(two,s)));if(r[1]===1n){assert(pred({...P,m,t},r[0])===0,'true exact algebraic equality');equal.push({m,t,r:String(r[0]),divisible:m%t===0})}}
function packet(m,t){let f=Math.floor(m/t),m0=t*f;return range(t).map(a=>range(m).map(i=>i<m0?R(Math.floor(i/f)===a?t-1:-1):zero))}
function build(m,t,r,full){let P=par(m,t),{H,L,A,Bn,m0}=P,Ba=packet(m,t),coef=R(m-1,m),fac=div(coef,L),x2=div(mul(mul(H,R(m)),L),R(BigInt(r)*BigInt(t*(m-1)*m0))),c=mul(H,A),gap=sub(sub(c,sq(H)),x2);assert(sgn(gap)>=0&&cmp(sq(gap),mul(R(4),mul(sq(H),x2)))>=0,'chosen real frame amplitude ≤ critical cross slack');
for(let a=0;a<t;a++){assert(!sgn(sum(Ba[a])));for(let i=0;i<m;i++){assert(sgn(Ba[a][i])>=-1&&cmp(Ba[a][i],R(-1))>=0,'packet lower entry');stats.formulaRepeatedOldNewMultiplicity+=r}stats.packetRows++;
for(let b=0;b<t;b++){let dot=D(Ba[a],Ba[b]),expected=R(m0*(a===b?t-1:-1));assert(!cmp(dot,expected),'actual block contrast Gram');assert(!cmp(add(A,mul(mul(R(r),fac),mul(x2,dot))),a===b?one:L),'actual new group full within Gram');stats.packetGram++}}
for(let i=0;i<m;i++)assert(!sgn(sum(Ba.map(b=>b[i]))),'column sum zero, shared centroid');
let record={m,t,r:String(r),m0,x2:ser(x2),H:ser(H),A:ser(A),packet:Ba.map(row=>row.map(ser)),oldLabels:String(BigInt(m)*BigInt(r)),physicalNew:t,full};
stats.physicalBanks++;stats.formulaOldLabelCount+=m*Number(r);stats.formulaNewLabelCount+=t;
if(full){let old=[];for(let j=0;j<r;j++)for(let i=0;i<m;i++)old.push({block:j,co:range(m).map(a=>R(a===i?m-1:-1,m))});
const newF=mul(fac,x2),oldF=div(R(m),R(2*m-1)); // actual old frame scale mL/(m−1)=H
assert(!cmp(oldF,div(mul(R(m),L),R(m-1))));
for(let i=0;i<old.length;i++)for(let j=0;j<=i;j++){let a=old[i],b=old[j],dot=add(H,a.block===b.block?mul(oldF,D(a.co,b.co)):zero),expected=i===j?one:a.block===b.block?L:H;assert(!cmp(dot,expected),'true old block vector inner product');stats.actualFullGramPairs++}
for(let a=0;a<t;a++)for(let b=0;b<=a;b++){let d=zero;for(let j=0;j<r;j++)d=add(d,D(Ba[a],Ba[b]));assert(!cmp(add(A,mul(newF,d)),a===b?one:L),'explicit concatenated new vectors true Gram');stats.actualFullGramPairs++}
for(let v of old)for(let a=0;a<t;a++){let x=D(v.co,Ba[a]);assert(!cmp(x,Ba[a][v.co.findIndex(b=>sgn(b)>0)]),'actual old frame times new packet coefficient');let b=x[0];if(b<0n){let gg=sub(sub(c,sq(H)),mul(sq(x),x2));assert(sgn(gg)>=0&&cmp(sq(gg),mul(R(4),mul(sq(H),mul(sq(x),x2))))>=0,'actual cross Gram radical ≥H')}else assert(cmp(c,sq(H))>=0);stats.actualFullGramPairs++}
record.fullLabels=old.length+t}
return record}
for(let [m,t] of [[3,2],[4,2],[5,3],[6,2],[6,3],[7,4],[8,2],[8,4],[9,3],[10,5],[12,3],[12,4],[12,6],[16,8],[24,3],[64,16],[32,31],[64,63]]){
let r=threshold(m,t,true),n=BigInt(m)*r+BigInt(t),f=n<=230n;physical.push(build(m,t,Number(r),f))}
for(let [m,T] of [[6,[2,3,4]],[8,[2,2,4]],[12,[3,4,6]],[16,[2,5,7,8]]]){let alloc=T.map(t=>Number(threshold(m,t,true,1n))),H=par(m,T[0]).H;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){let A=par(m,T[i]).A,B=par(m,T[j]).A;assert(cmp(mul(A,B),sq(H))>=0,'disjoint old-block realized new parts true cross radical ≥H');stats.mixedCross+=T[i]*T[j]}let total=alloc.reduce((s,x)=>s+x,0),reps=T.map((t,i)=>build(m,t,alloc[i],false));mixed.push({m,T,alloc,total,reps});stats.mixedBanks++;stats.mixedParts+=T.length}

let sharedMixed=[];
function packetCount(m,t){let P=par(m,t),test=p=>{let f=sub(add(P.A,P.H),mul(P.K,R(m,BigInt(t)*p)));return sgn(f)>=0&&cmp(sq(f),mul(R(4),mul(P.A,P.H)))>=0},lo=0n,hi=1n;while(!test(hi)){lo=hi;hi*=2n}while(hi-lo>1n){let b=(hi+lo)>>1n;if(test(b))hi=b;else lo=b}assert(test(hi));return Number(hi)}
for(let [m,T] of [[12,[2,3,4,5]],[24,[2,3,4,5,6]],[64,[2,3,4,5,6,7,8]],[100,[2,2,2,3,3,4,5,6,7,8,9]]]){
let items=[],pc=T.map(t=>packetCount(m,t)),slots=pc.reduce((s,p,i)=>s+p*T[i],0),blocks=[[]],used=0;
for(let i=0;i<T.length;i++)for(let j=0;j<pc[i];j++){let t=T[i];if(used+t>m){blocks.push([]);used=0}blocks.at(-1).push({part:i,first:used,len:t});used+=t}
assert(BigInt(blocks.length)<=BigInt(Math.ceil(2*slots/m)+1),'next fit adjacent bin load bound');
let H=par(m,T[0]).H,L=par(m,T[0]).L,fac=div(R(m-1,m),L),amp=T.map((t,i)=>div(par(m,t).Bn,mul(fac,R(pc[i]*t*(t-1))))),patterns=[];
for(let [i,t] of T.entries()){let x2=amp[i],A=par(m,t).A,f=sub(sub(mul(H,A),sq(H)),x2);assert(sgn(f)>=0&&cmp(sq(f),mul(R(4),mul(sq(H),x2)))>=0,'shared-block amplitude ≤ true old-new slack')}
for(let B of blocks){let occupied=new Set(),BP=T.map(t=>range(t).map(()=>Array(m).fill(0)));for(let run of B){let {part:i,first,len:t}=run;assert(t===T[i]);for(let j=0;j<t;j++){assert(!occupied.has(first+j));occupied.add(first+j);for(let a=0;a<t;a++)BP[i][a][first+j]=a===j?t-1:-1;stats.sharedMixedSlots++}}
for(let i=0;i<T.length;i++)for(let a=0;a<T[i];a++){assert(BP[i][a].reduce((s,x)=>s+x,0)===0);stats.sharedMixedPacketChecks++}
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)for(let a=0;a<T[i];a++)for(let b=0;b<T[j];b++){assert(BP[i][a].reduce((s,x,h)=>s+x*BP[j][b][h],0)===0,'disjoint supports in shared old frame');stats.sharedMixedGramChecks++}
patterns.push(BP)}
for(let i=0;i<T.length;i++){let t=T[i],A=par(m,t).A;for(let a=0;a<t;a++)for(let b=0;b<t;b++){let gram=patterns.reduce((s,B)=>s+B[i][a].reduce((z,x,h)=>z+x*B[i][b][h],0),0);assert(!cmp(add(A,mul(fac,mul(amp[i],R(gram)))),a===b?one:L),'actual shared-block within group Gram');stats.sharedMixedGramChecks++}}
let dedicated=T.reduce((s,t)=>s+Number(threshold(m,t,true,1n)),0);sharedMixed.push({m,T,pc,slots,blocks,dedicated,usedBlocks:blocks.length});stats.sharedMixedBanks++;stats.sharedMixedParts+=T.length}
return {stats,thresholds,near,equal,physical,mixed,sharedMixed};
})();console.log(JSON.stringify(result));
