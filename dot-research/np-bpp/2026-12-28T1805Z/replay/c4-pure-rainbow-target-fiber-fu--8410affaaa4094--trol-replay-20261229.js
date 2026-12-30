(function run(){function ok(v,m){if(!v)throw Error(m)}
function construct(Gamma){let k=Gamma.length,v=Math.max(...Gamma.flat())+1,m=2*k,n=2*m,occ=Array.from({length:v},()=>[]);for(let j=0;j<k;j++){occ[Gamma[j][0]].push(2*j);occ[Gamma[j][1]].push(2*j+1)}let pi=Array(m);for(let A of occ)for(let i=0;i<A.length;i++)pi[A[i]]=A[(i+1)%A.length];
let e=[],known=[],pair=Array.from({length:k},()=>[]);for(let i=0;i<m;i++){known.push(e.length);e.push([i,pi[i]]);known.push(e.length);e.push([m+i,m+i]);pair[Math.floor(i/2)].push(e.length);e.push([i,m+i]);e.push([m+i,i])}
let bridges=[];for(let j=0;j<v-1;j++){bridges.push(e.length);e.push([occ[j][0],occ[j+1][0]])}
let L=Array(n).fill(0),R=L.slice();for(let[l,r]of e){L[l]++;R[r]++}ok(L.every(x=>x<=3)&&R.every(x=>x<=3),'logical degree');let X=[],Y=[];for(let i=0;i<n;i++){for(let j=L[i];j<3;j++)X.push(i);for(let j=R[i];j<3;j++)Y.push(i)}let D=X.length;ok(D===Y.length&&D>=2,'stubs');let baseN=n+D,base=e.slice(),fixed=[],zero=[],special;
for(let i=0;i<D;i++){let a=n+i;zero.push(base.length);base.push([X[i],a]);zero.push(base.length);base.push([a,Y[i]]);fixed.push(base.length);known.push(base.length);base.push([a,a]);let z=base.length;zero.push(z);if(i===0)special=z;base.push([a,n+(i+1)%D])}
let M=base.length,N=3*baseN,edges=[],colors=Array(3*M),pins=[],force=[];
for(let t=0;t<3;t++)for(let i=0;i<M;i++){let[l,r]=base[i],rt=i===special?(t+1)%3:t;edges.push([l+t*baseN,r+rt*baseN]);if(t===0){if(zero.includes(i))pins.push([t*M+i,0]);if(fixed.includes(i)){pins.push([t*M+i,1]);force.push(t*M+i)}}else{let b=+known.includes(i);pins.push([t*M+i,b]);if(b)force.push(t*M+i)}}
let chosen=new Set(pair.flat());for(let j=0;j<k;j++){let[a,b]=pair[j];colors[a]=colors[b]=colors[M+a]=j;colors[M+b]=colors[2*M+a]=colors[2*M+b]=k+j}
let q=2*k;for(let i=0;i<M;i++)if(!chosen.has(i)){colors[i]=colors[M+i]=colors[2*M+i]=q++}ok(q===N,'color count');
return{n:N,e:edges,c:colors,pins,force,k,v,logicalN:n,baseN,D,bridges,pi,pair}}
function verify(G){let d=Array(2*G.n).fill(0),C=Array.from({length:G.n},()=>[]),ad=d.map(()=>[]),S=new Set;for(let i=0;i<G.e.length;i++){let[l,r]=G.e[i];d[l]++;d[G.n+r]++;C[G.c[i]].push([l,r]);S.add(l+','+r);ad[l].push(G.n+r);ad[G.n+r].push(l)}ok(S.size===G.e.length&&d.every(x=>x===3),'simple cubic');for(let A of C)ok(A.length===3&&new Set(A.map(x=>x[0])).size===3&&new Set(A.map(x=>x[1])).size===3,'proper color');let U=new Set([0]),A=[0];for(let v of A)for(let w of ad[v])if(!U.has(w)){U.add(w);A.push(w)}ok(U.size===2*G.n,'connected')}
function face(G){let forced=G.pins.filter(x=>x[1]).map(x=>x[0]),zero=new Set(G.pins.filter(x=>!x[1]).map(x=>x[0])),fixed=new Set(forced.flatMap(i=>[G.e[i][0],G.n+G.e[i][1]])),L=Array.from({length:G.n},(_,i)=>i).filter(i=>!fixed.has(i)),R=Array.from({length:G.n},(_,i)=>i).filter(i=>!fixed.has(G.n+i)),E=G.e.map((_,i)=>i).filter(i=>!zero.has(i)&&L.includes(G.e[i][0])&&R.includes(G.e[i][1]));ok(L.length===G.logicalN&&R.length===G.logicalN,'face logical graph');ok(forced.every(i=>G.c[i]>=G.k),'target no fixed selected');return{L,R,E,forced}}
function allPM(G,F){let A=F.L.map(l=>F.E.filter(i=>G.e[i][0]===l)),out=[];function go(i,U,M){if(i===F.L.length){out.push(M);return}for(let e of A[i]){let r=G.e[e][1];if(!U.has(r)){U.add(r);go(i+1,U,M.concat(e));U.delete(r)}}}go(0,new Set,[]);return out}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let r=a%b;a=b;b=r}return a}
const Z=[0n,1n],O=[1n,1n];
function rat(a,b=1n){if(!b)throw Error('zero denominator');if(!a)return Z;if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){if(!a[0]||!b[0])return Z;return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
let stats={calls:0,pivots:0,feasible:0,infeasible:0,farkasChecks:0,primalChecks:0,maxPivots:0};
function phase(A,b){let m=A.length,n=A[0]?.length||0;A=A.map((R,i)=>R.map(v=>b[i]<0?-v:v));b=b.map(v=>Math.abs(v));
let D=A.map((R,i)=>[...R.map(v=>rat(BigInt(v))),...Array.from({length:m},(_,j)=>i===j?O:Z),rat(BigInt(b[i]))]),B=Array.from({length:m},(_,i)=>n+i),q=n+m,piv=0;stats.calls++;
for(;;){let basis=new Set(B),art=B.map((v,i)=>v>=n?i:-1).filter(i=>i>=0),rc=null,j=-1;
for(let z=0;z<q;z++)if(!basis.has(z)){let c=z>=n?O:Z;for(let i of art)c=sub(c,D[i][z]);if(c[0]<0n){j=z;rc=c;break}}
if(j<0){let obj=Z;for(let i of art)obj=add(obj,D[i][q]);stats.maxPivots=Math.max(stats.maxPivots,piv);
if(obj[0]===0n){let x=Array(n).fill(Z);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][q];if(x.some(v=>v[0]<0n))throw Error('negative primal');for(let i=0;i<m;i++){let a=Z;for(let j=0;j<n;j++)if(A[i][j])a=add(a,mul(rat(BigInt(A[i][j])),x[j]));if(cmp(a,rat(BigInt(b[i]))))throw Error('primal certificate')}stats.feasible++;stats.primalChecks++;return{ok:true,x,piv}}
if(obj[0]<0n)throw Error('negative phase1');let y=Array.from({length:m},(_,j)=>art.reduce((s,i)=>add(s,D[i][n+j]),Z)),r=Z;for(let i=0;i<m;i++)r=add(r,mul(y[i],rat(BigInt(b[i]))));if(r[0]<=0n)throw Error('Farkas rhs');for(let j=0;j<n;j++){let v=Z;for(let i=0;i<m;i++)if(A[i][j])v=add(v,mul(y[i],rat(BigInt(A[i][j]))));if(v[0]>0n)throw Error('Farkas column')}stats.infeasible++;stats.farkasChecks++;return{ok:false,y,piv}}
let i=-1,best=null;for(let k=0;k<m;k++)if(D[k][j][0]>0n){let z=div(D[k][q],D[k][j]);if(i<0||cmp(z,best)<0||cmp(z,best)===0&&B[k]<B[i]){i=k;best=z}}if(i<0)throw Error('phase1 unbounded');let p=D[i][j];D[i]=D[i].map(a=>div(a,p));for(let k=0;k<m;k++)if(k!==i&&D[k][j][0]!==0n){let a=D[k][j];D[k]=D[k].map((z,l)=>sub(z,mul(a,D[i][l])))}B[i]=j;piv++;stats.pivots++;if(piv>10000)throw Error('Bland limit')}
}

let out=[];for(let X of [{name:'two-components-extreme',E:[[0,1],[2,3]],t:[0,1]},{name:'odd-interior-no-target',E:[[0,1],[1,2],[2,0]],t:[1,1,1]}]){let G=construct(X.E),F=face(G),E=F.E,n=E.length,b=F.L.map(()=>1).concat(F.R.map(()=>1),X.t),A=F.L.map(l=>E.map(e=>+(G.e[e][0]===l))).concat(F.R.map(r=>E.map(e=>+(G.e[e][1]===r))),X.t.map((_,i)=>E.map(e=>+(G.c[e]===i))));let f=phase(A,b);ok(f.ok,'fiber feasible');let B=1n;for(let i=1;i<=n;i++)B*=BigInt(i);let support=[],witness=[];for(let i=0;i<n;i++){let C=A.map(r=>r.concat(0)),row=Array(n+1).fill(0);row[i]=B;row[n]=-1;C.push(row);let a=phase(C,b.concat(1));if(a.ok){support.push(E[i]);ok(a.x[i][0]>0n,'positive edge');witness.push(a.x[i].map(String).join('/'))}}
let M=allPM(G,F),targets=M.filter(A=>X.t.every((v,i)=>A.filter(e=>G.c[e]===i).length===v));ok(targets.every(A=>A.every(e=>support.includes(e))),'preserve all targets');out.push({name:X.name,n:G.n,logicalN:F.L.length,variables:n,fiberFeasible:true,targets:targets.length,support:support.length,edgeIDs:support,positiveWitness:witness,ordinaryPM:M.length,targetFacePM:M.filter(A=>A.every(e=>support.includes(e))).length})}
return{stats,out}}
)();
