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


function solve(P,N,q,v,w,rank,start){let n=P.length,L=score(P,q,v,w),Ev=P.map((_,s)=>envelope(L,N,s,rank)),E=unique(Ev.flatMap(a=>a.events.map(x=>x.t))),K=2*E.length+1,intervals=[],F=Array.from({length:K},()=>new Array(n));
for(let s=0;s<n;s++){let A=Ev[s],last=A.initial,l=0,B=[];function put(lo,hi,u){if(lo>hi)return;let p=B[B.length-1];if(p&&p.u===u&&p.hi+1===lo)p.hi=hi;else B.push({lo,hi,s,u})}
for(let e of A.events){let t=locate(E,e.t);assert(last===e.before);put(l,t-1,last);put(t,t,e.at);last=e.after;l=t+1}put(l,K-1,last);
for(let o of B){intervals.push(o);for(let k=o.lo;k<=o.hi;k++)F[k][s]=o.u}}
const bits=Math.max(1,Math.ceil(Math.log2(n+1))),BB=1n<<BigInt(bits),mask=BB-1n;
let maxNumerator=0,maxShift=0,maxExponent=0,maxCodeBits=0;
function dy(n,e=0){n=BigInt(n);if(n===0n)return [0n,0];let x=n<0n?-n:n,t=(x&-x).toString(2).length-1;n>>=BigInt(t);e+=t;
maxNumerator=Math.max(maxNumerator,(n<0n?-n:n).toString(2).length);maxShift=Math.max(maxShift,Math.abs(e));return [n,e]}
let dy0=dy(0);
function dadd(a,b){if(!a[0])return b;if(!b[0])return a;let e=Math.min(a[1],b[1]);return dy((a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e)}
function dneg(a){return [-a[0],a[1]]}
function dsub(a,b){return dadd(a,dneg(b))}
function Bmul(a,k){maxExponent=Math.max(maxExponent,Math.abs(k));return dy(a[0],a[1]+bits*k)}
function digit(s){return dy(s+1)}
function encode(path){let x=0n;for(let i=path.length-1;i>=0;i--)x=x*BB+BigInt(path[i]+1);return x}
function decode(x){let a=[];while(x){let j=Number(x&mask)-1;assert(j>=0&&j<n);a.push(j);x>>=BigInt(bits)}return a}
let nominal=path(F[locate(E,Q(zero))],start),nomCode=encode(nominal),seg=Array.from({length:4*K+4},()=>[]),placements=0;
function ins(i,l,r,a,b,x){if(a<=l&&r<=b){seg[i].push(x);placements++;return}let m=(l+r)>>1;if(a<=m)ins(2*i,l,m,a,b,x);if(b>m)ins(2*i+1,m+1,r,a,b,x)}
for(let o of intervals)ins(1,0,K-1,o.lo,o.hi,o);
let par=P.map((_,i)=>i),size=P.map(()=>1),power=P.map(()=>0),off=P.map(()=>dy0),mark=P.map(()=>0),id=P.map(()=>0),stk=[],unions=0,markers=0;
function find(x){let k=0,c=dy0;while(par[x]!==x){c=dadd(c,Bmul(off[x],k));k+=power[x];maxExponent=Math.max(maxExponent,Math.abs(k));x=par[x]}return [x,k,c]}
function apply(o){if(o.s===o.u){let [r]=find(o.s);stk.push({type:"mark",r,M:mark[r],I:id[r]});mark[r]++;id[r]+=o.s;markers++;return}
let [a,x,Cs]=find(o.s),[b,y,Cu]=find(o.u);assert(a!==b,"partial cycle");let k=y+1-x,c=Bmul(dsub(dadd(Bmul(Cu,1),digit(o.s)),Cs),-x);
if(size[a]>size[b]){[a,b]=[b,a];k=-k;c=dneg(Bmul(c,k))}
stk.push({type:"union",a,b,oldSize:size[b],oldMark:mark[b],oldId:id[b]});par[a]=b;power[a]=k;off[a]=c;size[b]+=size[a];mark[b]+=mark[a];id[b]+=id[a];unions++}
function undo(k){while(stk.length>k){let o=stk.pop();if(o.type==="mark"){mark[o.r]=o.M;id[o.r]=o.I}else{par[o.a]=o.a;power[o.a]=0;off[o.a]=dy0;size[o.b]=o.oldSize;mark[o.b]=o.oldMark;id[o.b]=o.oldId}}}
function query(s){let [a,k,c]=find(s);assert(mark[a]===1);let root=id[a],[b,j,d]=find(root);assert(a===b&&k-j>=0);let code=dadd(c,Bmul(dsub(digit(root),d),k-j));assert(code[0]>0n&&code[1]>=0);let x=code[0]<<BigInt(code[1]),len=k-j+1;maxCodeBits=Math.max(maxCodeBits,x.toString(2).length);assert(x>=1n<<BigInt(bits*(len-1))&&x<1n<<BigInt(bits*len));return {root,steps:len-1,code:x,len}}
function lprefix(a,lenA,b,lenB){let lo=0,hi=Math.min(lenA,lenB)+1;while(hi-lo>1){let k=(lo+hi)>>1;if((a>>BigInt(bits*(lenA-k)))===(b>>BigInt(bits*(lenB-k))))lo=k;else hi=k}return lo}
function lsuffix(a,lenA,b,lenB){let lo=0,hi=Math.min(lenA,lenB)+1;while(hi-lo>1){let k=(lo+hi)>>1,m=(1n<<BigInt(bits*k))-1n;if((a&m)===(b&m))lo=k;else hi=k}return lo}
let result=[],queries=0,pathChecks=0,suffixChecks=0,divChecks=0;
function dfs(i,l,r){let k=stk.length;for(let o of seg[i])apply(o);if(l===r){let ans=[];for(let s=0;s<n;s++){let A=query(s),p=path(F[l],s);assert(A.root===p.at(-1)&&A.steps===p.length-1&&A.code===encode(p));assert(String(decode(A.code))===String(p));ans.push([A.root,A.steps,A.code.toString(16)]);queries++;pathChecks++}
let A=query(start),p=path(F[l],start),k0=lprefix(A.code,A.len,nomCode,nominal.length),forward=lsuffix(A.code,A.len,nomCode,nominal.length),coalescence=k0?{label:Number((A.code>>BigInt(bits*(A.len-k0)))&mask)-1,nominalIndex:nominal.length-k0,actualStep:A.len-k0,commonSuffixLength:k0}:null,diver=forward===A.len&&forward===nominal.length?null:forward-1;
let k1=0;while(k1<Math.min(p.length,nominal.length)&&p[p.length-1-k1]===nominal[nominal.length-1-k1])k1++;assert(k0===k1);let ref=k1?{label:p[p.length-k1],nominalIndex:nominal.length-k1,actualStep:p.length-k1,commonSuffixLength:k1}:null;assert(JSON.stringify(ref)===JSON.stringify(coalescence));suffixChecks++;let d=0;while(d<Math.min(p.length,nominal.length)&&p[d]===nominal[d])d++;assert(diver===(d===p.length&&d===nominal.length?null:d-1));divChecks++;
result.push({ans,coalescence,firstDivergence:diver});
}else{let m=(l+r)>>1;dfs(2*i,l,m);dfs(2*i+1,m+1,r)}undo(k)}
dfs(1,0,K-1);
let all=[];for(let s=0;s<n;s++){let C=[s,...N[s]];for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)all.push(...roots(diff(L[C[i]],L[C[j]])))}
let probe=samples(unique(all)),affineChecks=0;for(let t of probe){let k=locate(E,t);for(let s=0;s<n;s++){assert(best(L,N,s,t,rank)===F[k][s]);affineChecks++}}
return {eventCount:E.length,events:E.map(serQ),cells:K,intervalCount:intervals.length,placements,unions,markers,queries,pathChecks,suffixChecks,divChecks,affineChecks,nominal,bits,maxNumerator,maxShift,maxExponent,maxCodeBits,result}}
let seed=942;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=[];function run(P,N,q,v,w,rank,start,name){let A=solve(P,N,q,v,w,rank,start);banks.push({P,N,q,v,w,rank,start,name,...A});return A}
for(let b=0;b<45;b++){let dim=2+rnd(2),n=3+rnd(6),P=[];while(P.length<n){let p=Array.from({length:dim},()=>rnd(17)-8);if(!P.some(q=>q.every((x,i)=>x===p[i])))P.push(p)}
let N=P.map((_,i)=>P.map((_,j)=>j).filter(j=>j!==i&&rnd(3)!==0)),q=Array.from({length:dim},()=>rnd(7)-3),v=Array.from({length:dim},()=>rnd(5)-2),w=Array.from({length:dim},()=>rnd(5)-2),rank=P.map((_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[rank[i],rank[j]]=[rank[j],rank[i]]}run(P,N,q,v,w,rank,rnd(n),"random quadratic")}
let T=run([[-1,0],[1,0],[0,3]],[[],[],[0,1]],[0,0],[0,0],[1,0],[0,1,2],2,"double-root singleton winner");assert(T.eventCount===1&&T.result[0].ans[2][0]===1&&T.result[1].ans[2][0]===0&&T.result[2].ans[2][0]===1);
let U=run([[-1,0],[1,0]],[[1],[0]],[0,0],[0,0],[1,0],[0,1],0,"double-root self-stop");assert(U.result[1].ans[0][0]===0&&U.result[0].ans[0][0]===1&&U.result[2].ans[0][0]===1);
run([[0,0,1],[0,0,-1],[2,2,0],[3,0,0]],[[1,2],[0,2],[0,1,3],[1,2]],[0,0,0],[1,0,0],[0,1,0],[2,1,0,3],0,"identical quadratic scores");
run([[0,0],[1,0],[0,1]],[[1,2],[0],[0]],[2,1],[0,0],[0,0],[0,1,2],0,"constant query");
for(let levels of [2,3,4,5]){let PP=[],NN=[];function addp(p){let i=PP.length;PP.push(p);NN.push([]);return i}let g=addp([0,40*levels+40]);for(let level=0;level<levels;level++){let Y=PP[g][1],a=addp([-3,Y-10]),b=addp([3,Y-9]),c=addp([1,Y-20]),next=addp([0,Y-40]);NN[g]=[a,b];NN[a]=[next];NN[b]=[c];NN[c]=[next];g=next}
let A=run(PP,NN,[0,0],[0,0],[1,0],PP.map((_,i)=>i),0,"quadratic layered reconvergence");assert(A.result.some(x=>x.coalescence&&x.coalescence.actualStep>x.coalescence.nominalIndex));}
let result={banks};if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1AffinePathCodeData",result);let sum=k=>banks.reduce((s,r)=>s+r[k],0);text({banks:banks.length,events:sum("eventCount"),cells:sum("cells"),intervals:sum("intervalCount"),placements:sum("placements"),queries:sum("queries"),paths:sum("pathChecks"),suffix:sum("suffixChecks"),divergence:sum("divChecks"),affineChecks:sum("affineChecks"),length:JSON.stringify(result).length})}