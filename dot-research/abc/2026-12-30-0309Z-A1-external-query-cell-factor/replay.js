/* Exact planar local-min-cell approximation factors for finite Euclidean graph search. */
const assert=(x,s)=>{if(!x)throw Error(s||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),rsq=a=>mul(a,a),Vsub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sq=a=>dot(a,a),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function sqrtint(n){assert(n>=0n);if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
const zero=R(0),one=R(1);
function Q(a,b=zero,d=0n){if(!sgn(b)||d===0n)return {a,b:zero,d:0n};let v=sqrtint(d);if(v*v===d)return {a:add(a,mul(b,R(v))),b:zero,d:0n};return {a,b,d}}
function common(a,b){assert(!a.d||!b.d||a.d===b.d,"different fields arithmetic");return a.d||b.d}
function qa(a,b){let d=common(a,b);return Q(add(a.a,b.a),add(a.b,b.b),d)}
function qn(a){return Q(neg(a.a),neg(a.b),a.d)}
function qm(a,b){let d=common(a,b);return Q(add(mul(a.a,b.a),mul(mul(a.b,b.b),R(d))),add(mul(a.a,b.b),mul(a.b,b.a)),d)}
function qd(a,b){let d=common(a,b),norm=sub(rsq(b.a),mul(rsq(b.b),R(d)));assert(sgn(norm));return qm(a,Q(div(b.a,norm),div(neg(b.b),norm),d))}
function s2(a,b,d){let A=sgn(a),B=d===0n?0:sgn(b);if(!B)return A;if(!A||A===B)return B;let C=cmp(rsq(a),mul(rsq(b),R(d)));return A*C}
function qs(a){return s2(a.a,a.b,a.d)}
function qc(a,b){let z=sub(a.a,b.a);if(a.d===b.d)return s2(z,sub(a.b,b.b),a.d);let x=a.b,y=neg(b.b),U=s2(z,x,a.d),V=b.d?sgn(y):0;if(!U)return V;if(!V||U===V)return U;let d=sub(add(rsq(z),mul(rsq(x),R(a.d))),mul(rsq(y),R(b.d))),e=mul(R(2),mul(z,x));return U*s2(d,e,a.d)}
function qsum(A){return A.reduce(qa,Q(zero))}
function ser(a){return [a.a.map(String),a.b.map(String),String(a.d)]}
function roots(A,B,C){if(!A)return B?[Q(R(-C,B))]:[];let d=B*B-4n*A*C;if(d<0n)return [];let p=R(-B,2n*A),r=[Q(p,R(-1,2n*A),d)];if(d)r.push(Q(p,R(1,2n*A),d));return r}
function facets(P,s,neighbors){let base=P[s],V=neighbors.map(u=>({u,v:Vsub(P[u],base)})),F=[];for(let {u,v} of V){let dir=[-v[1],v[0]],lo=null,hi=null,ok=true;for(let {v:w} of V){let A=2n*dot(w,dir),B=sq(w)-dot(w,v);if(!A){if(B<0n){ok=false;break}}else{let r=R(B,A);if(A>0n){if(hi===null||cmp(r,hi)<0)hi=r}else if(lo===null||cmp(r,lo)>0)lo=r}}
if(ok&&!(lo!==null&&hi!==null&&cmp(lo,hi)>0))F.push({u,v,dir,lo,hi,facet:lo===null||hi===null||cmp(lo,hi)<0})}return F}
function qpoint(s,F,x){return F.v.map((v,i)=>qa(Q(add(R(s[i]),R(v,2n))),qm(Q(R(F.dir[i])),x)))}
const qdist=(x,p)=>qsum(x.map((a,i)=>{let z=qa(a,Q(R(-p[i])));return qm(z,z)}));
function local(P,N,s,q){let a=qdist(q,P[s]);return N[s].every(u=>qc(a,qdist(q,P[u]))<=0)}
function exact(P,N){let n=P.length,required=P.map((_,s)=>facets(P,s,P.map((_,i)=>i).filter(i=>i!==s)).filter(f=>f.facet).map(f=>f.u)),allQuery=required.every((a,s)=>a.every(u=>N[s].includes(u))),miss=null;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&!N[s].some(u=>sq(Vsub(P[u],P[t]))<sq(Vsub(P[s],P[t])))){miss=[s,t];break}
if(miss){assert(!allQuery);return {infinite:true,miss,required,allQuery:false}}
let best=Q(one),witness=null,facetChecks=0,candidateChecks=0,stationaryChecks=0;for(let s=0;s<n;s++)for(let F of facets(P,s,N[s])){facetChecks++;let A=sq(F.v);for(let t=0;t<n;t++)if(t!==s){let w=Vsub(P[t],P[s]),E=-2n*dot(F.dir,w),K=sq(w)-dot(F.v,w),xs=[];if(F.lo!==null)xs.push({x:Q(F.lo),kind:"endpoint"});if(F.hi!==null)xs.push({x:Q(F.hi),kind:"endpoint"});
for(let x of roots(4n*E,8n*K,-E)){if((F.lo===null||qc(x,Q(F.lo))>=0)&&(F.hi===null||qc(x,Q(F.hi))<=0)){xs.push({x,kind:"stationary"});stationaryChecks++}}
for(let {x,kind} of xs){candidateChecks++;let q=qpoint(P[s],F,x),a=qdist(q,P[s]),b=qdist(q,P[t]);assert(qs(b)>0&&local(P,N,s,q));let z=qd(a,b);if(qc(z,best)>0){best=z;witness={s,t,q,kind,neighbor:F.u,param:x}}}}}
assert((qc(best,Q(one))===0)===allQuery);
if(witness){let {s,t,q}=witness,b=qdist(q,P[t]);assert(P.every(p=>qc(b,qdist(q,p))<=0));}
return {infinite:false,best,witness,required,allQuery,facetChecks,candidateChecks,stationaryChecks}}
function serialize(A){if(A.infinite)return A;let w=A.witness;return {...A,best:ser(A.best),witness:w?{...w,q:w.q.map(ser),param:ser(w.param)}:null}}
let seed=77349;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gen(n){let P=[];while(P.length<n){let p=[BigInt(rnd(51)-25),BigInt(rnd(53)-26)];if(!P.some(q=>q[0]===p[0]&&q[1]===p[1]))P.push(p)}return P}
function probe(P,N,A,count){let checks=0;for(let i=0;i<count;i++){let q=[Q(R(rnd(141)-70,2)),Q(R(rnd(143)-71,2))],d=P.map(p=>qdist(q,p)),near=d.reduce((a,b)=>qc(a,b)<0?a:b);
for(let s=0;s<P.length;s++)if(qs(near)>0&&local(P,N,s,q)){let z=qd(d[s],near);if(!A.infinite)assert(qc(z,A.best)<=0);checks++}}return checks}
function run(P,N,name){let A=exact(P,N),checks=probe(P,N,A,120);return {P:P.map(p=>p.map(String)),N,name,A:serialize(A),checks}}
let Rbank=[];for(let b=0;b<55;b++){let n=3+rnd(5),P=gen(n),N=Array.from({length:n},()=>[]);if(b%3===0){for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&rnd(3)===0)N[s].push(t)}else if(b%3===1){for(let s=0;s<n;s++)for(let t=s+1;t<n;t++)if(rnd(4)===0){N[s].push(t);N[t].push(s)}for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t&&!N[s].some(u=>sq(Vsub(P[u],P[t]))<sq(Vsub(P[s],P[t])))){N[s].push(t);if(!N[t].includes(s))N[t].push(s)}}else{N=P.map((_,s)=>facets(P,s,P.map((_,i)=>i).filter(i=>i!==s)).filter(f=>f.facet).map(f=>f.u));if(b%2===1){let s=rnd(n);if(N[s].length)N[s].splice(rnd(N[s].length),1)}}
Rbank.push(run(P,N,b%3===0?"random directed":b%3===1?"repair undirected":"facet graph or deletion"))}
// Co-circular square: weak diagonals not required.
Rbank.push(run([[0n,0n],[2n,0n],[2n,2n],[0n,2n]],[[1,3],[0,2],[1,3],[2,0]],"square rim only"));
let families=[];for(let h of [4,8,16,32,64,128,256]){let M=1n<<BigInt(h),L=10n*M,P=[[L,0n],[3n*(2n*M-1n),4n*(2n*M-1n)],[0n,0n]],N=[[1],[0,2],[1]],D=[sq(Vsub(P[0],P[1])),sq(Vsub(P[1],P[2])),sq(Vsub(P[0],P[2]))];assert(new Set(D.map(String)).size===3&&D[0]<D[2]&&D[1]<D[2]);let q=[Q(zero),Q(R(-10))];assert(local(P,N,0,q));let near=qdist(q,P[2]);assert(qc(near,qdist(q,P[0]))<0&&qc(near,qdist(q,P[1]))<0);let badRatio=qd(qdist(q,P[0]),near),A=exact(P,N);assert(!A.infinite&&qc(badRatio,Q(R(M*M)))>=0&&qc(A.best,badRatio)>=0);families.push({h,P:P.map(p=>p.map(String)),q:[0,-10],nominalScale:String(L),lowerRatio2:ser(badRatio),A:serialize(A)})}
let result={banks:Rbank,families};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("A1ExternalQueryFactorResult",result);text({banks:Rbank.length,infinite:Rbank.filter(r=>r.A.infinite).length,exact:Rbank.filter(r=>r.A.allQuery).length,checks:Rbank.reduce((s,r)=>s+r.checks,0),facets:Rbank.reduce((s,r)=>s+(r.A.facetChecks??0),0),candidates:Rbank.reduce((s,r)=>s+(r.A.candidateChecks??0),0),stationary:Rbank.reduce((s,r)=>s+(r.A.stationaryChecks??0),0),families:families.length})}
