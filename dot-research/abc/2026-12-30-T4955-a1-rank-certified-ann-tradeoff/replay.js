'use strict';const result=(()=>{
let stats={asserts:0,lowerBanks:0,lowerRanges:0,lowerComparisons:0,traceBanks:0,fmCalls:0,fmRows:0,realTraces:0,maskChecks:0,hittingLists:0,allWitnessChecks:0,hierarchyBanks:0,hierarchies:0,layerSearches:0,rankChecks:0,trueMoves:0,tieBanks:0,probabilityMasks:0,prefixChecks:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);
function solveR(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<n&&!sgn(M[j][k]))j++;if(j===n)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<n;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}return M.map(x=>x[n])}

function combinations(n,k){let L=[];function f(A,j){if(A.length===k){L.push(A);return}for(let i=j;i<=n-k+A.length;i++)f([...A,i],i+1)}f([],0);return L}
function rectangular(A,b){let n=A[0].length,m=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<m&&!sgn(M[j][k]))j++;if(j===m)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<m;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}for(let j=n;j<m;j++)if(sgn(M[j][n]))return null;return range(n).map(i=>M[i][n])}
function canonical(a,b,s){let P=[...a,b],l=P.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=P.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);if(g===0n)g=1n;let c=v.map(x=>x/g);return {a:c.slice(0,-1).map(x=>R(x)),b:R(c.at(-1)),s,key:c.join(',')}}
function fm(A,d){stats.fmCalls++;function rec(A,d){stats.fmRows+=A.length;if(d===0)return A.every(R=>sgn(R.b)>0||!R.s&&!sgn(R.b))?[]:null;let P=A.filter(r=>sgn(r.a[d-1])>0),N=A.filter(r=>sgn(r.a[d-1])<0),Z=A.filter(r=>!sgn(r.a[d-1])).map(r=>canonical(r.a.slice(0,-1),r.b,r.s)),L=[];
for(let p of P)for(let n of N){let a=p.a.slice(0,-1).map((x,i)=>add(mul(neg(n.a[d-1]),x),mul(p.a[d-1],n.a[i]))),b=add(mul(neg(n.a[d-1]),p.b),mul(p.a[d-1],n.b));L.push(canonical(a,b,p.s||n.s))}
let map=new Map();for(let r of [...Z,...L]){let t=map.get(r.key);if(!t||r.s&&!t.s)map.set(r.key,r)}let x=rec([...map.values()],d-1);if(x===null)return null;let lo=null,hi=null,sl=false,sh=false;for(let r of A){let a=r.a[d-1],b=sub(r.b,D(r.a.slice(0,-1),x));if(!sgn(a)){if(sgn(b)<0||!sgn(b)&&r.s)return null;continue}let q=div(b,a);if(sgn(a)>0){if(hi===null||cmp(q,hi)<0){hi=q;sh=r.s}else if(!cmp(q,hi))sh=sh||r.s}else{if(lo===null||cmp(q,lo)>0){lo=q;sl=r.s}else if(!cmp(q,lo))sl=sl||r.s}}
let y=zero;if(lo!==null&&hi!==null){if(cmp(lo,hi)>0||!cmp(lo,hi)&&(sl||sh))return null;y=div(add(lo,hi),two)}else if(lo!==null)y=add(lo,one);else if(hi!==null)y=sub(hi,one);let v=[...x,y];assert(A.every(r=>cmp(D(r.a,v),r.b)<0||!r.s&&!cmp(D(r.a,v),r.b)),'exact FM reconstruction satisfies every original inequality');return v}return rec(A.map(r=>canonical(r.a,r.b,r.s)),d)}

const pop=m=>{let p=0;while(m){m&=m-1;p++}return p},minR=A=>A.reduce((x,y)=>cmp(x,y)<=0?x:y),maxR=A=>A.reduce((x,y)=>cmp(x,y)>=0?x:y),stereo=t=>{let t2=mul(t,t),v=add(one,t2);return [div(sub(one,t2),v),div(mul(two,t),v)]}
let lower=[],traces=[],hierarchy=[],probability=[];
for(let g of [1,2,3,5,8,12])for(let r of [0,1,3,7]){
let C=range(g).map(j=>stereo(R(j+1,g+1))),P=[],groups=[];
for(let j=0;j<g;j++){let L=[];for(let a=0;a<r+1+(j===0&&r>=1?1:0);a++){L.push(P.length);P.push(stereo(add(R(j+1,g+1),R(2*a-r,100*(g+1)*(r+2)))))}groups.push(L)}
assert(new Set(P.map(keyP)).size===P.length&&P.every(p=>!cmp(N(p),one)),'actual distinct unit displacements');
let qs=[];for(let j=0;j<g;j++){let own=groups[j],out=range(P.length).filter(i=>!own.includes(i)),hi=minR(own.map(i=>D(C[j],P[i]))),lo=maxR([zero,...out.map(i=>D(C[j],P[i]))]);assert(cmp(lo,hi)<0,'strict separating actual cap');let c=div(add(lo,hi),two),q=scale(C[j],div(one,mul(two,c)));for(let i=0;i<P.length;i++){assert((cmp(mul(two,D(q,P[i])),N(P[i]))>0)===own.includes(i),'actual Euclidean closer range');stats.lowerComparisons++}qs.push(coord(q));stats.lowerRanges++}
assert(Math.floor(P.length/(r+1))===g,'same n lower');stats.lowerBanks++;lower.push({g,r,points:P.map(coord),queries:qs,groups})}
let stocks=[
[[1,0],[2,0],[-1,0],[0,1],[0,-2]],
[[2,1],[3,-1],[-2,3],[-3,-2],[1,4],[4,1]],
[[1,1],[3,0],[2,3],[-2,4],[-3,1],[0,-3],[2,-2]],
[[1,0,0],[2,0,0],[-1,0,0],[0,2,0],[0,-3,0],[0,0,2]],
[[1,1,1],[2,0,1],[1,2,0],[-2,-1,3],[0,1,-2],[2,-3,1],[-4,1,0]],
[[1,0,0],[0,1,0],[0,0,1],[-1,-1,-1],[1,1,0],[1,0,1],[0,1,1],[2,2,2]]
];
for(let raw of stocks){let P=raw.map(p=>p.map(x=>R(x))),n=P.length,d=P[0].length,full=(1<<n)-1,feasible=[],witnesses=[];
for(let mask=0;mask<=full;mask++){let rows=P.map((p,i)=>({a:scale(p,R(mask&(1<<i)?-2:2)),b:mul(N(p),R(mask&(1<<i)?-1:1)),s:true})),q=fm(rows,d);if(q===null)continue;feasible.push(mask);witnesses.push(coord(q));for(let i=0;i<n;i++){assert((cmp(mul(two,D(P[i],q)),N(P[i]))>0)===!!(mask&(1<<i)),'all strict physical query memberships');stats.allWitnessChecks++}stats.realTraces++}
assert(feasible.includes(0)&&feasible.length<=(n+1)**d,'true trace count');let H=[];
for(let r=0;r<=n;r++){let heavy=feasible.filter(m=>pop(m)>r),best=n+1,lists=[];for(let s=0;s<=full;s++){stats.maskChecks++;if(pop(s)>best||!heavy.every(m=>m&s))continue;if(pop(s)<best){best=pop(s);lists=[]}lists.push(s)}assert(lists.length>0&&lists.every(s=>heavy.every(m=>s&m)));stats.hittingLists+=lists.length;H.push({r,heavy:heavy.length,best,allOptimal:lists})}
traces.push({points:raw,feasible,witnesses,H});stats.traceBanks++}
const H=3,HW=[4n,2n,1n,1n],DS=(p,q)=>p.reduce((s,x,i)=>s+(x-q[i])**2,0),bsum=A=>A.reduce((a,b)=>a+b,0n);
for(let [name,X,q] of [
['spaced',[0,1,3,5,9,17,33],[20,2,1]],
['tie',[-10,-4,-2,0,2,4,10],[0,3,0]],
['exact',[0,1,2,4,8,16,32],[8,0,0]],
['external',[1000,1001,1002,1003,1004,1005,1006],[0,0,0]]
])for(let r of [0,1,2,3]){
let P=X.map(x=>[x,0,0]),n=P.length,A=P.map(p=>DS(p,q)),ord=range(n).sort((i,j)=>A[i]-A[j]||i-j),cache=new Map();
if(new Set(A).size<n)stats.tieBanks++;
function layer(mask){if(cache.has(mask))return cache.get(mask);let I=range(n).filter(i=>mask&(1<<i)),G=new Map();for(let i of I){let j=I.indexOf(i);G.set(i,[I[j-r-1],I[j+r+1]].filter(x=>x!==undefined));if(G.get(i).every(x=>A[x]>=A[i]))assert(I.filter(x=>A[x]<A[i]).length<=r,'true line rank cap at every possible source for this query')}let g={I,G};cache.set(mask,g);return g}
let total=0n,DENO=8n**BigInt(n),L=range(H+1).map(()=>({size:0n,arcs:0n,moves:0n,top:0n,closer:0n})),maxHop=0,hist=Array(n).fill(0n);
function run(h,w){let top=Math.max(...h),M=range(top+1).map(k=>range(n).reduce((m,i)=>m|(h[i]>=k?1<<i:0),0)),s=layer(M[top]).I[0],all=0;
for(let k=top;k>=0;k--){let mask=M[k],plus=k<top?M[k+1]:0,{I,G}=layer(mask),z=L[k],entry=s,closer=I.filter(i=>A[i]<A[s]).length;
assert(I.includes(s),'actual lower entry');z.size+=w*BigInt(I.length);z.arcs+=w*BigInt(I.reduce((a,i)=>a+G.get(i).length,0));
if(plus){let upper=layer(plus).I;assert(upper.filter(i=>A[i]<A[s]).length<=r,'actual rank-R upper sink');let o=ord.filter(i=>mask&(1<<i)),j=o.filter(i=>plus&(1<<i))[r],bound=j===undefined?I.length:o.indexOf(j);assert(closer<=bound,'strict closer prefix never crosses (R+1)-th retention');z.closer+=w*BigInt(closer);stats.rankChecks++}
let moves=0;while(true){let v=s;for(let j of G.get(s))if(A[j]<A[v])v=j;if(v===s)break;assert(A[v]<A[s]&&A[v]<A[entry]);s=v;moves++;assert(moves<=closer,'true moves within strict prefix')}
assert(I.filter(i=>A[i]<A[s]).length<=r,'real lower rank sink');if(plus)z.moves+=w*BigInt(moves);else z.top+=w*BigInt(moves);all+=moves;stats.layerSearches++;stats.trueMoves+=moves}
assert(all<=n-1,'global strict descent');total+=w;hist[all]+=w;maxHop=Math.max(maxHop,all);stats.hierarchies++}
function rec(h,w){if(h.length===n){run(h,w);return}for(let j=0;j<=H;j++)rec([...h,j],w*HW[j])}rec([],1n);assert(total===DENO&&bsum(hist)===DENO);
for(let k=0;k<=H;k++){let z=L[k];assert(z.size*2n**BigInt(k)===BigInt(n)*DENO);if(k<H){assert(z.closer<=BigInt(2*(r+1)-1)*DENO&&z.moves<=z.closer,'retention expected prefix bound');assert(2n*z.top<=DENO,'empty next half contribution')}else assert(!z.moves&&!z.closer&&z.top<=z.size,'capped top')}
const S=x=>ser(R(x,DENO));hierarchy.push({name,P,q,r,cap:H,maxHop,meanMoves:S(bsum(L.map(z=>z.moves+z.top))),meanArcs:S(bsum(L.map(z=>z.arcs))),hist:hist.map(S),layers:L.map(z=>Object.fromEntries(Object.entries(z).map(([k,v])=>[k,S(v)])))});stats.hierarchyBanks++}
for(let m=1;m<=14;m++){let total=2n**BigInt(m);for(let r=0;r<=Math.min(5,m);r++){let count=0n,exp=0n,top=0n,hist=Array(m+1).fill(0n);for(let s=0;s<(1<<m);s++){let successes=range(m).filter(i=>s&(1<<i)),k=successes.length>r?successes[r]:m;hist[k]++;if(!s)top+=BigInt(m);else exp+=BigInt(k);count++;stats.probabilityMasks++}assert(count===total&&exp<=BigInt(2*(r+1)-1)*total&&2n*top<=total,'exact truncated negative binomial and empty top bounds');for(let k=1;k<=m;k++){let bad=0n;for(let s=0;s<(1<<k);s++)if(pop(s)<=r)bad++;assert(bad*4n**BigInt(k)<=2n**BigInt(r+k)*3n**BigInt(k),'binomial exponential moment bound');stats.prefixChecks++}probability.push({m,r,expectedNonemptyPrefix:ser(R(exp,total)),expectedEmptyTop:ser(R(top,total)),hist:hist.map(x=>String(x))})}}
return {stats,lower,traces,hierarchy,probability};

})();console.log(JSON.stringify(result));
