'use strict';const result=(()=>{
let stats={asserts:0,projectionCalls:0,activeSubsets:0,feasibleProjections:0,witnessChecks:0,convexChecks:0,initialRows:0,insertChecks:0,insertEdges:0,insertUnchangedCerts:0,deleteRows:0,nonneighborDeleteRows:0,deletedTargetCerts:0,atRiskCerts:0,retainedCerts:0,deleteRepairEdges:0,deleteRecheckValid:0,fullRechecks:0,dynamicBanks:0,globalBanks:0,globalOuter:0,globalInsertionForced:0,globalQuadInvalidations:0,genericBanks:0,randomPerturbAttempts:0,proxyBanks:0,proxyTargets:0,proxyCerts:0,proxyForeignComparisons:0,proxyOwnForced:0,projectionEquality:0,quadraticBanks:0,quadraticGenericBanks:0,quadraticOldArcs:0,quadraticForcedCross:0,quadraticNewCross:0,quadraticProjectionChecks:0,coordinateDriftBanks:0,coordinateDriftWitnesses:0,genericTriples:0,exactRelayBanks:0,exactRelayTargets:0,exactRelayWitnesses:0};const assert=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sgn(sub(a,b)),zero=R(0),one=R(1),two=R(2),V=(x,y)=>[R(x),R(y)],va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),d2=(p,q)=>norm(vs(p,q)),cr=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),ori=(a,b,c)=>sgn(cr(vs(b,a),vs(c,a))),ser=a=>a.map(String),coord=p=>p.map(a=>a.map(String)),keyP=p=>p.map(a=>a.join("/")).join(",");

const D=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero),N=a=>D(a,a),zeroVec=d=>Array.from({length:d},()=>zero),sum=V=>V.reduce(add,zero),range=n=>Array.from({length:n},(_,i)=>i);
function solveR(A,b){let n=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<n&&!sgn(M[j][k]))j++;if(j===n)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<n;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}return M.map(x=>x[n])}

function combinations(n,k){let L=[];function f(A,j){if(A.length===k){L.push(A);return}for(let i=j;i<=n-k+A.length;i++)f([...A,i],i+1)}f([],0);return L}
function rectangular(A,b){let n=A[0].length,m=A.length,M=A.map((v,i)=>[...v,b[i]]);for(let k=0;k<n;k++){let j=k;while(j<m&&!sgn(M[j][k]))j++;if(j===m)return null;[M[k],M[j]]=[M[j],M[k]];let f=M[k][k];M[k]=M[k].map(x=>div(x,f));for(let j=0;j<m;j++)if(j!==k){let g=M[j][k];if(sgn(g))M[j]=M[j].map((x,i)=>sub(x,mul(g,M[k][i])))}}for(let j=n;j<m;j++)if(sgn(M[j][n]))return null;return range(n).map(i=>M[i][n])}
function canonical(a,b,s){let P=[...a,b],l=P.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=P.map(x=>x[0]*(l/x[1])),g=v.reduce((s,x)=>gcd(s,x),0n);if(g===0n)g=1n;let c=v.map(x=>x/g);return {a:c.slice(0,-1).map(x=>R(x)),b:R(c.at(-1)),s,key:c.join(',')}}
function fm(A,d){stats.fmCalls++;function rec(A,d){stats.fmRows+=A.length;if(d===0)return A.every(R=>sgn(R.b)>0||!R.s&&!sgn(R.b))?[]:null;let P=A.filter(r=>sgn(r.a[d-1])>0),N=A.filter(r=>sgn(r.a[d-1])<0),Z=A.filter(r=>!sgn(r.a[d-1])).map(r=>canonical(r.a.slice(0,-1),r.b,r.s)),L=[];
for(let p of P)for(let n of N){let a=p.a.slice(0,-1).map((x,i)=>add(mul(neg(n.a[d-1]),x),mul(p.a[d-1],n.a[i]))),b=add(mul(neg(n.a[d-1]),p.b),mul(p.a[d-1],n.b));L.push(canonical(a,b,p.s||n.s))}
let map=new Map();for(let r of [...Z,...L]){let t=map.get(r.key);if(!t||r.s&&!t.s)map.set(r.key,r)}let x=rec([...map.values()],d-1);if(x===null)return null;let lo=null,hi=null,sl=false,sh=false;for(let r of A){let a=r.a[d-1],b=sub(r.b,D(r.a.slice(0,-1),x));if(!sgn(a)){if(sgn(b)<0||!sgn(b)&&r.s)return null;continue}let q=div(b,a);if(sgn(a)>0){if(hi===null||cmp(q,hi)<0){hi=q;sh=r.s}else if(!cmp(q,hi))sh=sh||r.s}else{if(lo===null||cmp(q,lo)>0){lo=q;sl=r.s}else if(!cmp(q,lo))sl=sl||r.s}}
let y=zero;if(lo!==null&&hi!==null){if(cmp(lo,hi)>0||!cmp(lo,hi)&&(sl||sh))return null;y=div(add(lo,hi),two)}else if(lo!==null)y=add(lo,one);else if(hi!==null)y=sub(hi,one);let v=[...x,y];assert(A.every(r=>cmp(D(r.a,v),r.b)<0||!r.s&&!cmp(D(r.a,v),r.b)),'exact FM reconstruction satisfies every original inequality');return v}return rec(A.map(r=>canonical(r.a,r.b,r.s)),d)}

const sq=x=>mul(x,x),absR=a=>sgn(a)<0?neg(a):a,DS=(p,q)=>N(vs(p,q)),minR=A=>A.reduce((a,b)=>cmp(a,b)<=0?a:b),maxR=A=>A.reduce((a,b)=>cmp(a,b)>=0?a:b),wOf=u=>scale(u,div(one,N(u))),pop=m=>{let n=0;while(m){m&=m-1;n++}return n};let dynamic=[],global=[],proxy=[],equal=[];
function params(P,i,j,l2){let u=vs(P[j],P[i]),a=sub(l2,one);return {c:scale(u,div(l2,a)),r2:div(mul(l2,N(u)),sq(a)),w:wOf(u)}}
function directCheck(P,i,j,S,l2,C){let {c,r2,w}=params(P,i,j,l2),W=C.ids.map(k=>wOf(vs(P[k],P[i]))),mu=C.mu;assert(C.ids.length<=P[i].length&&C.ids.every(k=>S.includes(k))&&mu.every(x=>sgn(x)>=0),'small witness labels/positive conic');let nu=zeroVec(P[i].length);W.forEach((v,k)=>nu=va(nu,scale(v,mu[k])));let p=vs(c,nu);assert(W.every(v=>!cmp(D(v,p),R(1,2)))&&cmp(N(nu),r2)>=0,'local certificate equality and true separation');stats.witnessChecks++;
let sumMu=sum(mu);assert(sgn(sumMu)>0);let v=scale(nu,div(one,sumMu)),alpha=sub(one,div(one,l2)),f=sub(D(w,v),mul(div(alpha,two),N(w)));assert(sgn(f)>=0&&cmp(sq(f),div(mul(N(w),N(v)),l2))>=0,'independent convex inverted certificate');stats.convexChecks++}
function certificate(P,i,j,S,l2){let {c,r2}=params(P,i,j,l2),W=S.map(k=>wOf(vs(P[k],P[i]))),d=P[i].length;stats.projectionCalls++;
for(let h=0;h<=Math.min(d,S.length);h++)for(let T of combinations(S.length,h)){stats.activeSubsets++;let mu=[];if(h){let gram=T.map(a=>T.map(b=>D(W[a],W[b]))),rhs=T.map(k=>sub(D(W[k],c),R(1,2)));mu=solveR(gram,rhs);if(mu===null||mu.some(x=>sgn(x)<0))continue}let nu=zeroVec(d);T.forEach((k,x)=>nu=va(nu,scale(W[k],mu[x])));let p=vs(c,nu);if(W.some(v=>cmp(D(v,p),R(1,2))>0))continue;assert(T.every(k=>!cmp(D(W[k],p),R(1,2))),'true active projection equality');stats.feasibleProjections++;let ok=cmp(N(nu),r2);if(ok<0)return {ok:false,p,r2,dist2:N(nu)};if(ok===0)stats.projectionEquality++;let C={ok:true,ids:T.map(k=>S[k]),mu};directCheck(P,i,j,S,l2,C);return C}
throw Error('no projection')}
function row(P,i,I,l2){let S=[];for(let j of I)if(j!==i){let C=certificate(P,i,j,S,l2);if(!C.ok)S.push(j)}
for(let z of S.slice()){let T=S.filter(x=>x!==z);if(I.filter(j=>j!==i).every(j=>certificate(P,i,j,T,l2).ok))S=T}
let C=new Map();for(let j of I)if(i!==j){let r=certificate(P,i,j,S,l2);assert(r.ok);C.set(j,r)}stats.initialRows++;return {S,C}}
const compact=r=>({S:r.S,cert:[...r.C].map(([j,c])=>({j,ids:c.ids,mu:c.mu.map(ser)}))});
function full(P,G,I,l2){for(let i of I)for(let j of I)if(i!==j){assert(certificate(P,i,j,G.get(i).S,l2).ok,'independent full physical graph check');directCheck(P,i,j,G.get(i).S,l2,G.get(i).C.get(j));stats.fullRechecks++}}
for(let [raw,insert,l2,del] of [
[[[0,0],[1,0],[2,0],[0,1],[0,2]],[1,1],R(9,4),5],
[[[1,1],[3,0],[2,3],[-2,4],[-3,1]],[0,0],R(25,16),2],
[[[0,0,0],[1,0,0],[0,2,0],[0,0,3],[2,3,1]],[1,1,1],R(4),0],
[[[1,0,0],[0,1,0],[0,0,1],[-1,-1,-1],[1,1,0]],[0,0,0],R(9,4),5],
[[[0,0],[2,0],[3,0]],[1,0],R(9,4),3]
]){let P=[...raw,insert].map(p=>p.map(x=>R(x))),n=P.length,z=n-1,I=range(n-1),G=new Map();for(let i of I)G.set(i,row(P,i,I,l2));full(P,G,I,l2);let before=I.map(i=>compact(G.get(i)));
for(let i of I){let r=G.get(i),C=certificate(P,i,z,r.S,l2);stats.insertChecks++;if(!C.ok){r.S.push(z);C=certificate(P,i,z,r.S,l2);assert(C.ok,'new direct neighbor always certificate');stats.insertEdges++}for(let [j,w] of r.C){directCheck(P,i,j,r.S,l2,w);stats.insertUnchangedCerts++}r.C.set(z,C)}
G.set(z,row(P,z,range(n),l2));I=range(n);full(P,G,I,l2);let inserted=I.map(i=>compact(G.get(i)));
I=I.filter(i=>i!==del);G.delete(del);let changes=[];
for(let i of I){let r=G.get(i),affected=r.S.includes(del),lost=[],added=[];stats.deleteRows++;if(!affected)stats.nonneighborDeleteRows++;r.S=r.S.filter(j=>j!==del);r.C.delete(del);stats.deletedTargetCerts++;
for(let [j,C] of r.C){if(C.ids.includes(del)){assert(affected);lost.push(j);stats.atRiskCerts++}else{directCheck(P,i,j,r.S,l2,C);stats.retainedCerts++}}
for(let j of lost){let C=certificate(P,i,j,r.S,l2);if(!C.ok){assert(!r.S.includes(j));r.S.push(j);added.push(j);stats.deleteRepairEdges++;C=certificate(P,i,j,r.S,l2);assert(C.ok)}else stats.deleteRecheckValid++;r.C.set(j,C)}changes.push({i,affected,lost,added});}
full(P,G,I,l2);dynamic.push({P:P.map(coord),l2:ser(l2),before,inserted,del,changes,final:I.map(i=>({i,row:compact(G.get(i))}))});stats.dynamicBanks++}
// exact endpoint equality for source0, targets1 and selected proxy a rational radius ratio
// lambda=3/2, target u=1, selected v=6/5 (physical). Sink threshold q=3/5; ratio at q=3/5 =3/2.
{let P=[[zero],[one],[R(6,5)]],l2=R(9,4),C=certificate(P,0,1,[2],l2);assert(C.ok,'strict open bad ball tangent to sink halfspace is valid');assert(C.ids.length===1);equal.push({P:P.map(coord),C:{ids:C.ids,mu:C.mu.map(ser)}})}
function sphere(t){let d=add(one,sq(t));return [div(mul(two,t),d),div(sub(one,sq(t)),d)]}
function generic(P,scale0){let den=100000003,seed=12637;function rn(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%1009-504}
for(let a=0;a<100;a++){let Q=P.map((p,i)=>i===0?p:p.map(x=>add(x,mul(scale0,R(rn(),den))))),set=new Set();let pass=true;for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let b=DS(Q[i],Q[j]),key=b.join('/');if(set.has(key)||sgn(b)===0)pass=false;set.add(key)}
for(let i=0;i<Q.length&&pass;i++)for(let j=0;j<i&&pass;j++)for(let k=0;k<j;k++){let u=vs(Q[i],Q[k]),v=vs(Q[j],Q[k]);if(!sgn(sub(mul(N(u),N(v)),sq(D(u,v))))){pass=false;break}stats.genericTriples++}
stats.randomPerturbAttempts++;if(pass)return Q}throw Error('no generic perturbed stock')}
for(let m of [4,7,10,16])for(let perturb of [false,true]){let lambda=R(3,2),l2=sq(lambda),delta=R(1,20),dirs=range(m).map(i=>sphere(R(i+1,m+1))),P=[[zero,zero],...dirs,...dirs.map(u=>scale(u,delta))];if(perturb){P=generic(P,R(1,10));stats.genericBanks++}
let z=P[0],outer=range(m).map(i=>i+1),inner=range(m).map(i=>m+1+i),maxInner=maxR(inner.map(j=>DS(P[j],z))),minOuter=minR(outer.map(j=>DS(P[j],z))),bound=div(sq(sub(lambda,one)),mul(R(4),l2));assert(cmp(maxInner,mul(bound,minOuter))<0,'strict center prevents every inner bad query if center not improving');
for(let i=0;i<m;i++){let x=outer[i],q=scale(dirs[i],delta),a=DS(P[x],q);assert(cmp(a,mul(l2,DS(z,q)))>0&&outer.every(j=>j===x||cmp(DS(P[j],q),a)>0),'generic actual insertion forced new center edge');stats.globalInsertionForced++;
let S=outer.filter(j=>j!==x).concat([0]);for(let j of inner){assert(cmp(a,mul(l2,DS(P[j],q)))>0,'every actual inner target lambda good at same outer witness');assert(S.filter(k=>k!==0).every(k=>cmp(DS(P[k],q),a)>0),'no original outer constraint improves at witness');stats.globalQuadInvalidations++}}
global.push({m,perturb,lambda:ser(lambda),stock:P.map(coord),forcedInsertion:m,forcedInvalidations:m*m,forcedRepairRows:m});stats.globalBanks++;stats.globalOuter+=m}
function stereo(z){let a=N(z),den=add(one,a);return [...scale(z,div(two,den)),div(sub(one,a),den)]}
for(let d of [2,3,4])for(let L of [256,512,1024]){let alpha=R(1,L*L),c2=sub(one,alpha),l2=div(one,c2),num=Math.floor(L/200)+1,Z=[];function rec(z){if(z.length===d-1){Z.push(z);return}for(let j=0;j<num;j++)rec([...z,R(2*j,L)])}rec([]);let U=Z.map(stereo),g=U.length,e=range(d).map(i=>i===d-1?one:zero),relay=scale(e,R(1,2)),V=U.map(u=>scale(u,add(one,mul(two,alpha)))),q=U.map(u=>scale(u,div(add(one,alpha),two))),mixW=mul(R(4),alpha),C=[];
for(let i=0;i<g;i++){let u=U[i],v=va(scale(wOf(V[i]),sub(one,mixW)),scale(wOf(relay),mixW)),f=sub(D(u,v),div(alpha,two));assert(!cmp(N(u),one)&&cmp(D(u,e),R(199,200))>=0&&sgn(f)>0&&cmp(sq(f),mul(c2,N(v)))>0,'actual strict two-neighbor mixture certificate');stats.proxyCerts++;let a=N(q[i]);assert(cmp(a,mul(l2,DS(q[i],u)))>0&&cmp(DS(q[i],relay),a)<0,'actual own target lambda bad, relay improves');for(let j=0;j<g;j++){assert(cmp(DS(q[i],V[j]),a)>0,'no proxy true improvement after relay deletion');if(j!==i){assert(cmp(DS(q[i],U[j]),a)>0,'foreign target strictly no improvement');stats.proxyForeignComparisons++}}stats.proxyOwnForced++}
proxy.push({d,L,g,alpha:ser(alpha),lambda2:ser(l2),relay:coord(relay),firstU:coord(U[0]),lastU:coord(U.at(-1)),firstProxy:coord(V[0]),lastProxy:coord(V.at(-1)),mix:ser(mixW)});stats.proxyBanks++;stats.proxyTargets+=g}

let quadratic=[],drift=[];
for(let m of [3,5,8,12])for(let perturb of [false,true]){
let h=R(1,5*(m-1)),eps=div(sq(h),R(8)),l2=add(one,eps),a=range(m).map(i=>add(R(-1,10),mul(R(i),h))),P=[[zero,zero,zero],...a.map(x=>[x,zero,R(-1)]),...a.map(y=>[zero,y,one])],n=P.length,PL=range(m).map(i=>i+1),QL=range(m).map(i=>m+i+1),complete=new Set([0,PL[0],PL.at(-1),QL[0],QL.at(-1)]),G=range(n).map(i=>{if(complete.has(i))return range(n).filter(j=>j!==i);if(i<=m)return [i-1,i+1,0,QL[0],QL.at(-1)];return [i-1,i+1,0,PL[0],PL.at(-1)]}),oldArcs=G.reduce((s,g)=>s+g.length,0);assert(oldArcs===20*m-20,'linear predelete graph arcs');
let safeEta=div(mul(sq(eps),mul(sq(h),h)),R(20000)),base=P;
if(perturb){P=generic(P,safeEta);stats.quadraticGenericBanks++;assert(P.every((p,i)=>cmp(DS(p,base[i]),sq(safeEta))<=0),'certified small actual drift')}
let checks=0;for(let i=0;i<n;i++)if(!complete.has(i))for(let j=0;j<n;j++)if(i!==j){
let C=certificate(P,i,j,G[i],l2);assert(C.ok,'all-query predelete physical graph remains lambda-valid');checks++;stats.quadraticProjectionChecks++}
let forced=0,newEdges=0;
for(let i=0;i<m;i++)for(let j=0;j<m;j++){let x=PL[i],y=QL[j],z=div(sub(sq(a[i]),sq(a[j])),R(4));
for(let dir of [1,-1]){let q=[a[i],a[j],add(z,mul(R(dir),eps))],s=dir===1?x:y,t=dir===1?y:x,A=DS(q,P[s]),B=DS(q,P[t]);assert(cmp(A,mul(l2,B))>0,'strict true target lambda good after center deletion');assert(range(n).filter(k=>k!==0&&k!==s&&k!==t).every(k=>cmp(DS(q,P[k]),A)>0),'sole strict real improving cross target after deletion');forced++;stats.quadraticForcedCross++;if(!G[s].includes(t)){newEdges++;stats.quadraticNewCross++}}}
assert(forced===2*m*m&&newEdges>=2*(m-2)*(m-2),'quadratic forced actual additions');
quadratic.push({m,perturb,h:ser(h),eps:ser(eps),lambda2:ser(l2),eta:ser(safeEta),P:P.map(coord),G,oldArcs,checks,forced,newEdges});stats.quadraticBanks++;stats.quadraticOldArcs+=oldArcs}
function verifyDrift(P,G,C0,C1,coefs){
let n=P.length,d=P[0].length,l2=div(one,sq(C1)),D2=maxR(range(n).flatMap(i=>range(i).map(j=>DS(P[i],P[j])))),delta0=one;assert(range(n).every(i=>range(i).every(j=>cmp(DS(P[i],P[j]),one)>=0)),'rational minimum distance bound');
let eta=div(mul(sub(C0,C1),sub(one,C1)),mul(R(256),D2)),P2=P.map((p,i)=>p.map((x,j)=>add(x,mul(div(eta,R(d+1)),R((i+j)%2?1:-1)))));assert(P.every((p,i)=>cmp(DS(p,P2[i]),sq(eta))<=0),'small actual drift');
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let C=coefs(i,j),w=wOf(vs(P[j],P[i])),v=zeroVec(d),w2=wOf(vs(P2[j],P2[i])),v2=zeroVec(d);for(let k=0;k<C.ids.length;k++){v=va(v,scale(wOf(vs(P[C.ids[k]],P[i])),C.weights[k]));v2=va(v2,scale(wOf(vs(P2[C.ids[k]],P2[i])),C.weights[k]))}
assert(!cmp(sum(C.weights),one)&&C.weights.every(x=>sgn(x)>=0));let alpha=sub(one,sq(C1)),slack=mul(div(mul(sub(C0,C1),sub(one,C1)),two),N(w)),old=sub(D(w,v),add(mul(div(alpha,two),N(w)),slack));assert(sgn(old)>=0&&cmp(sq(old),mul(sq(C1),mul(N(w),N(v))))>=0,'same old witness exact increased factor margin algebra');
let fresh=sub(D(w2,v2),add(mul(div(alpha,two),N(w2)),div(slack,two)));assert(sgn(fresh)>=0&&cmp(sq(fresh),mul(sq(C1),mul(N(w2),N(v2))))>=0,'actual perturbed same weights retain half margin');
let c=certificate(P2,i,j,G[i],l2);assert(c.ok,'independent all-query verification under actual drift');stats.coordinateDriftWitnesses++}
drift.push({n,P:P.map(coord),P2:P2.map(coord),G,C0:ser(C0),C1:ser(C1),eta:ser(eta)});stats.coordinateDriftBanks++}
{
let P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>p.map(x=>R(x))),G=[[1,3],[0,2],[1,3],[0,2]];
verifyDrift(P,G,one,R(4,5),(i,j)=>G[i].includes(j)?{ids:[j],weights:[one]}:{ids:G[i],weights:[R(1,2),R(1,2)]})}
{
let P=[[0,0,0],[1,0,0],[0,2,0],[0,0,3],[2,3,1],[-2,-1,6]].map(p=>p.map(x=>R(x))),L=P.map((p,i)=>row(P,i,range(P.length),R(9,4))),G=L.map(r=>r.S);
verifyDrift(P,G,R(2,3),R(1,2),(i,j)=>{let C=L[i].C.get(j),s=sum(C.mu);return {ids:C.ids,weights:C.mu.map(x=>div(x,s))}})}

let exactRelay=[];
for(let m of [1,3,7,16,33]){let W=[[zero,R(2)],[R(-1),zero],[one,zero],...range(m).map(i=>{let x=add(R(-1,4),R(i+1,2*(m+1)));return [x,sub(one,sq(x))]})],P=W.map(wOf),oldSelected=[0,1,2],targets=range(m).map(i=>i+3),witnesses=[];
for(let i of targets){let w=W[i],x=w[0],tz=div(w[1],two),tr=div(add(sub(one,tz),x),two),tl=sub(sub(one,tz),tr);assert([tz,tl,tr].every(a=>sgn(a)>=0)&&!cmp(sum([tz,tl,tr]),one));let hull=va(va(scale(W[0],tz),scale(W[1],tl)),scale(W[2],tr));assert(hull.every((v,j)=>!cmp(v,w[j])),'all original targets in selected exact convex hull');
let e=[mul(two,x),one],h=D(e,w),other=maxR([zero,...range(W.length).filter(j=>j!==i&&j!==0).map(j=>D(e,W[j]))]);assert(cmp(h,other)>0,'unique exposed target after relay deletion');let q=scale(e,div(one,add(h,other))),a=N(q);assert(cmp(DS(q,P[i]),a)<0,'real inverted target is improving');for(let j=1;j<W.length;j++)if(j!==i){assert(cmp(DS(q,P[j]),a)>0,'real inverted foreign stations strictly non-improving');stats.exactRelayWitnesses++}witnesses.push({i,bary:[ser(tz),ser(tl),ser(tr)],q:coord(q)});stats.exactRelayTargets++}
exactRelay.push({m,inverted:W.map(coord),physical:P.map(coord),oldSelected,witnesses});stats.exactRelayBanks++}
return {stats,dynamic,global,proxy,equal,quadratic,drift,exactRelay};
})();console.log(JSON.stringify(result));
