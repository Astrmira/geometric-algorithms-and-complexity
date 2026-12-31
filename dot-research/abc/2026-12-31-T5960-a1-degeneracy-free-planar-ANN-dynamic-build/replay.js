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
const banks=[];
function run(P,name){let before={...stats},Q=perturb(P),prevT=new Set(),prevS=new Set(),prevFull=false,record=[];for(let n=1;n<=P.length;n++){let V=P.slice(0,n),T=allDT(Q.slice(0,n)),D=classify(V,T),ind=strongIndependent(V);A(same(D.S,ind),"true strong status mismatch "+name+" "+n);
let TT=new Set(T.map(t=>t.join(","))),te=diff(prevT,TT),se=diff(prevS,D.S),full=D.real>0;if(full&&!prevFull)stats.rankTransitions++;if(prevFull){let affected=new Set();for(let t of te){let ids=t.split(",").map(Number);if(ori(...ids.map(i=>V[i])))for(let e of edges(ids))affected.add(e)}for(let e of se){A(affected.has(e),"strong edge differs without changed real face");stats.localStatusChecks++}}
for(let e of D.S)if(!prevS.has(e)&&n>1)A(e.split(",").map(Number).includes(n-1),"new strong edge old-old");
stats.prefixes++;stats.perturbedTriangles+=T.length;stats.realTriangles+=D.real;stats.zeroTriangles+=D.zeros;stats.weakEdges+=D.weak;stats.fakeEdges+=D.fake;stats.strongEdges+=D.S.size;stats.triangleEdits+=te.size;stats.strongEdits+=se.size;
record.push({n,triangles:T.length,real:D.real,zero:D.zeros,weak:D.weak,fake:D.fake,strong:D.S.size,triEdits:te.size,strongEdits:se.size});prevT=TT;prevS=D.S;prevFull=full;}
stats.stocks++;banks.push({name,n:P.length,physical:P.map(p=>p.map(String)),perturbed:Q.map(p=>p.map(String)),record,counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-before[k]]))})}
let ring=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]];
run(bi(Array.from({length:16},(_,i)=>[i-8,0])),"collinear");
run(bi(Array.from({length:13},(_,i)=>[i-6,0]).concat([[0,3],[2,-2],[5,4],[-5,-3],[1,1]])),"late-rank-transition");
run(bi(ring),"integer-circle");
run(bi(ring.concat([[0,0],[1,0],[0,1]])),"late-center");
run(bi([[0,0],...ring]),"early-center");
let grid=Array.from({length:25},(_,i)=>[i%5,Math.floor(i/5)]);
run(bi(grid),"row-major-grid");
let g=grid.slice();for(let i=g.length-1;i>0;i--){let j=Math.abs(rand())%(i+1);[g[i],g[j]]=[g[j],g[i]]}run(bi(g),"shuffled-grid");
run(bi([[0,0],[4,0],[4,4],[0,4],[1,0],[2,0],[3,0],[4,1],[4,2],[4,3],[3,4],[2,4],[1,4],[0,3],[0,2],[0,1],[2,2],[1,1],[3,3]]),"hull-collinear-and-diagonal");
run(bi(ring.map(p=>p.map(x=>2*x)).concat(ring)),"concentric-circles");
return {stats,banks};

})(),null,2));