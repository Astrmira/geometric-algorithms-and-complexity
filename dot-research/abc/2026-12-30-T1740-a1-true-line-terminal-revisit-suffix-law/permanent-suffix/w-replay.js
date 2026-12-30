/* Exact line-query path step/terminal law via inclusive affine envelopes and rollback potentials. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},zero=R(0),one=R(1),ser=a=>a.map(String);
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function score(P,q,v){return P.map(p=>{let w=p.map((x,i)=>BigInt(x-q[i])),V=v.map(BigInt);return {a:-2n*dot(V,w),b:dot(w,w)}})}
function val(L,t){return add(mul(R(L.a),t),R(L.b))}
function best(L,N,s,t,rank){let A=[s,...N[s]],priority=i=>i===s?-1:rank[i];return A.reduce((a,b)=>{let c=cmp(val(L[a],t),val(L[b],t));return c<0||(c===0&&priority(a)<priority(b))?a:b})}
function envelope(L,N,s,rank){let A=[s,...N[s]].map(i=>({...L[i],i,p:i===s?-1:rank[i]}));A.sort((a,b)=>a.a<b.a?-1:a.a>b.a?1:a.b<b.b?-1:a.b>b.b?1:a.p-b.p);A=A.filter((x,i)=>!i||A[i-1].a!==x.a);
let H=[];function turn(a,b,c){return (b.a-a.a)*(c.b-a.b)-(b.b-a.b)*(c.a-a.a)}
for(let x of A){while(H.length>=2&&turn(H[H.length-2],H[H.length-1],x)<0n)H.pop();H.push(x)}
let events=[];for(let l=0;l+1<H.length;){let r=l+1,t=R(H[l].b-H[r].b,H[r].a-H[l].a);while(r+1<H.length&&cmp(t,R(H[r].b-H[r+1].b,H[r+1].a-H[r].a))===0)r++;
let at=H.slice(l,r+1).reduce((a,b)=>a.p<b.p?a:b).i;events.push({t,before:H[r].i,at,after:H[l].i});l=r}events.reverse();return {initial:H[H.length-1].i,events}}
function unique(A){return A.sort(cmp).filter((a,i)=>!i||cmp(a,A[i-1])!==0)}
function locate(E,t){let l=0,r=E.length;while(l<r){let m=(l+r)>>1;if(cmp(E[m],t)<0)l=m+1;else r=m}return l<E.length&&cmp(E[l],t)===0?2*l+1:2*l}
function samples(E){if(!E.length)return [zero];let B=[sub(E[0],one)];for(let i=0;i<E.length;i++){B.push(E[i]);B.push(i+1<E.length?div(add(E[i],E[i+1]),R(2)):add(E[i],one))}return B}
function path(F,s){let P=[s];while(F[s]!==s){s=F[s];assert(!P.includes(s),"cycle");P.push(s)}return P}

function solve(P,N,q,v,rank,start){let n=P.length,L=score(P,q,v),Ev=P.map((_,s)=>envelope(L,N,s,rank)),E=unique(Ev.flatMap(a=>a.events.map(x=>x.t))),K=2*E.length+1,intervals=[],F=Array.from({length:K},()=>new Array(n));
for(let s=0;s<n;s++){let A=Ev[s],last=A.initial,l=0,B=[];function put(lo,hi,u){if(lo>hi)return;let p=B[B.length-1];if(p&&p.u===u&&p.hi+1===lo)p.hi=hi;else B.push({lo,hi,s,u})}
for(let e of A.events){let t=locate(E,e.t);assert(last===e.before);put(l,t-1,last);put(t,t,e.at);last=e.after;l=t+1}put(l,K-1,last);
for(let o of B){intervals.push(o);for(let k=o.lo;k<=o.hi;k++)F[k][s]=o.u}}
let nc=locate(E,zero),nominal=path(F[nc],start),idx=new Map(nominal.map((s,i)=>[s,i])),marks=P.map((_,i)=>idx.has(i)?1:0),seg=Array.from({length:4*K+4},()=>[]),placements=0;
let I0=new Map(),suffix=new Map(),lo=0,hi=K-1;for(let s of nominal){let A=intervals.filter(o=>o.s===s&&o.u===F[nc][s]);assert(A.length===1&&A[0].lo<=nc&&A[0].hi>=nc,"noninterval winner");I0.set(s,A[0])}
for(let i=nominal.length-1;i>=0;i--){let s=nominal[i],o=I0.get(s);lo=Math.max(lo,o.lo);hi=Math.min(hi,o.hi);assert(lo<=nc&&hi>=nc);suffix.set(s,[lo,hi])}
function ins(i,l,r,a,b,x){if(a<=l&&r<=b){seg[i].push(x);placements++;return}let m=(l+r)>>1;if(a<=m)ins(2*i,l,m,a,b,x);if(b>m)ins(2*i+1,m+1,r,a,b,x)}
for(let o of intervals){ins(1,0,K-1,o.lo,o.hi,{...o,F:0});if(!idx.has(o.s))ins(1,0,K-1,o.lo,o.hi,{...o,F:1});else if(o.u!==F[locate(E,zero)][o.s])ins(1,0,K-1,o.lo,o.hi,{div:idx.get(o.s),u:o.u})}
for(let s of nominal)ins(1,0,K-1,0,K-1,{s,u:s,F:1});
for(let o of intervals){if(!idx.has(o.s))ins(1,0,K-1,o.lo,o.hi,{...o,F:2});else{let [a,b]=suffix.get(o.s);if(o.lo<a)ins(1,0,K-1,o.lo,Math.min(o.hi,a-1),{...o,F:2});if(o.hi>b)ins(1,0,K-1,Math.max(o.lo,b+1),o.hi,{...o,F:2})}}
for(let [s,[a,b]] of suffix)ins(1,0,K-1,a,b,{s,u:s,F:2});
let unions=0,markers=0,depthMin=null,stackMin=[];
function makeDSU(){let par=P.map((_,i)=>i),size=P.map(()=>1),pot=P.map(()=>[0,0]),mark=P.map(()=>0),id=P.map(()=>0),stk=[];
function find(x){let d=[0,0];while(par[x]!==x){d[0]+=pot[x][0];d[1]+=pot[x][1];x=par[x]}return [x,d]}
function apply(o){if(o.s===o.u){let [r]=find(o.s);stk.push({type:"mark",r,M:mark[r],I:id[r]});mark[r]++;id[r]+=o.s;markers++;return}
let [a,x]=find(o.s),[b,y]=find(o.u);assert(a!==b,"partial cycle");let d=[1-x[0]+y[0],marks[o.s]-x[1]+y[1]];
if(size[a]>size[b]){[a,b]=[b,a];d=d.map(x=>-x)}stk.push({type:"union",a,b,oldSize:size[b],oldMark:mark[b],oldId:id[b]});par[a]=b;pot[a]=d;size[b]+=size[a];mark[b]+=mark[a];id[b]+=id[a];unions++}
function snap(){return stk.length}
function undo(k){while(stk.length>k){let o=stk.pop();if(o.type==="mark"){mark[o.r]=o.M;id[o.r]=o.I}else{par[o.a]=o.a;pot[o.a]=[0,0];size[o.b]=o.oldSize;mark[o.b]=o.oldMark;id[o.b]=o.oldId}}}
function query(s){let [a,x]=find(s);assert(mark[a]===1);let root=id[a],[b,y]=find(root);assert(a===b&&x[0]-y[0]>=0);return {root,steps:x[0]-y[0],overlap:x[1]-y[1]+marks[root]}}
return {apply,snap,undo,query}}
let DS=[makeDSU(),makeDSU(),makeDSU()],result=[],queries=0,divChecks=0,rejoinChecks=0,overlapChecks=0,rejoins=0,noRejoins=0,coalescenceChecks=0,coalescences=0,revisitNotPermanent=0;
function dfs(i,l,r){let k=DS.map(x=>x.snap()),m0=stackMin.length;for(let o of seg[i])if(o.div!==undefined){stackMin.push(depthMin);if(depthMin===null||o.div<depthMin.div)depthMin=o}else DS[o.F].apply(o);
if(l===r){let ans=[];for(let s=0;s<n;s++){let A=DS[0].query(s),pathB=path(F[l],s);assert(pathB.at(-1)===A.root&&pathB.length-1===A.steps);assert(pathB.filter(s=>marks[s]).length===A.overlap);ans.push([A.root,A.steps,A.overlap]);queries++;overlapChecks++}
let p=path(F[l],start),d=0;while(d<Math.min(p.length,nominal.length)&&p[d]===nominal[d])d++;let expected=d===p.length&&d===nominal.length?null:d-1;assert((depthMin===null?null:depthMin.div)===expected);divChecks++;
let reunion=null;if(depthMin!==null){let k=depthMin.div,u=depthMin.u;assert(u===F[l][nominal[k]]);
if(u!==nominal[k]){let A=DS[1].query(u);if(idx.has(A.root)){assert(idx.get(A.root)>k);reunion={label:A.root,nominalIndex:idx.get(A.root),actualStep:k+1+A.steps}}}
let first=p.slice(k+1).findIndex(s=>idx.has(s)),ref=first<0?null:{label:p[k+1+first],nominalIndex:idx.get(p[k+1+first]),actualStep:k+1+first};assert(JSON.stringify(reunion)===JSON.stringify(ref));if(reunion)rejoins++;else noRejoins++;rejoinChecks++}
let A=DS[2].query(start),coalescence=null;if(idx.has(A.root)){let [a,b]=suffix.get(A.root);if(a<=l&&l<=b){let ni=idx.get(A.root);coalescence={label:A.root,nominalIndex:ni,actualStep:A.steps,commonSuffixLength:nominal.length-ni}}}
let common=0;while(common<Math.min(p.length,nominal.length)&&p[p.length-1-common]===nominal[nominal.length-1-common])common++;let ref=common===0?null:{label:p[p.length-common],nominalIndex:nominal.length-common,actualStep:p.length-common,commonSuffixLength:common};assert(JSON.stringify(coalescence)===JSON.stringify(ref),"permanent suffix mismatch");coalescenceChecks++;if(coalescence)coalescences++;if(reunion&&(!coalescence||reunion.actualStep<coalescence.actualStep))revisitNotPermanent++;
result.push({ans,firstDivergence:expected,reunion,coalescence});
}else{let m=(l+r)>>1;dfs(2*i,l,m);dfs(2*i+1,m+1,r)}
for(let j=0;j<3;j++)DS[j].undo(k[j]);while(stackMin.length>m0)depthMin=stackMin.pop()}
dfs(1,0,K-1);
let all=[];for(let s=0;s<n;s++){let C=[s,...N[s]];for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){let a=L[C[i]],b=L[C[j]];if(a.a!==b.a)all.push(R(b.b-a.b,a.a-b.a))}}
let probe=samples(unique(all)),affineChecks=0;for(let t of probe){let k=locate(E,t);for(let s=0;s<n;s++){assert(best(L,N,s,t,rank)===F[k][s]);affineChecks++}}
return {eventCount:E.length,events:E.map(ser),cells:K,intervalCount:intervals.length,placements,unions,markers,queries,divChecks,rejoinChecks,overlapChecks,rejoins,noRejoins,coalescenceChecks,coalescences,revisitNotPermanent,affineChecks,nominal,result}}
let seed=712771;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];function run(P,N,q,v,rank,start,name){let A=solve(P,N,q,v,rank,start);banks.push({P,N,q,v,rank,start,name,...A});return A}
for(let b=0;b<55;b++){let dim=2+rnd(2),n=3+rnd(6),P=[];while(P.length<n){let p=Array.from({length:dim},()=>rnd(17)-8);if(!P.some(q=>q.every((x,i)=>x===p[i])))P.push(p)}
let N=P.map((_,i)=>P.map((_,j)=>j).filter(j=>j!==i&&rnd(3)!==0)),q=Array.from({length:dim},()=>rnd(7)-3),v=Array.from({length:dim},()=>rnd(5)-2),rank=P.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[rank[i],rank[j]]=[rank[j],rank[i]]}run(P,N,q,v,rank,rnd(n),"random")}
let P=[[0,1],[-1,0],[1,0],[0,3]],N=[[1,2],[0,2],[0,1],[0,1,2]];let T=run(P,N,[0,0],[1,0],[0,1,2,3],3,"singleton tie/self priority");
let k=T.events.findIndex(x=>x[0]==="0");assert(k>=0);assert(T.result[2*k+1].ans[3][0]===0); // middle line wins at point, self 0 stops there
run([[0,1],[0,-1],[2,0],[3,0]],[[1,2],[0,2],[0,1,3],[1,2]],[0,0],[1,0],[2,1,0,3],0,"identical affine lines");
run([[0,0],[1,0],[0,1]],[[1,2],[0],[0]],[2,1],[0,0],[0,1,2],0,"constant query");
let n=32,PS=Array.from({length:n},(_,i)=>[i,0]),NS=PS.map((_,i)=>i===0?Array.from({length:n-1},(_,j)=>j+1):[]);
let star=run(PS,NS,[0,1],[1,0],PS.map((_,i)=>i),0,"linear output star");assert(star.eventCount===n-1);
let re=run([[0,12],[-4,4],[4,4],[0,0]],[[1,2],[3],[3],[]],[-1,0],[1,0],[0,1,2,3],0,"explicit reconvergence");assert(re.rejoins>0);
let nr=run([[0,12],[-4,4],[4,4]],[[1,2],[],[]],[-1,0],[1,0],[0,1,2],0,"explicit no reunion");assert(nr.noRejoins>0);
for(let levels of [2,3,4,5,6,7]){let PP=[],NN=[];function addp(p){let i=PP.length;PP.push(p);NN.push([]);return i}let g=addp([0,40*levels+40]);for(let level=0;level<levels;level++){let Y=PP[g][1],a=addp([-3,Y-10]),b=addp([3,Y-9]),c=addp([1,Y-20]),next=addp([0,Y-40]);NN[g]=[a,b];NN[a]=[next];NN[b]=[c];NN[c]=[next];g=next}
let A=run(PP,NN,[0,0],[1,0],PP.map((_,i)=>i),0,"layered reconvergence with extra detour");assert(A.rejoins>0);assert(A.result.some(x=>x.reunion&&x.reunion.actualStep>x.reunion.nominalIndex));}
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1LineCoalescenceData",result);let sum=k=>banks.reduce((s,r)=>s+r[k],0);text({banks:banks.length,events:sum("eventCount"),cells:sum("cells"),intervals:sum("intervalCount"),placements:sum("placements"),unions:sum("unions"),markers:sum("markers"),queries:sum("queries"),divChecks:sum("divChecks"),rejoinChecks:sum("rejoinChecks"),overlapChecks:sum("overlapChecks"),rejoins:sum("rejoins"),noRejoins:sum("noRejoins"),coalescenceChecks:sum("coalescenceChecks"),coalescences:sum("coalescences"),revisitNotPermanent:sum("revisitNotPermanent"),affineChecks:sum("affineChecks"),len:JSON.stringify(result).length})}