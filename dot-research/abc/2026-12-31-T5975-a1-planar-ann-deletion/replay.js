console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),abs=a=>cmp(a,R(0))<0?ng(a):a,Z=[R(0),R(0)],eq=(a,b)=>a.length===b.length&&a.every((x,k)=>x===b[k]),eqvec=(a,b)=>a.every((x,k)=>cmp(x,b[k])===0);


let stats={asserts:0,stocks:0,prefixes:0,oriPreservations:0,incPreservations:0,perturbedTriangles:0,realTriangles:0,zeroTriangles:0,weakEdges:0,fakeEdges:0,strongEdges:0,triangleEdits:0,strongEdits:0,localStatusChecks:0,actualEmptyCircleTests:0,actualEdgeIncidenceChecks:0,linePrefixes:0,rankTransitions:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},det2=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),p2=v=>sub(sq(v[0]),sq(v[1])),fR=v=>cmp(v[0],R(0))>=0&&cmp(mul(R(4),abs(v[1])),mul(R(3),v[0]))<=0,fL=v=>cmp(v[0],abs(v[1]))>=0,lex=(a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]);
function hull(P){let pp=P.slice().sort(lex),Q=[];for(let p of pp)if(!Q.length||!eqvec(p,Q.at(-1)))Q.push(p);if(Q.length<=2)return Q;let Lo=[],Hi=[];for(let p of Q){while(Lo.length>1&&cmp(det2(vsub(Lo.at(-1),Lo.at(-2)),vsub(p,Lo.at(-2))),R(0))<=0)Lo.pop();Lo.push(p)}for(let p of Q.slice().reverse()){while(Hi.length>1&&cmp(det2(vsub(Hi.at(-1),Hi.at(-2)),vsub(p,Hi.at(-2))),R(0))<=0)Hi.pop();Hi.push(p)}return Lo.slice(0,-1).concat(Hi.slice(0,-1))}


const bi=P=>P.map(p=>p.map(BigInt)),sg=x=>x<0n?-1:x>0n?1:0,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),
inc=(a,b,c,d)=>{let x=a[0]-d[0],y=a[1]-d[1],u=b[0]-d[0],v=b[1]-d[1],s=c[0]-d[0],t=c[1]-d[1],r=x*x+y*y,w=u*u+v*v,z=s*s+t*t;return x*(v*z-w*t)-y*(u*z-w*s)+r*(u*t-v*s)},
keyE=(i,j)=>i<j?i+","+j:j+","+i,edges=T=>[keyE(T[0],T[1]),keyE(T[0],T[2]),keyE(T[1],T[2])],kvec=v=>v.map(a=>a.map(String).join("/")).join(","),rinv=v=>scale(div(R(1),dot(v,v)),v);
let seed=12353241,rand=()=>((seed=(1664525*seed+1013904223)>>>0)%2001)-1000;
function perturb(P){let n=P.length;
for(let tr=0;tr<40;tr++){let scale=10n**BigInt(9+Math.floor(tr/10)),Q=P.map(p=>[p[0]*scale+BigInt(rand()),p[1]*scale+BigInt(rand())]),ok=true,O=0,I=0;
outer:for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
let a=ori(P[i],P[j],P[k]),b=ori(Q[i],Q[j],Q[k]);if(!b||a&&sg(a)!==sg(b)){ok=false;break outer}if(a)O++;
for(let l=k+1;l<n;l++){let a=inc(P[i],P[j],P[k],P[l]),b=inc(Q[i],Q[j],Q[k],Q[l]);if(!b||a&&sg(a)!==sg(b)){ok=false;break outer}if(a)I++;}}
if(ok){stats.oriPreservations+=O;stats.incPreservations+=I;return Q}}
throw Error("generic perturbation fail")}
function allDT(P){let T=[],n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let o=ori(P[i],P[j],P[k]);A(o!==0n);let ok=true;for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){let det=inc(P[i],P[j],P[k],P[l]);A(det!==0n);if(sg(det)===sg(o)){ok=false;break}}if(ok)T.push([i,j,k])}return T}
function strongIndependent(P){let out=new Set();for(let i=0;i<P.length;i++){let ids=new Map(),Q=[Z];for(let j=0;j<P.length;j++)if(i!==j){let p=rinv([R(P[j][0]-P[i][0]),R(P[j][1]-P[i][1])]);Q.push(p);ids.set(kvec(p),j)}for(let q of hull(Q))if(!eqvec(q,Z)){let j=ids.get(kvec(q));A(j!==undefined);out.add(keyE(i,j))}}return out}
function circum(P,T){let [a,b,c]=T.map(i=>P[i]),u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-a[0],c[1]-a[1]],l=u[0]*u[0]+u[1]*u[1],m=v[0]*v[0]+v[1]*v[1],d=2n*(u[0]*v[1]-u[1]*v[0]);return [add(R(a[0]),R(l*v[1]-m*u[1],d)),add(R(a[1]),R(u[0]*m-v[0]*l,d))]}
const same=(A,B)=>A.size===B.size&&Array.from(A).every(x=>B.has(x)),diff=(A,B)=>new Set([...Array.from(A).filter(x=>!B.has(x)),...Array.from(B).filter(x=>!A.has(x))]);
function classify(P,T){let seen=new Set(),E=new Map(),allE=new Set(),zeros=0,real=0;for(let t of T){for(let e of edges(t))allE.add(e);let o=ori(...t.map(i=>P[i]));if(!o){zeros++;continue}real++;for(let i of t)seen.add(i);let c=circum(P,t),d0=dot(vsub(c,P[t[0]].map(x=>R(x))),vsub(c,P[t[0]].map(x=>R(x))));for(let i=0;i<P.length;i++){let v=vsub(c,P[i].map(x=>R(x)));A(cmp(dot(v,v),d0)>=0,"physical triangle not empty");stats.actualEmptyCircleTests++}
for(let e of edges(t)){if(!E.has(e))E.set(e,[]);E.get(e).push({t,c})}}
let S=new Set(),weak=0;if(real){A(seen.size===P.length,"actual triangulation must contain every label");for(let [e,L] of E){A(L.length===1||L.length===2);let [i,j]=e.split(",").map(Number),sides=P.map((p,k)=>sg(ori(P[i],P[j],p)));for(let k=0;k<P.length;k++)if(k!==i&&k!==j&&sides[k]===0){let u=[P[k][0]-P[i][0],P[k][1]-P[i][1]],v=[P[k][0]-P[j][0],P[k][1]-P[j][1]];A(u[0]*v[0]+u[1]*v[1]>0n,"true edge skips intermediate station")}
if(L.length===1){A(!sides.includes(1)||!sides.includes(-1),"one real triangle only on hull");S.add(e)}else{let u=L[0].t.find(k=>k!==i&&k!==j),v=L[1].t.find(k=>k!==i&&k!==j);A(sides[u]*sides[v]===-1);if(!eqvec(L[0].c,L[1].c))S.add(e);else weak++}
stats.actualEdgeIncidenceChecks++;
}
let H=hull(P.map(p=>p.map(x=>R(x)))),area2=sum(H.map((p,i)=>det2(p,H[(i+1)%H.length]))),ta=T.reduce((s,t)=>{let x=ori(...t.map(i=>P[i]));return s+(x<0n?-x:x)},0n);A(cmp(area2,R(ta))===0,"actual triangle areas cover hull");
}else{
stats.linePrefixes++;let ids=P.map((p,i)=>i).sort((i,j)=>P[i][0]<P[j][0]?-1:P[i][0]>P[j][0]?1:P[i][1]<P[j][1]?-1:P[i][1]>P[j][1]?1:0);for(let i=1;i<ids.length;i++)S.add(keyE(ids[i-1],ids[i]))
}
let fake=Array.from(allE).filter(e=>!E.has(e)).length;return {S,zeros,real,weak,fake,E,allE}}

let D={deletions:0,hullDeletions:0,interiorDeletions:0,rankDrops:0,neighborTriangles:0,inside:0,outside:0,sectorComparisons:0,starScans:0,fullTriangles:0,retained:0,changedTriangles:0,strongDiffs:0,zeroTriangles:0,weakEdges:0};
const ts=t=>t.slice().sort((a,b)=>a-b).join(","),globalDT=(Q,I)=>allDT(I.map(i=>Q[i])).map(t=>t.map(i=>I[i])),subi=(a,b)=>[a[0]-b[0],a[1]-b[1]],sca=(k,v)=>v.map(x=>k*x),addi=(a,b)=>[a[0]+b[0],a[1]+b[1]],cr=(a,b)=>a[0]*b[1]-a[1]*b[0],dt=(a,b)=>a[0]*b[0]+a[1]*b[1],half=v=>v[1]>0n||v[1]===0n&&v[0]>=0n?0:1,ac=(a,b)=>half(a)!==half(b)?half(a)-half(b):-sg(cr(a,b)),
insTri=(Q,t,Z)=>{let [a,b,c]=t.map(i=>sca(3n,Q[i])),o=sg(ori(a,b,c));return [ori(a,b,Z),ori(b,c,Z),ori(c,a,Z)].every(s=>!s||sg(s)===o)};
function fastInStar(Q,y,neigh,incident,Z){let V=neigh.map(i=>subi(Q[i],Q[y])),w=subi(Z,sca(3n,Q[y]));A(w[0]!==0n||w[1]!==0n,"centroid at removed point?");let l=0,r=V.length;while(l<r){D.sectorComparisons++;let m=(l+r)>>1;if(ac(V[m],w)>=0)r=m;else l=m+1}let j=l%V.length,k=(j+V.length-1)%V.length;
let E=new Set(incident.map(ts)),t=[y,neigh[k],neigh[j]];
if(ac(V[j],w)===0&&!E.has(ts(t))){k=j;j=(j+1)%V.length;t=[y,neigh[k],neigh[j]]}
if(!E.has(ts(t)))return false;
return insTri(Q,t,Z)}
function runDelete(P,Q,I,T,y){let incident=T.filter(t=>t.includes(y)),remain=T.filter(t=>!t.includes(y)),N=Array.from(new Set(incident.flatMap(t=>t.filter(i=>i!==y)))).sort((i,j)=>ac(subi(Q[i],Q[y]),subi(Q[j],Q[y]))),J=I.filter(i=>i!==y);
if(I.length<=2)N=J.slice();let local=globalDT(Q,N),chosen=[];
for(let t of local){let Z=t.map(i=>Q[i]).reduce(addi,[0n,0n]);let fast=fastInStar(Q,y,N,incident,Z),brute=incident.some(t=>{D.starScans++;return insTri(Q,t,Z)});A(fast===brute,"fast sector vs all incident triangles");if(fast){chosen.push(t);D.inside++}else D.outside++}
let full=globalDT(Q,J),expected=new Set(full.map(ts)),result=new Set(remain.concat(chosen).map(ts));A(same(expected,result),"deletion cavity mismatch");let oldKeys=new Set(T.map(ts)),changes=diff(oldKeys,expected);A(changes.size<=3*N.length+2);
D.deletions++;if(incident.length===N.length&&N.length>=3)D.interiorDeletions++;else D.hullDeletions++;D.neighborTriangles+=local.length;D.fullTriangles+=full.length;D.retained+=remain.length;D.changedTriangles+=changes.size;
let oldC=classify(I.map(i=>P[i]),T.map(t=>t.map(i=>I.indexOf(i)))),newC=classify(J.map(i=>P[i]),full.map(t=>t.map(i=>J.indexOf(i))));A(same(oldC.S,strongIndependent(I.map(i=>P[i]))));A(same(newC.S,strongIndependent(J.map(i=>P[i]))));let OS=new Set(Array.from(oldC.S,e=>{let [a,b]=e.split(",").map(Number);return keyE(I[a],I[b])})),NS=new Set(Array.from(newC.S,e=>{let [a,b]=e.split(",").map(Number);return keyE(J[a],J[b])}));let se=diff(OS,NS);if(oldC.real&&!newC.real&&J.length>=2){D.rankDrops++;A(N.length===J.length,"collinear rank-drop deletion must charge full degree")}if(oldC.real&&newC.real){let touched=new Set();for(let t of changes){let a=t.split(",").map(Number);if(ori(...a.map(i=>P[i])))for(let e of edges(a))touched.add(e)}for(let e of se)A(touched.has(e),"strong deletion changed untouched")}
D.strongDiffs+=se.size;D.zeroTriangles+=newC.zeros;D.weakEdges+=newC.weak;
return {y,n:I.length,k:N.length,oldIncident:incident.length,localTriangles:local.length,inside:chosen.length,outside:local.length-chosen.length,triangleChanges:changes.size,strongChanges:se.size,rankDrop:!!(oldC.real&&!newC.real),full};
}
const banks=[];
function bank(P,name,mode){let before={...D},Q=perturb(P),I=P.map((_,i)=>i),T=globalDT(Q,I),record=[];
if(mode==="all"){for(let y of I){let r=runDelete(P,Q,I,T,y);delete r.full;record.push(r)}}
else{while(I.length>1){let y=I[Math.abs(rand())%I.length];if(name==="off-line-last"&&I.length===P.length)y=I.at(-1);let r=runDelete(P,Q,I,T,y);T=r.full;I=I.filter(i=>i!==y);delete r.full;record.push(r)}}
banks.push({name,mode,physical:P.map(p=>p.map(String)),perturbed:Q.map(p=>p.map(String)),record,stats:Object.fromEntries(Object.keys(D).map(k=>[k,D[k]-before[k]]))})}
const ring=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]];
bank(bi(ring.concat([[0,0],[1,0],[0,1]])),"circle-plus-center","all");
bank(bi(Array.from({length:20},(_,i)=>[i%5,Math.floor(i/5)])),"grid","all");
bank(bi(Array.from({length:15},(_,i)=>[i-7,0]).concat([[0,3]])),"off-line-last","stream");
bank(bi(ring.map(p=>p.map(x=>2*x)).concat(ring)),"concentric","stream");
bank(bi([[0,0],[4,0],[4,4],[0,4],[1,0],[2,0],[3,0],[4,1],[4,2],[4,3],[3,4],[2,4],[1,4],[0,3],[0,2],[0,1],[2,2],[1,1],[3,3]]),"collinear-hull","all");
bank(bi(Array.from({length:18},(_,i)=>[i,0])),"line-only","stream");
bank(bi(Array.from({length:16},()=>[rand(),rand()])),"random","all");
return {asserts:stats.asserts,stats:D,banks};

})(),null,2));