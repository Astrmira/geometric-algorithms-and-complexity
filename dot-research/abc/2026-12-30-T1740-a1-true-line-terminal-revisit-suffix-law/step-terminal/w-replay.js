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
for(let e of A.events){let t=locate(E,e.t);assert(last===e.before);put(l,t-1,last);put(t,t,e.at);last=e.after;l=t+1}
put(l,K-1,last);for(let o of B){intervals.push(o);for(let k=o.lo;k<=o.hi;k++)F[k][s]=o.u}}
let seg=Array.from({length:4*K+4},()=>[]),placements=0;function ins(i,l,r,a,b,x){if(a<=l&&r<=b){seg[i].push(x);placements++;return}let m=(l+r)>>1;if(a<=m)ins(2*i,l,m,a,b,x);if(b>m)ins(2*i+1,m+1,r,a,b,x)}
let nominal=path(F[locate(E,zero)],start),idx=new Map(nominal.map((s,i)=>[s,i]));
for(let o of intervals){ins(1,0,K-1,o.lo,o.hi,o);if(idx.has(o.s)&&o.u!==F[locate(E,zero)][o.s])ins(1,0,K-1,o.lo,o.hi,{div:idx.get(o.s)})}
let par=P.map((_,i)=>i),size=P.map(()=>1),pot=P.map(()=>0),mark=P.map(()=>0),id=P.map(()=>0),stk=[],depthMin=Infinity,unions=0,markers=0;
function find(x){let d=0;while(par[x]!==x){d+=pot[x];x=par[x]}return [x,d]}
function apply(o){if(o.div!==undefined){stk.push({type:"min",old:depthMin});depthMin=Math.min(depthMin,o.div);return}
if(o.s===o.u){let [r]=find(o.s);stk.push({type:"mark",r,M:mark[r],I:id[r]});mark[r]++;id[r]+=o.s;markers++;return}
let [a,x]=find(o.s),[b,y]=find(o.u);assert(a!==b,"partial cycle");let d=1-x+y;if(size[a]>size[b]){[a,b]=[b,a];d=-d}
stk.push({type:"union",a,b,oldSize:size[b],oldMark:mark[b],oldId:id[b]});par[a]=b;pot[a]=d;size[b]+=size[a];mark[b]+=mark[a];id[b]+=id[a];unions++}
function undo(k){while(stk.length>k){let o=stk.pop();if(o.type==="min")depthMin=o.old;else if(o.type==="mark"){mark[o.r]=o.M;id[o.r]=o.I}else{par[o.a]=o.a;pot[o.a]=0;size[o.b]=o.oldSize;mark[o.b]=o.oldMark;id[o.b]=o.oldId}}}
let result=[],queries=0,divChecks=0;
function dfs(i,l,r){let k=stk.length;for(let o of seg[i])apply(o);if(l===r){
let ans=[];for(let s=0;s<n;s++){let [a,x]=find(s);assert(mark[a]===1);let root=id[a],[b,y]=find(root);assert(a===b&&x-y>=0);let pathB=path(F[l],s);assert(pathB.at(-1)===root&&pathB.length-1===x-y);ans.push([root,x-y]);queries++}
let p=path(F[l],start),d=0;while(d<Math.min(p.length,nominal.length)&&p[d]===nominal[d])d++;let expected=d===p.length&&d===nominal.length?null:d-1;assert((depthMin===Infinity?null:depthMin)===expected,"divergence mismatch");divChecks++;result.push({ans,firstDivergence:expected});
}else{let m=(l+r)>>1;dfs(2*i,l,m);dfs(2*i+1,m+1,r)}undo(k)}
dfs(1,0,K-1);
// Independent exact all pair local crossing arrangement, not only envelope events.
let all=[];for(let s=0;s<n;s++){let C=[s,...N[s]];for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){let a=L[C[i]],b=L[C[j]];if(a.a!==b.a)all.push(R(b.b-a.b,a.a-b.a))}}
let probe=samples(unique(all)),affineChecks=0;for(let t of probe){let k=locate(E,t);for(let s=0;s<n;s++){assert(best(L,N,s,t,rank)===F[k][s],"missed envelope event");affineChecks++}}
return {eventCount:E.length,events:E.map(ser),cells:K,intervalCount:intervals.length,placements,unions,markers,queries,divChecks,affineChecks,nominal,result}}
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
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1LineStepData",result);let sum=k=>banks.reduce((s,r)=>s+r[k],0);text({banks:banks.length,events:sum("eventCount"),cells:sum("cells"),intervals:sum("intervalCount"),placements:sum("placements"),unions:sum("unions"),markers:sum("markers"),queries:sum("queries"),divChecks:sum("divChecks"),affineChecks:sum("affineChecks"),len:JSON.stringify(result).length})}