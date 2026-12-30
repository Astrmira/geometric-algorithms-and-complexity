/* Exact adaptive planar relative-oracle hard cap for a fixed annulus transcript.
   Interval endpoint arithmetic is rational or real quadratic only. */
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),rsq=a=>mul(a,a),zero=R(0),one=R(1),two=R(2);
function sqrtint(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function Q(a,b=zero,d=0n){if(!sgn(b)||d===0n)return {a,b:zero,d:0n};let v=sqrtint(d);if(v*v===d)return {a:add(a,mul(b,R(v))),b:zero,d:0n};return {a,b,d}}
function common(a,b){assert(!a.d||!b.d||a.d===b.d,"different fields arithmetic");return a.d||b.d}
function qa(a,b){let d=common(a,b);return Q(add(a.a,b.a),add(a.b,b.b),d)}
function qm(a,b){let d=common(a,b);return Q(add(mul(a.a,b.a),mul(mul(a.b,b.b),R(d))),add(mul(a.a,b.b),mul(a.b,b.a)),d)}
function s2(a,b,d){let A=sgn(a),B=d===0n?0:sgn(b);if(!B)return A;if(!A||A===B)return B;let C=cmp(rsq(a),mul(rsq(b),R(d)));return A*C}
function qs(a){return s2(a.a,a.b,a.d)}
function qc(a,b){let z=sub(a.a,b.a);if(a.d===b.d)return s2(z,sub(a.b,b.b),a.d);let x=a.b,y=neg(b.b),U=s2(z,x,a.d),V=b.d?sgn(y):0;if(!U)return V;if(!V||U===V)return U;let d=sub(add(rsq(z),mul(rsq(x),R(a.d))),mul(rsq(y),R(b.d))),e=mul(two,mul(z,x));return U*s2(d,e,a.d)}
function serQ(a){return [a.a.map(String),a.b.map(String),String(a.d)]}
function roots(P){let [C,B,A]=P.map((p,i)=>p[0]*P.reduce((s,q,j)=>i===j?s:s*q[1],1n));if(!A)return B?[Q(R(-C,B))]:[];let d=B*B-4n*A*C;if(d<0n)return [];let p=R(-B,2n*A),q=R(1,2n*A),r=[Q(p,neg(q),d),Q(p,q,d)];return r.sort(qc)}
function ps(P,x){return qs(qa(Q(P[0]),qm(x,qa(Q(P[1]),qm(x,Q(P[2]))))))}

function dotI(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function score(P,q,v,w){return P.map(p=>{let X=p.map(BigInt),Q0=q.map(BigInt),V=v.map(BigInt),W=w.map(BigInt);return [R(dotI(X,X)-2n*dotI(X,Q0)),R(-2n*dotI(X,V)),R(-2n*dotI(X,W))]})}
function diff(a,b){return a.map((x,i)=>sub(x,b[i]))}
function ev(P,t){return qa(Q(P[0]),qm(t,qa(Q(P[1]),qm(t,Q(P[2])))))}
function choose(L,a,b,s,t,rank){if(a===b)return a;let c=qc(ev(L[a],t),ev(L[b],t)),p=i=>i===s?-1:rank[i];return c<0||c===0&&p(a)<p(b)?a:b}
function best(L,N,s,t,rank){return [s,...N[s]].reduce((a,b)=>choose(L,a,b,s,t,rank))}
function unique(A){return A.sort(qc).filter((x,i)=>!i||qc(x,A[i-1])!==0)}
function between(a,b){if(a===null&&b===null)return Q(zero);if(a===null){let x=R(-1);while(qc(Q(x),b)>=0)x=mul(x,two);return Q(x)}if(b===null){let x=one;while(qc(Q(x),a)<=0)x=mul(x,two);return Q(x)}
let l=R(-1),h=one;while(qc(Q(l),a)>=0)l=mul(l,two);while(qc(Q(h),b)<=0)h=mul(h,two);while(true){let t=div(add(l,h),two),q=Q(t);if(qc(q,a)<=0)l=t;else if(qc(q,b)>=0)h=t;else return q}}
function samples(E){let B=[between(null,E[0]??null)];for(let i=0;i<E.length;i++){B.push(E[i]);B.push(between(E[i],E[i+1]??null))}return B}
function locate(E,t){let l=0,r=E.length;while(l<r){let m=(l+r)>>1;if(qc(E[m],t)<0)l=m+1;else r=m}return l<E.length&&qc(E[l],t)===0?2*l+1:2*l}
function winner(A,t){let E=A.events,l=0,r=E.length;while(l<r){let m=(l+r)>>1;if(qc(E[m].t,t)<0)l=m+1;else r=m}return l<E.length&&qc(E[l].t,t)===0?E[l].at:l?E[l-1].after:A.initial}
function envelope(L,N,s,rank){function rec(C){if(C.length===1)return {initial:C[0],events:[],size:1};let mid=C.length>>1,A=rec(C.slice(0,mid)),B=rec(C.slice(mid)),base=unique([...A.events.map(e=>e.t),...B.events.map(e=>e.t)]),cuts=base.slice();
for(let i=0;i<=base.length;i++){let l=i?base[i-1]:null,r=i<base.length?base[i]:null,t=between(l,r),u=winner(A,t),v=winner(B,t);for(let z of roots(diff(L[u],L[v])))if((l===null||qc(z,l)>0)&&(r===null||qc(z,r)<0))cuts.push(z)}
cuts=unique(cuts);let win=samples(cuts).map(t=>choose(L,winner(A,t),winner(B,t),s,t,rank)),events=[];
for(let i=0;i<cuts.length;i++){let [before,at,after]=win.slice(2*i,2*i+3);if(before!==at||at!==after)events.push({t:cuts[i],before,at,after})}
assert(win.filter((w,i)=>!i||w!==win[i-1]).length<=2*C.length-1,"DS2 bound failed");
return {initial:win[0],events,size:C.length}}
return rec([s,...N[s]])}
function path(F,s){let P=[s];while(F[s]!==s){s=F[s];assert(!P.includes(s),"cycle");P.push(s)}return P}


function solve(P,N,q,v,w,rank,start){let n=P.length,L=score(P,q,v,w),Ev=P.map((_,s)=>envelope(L,N,s,rank)),E=unique(Ev.flatMap(a=>a.events.map(x=>x.t))),K=2*E.length+1,intervals=[],F=Array.from({length:K},()=>new Array(n)),updates=Array.from({length:K},()=>[]);
for(let s=0;s<n;s++){let A=Ev[s],last=A.initial,l=0,B=[];function put(lo,hi,u){if(lo>hi)return;let p=B[B.length-1];if(p&&p.u===u&&p.hi+1===lo)p.hi=hi;else B.push({lo,hi,s,u})}
for(let e of A.events){let t=locate(E,e.t);assert(last===e.before);put(l,t-1,last);put(t,t,e.at);last=e.after;l=t+1}put(l,K-1,last);for(let o of B){intervals.push(o);updates[o.lo].push(o);for(let k=o.lo;k<=o.hi;k++)F[k][s]=o.u}}
let nc=locate(E,Q(zero)),nominal=path(F[nc],start),idx=new Map(nominal.map((s,i)=>[s,i])),key=P.map((_,i)=>idx.get(i)??-2);
let fa=P.map(()=>-1),ch=P.map(()=>[-1,-1]),sz=P.map(()=>1),marks=key.map(k=>k>=0?1:0),mx=key.slice(),rotations=0,accesses=0,cuts=0,links=0,searchDescents=0,queries=0;
let size=x=>x<0?0:sz[x],marked=x=>x<0?0:marks[x],maxkey=x=>x<0?-2:mx[x];
function pull(x){let [a,b]=ch[x];sz[x]=1+size(a)+size(b);marks[x]=(key[x]>=0?1:0)+marked(a)+marked(b);mx[x]=Math.max(key[x],maxkey(a),maxkey(b))}
function isRoot(x){let y=fa[x];return y<0||(ch[y][0]!==x&&ch[y][1]!==x)}
function rotate(x){rotations++;let y=fa[x],z=fa[y],k=ch[y][1]===x?1:0,b=ch[x][1-k];assert(ch[y][k]===x);if(!isRoot(y))ch[z][ch[z][1]===y?1:0]=x;fa[x]=z;ch[x][1-k]=y;fa[y]=x;ch[y][k]=b;if(b>=0)fa[b]=y;pull(y);pull(x)}
function splay(x){while(!isRoot(x)){let y=fa[x];if(!isRoot(y)){let z=fa[y];if((ch[y][1]===x)===(ch[z][1]===y))rotate(y);else rotate(x)}rotate(x)}}
function access(x){accesses++;let last=-1;for(let y=x;y>=0;){splay(y);let p=fa[y];ch[y][1]=last;if(last>=0)fa[last]=y;pull(y);last=y;y=p}splay(x)}
function cut(x){access(x);let a=ch[x][0];assert(a>=0,"cut root");ch[x][0]=-1;fa[a]=-1;pull(x);cuts++}
function link(x,y){access(x);assert(ch[x][0]===-1,"link nonroot");access(y);fa[x]=y;links++}
function aggregate(s){access(s);let steps=sz[s]-1,overlap=marks[s],r=s;while(ch[r][0]>=0){r=ch[r][0];searchDescents++}splay(r);return {root:r,steps,overlap}}
function firstAbove(s,k){access(s);if(mx[s]<=k)return null;let x=s,steps=0;
while(true){let [a,b]=ch[x];searchDescents++;if(maxkey(b)>k){x=b;continue}if(key[x]>k){steps+=size(b);let ans={label:x,nominalIndex:key[x],actualStep:steps};splay(x);return ans}steps+=size(b)+1;assert(maxkey(a)>k);x=a}}
let base=1;while(base<nominal.length)base*=2;let low=new Array(2*base).fill(Infinity),high=new Array(2*base).fill(-1);
function flag(i,on){let x=i+base;low[x]=on?i:Infinity;high[x]=on?i:-1;for(x>>=1;x;x>>=1){low[x]=Math.min(low[2*x],low[2*x+1]);high[x]=Math.max(high[2*x],high[2*x+1])}}
let fCur=P.map((_,i)=>i),result=[],divChecks=0,rejoinChecks=0,suffixChecks=0,rejoins=0,coalescences=0;
for(let cell=0;cell<K;cell++){let C=updates[cell];for(let o of C)if(fCur[o.s]!==o.s&&fCur[o.s]!==o.u)cut(o.s);
for(let o of C){if(fCur[o.s]!==o.u&&o.u!==o.s)link(o.s,o.u);fCur[o.s]=o.u;if(idx.has(o.s))flag(idx.get(o.s),o.u!==F[nc][o.s])}
assert(fCur.every((x,i)=>x===F[cell][i]));let ans=[];
for(let s=0;s<n;s++){let a=aggregate(s),p=path(F[cell],s);assert(a.root===p.at(-1)&&a.steps===p.length-1&&a.overlap===p.filter(x=>idx.has(x)).length,"aggregate mismatch");ans.push([a.root,a.steps,a.overlap]);queries++}
let p=path(F[cell],start),d=0;while(d<Math.min(p.length,nominal.length)&&p[d]===nominal[d])d++;let first=d===p.length&&d===nominal.length?null:d-1;
assert(first===(low[1]===Infinity?null:low[1]));divChecks++;let last=-1;for(let j=0;j<nominal.length;j++)if(fCur[nominal[j]]!==F[nc][nominal[j]])last=j;assert(last===high[1]);
let reunion=null;if(first!==null){reunion=firstAbove(start,first);let k=p.slice(first+1).findIndex(x=>idx.has(x)),ref=k<0?null:{label:p[first+1+k],nominalIndex:idx.get(p[first+1+k]),actualStep:first+1+k};assert(JSON.stringify(reunion)===JSON.stringify(ref),"revisit mismatch");if(reunion)rejoins++;rejoinChecks++}
let coalescence=firstAbove(start,high[1]);if(coalescence)coalescence={...coalescence,commonSuffixLength:nominal.length-coalescence.nominalIndex};
let k=0;while(k<Math.min(p.length,nominal.length)&&p[p.length-1-k]===nominal[nominal.length-1-k])k++;let ref=k?{label:p[p.length-k],nominalIndex:nominal.length-k,actualStep:p.length-k,commonSuffixLength:k}:null;assert(JSON.stringify(coalescence)===JSON.stringify(ref),"suffix mismatch");suffixChecks++;if(coalescence)coalescences++;
result.push({ans,firstDivergence:first,reunion,coalescence})}
let all=[];for(let s=0;s<n;s++){let C=[s,...N[s]];for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)all.push(...roots(diff(L[C[i]],L[C[j]])))}
let probe=samples(unique(all)),affineChecks=0;for(let t of probe){let k=locate(E,t);for(let s=0;s<n;s++){assert(best(L,N,s,t,rank)===F[k][s]);affineChecks++}}
return {eventCount:E.length,events:E.map(serQ),cells:K,intervalCount:intervals.length,links,cuts,accesses,rotations,searchDescents,queries,divChecks,rejoinChecks,rejoins,suffixChecks,coalescences,affineChecks,nominal,result}}
let seed=942;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];function run(P,N,q,v,w,rank,start,name){let A=solve(P,N,q,v,w,rank,start);banks.push({P,N,q,v,w,rank,start,name,...A});return A}
for(let b=0;b<45;b++){let dim=2+rnd(2),n=3+rnd(6),P=[];while(P.length<n){let p=Array.from({length:dim},()=>rnd(17)-8);if(!P.some(q=>q.every((x,i)=>x===p[i])))P.push(p)}
let N=P.map((_,i)=>P.map((_,j)=>j).filter(j=>j!==i&&rnd(3)!==0)),q=Array.from({length:dim},()=>rnd(7)-3),v=Array.from({length:dim},()=>rnd(5)-2),w=Array.from({length:dim},()=>rnd(5)-2),rank=P.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[rank[i],rank[j]]=[rank[j],rank[i]]}run(P,N,q,v,w,rank,rnd(n),"random quadratic")}
let T=run([[-1,0],[1,0],[0,3]],[[],[],[0,1]],[0,0],[0,0],[1,0],[0,1,2],2,"double-root singleton winner");assert(T.eventCount===1&&T.result[0].ans[2][0]===1&&T.result[1].ans[2][0]===0&&T.result[2].ans[2][0]===1);
let U=run([[-1,0],[1,0]],[[1],[0]],[0,0],[0,0],[1,0],[0,1],0,"double-root self-stop");assert(U.result[1].ans[0][0]===0&&U.result[0].ans[0][0]===1&&U.result[2].ans[0][0]===1);
run([[0,0,1],[0,0,-1],[2,2,0],[3,0,0]],[[1,2],[0,2],[0,1,3],[1,2]],[0,0,0],[1,0,0],[0,1,0],[2,1,0,3],0,"identical quadratic scores");
run([[0,0],[1,0],[0,1]],[[1,2],[0],[0]],[2,1],[0,0],[0,0],[0,1,2],0,"constant query");
for(let levels of [2,3,4,5]){let PP=[],NN=[];function addp(p){let i=PP.length;PP.push(p);NN.push([]);return i}let g=addp([0,40*levels+40]);for(let level=0;level<levels;level++){let Y=PP[g][1],a=addp([-3,Y-10]),b=addp([3,Y-9]),c=addp([1,Y-20]),next=addp([0,Y-40]);NN[g]=[a,b];NN[a]=[next];NN[b]=[c];NN[c]=[next];g=next}
let A=run(PP,NN,[0,0],[0,0],[1,0],PP.map((_,i)=>i),0,"quadratic layered reconvergence");assert(A.rejoins>0&&A.result.some(x=>x.reunion&&x.reunion.actualStep>x.reunion.nominalIndex)&&A.result.some(x=>x.coalescence&&x.coalescence.actualStep>x.coalescence.nominalIndex));}
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1LCTPathLawData",result);let sum=k=>banks.reduce((s,r)=>s+r[k],0);text({banks:banks.length,events:sum("eventCount"),cells:sum("cells"),intervals:sum("intervalCount"),links:sum("links"),cuts:sum("cuts"),accesses:sum("accesses"),rotations:sum("rotations"),searchDescents:sum("searchDescents"),queries:sum("queries"),divergence:sum("divChecks"),revisit:sum("rejoinChecks"),rejoins:sum("rejoins"),suffix:sum("suffixChecks"),coalescences:sum("coalescences"),affineChecks:sum("affineChecks"),length:JSON.stringify(result).length})}