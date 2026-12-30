console.log(JSON.stringify((()=>{/* A1 canonical optimiser-basis recourse and exact influence balls. Independent rational planar verifier. */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),abs=a=>cmp(a,R(0))<0?ng(a):a,Z=[R(0),R(0)],eq=(a,b)=>a.length===b.length&&a.every((x,k)=>x===b[k]),eqvec=(a,b)=>a.every((x,k)=>cmp(x,b[k])===0);

let stats={asserts:0,banks:0,selectors:0,representations:0,extremeChecks:0,physicalEmptyBalls:0,emptyBallComparisons:0,graphs:0,strongEdges:0,weakNonStrong:0,planarPairs:0,transitions:0,changedSelectors:0,changedRows:0,nonNeighborRows:0,nonNeighborSelectors:0,backwardIdentities:0,vertices:0,energyOverShorterBasis:0,batchCases:0,batchSelectorTests:0,batchChanges:0,batchExactCauses:0,batchValueLPositive:0,batchValueRSlater:0,batchZeroActivations:0,batchTwoCauseR:0,batchHypergeomChecks:0,batchCrossChecks:0,batchTieCauses:0,zeroCerts:0,zeroBasisChecks:0,coneStatusChecks:0,zeroReports:0,zeroReportRemainZero:0,zeroReportActivate:0,zeroNoReportStable:0,zeroDeletionStable:0,zeroBatchReports:0,zeroBatchRemainZero:0,zeroBatchActivate:0,zeroBatchNoReport:0,hybridSingletonBounds:0,hybridBatchBounds:0,coneMembershipChecks:0,visibleChecks:0,rankRiseRows:0,unchangedConeRows:0,insideHullInsertions:0,dualParameterBall:0,dualParameterHalfspace:0,metadataBases:0,metadataOnlyReports:0,strictRouteReports:0,closedRouteReports:0,closedBoundaryReports:0,closedFalsePositives:0,strictChargeChecks:0,strictBatchRouteReports:0,closedBatchRouteReports:0,batchClosedSkipChecks:0,hybridDeletionDisjointChecks:0,hybridFullSingletonBounds:0,hybridFullBatchBounds:0,simplePositiveReports:0,wrapperQueries:0,wrapperPrimitiveEdits:0,wrapperRebuilds:0,wrapperStaleHits:0,wrapperBufferScans:0,wrapperDirectChecks:0,wrapperRawOutputs:0,wrapperMaxBuffer:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},det2=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),p2=v=>sub(sq(v[0]),sq(v[1])),fR=v=>cmp(v[0],R(0))>=0&&cmp(mul(R(4),abs(v[1])),mul(R(3),v[0]))<=0;
const dirs=[[R(1),R(0)],[R(0),R(1)],[R(-1),R(0)],[R(0),R(-1)],[R(3,5),R(4,5)],[R(-4,5),R(3,5)]],trans=(v,z)=>[dot(v,z),dot(v,[ng(z[1]),z[0]])],untrans=(v,z)=>vadd(scale(v[0],z),scale(v[1],[ng(z[1]),z[0]])),inv=(x,y)=>{let d=vsub(y,x),r=dot(d,d);A(cmp(r,R(0))>0);return scale(div(R(1),r),d)};
function lexVec(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1])}
function labelLess(a,b){if(a.length!==b.length)return a.length<b.length;for(let k=0;k<a.length;k++)if(a[k]!==b[k])return a[k]<b[k];return false}
function reprs(q,V,fn,stop=false){for(let i=0;i<V.length;i++)if(eqvec(q,V[i].w)){if(fn([V[i]],[R(1)])&&stop)return true}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let u=V[i].w,d=vsub(V[j].w,u),k=cmp(d[0],R(0))?0:1;if(!cmp(d[k],R(0)))continue;let t=div(sub(q[k],u[k]),d[k]);if(cmp(t,R(0))>0&&cmp(t,R(1))<0&&eqvec(q,vadd(u,scale(t,d))))if(fn([V[i],V[j]],[sub(R(1),t),t])&&stop)return true}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){let u=V[i].w,d=vsub(V[j].w,u),e=vsub(V[k].w,u),D=det2(d,e);if(!cmp(D,R(0)))continue;let Q=vsub(q,u),b=div(det2(Q,e),D),c=div(det2(d,Q),D),a=sub(sub(R(1),b),c);if([a,b,c].every(x=>cmp(x,R(0))>0))if(fn([V[i],V[j],V[k]],[a,b,c])&&stop)return true}return false}
function inHull(w,V){return reprs(w,V,()=>true,true)}
function optimize(V,type){let best={q:Z,val:R(0),B:[],E:R(0)},feas=[];function test(q){let val;if(type==="L"){val=p2(q);if(cmp(q[0],R(0))<=0||cmp(val,R(0))<=0)return}else{if(!fR(q))return;val=q[0];feas.push(q)}if(cmp(val,best.val)>0||(cmp(val,best.val)===0&&lexVec(q,best.q)<0)){best.q=q;best.val=val}}
for(let v of V)test(v.w);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let p=V[i].w,d=vsub(V[j].w,p),tt=[];if(type==="L"){let a=p2(d),b=sub(mul(p[0],d[0]),mul(p[1],d[1]));if(cmp(a,R(0))<0)tt.push(div(ng(b),a))}else for(let s of [-1,1]){let a=sub(mul(R(3),d[0]),mul(R(4*s),d[1])),b=sub(mul(R(3),p[0]),mul(R(4*s),p[1]));if(cmp(a,R(0)))tt.push(div(ng(b),a))}for(let t of tt)if(cmp(t,R(0))>0&&cmp(t,R(1))<0)test(vadd(p,scale(t,d)))}
if(type==="R"){let strict=v=>cmp(v[0],R(0))>0&&cmp(mul(R(4),abs(v[1])),mul(R(3),v[0]))<0;best.slater=feas.some(strict);for(let i=0;i<feas.length&&!best.slater;i++)for(let j=i+1;j<feas.length;j++)if(strict(scale(R(1,2),vadd(feas[i],feas[j]))))best.slater=true}if(cmp(best.val,R(0))>0){let B=null,E=null,nonExtreme=false;reprs(best.q,V,(vv,ww)=>{let e=sum(vv.map((v,k)=>mul(ww[k],dot(v.w,v.w)))),b=vv.map(v=>v.id).sort((a,b)=>a-b);stats.representations++;if(E===null||cmp(e,E)>0||(cmp(e,E)===0&&labelLess(b,B))){if(B!==null&&b.length>B.length&&cmp(e,E)>0)stats.energyOverShorterBasis++;B=b;E=e}});A(B!==null&&B.every(i=>i>=0));best.B=B;best.E=E;for(let id of B){let w=V.find(v=>v.id===id).w;A(!inHull(w,V.filter(v=>v.id!==id)),"selected must be extreme");stats.extremeChecks++}}
stats.selectors++;return best}
function exposing(w,V){if(inHull(w,V))return null;let r=null,d2=null;function tryPoint(p){let d=vsub(w,p),r2=dot(d,d);if(r===null||cmp(r2,d2)<0){r=p;d2=r2}}
for(let v of V)tryPoint(v.w);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let u=V[i].w,d=vsub(V[j].w,u),dn=dot(d,d);if(cmp(dn,R(0))===0)continue;let t=div(dot(vsub(w,u),d),dn);if(cmp(t,R(0))<0)t=R(0);if(cmp(t,R(1))>0)t=R(1);tryPoint(vadd(u,scale(t,d)))}A(r!==null&&cmp(d2,R(0))>0);let g=vsub(w,r);for(let v of V)A(cmp(dot(g,vsub(v.w,r)),R(0))<=0);A(cmp(dot(g,w),R(0))>0);return g}
function parse(P){return P.map(p=>p.map(a=>Array.isArray(a)?R(...a):R(a)))}
let inputs=[
[[0,0],[2,1],[3,-2],[-1,4],[-3,-1],[5,0],[1,-3]],
[[0,0],[[2,5],[1,5]],[[2,5],[-1,5]],[[1,2],0],[0,3],[-1,0]],
[[0,0],[[4,25],[3,25]],[[8,100],[6,100]],[-2,0],[1,0],[1,-1]],
[[0,0],[1,2],[2,5],[-3,2],[0,-2],[3,0]],
[[1,0],[0,1],[-1,0],[0,-1],[[3,5],[4,5]],[[-3,5],[-4,5]]],
[[-3,0],[-1,0],[0,0],[1,0],[4,0]],
[[0,0],[[4,25],[3,25]],[1,0],[[1,12],[1,12]],[[1,3],0]]
];

const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function choose(n,k){if(k<0||n<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
function eqTuple(a,b){return cmp(a.val,b.val)===0&&eqvec(a.q,b.q)&&cmp(a.E,b.E)===0&&eq(a.B,b.B)}

function zeroCert(V,type){let lo=type==="L"?R(-1):R(-4,3),hi=type==="L"?R(1):R(4,3);for(let p of V){let [x,y]=p.w;if(cmp(y,R(0))===0){A(cmp(x,R(0))<=0);continue}let t=div(ng(x),y);if(cmp(y,R(0))>0){if(cmp(t,hi)<0)hi=t}else if(cmp(t,lo)>0)lo=t}A(cmp(lo,hi)<=0);let t=cmp(lo,R(0))>0?lo:cmp(hi,R(0))<0?hi:R(0);if(type==="R")A(cmp(abs(t),R(4,3))<0,"radial strict dual");
let B=[];if(cmp(t,R(0))!==0){let cand=V.filter(v=>v.id>=0&&cmp(v.w[1],R(0))*cmp(t,R(0))<0&&cmp(add(v.w[0],mul(t,v.w[1])),R(0))===0);A(cand.length>0);B=[Math.min(...cand.map(v=>v.id))]}return{n:[R(1),t],B}}
function projectCone(q,V){let best=Z;function test(p){let r=vsub(q,p);if(V.every(v=>cmp(dot(r,v),R(0))<=0)&&cmp(dot(r,p),R(0))===0){best=p;return true}return false}if(test(Z))return Z;for(let v of V){let t=div(dot(q,v),dot(v,v));if(cmp(t,R(0))>=0&&test(scale(t,v)))return best}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let u=V[i],v=V[j],D=det2(u,v);if(!cmp(D,R(0)))continue;let a=div(det2(q,v),D),b=div(det2(u,q),D);if(cmp(a,R(0))>=0&&cmp(b,R(0))>=0&&test(q))return q}throw Error("cone projection fail")}
function hull(P,I){let L=I.slice().sort((i,j)=>cmp(P[i][0],P[j][0])||cmp(P[i][1],P[j][1])),a=[],b=[];function cr(i,j,k){return cmp(det2(vsub(P[j],P[i]),vsub(P[k],P[i])),R(0))}
for(let i of L){while(a.length>1&&cr(a.at(-2),a.at(-1),i)<=0)a.pop();a.push(i)}for(let i of L.slice().reverse()){while(b.length>1&&cr(b.at(-2),b.at(-1),i)<=0)b.pop();b.push(i)}return a.slice(0,-1).concat(b.slice(0,-1))}
function rank(P,I){if(I.length===1)return 0;let d=vsub(P[I[1]],P[I[0]]);return I.some(i=>cmp(det2(d,vsub(P[i],P[I[0]])),R(0))!==0)?2:1}
function visible(P,H,rr,x,y){if(rr===2){for(let k=0;k<H.length;k++){let a=P[H[k]],b=P[H[(k+1)%H.length]],d=vsub(b,a);if(cmp(det2(d,vsub(P[x],a)),R(0))===0&&cmp(det2(d,vsub(P[y],a)),R(0))<0)return true}return false}if(rr===1){A(H.length===2);let a=P[H[0]],d=vsub(P[H[1]],a),t=dot(vsub(P[y],a),d);return (eqvec(P[x],a)&&cmp(t,R(0))<0)||(eqvec(P[x],P[H[1]])&&cmp(t,dot(d,d))>0)}return true}
function paramBall(g,h,x,y){let c=vadd(x,scale(div(R(1),mul(R(2),h)),g)),rad2=div(dot(g,g),mul(R(4),sq(h))),b=sub(rad2,dot(c,c)),s=cmp(add(mul(R(2),dot(c,y)),b),dot(y,y)),a=cmp(dot(g,vsub(y,x)),mul(h,dot(vsub(y,x),vsub(y,x))));A(s===a,"parameter ball");stats.dualParameterBall++;return s}
function paramHalf(g,x,y){let s=cmp(add(dot(g,y),ng(dot(g,x))),R(0));A(s===cmp(dot(g,vsub(y,x)),R(0)));stats.dualParameterHalfspace++;return s}

function metadata(V,o,type){if(o.cert)return {kind:"zero",basis:o.cert.B,n:o.cert.n};
if(type==="L")return {kind:"lorentz",basis:[],G:[[o.q[0],ng(o.q[1])]],h:o.val};
let q=o.q;if(cmp(mul(R(4),abs(q[1])),mul(R(3),q[0]))<0)return{kind:"interior",basis:[],G:[[R(1),R(0)]],h:o.val};
let eta=[R(9,25),cmp(q[1],R(0))>0?R(-12,25):R(12,25)],lo=R(0),hi=null,L=-1,U=-1,empty=[];
for(let v of V){let d=vsub(v.w,q),a=dot(eta,d),b=d[0];if(cmp(a,R(0))===0){if(cmp(b,R(0))>0)empty.push(v.id);continue}let x=div(ng(b),a);if(cmp(a,R(0))>0){if(hi===null||cmp(x,hi)<0||cmp(x,hi)===0&&v.id<U){hi=x;U=v.id}}else if(cmp(x,lo)>0||cmp(x,lo)===0&&L!==-1&&v.id<L){lo=x;L=v.id}}
if(empty.length){A(!o.slater&&hi===null);return{kind:"empty",basis:[Math.min(...empty)],eta,half:true,G:[],h:o.val}}
A(hi===null||cmp(lo,hi)<=0);A(o.slater===(hi!==null));let G=[vadd([R(1),R(0)],scale(lo,eta))];if(hi!==null)G.push(vadd([R(1),R(0)],scale(hi,eta)));
return{kind:hi!==null?"slater":"ray",basis:[L,U].filter(i=>i>=0),eta,half:hi===null,G,h:o.val,lo,hi}
}
function sameMeta(a,b){if(a.kind!==b.kind)return false;if(a.kind==="zero")return eqvec(a.n,b.n);if(a.kind==="lorentz"||a.kind==="interior")return cmp(a.h,b.h)===0&&a.G.every((g,i)=>eqvec(g,b.G[i]));if(a.kind==="empty")return eqvec(a.eta,b.eta)&&cmp(a.h,b.h)===0;return cmp(a.h,b.h)===0&&eqvec(a.eta,b.eta)&&cmp(a.lo,b.lo)===0&&(a.hi===null?b.hi===null:b.hi!==null&&cmp(a.hi,b.hi)===0)}
function hybrid(o){return [...new Set(o.B.concat(o.meta.basis))]}
function report(o,w){let M=o.meta;if(M.kind==="zero"){let s=cmp(dot(M.n,w),R(0));return{strict:s>0,closed:s>0}}
let signs=M.G.map(g=>cmp(dot(g,w),M.h));if(M.half)signs.push(cmp(dot(M.eta,w),R(0)));return{strict:signs.some(s=>s>0),closed:signs.some(s=>s>=0)}}

let wrapSeed=1234975;
function randomOrder(n){let a=Array.from({length:n},(_,i)=>i);for(let k=n-1;k>0;k--){wrapSeed=(1664525*wrapSeed+1013904223)>>>0;let j=wrapSeed%(k+1);[a[k],a[j]]=[a[j],a[k]]}return a}
function keyEq(a,b){return a.kind===b.kind&&a.param.every((x,i)=>cmp(x,b.param[i])===0)}
function recHit(rec,y){let v=dot(rec.param,[...y,R(1)]),threshold=rec.kind==="ball"?dot(y,y):R(0);return rec.kind==="zero"?cmp(v,threshold)>0:cmp(v,threshold)>=0}
function wrapper(){let live=new Map(),buffer=new Map(),snap=[],version=0,T=1,edits=0;
function rebuild(){snap=[...live.values()];buffer.clear();edits=0;T=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,snap.length))));stats.wrapperRebuilds++}
function bump(){stats.wrapperPrimitiveEdits++;edits++;if(edits>=T)rebuild();stats.wrapperMaxBuffer=Math.max(stats.wrapperMaxBuffer,buffer.size);A(buffer.size<=edits&&edits<T);A(snap.filter(r=>live.get(r.key)?.version!==r.version).length<=edits)}
function remove(key){A(live.has(key));live.delete(key);buffer.delete(key);bump()}
function insert(rec){A(!live.has(rec.key));let r={...rec,version:++version};live.set(r.key,r);buffer.set(r.key,r);bump()}
function sync(next){let R=new Map(next.map(x=>[x.key,x]));A(R.size===next.length);for(let [key,old] of [...live]){let q=R.get(key);if(!q||!keyEq(old,q))remove(key)}for(let r of next)if(!live.has(r.key))insert(r);A(live.size===R.size)}
function query(y){stats.wrapperQueries++;let hits=new Set(),raw=0;for(let r of snap)if(recHit(r,y)){if(live.get(r.key)?.version===r.version){hits.add(r.selector);raw++}else stats.wrapperStaleHits++}
for(let r of buffer.values()){stats.wrapperBufferScans++;if(recHit(r,y)){A(live.get(r.key)?.version===r.version);hits.add(r.selector);raw++}}
let truth=new Set(),traw=0;for(let r of live.values())if(recHit(r,y)){truth.add(r.selector);traw++}A(raw===traw&&hits.size===truth.size&&[...truth].every(i=>hits.has(i)),"wrapper exact report");stats.wrapperRawOutputs+=raw;return hits}
return{sync,query}}
let banks=[];
function exactBetween(p,a,b){return cmp(det2(vsub(p,a),vsub(b,a)),R(0))===0&&cmp(dot(vsub(p,a),vsub(p,b)),R(0))<=0}function crosses(a,b,c,d){let s1=cmp(det2(vsub(b,a),vsub(c,a)),R(0)),s2=cmp(det2(vsub(b,a),vsub(d,a)),R(0)),s3=cmp(det2(vsub(d,c),vsub(a,c)),R(0)),s4=cmp(det2(vsub(d,c),vsub(b,c)),R(0));return s1*s2<0&&s3*s4<0||exactBetween(c,a,b)||exactBetween(d,a,b)||exactBetween(a,c,d)||exactBetween(b,c,d)}
for(let raw of inputs){let begin={...stats};let P=parse(raw),n=P.length,tab=new Map(),G=new Map(),I=P.map((p,i)=>P.map((q,j)=>i===j?null:inv(p,q))),W=I.map(a=>dirs.map(z=>a.map(w=>w===null?null:trans(w,z))));
const make=(mask,x,k)=>[{id:-1,w:Z},...Array.from({length:n},(_,j)=>j).filter(j=>j!==x&&(mask>>j&1)).map(j=>({id:j,w:k<0?I[x][j]:W[x][k][j]}))];
let maxD=0,maxRows=0,tiePair=null;
for(let mask=1;mask<1<<n;mask++){let edges=[],sz=0;for(let x=0;x<n;x++)if(mask>>x&1){sz++;let V=make(mask,x,-1);for(let y=0;y<n;y++)if(y!==x&&(mask>>y&1)){let w=I[x][y],g=exposing(w,V.filter(v=>v.id!==y));G.set(mask+","+x+","+y,g!==null);if(g){stats.vertices++;let h=dot(g,w),q=vadd(P[x],scale(div(R(1),mul(R(2),h)),g)),r2=dot(vsub(q,P[x]),vsub(q,P[x]));A(cmp(dot(vsub(q,P[y]),vsub(q,P[y])),r2)===0);for(let j=0;j<n;j++)if(j!==x&&j!==y&&(mask>>j&1)){A(cmp(dot(vsub(q,P[j]),vsub(q,P[j])),r2)>0,"strict actual empty disk");stats.emptyBallComparisons++}stats.physicalEmptyBalls++;if(x<y)edges.push([x,y])}
else{let others=V.filter(v=>v.id!==y);A(inHull(w,others));let wg=null;for(let v of others){let e=vsub(v.w,w);for(let s of [-1,1]){let g=scale(R(s),[ng(e[1]),e[0]]),h=dot(g,w);if(cmp(h,R(0))>0&&others.every(u=>cmp(dot(g,u.w),h)<=0)){wg=g;break}}if(wg)break}if(wg){stats.weakNonStrong++;let h=dot(wg,w),q=vadd(P[x],scale(div(R(1),mul(R(2),h)),wg)),r2=dot(vsub(q,P[x]),vsub(q,P[x]));A(cmp(dot(vsub(q,P[y]),vsub(q,P[y])),r2)===0);let tie=0;for(let j=0;j<n;j++)if(j!==x&&j!==y&&(mask>>j&1)){let a=cmp(dot(vsub(q,P[j]),vsub(q,P[j])),r2);A(a>=0);if(!a)tie++}A(tie>0,"actual weak but not strong")}}}for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let V=make(mask,x,k),o=optimize(V,typ);if(cmp(o.val,R(0))===0){o.cert=zeroCert(V,typ);let T=V.filter(v=>v.id===-1||o.cert.B.includes(v.id));let b=zeroCert(T,typ);A(eqvec(b.n,o.cert.n));stats.zeroBasisChecks++;stats.zeroCerts++}
let pj=projectCone(dirs[k],V.filter(v=>v.id>=0).map(v=>untrans(v.w,dirs[k]))),m2=dot(pj,pj);
if(typ==="L")A((cmp(o.val,R(0))>0)===(cmp(m2,R(1,2))>0),"cone Lorentz");
else{A((cmp(o.val,R(0))>0)===(cmp(m2,R(16,25))>=0),"cone radial");A(o.slater===(cmp(m2,R(16,25))>0),"cone Slater")}stats.coneStatusChecks++;
o.meta=metadata(V,o,typ);stats.metadataBases+=o.meta.basis.length;tab.set(mask+","+x+","+k+","+typ,o);for(let y of o.B)A(G.get(mask+","+x+","+y),"selected strong")}}
for(let x=0;x<n;x++)if(mask>>x&1)for(let y=0;y<n;y++)if(y!==x&&(mask>>y&1))A(G.get(mask+","+x+","+y)===G.get(mask+","+y+","+x),"Delaunay symmetric");
for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(edges[i].every(x=>!edges[j].includes(x))){A(!crosses(...edges[i].map(x=>P[x]),...edges[j].map(x=>P[x])),"strong edges plane");stats.planarPairs++}
A(edges.length<=(sz<3?sz*(sz-1)/2:3*sz-6));stats.strongEdges+=edges.length;stats.graphs++;if(mask===(1<<n)-1){maxD=Math.max(...Array.from({length:n},(_,x)=>edges.filter(e=>e.includes(x)).length))}
}
for(let mask=1;mask<1<<n;mask++){let totalC=0,totalB=0;for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"])totalB+=tab.get(mask+","+x+","+k+","+typ).B.length;
for(let y=0;y<n;y++)if(mask>>y&1){let prev=mask^(1<<y),rows=0;for(let x=0;x<n;x++)if(prev>>x&1){let affected=false,strong=G.get(mask+","+x+","+y);if(!strong)stats.nonNeighborRows++;for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let a=tab.get(prev+","+x+","+k+","+typ),b=tab.get(mask+","+x+","+k+","+typ),change=!eq(a.B,b.B)||!eqvec(a.q,b.q);A(change===b.B.includes(y),"energy canonical insertion iff");A(!change||strong,"old-row change implies NEW incident strong edge");if(!strong){A(!change);stats.nonNeighborSelectors++}if(change){affected=true;stats.changedSelectors++;totalC++}stats.transitions++}if(affected){rows++;stats.changedRows++}}maxRows=Math.max(maxRows,rows)}
A(totalC===totalB);stats.backwardIdentities++}

for(let mask=1;mask<1<<n;mask++){let m=pop(mask);if(m<2)continue;let expected=Array(m).fill(0n),observed=Array(m).fill(0n),crossExp=Array(m).fill(0n),crossObs=Array(m).fill(0n),edges=0;
for(let x=0;x<n;x++)if(mask>>x&1){for(let y=x+1;y<n;y++)if(mask>>y&1&&G.get(mask+","+x+","+y))edges++;for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let b=tab.get(mask+","+x+","+k+","+typ).B.length;for(let j=1;j<m;j++)expected[j]+=choose(m-1,j)-choose(m-1-b,j)}}
for(let j=1;j<m;j++)crossExp[j]=2n*BigInt(edges)*choose(m-2,j-1);
for(let B=(mask-1)&mask;B;B=(B-1)&mask){let oldmask=mask^B,kb=pop(B);A(kb<m&&kb>0);stats.batchCases++;for(let x=0;x<n;x++)if(oldmask>>x&1){for(let y=0;y<n;y++)if(B>>y&1&&G.get(mask+","+x+","+y))crossObs[kb]++;
for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let old=tab.get(oldmask+","+x+","+k+","+typ),full=tab.get(mask+","+x+","+k+","+typ),uses=full.B.filter(i=>B>>i&1),changed=!eqTuple(old,full);stats.batchSelectorTests++;A(changed===(uses.length>0),"batch accountability");if(changed){stats.batchChanges++;observed[kb]++;let small=oldmask;for(let i of uses)small|=1<<i;A(eqTuple(tab.get(small+","+x+","+k+","+typ),full),"exact subbatch cause");stats.batchExactCauses++;if(cmp(old.val,full.val)===0)stats.batchTieCauses++}
if(cmp(full.val,old.val)>0){let single=false,pair=false;for(let y=0;y<n;y++)if(B>>y&1){if(cmp(tab.get((oldmask|1<<y)+","+x+","+k+","+typ).val,old.val)>0)single=true;for(let z=y+1;z<n;z++)if(B>>z&1&&cmp(tab.get((oldmask|1<<y|1<<z)+","+x+","+k+","+typ).val,old.val)>0)pair=true}
if(cmp(old.val,R(0))===0){stats.batchZeroActivations++;A(single||pair,"zero <=dimension cause")}
else if(typ==="L"){stats.batchValueLPositive++;A(single,"positive Lorentz singleton")}
else if(old.slater){stats.batchValueRSlater++;A(single||pair,"radial Slater pair");if(!single)stats.batchTwoCauseR++}
}
}}}
for(let k=1;k<m;k++){A(observed[k]===expected[k],"hypergeometric exact full enumeration");stats.batchHypergeomChecks++;A(crossObs[k]===crossExp[k],"cross edge batch identity");stats.batchCrossChecks++}
}

for(let mask=1;mask<1<<n;mask++){let m=pop(mask);if(m<2)continue;let totalHybrid=0,totalReport=0,expected=Array(m).fill(0n),observed=Array(m).fill(0n);
for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let o=tab.get(mask+","+x+","+k+","+typ),b=o.cert?o.cert.B.length:o.B.length;totalHybrid+=b;for(let j=1;j<m;j++)expected[j]+=choose(m-1,j)-choose(m-1-b,j)}
for(let y=0;y<n;y++)if(mask>>y&1){let oldmask=mask^(1<<y),I=Array.from({length:n},(_,i)=>i).filter(i=>oldmask>>i&1),rr=rank(P,I),R2=rank(P,I.concat(y)),H=rr?hull(P,I):I;let anyVisible=false;
for(let x of I){let V=I.filter(j=>j!==x).map(j=>vsub(P[j],P[x])),d=vsub(P[y],P[x]),pr=projectCone(d,V),same=eqvec(pr,d),vis=R2>rr||visible(P,H,rr,x,y);A(same===!vis,"exact hull visibility");stats.coneMembershipChecks++;if(R2>rr)stats.rankRiseRows++;else stats.visibleChecks++;if(same)stats.unchangedConeRows++;anyVisible=anyVisible||vis;
for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let old=tab.get(oldmask+","+x+","+k+","+typ),next=tab.get(mask+","+x+","+k+","+typ),w=W[x][k][y],z=dirs[k];if(same){A((cmp(old.val,R(0))===0)===(cmp(next.val,R(0))===0));if(typ==="R")A(old.slater===next.slater)}
if(old.cert){let n0=untrans(old.cert.n,z),s=paramHalf(n0,P[x],P[y]);A(s===cmp(dot(old.cert.n,w),R(0)));if(s<=0){A(!!next.cert&&eqvec(old.cert.n,next.cert.n));stats.zeroNoReportStable++}else{stats.zeroReports++;totalReport++;if(next.cert){A(!eqvec(old.cert.n,next.cert.n)&&next.cert.B.includes(y));stats.zeroReportRemainZero++}else{A(next.B.includes(y));stats.zeroReportActivate++}}if(next.cert&&!next.cert.B.includes(y)){A(eqvec(next.cert.n,old.cert.n));stats.zeroDeletionStable++}}
else{if(!eqTuple(old,next))totalReport++;if(typ==="L"){let g=untrans([old.q[0],ng(old.q[1])],z),s=paramBall(g,old.val,P[x],P[y]);A((s>0)===(cmp(next.val,old.val)>0))}
else if(!old.slater){let eta=untrans([R(9,25),cmp(old.q[1],R(0))>0?R(-12,25):R(12,25)],z);paramHalf(eta,P[x],P[y])}else paramBall(z,old.val,P[x],P[y])}
}}if(!anyVisible)stats.insideHullInsertions++}
A(totalReport<=totalHybrid,"hybrid singleton incidence");stats.hybridSingletonBounds++;
for(let B=(mask-1)&mask;B;B=(B-1)&mask){let om=mask^B,kb=pop(B);for(let x=0;x<n;x++)if(om>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let old=tab.get(om+","+x+","+k+","+typ),next=tab.get(mask+","+x+","+k+","+typ);if(old.cert){let hit=false;for(let y=0;y<n;y++)if(B>>y&1&&cmp(dot(old.cert.n,W[x][k][y]),R(0))>0)hit=true;if(hit){observed[kb]++;stats.zeroBatchReports++;if(next.cert){A(!eqvec(old.cert.n,next.cert.n)&&next.cert.B.some(i=>B>>i&1));stats.zeroBatchRemainZero++}else{A(next.B.some(i=>B>>i&1));stats.zeroBatchActivate++}}else{A(!!next.cert&&eqvec(old.cert.n,next.cert.n));stats.zeroBatchNoReport++}}
else if(!eqTuple(old,next))observed[kb]++}}
for(let j=1;j<m;j++){A(observed[j]<=expected[j],"hybrid batch incidence");stats.hybridBatchBounds++}}

for(let mask=1;mask<1<<n;mask++){let m=pop(mask);if(m<2)continue;let expected=Array(m).fill(0n),obs=Array(m).fill(0n),sing=0,totH=0;
for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let o=tab.get(mask+","+x+","+k+","+typ),b=hybrid(o).length;A(b<=5);totH+=b;for(let j=1;j<m;j++)expected[j]+=choose(m-1,j)-choose(m-1-b,j)}
for(let B=(mask-1)&mask;B;B=(B-1)&mask){let om=mask^B,kb=pop(B);for(let x=0;x<n;x++)if(om>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let old=tab.get(om+","+x+","+k+","+typ),next=tab.get(mask+","+x+","+k+","+typ),strict=false,closed=false;
for(let y=0;y<n;y++)if(B>>y&1){let rep=report(old,W[x][k][y]);strict=strict||rep.strict;closed=closed||rep.closed;let M=old.meta;if(kb===1){if(M.kind==="zero")paramHalf(untrans(M.n,dirs[k]),P[x],P[y]);else{for(let g of M.G)paramBall(untrans(g,dirs[k]),M.h,P[x],P[y]);if(M.half)paramHalf(untrans(M.eta,dirs[k]),P[x],P[y])}}}
let tuple=eqTuple(old,next),meta=sameMeta(old.meta,next.meta);
if(strict){A(!tuple||!meta,"strict report real tuple/metadata necessity");A(hybrid(next).some(i=>B>>i&1),"strict report hybrid charge");stats.strictChargeChecks++;stats.strictBatchRouteReports++;obs[kb]++;if(kb===1){sing++;stats.strictRouteReports++;if(old.meta.kind!=="zero")stats.simplePositiveReports++;if(tuple)stats.metadataOnlyReports++}}
if(closed){stats.closedBatchRouteReports++;if(kb===1){stats.closedRouteReports++;if(!strict){stats.closedBoundaryReports++;if(tuple&&meta)stats.closedFalsePositives++}}}else{A(tuple&&meta,"skip preserves exact metadata");stats.batchClosedSkipChecks++}
if(!hybrid(next).some(i=>B>>i&1)){A(tuple&&meta,"inverse metadata deletion stability");stats.hybridDeletionDisjointChecks++}
}}A(sing<=totH);stats.hybridFullSingletonBounds++;for(let k=1;k<m;k++){A(obs[k]<=expected[k],"full strict hybrid batch bound");stats.hybridFullBatchBounds++}}

function records(mask){let out=[];for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let o=tab.get(mask+","+x+","+k+","+typ),m=o.meta,sel=x+","+k+","+typ;function half(g,kind,s){g=untrans(g,dirs[k]);out.push({key:sel+","+s,selector:sel,kind,param:[...g,ng(dot(g,P[x]))]})}
if(m.kind==="zero"){half(m.n,"zero",0);continue}for(let i=0;i<m.G.length;i++){let g=untrans(m.G[i],dirs[k]),h=m.h,c=vadd(P[x],scale(div(R(1),mul(R(2),h)),g)),R2=div(dot(g,g),mul(R(4),sq(h)));out.push({key:sel+","+i,selector:sel,kind:"ball",param:[...scale(R(2),c),sub(R2,dot(c,c))]})}if(m.half)half(m.eta,"half",m.G.length)}
return out}
let cached=new Map();function getRecords(mask){if(!cached.has(mask))cached.set(mask,records(mask));return cached.get(mask)}
function verifySnapshot(w,mask,y){let hit=w.query(P[y]),ref=new Set();for(let x=0;x<n;x++)if(mask>>x&1)for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let o=tab.get(mask+","+x+","+k+","+typ),s=report(o,W[x][k][y]);if(s.closed)ref.add(x+","+k+","+typ)}A(hit.size===ref.size&&[...ref].every(i=>hit.has(i)),"actual metadata report");stats.wrapperDirectChecks++}
for(let r=0;r<16;r++){let w=wrapper(),mask=0,order=randomOrder(n);for(let y of order){verifySnapshot(w,mask,y);mask|=1<<y;w.sync(getRecords(mask))}let del=randomOrder(n);for(let y of del){mask^=1<<y;w.sync(getRecords(mask));verifySnapshot(w,mask,y)}}
banks.push({P:raw,maxFinalStrongDegree:maxD,maxRows,stats:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-begin[k]]))});stats.banks++}
let q=[R(2),R(0)],v=[{id:-1,w:Z},{id:1,w:[R(2),R(1)]},{id:2,w:[R(2),R(-1)]}],o=optimize(v,"L"),nn=optimize(v.concat({id:3,w:q}),"L");A(eq(o.B,[1,2])&&eq(nn.B,[1,2])&&eqvec(o.q,q)&&eqvec(nn.q,q)&&cmp(o.E,R(5))===0&&cmp(nn.E,R(5))===0);A(inHull(q,v));let tie={macroInverted:[...v.slice(1).map(x=>x.w),q].map(p=>p.map(a=>a.map(String))),oldB:o.B,newB:nn.B,oldEnergy:o.E.map(String),newEnergy:nn.E.map(String),newNonExtreme:true};

let vv=[{id:-1,w:Z},{id:1,w:[R(4),R(3)]},{id:2,w:[R(1),R(0)]}],w1={id:3,w:[R(6),R(6)]},w2={id:4,w:[R(3),R(0)]};
let r0=optimize(vv,"R"),r1=optimize(vv.concat(w1),"R"),r2=optimize(vv.concat(w2),"R"),r12=optimize(vv.concat(w1,w2),"R");A(r0.slater&&cmp(r0.val,R(4))===0&&cmp(r1.val,r0.val)===0&&cmp(r2.val,r0.val)===0&&cmp(r12.val,R(24,5))===0);A(eqvec(r12.q,[R(24,5),R(18,5)]));
let sy={physical:vv.slice(1).concat(w1,w2).map(v=>scale(div(R(1),dot(v.w,v.w)),v.w).map(a=>a.map(String))),values:[r0,r1,r2,r12].map(o=>o.val.map(String)),batchQ:r12.q.map(a=>a.map(String)),oldB:r0.B,batchB:r12.B};

const z3=[R(0),R(0),R(1)],old3=[{id:1,w:[R(1),R(0),R(1,5)]},{id:2,w:[R(0),R(1),R(1,5)]}],n3=[R(-1,5),R(-1,5),R(1)],w3={id:3,w:[R(4,5),R(0),R(2,5)]},n3b=[R(-1,2),R(-1,5),R(1)],w4={id:4,w:[R(-1),R(0),R(1,5)]};
function dualMarginSq(n){return add(sq(n[0]),sq(n[1]))}
A(cmp(dualMarginSq(n3),R(1))<0&&cmp(dualMarginSq(n3b),R(1))<0);A(cmp(dualMarginSq(n3),R(16,9))<0&&cmp(dualMarginSq(n3b),R(16,9))<0);
A(old3.every(p=>cmp(dot(n3,p.w),R(0))===0));A(cmp(dot(n3,w3.w),R(0))>0);A(old3.every(p=>cmp(dot(n3b,p.w),R(0))<=0)&&cmp(dot(n3b,w3.w),R(0))===0);
A(cmp(n3b[0],R(-1,2))===0&&cmp(n3b[1],R(-1,5))===0);
let a=vadd(old3[0].w,w4.w);A(cmp(a[0],R(0))===0&&cmp(a[1],R(0))===0&&cmp(a[2],R(0))>0);A(cmp(dot(n3,w4.w),R(0))>0);
let zero3={oldPhysical:old3.map(p=>scale(div(R(1),dot(p.w,p.w)),p.w).map(a=>a.map(String))),oldNormal:n3.map(a=>a.map(String)),oldBasis:[1,2],changedPhysical:scale(div(R(1),dot(w3.w,w3.w)),w3.w).map(a=>a.map(String)),newNormal:n3b.map(a=>a.map(String)),newBasis:[2,3],activationPhysical:scale(div(R(1),dot(w4.w,w4.w)),w4.w).map(a=>a.map(String)),activationRay:a.map(a=>a.map(String))};
return{stats,banks,tie,batchSynergy:sy,zero3D:zero3};
})(),null,2));
