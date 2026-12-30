console.log(JSON.stringify((()=>{/* A1 canonical optimiser-basis recourse and exact influence balls. Independent rational planar verifier. */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),abs=a=>cmp(a,R(0))<0?ng(a):a,Z=[R(0),R(0)],eq=(a,b)=>a.length===b.length&&a.every((x,k)=>x===b[k]),eqvec=(a,b)=>a.every((x,k)=>cmp(x,b[k])===0);

let stats={asserts:0,banks:0,selectors:0,representations:0,extremeChecks:0,physicalEmptyBalls:0,emptyBallComparisons:0,graphs:0,strongEdges:0,weakNonStrong:0,planarPairs:0,transitions:0,changedSelectors:0,changedRows:0,nonNeighborRows:0,nonNeighborSelectors:0,backwardIdentities:0,vertices:0,energyOverShorterBasis:0,batchCases:0,batchSelectorTests:0,batchChanges:0,batchExactCauses:0,batchValueLPositive:0,batchValueRSlater:0,batchZeroActivations:0,batchTwoCauseR:0,batchHypergeomChecks:0,batchCrossChecks:0,batchTieCauses:0};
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
let banks=[];
function exactBetween(p,a,b){return cmp(det2(vsub(p,a),vsub(b,a)),R(0))===0&&cmp(dot(vsub(p,a),vsub(p,b)),R(0))<=0}function crosses(a,b,c,d){let s1=cmp(det2(vsub(b,a),vsub(c,a)),R(0)),s2=cmp(det2(vsub(b,a),vsub(d,a)),R(0)),s3=cmp(det2(vsub(d,c),vsub(a,c)),R(0)),s4=cmp(det2(vsub(d,c),vsub(b,c)),R(0));return s1*s2<0&&s3*s4<0||exactBetween(c,a,b)||exactBetween(d,a,b)||exactBetween(a,c,d)||exactBetween(b,c,d)}
for(let raw of inputs){let begin={...stats};let P=parse(raw),n=P.length,tab=new Map(),G=new Map(),I=P.map((p,i)=>P.map((q,j)=>i===j?null:inv(p,q))),W=I.map(a=>dirs.map(z=>a.map(w=>w===null?null:trans(w,z))));
const make=(mask,x,k)=>[{id:-1,w:Z},...Array.from({length:n},(_,j)=>j).filter(j=>j!==x&&(mask>>j&1)).map(j=>({id:j,w:k<0?I[x][j]:W[x][k][j]}))];
let maxD=0,maxRows=0,tiePair=null;
for(let mask=1;mask<1<<n;mask++){let edges=[],sz=0;for(let x=0;x<n;x++)if(mask>>x&1){sz++;let V=make(mask,x,-1);for(let y=0;y<n;y++)if(y!==x&&(mask>>y&1)){let w=I[x][y],g=exposing(w,V.filter(v=>v.id!==y));G.set(mask+","+x+","+y,g!==null);if(g){stats.vertices++;let h=dot(g,w),q=vadd(P[x],scale(div(R(1),mul(R(2),h)),g)),r2=dot(vsub(q,P[x]),vsub(q,P[x]));A(cmp(dot(vsub(q,P[y]),vsub(q,P[y])),r2)===0);for(let j=0;j<n;j++)if(j!==x&&j!==y&&(mask>>j&1)){A(cmp(dot(vsub(q,P[j]),vsub(q,P[j])),r2)>0,"strict actual empty disk");stats.emptyBallComparisons++}stats.physicalEmptyBalls++;if(x<y)edges.push([x,y])}
else{let others=V.filter(v=>v.id!==y);A(inHull(w,others));let wg=null;for(let v of others){let e=vsub(v.w,w);for(let s of [-1,1]){let g=scale(R(s),[ng(e[1]),e[0]]),h=dot(g,w);if(cmp(h,R(0))>0&&others.every(u=>cmp(dot(g,u.w),h)<=0)){wg=g;break}}if(wg)break}if(wg){stats.weakNonStrong++;let h=dot(wg,w),q=vadd(P[x],scale(div(R(1),mul(R(2),h)),wg)),r2=dot(vsub(q,P[x]),vsub(q,P[x]));A(cmp(dot(vsub(q,P[y]),vsub(q,P[y])),r2)===0);let tie=0;for(let j=0;j<n;j++)if(j!==x&&j!==y&&(mask>>j&1)){let a=cmp(dot(vsub(q,P[j]),vsub(q,P[j])),r2);A(a>=0);if(!a)tie++}A(tie>0,"actual weak but not strong")}}}for(let k=0;k<dirs.length;k++)for(let typ of ["L","R"]){let o=optimize(make(mask,x,k),typ);tab.set(mask+","+x+","+k+","+typ,o);for(let y of o.B)A(G.get(mask+","+x+","+y),"selected strong")}}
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
banks.push({P:raw,maxFinalStrongDegree:maxD,maxRows,stats:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-begin[k]]))});stats.banks++}
let q=[R(2),R(0)],v=[{id:-1,w:Z},{id:1,w:[R(2),R(1)]},{id:2,w:[R(2),R(-1)]}],o=optimize(v,"L"),nn=optimize(v.concat({id:3,w:q}),"L");A(eq(o.B,[1,2])&&eq(nn.B,[1,2])&&eqvec(o.q,q)&&eqvec(nn.q,q)&&cmp(o.E,R(5))===0&&cmp(nn.E,R(5))===0);A(inHull(q,v));let tie={macroInverted:[...v.slice(1).map(x=>x.w),q].map(p=>p.map(a=>a.map(String))),oldB:o.B,newB:nn.B,oldEnergy:o.E.map(String),newEnergy:nn.E.map(String),newNonExtreme:true};

let vv=[{id:-1,w:Z},{id:1,w:[R(4),R(3)]},{id:2,w:[R(1),R(0)]}],w1={id:3,w:[R(6),R(6)]},w2={id:4,w:[R(3),R(0)]};
let r0=optimize(vv,"R"),r1=optimize(vv.concat(w1),"R"),r2=optimize(vv.concat(w2),"R"),r12=optimize(vv.concat(w1,w2),"R");A(r0.slater&&cmp(r0.val,R(4))===0&&cmp(r1.val,r0.val)===0&&cmp(r2.val,r0.val)===0&&cmp(r12.val,R(24,5))===0);A(eqvec(r12.q,[R(24,5),R(18,5)]));
let sy={physical:vv.slice(1).concat(w1,w2).map(v=>scale(div(R(1),dot(v.w,v.w)),v.w).map(a=>a.map(String))),values:[r0,r1,r2,r12].map(o=>o.val.map(String)),batchQ:r12.q.map(a=>a.map(String)),oldB:r0.B,batchB:r12.B};
return{stats,banks,tie,batchSynergy:sy};
})(),null,2));
