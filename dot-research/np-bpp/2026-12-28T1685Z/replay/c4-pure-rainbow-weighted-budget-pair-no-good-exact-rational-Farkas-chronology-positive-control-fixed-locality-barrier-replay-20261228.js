function run(){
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
function lp(n,E,C,force=[],forbid=[],S=Array.from({length:n},(_,i)=>i),lower=false){let F=new Set(force),X=new Set(forbid),ids=E.map((_,i)=>i).filter(i=>!F.has(i)&&!X.has(i)),m=2*n+S.length,A=Array.from({length:m},()=>Array(ids.length+(lower?S.length:0)).fill(0)),b=Array(m).fill(1),cs=new Map(S.map((c,i)=>[c,2*n+i]));
ids.forEach((e,i)=>{let [u,v]=E[e];A[u][i]=A[n+v][i]=1;if(cs.has(C[e]))A[cs.get(C[e])][i]=1});for(let e of F){let [u,v]=E[e];b[u]--;b[n+v]--;if(cs.has(C[e]))b[cs.get(C[e])]--}if(lower)for(let i=0;i<S.length;i++)A[2*n+i][ids.length+i]=-1;
return phase(A,b)}
function pms(n,E){let adj=Array.from({length:n},()=>[]);E.forEach(([u],i)=>adj[u].push(i));let M=[];function dfs(i,S,A){if(i===n){M.push(A.slice());return}for(let a of adj[i])if(!(S>>E[a][1]&1)){A.push(a);dfs(i+1,S|1<<E[a][1],A);A.pop()}}dfs(0,0,[]);return M}
function verify(n,E,C){if(E.length!==3*n||new Set(E.map(e=>e.join(','))).size!==3*n)throw Error('simple');for(let i=0;i<n;i++){if(E.filter(e=>e[0]===i).length!==3||E.filter(e=>e[1]===i).length!==3)throw Error('degree');let D=E.filter((_,j)=>C[j]===i);if(D.length!==3||new Set(D.map(e=>e[0])).size!==3||new Set(D.map(e=>e[1])).size!==3)throw Error('color')}}
let seed=0xff325acd;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function shuffle(a){for(let j=a.length-1;j;j--){let i=rnd()%(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let E=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1],n=6,w=[2,4,7,7,12,15];
verify(n,E,C);let M=pms(n,E),missing=A=>w.reduce((s,x,c)=>s+(A.some(e=>C[e]===c)?0:x),0),opt=Math.min(...M.map(missing));
function icert(y){let D=y.reduce((s,a)=>s*a[1]/gcd(s,a[1]),1n),v=y.map(([a,b])=>a*(D/b)),g=v.reduce((s,x)=>gcd(s,x),0n);return v.map(x=>String(x/g))}
let independentCerts=0;
function lpCuts(F,X,cuts,B){let ids=E.map((_,i)=>i).filter(i=>!F.includes(i)&&!X.includes(i)),m=3*n+1+cuts.length,A=Array.from({length:m},()=>Array(ids.length+2*n+1+cuts.length).fill(0)),b=Array(m).fill(1);b[3*n]=B;
ids.forEach((e,i)=>{let [u,v]=E[e];A[u][i]=A[n+v][i]=A[2*n+C[e]][i]=1});for(let e of F){let [u,v]=E[e];b[u]--;b[n+v]--;b[2*n+C[e]]--}
for(let j=0;j<n;j++){A[2*n+j][ids.length+j]=1;A[2*n+j][ids.length+n+j]=-1;A[3*n][ids.length+j]=w[j]}A[3*n][ids.length+2*n]=1;
for(let j=0;j<cuts.length;j++){let [e,v,f,z]=cuts[j],row=3*n+1+j,s=1-2*v,t=1-2*z;b[row]=1-v-z;if(ids.includes(e))A[row][ids.indexOf(e)]=s;else if(F.includes(e))b[row]-=s;if(ids.includes(f))A[row][ids.indexOf(f)]=t;else if(F.includes(f))b[row]-=t;A[row][ids.length+2*n+1+j]=-1}
let R=phase(A,b);if(!R.ok){let cert=icert(R.y),z=cert.map(BigInt),rhs=z.reduce((s,a,i)=>s+a*BigInt(Math.abs(b[i])),0n);if(rhs<=0n)throw Error('saved RHS');for(let j=0;j<A[0].length;j++){let s=0n;for(let i=0;i<m;i++)s+=z[i]*BigInt(A[i][j]*(b[i]<0?-1:1));if(s>0n)throw Error('saved Farkas')}independentCerts++;return{ok:false,cert,rhs:String(rhs)}}return{ok:true}}
function runCase(B,limit){let targets=M.filter(A=>missing(A)<=B),cuts=[],chronology=[],done=false,tests=0,final=null;outer:for(let e=0;e<E.length;e++)for(let f=e+1;f<E.length;f++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){let F=[],X=[];(a?F:X).push(e);(b?F:X).push(f);tests++;let R=lpCuts(F,X,cuts,B);if(!R.ok){if(targets.some(A=>(A.includes(e)?1:0)===a&&(A.includes(f)?1:0)===b))throw Error('actual budget target lost');chronology.push({pattern:[e,a,f,b],prior:cuts.length,cert:R.cert,rhs:R.rhs});cuts.push([e,a,f,b]);let Q=lpCuts([],[],cuts,B);if(!Q.ok){done=true;final=Q;if(targets.length)throw Error('true budget contradicted');break outer}}
if(tests>=limit)break outer}
return{B,opt,targets:targets.length,tests,cuts:cuts.length,done,chronology,final}}
let negative=runCase(8,10000),positive=runCase(9,negative.tests);
if(!negative.done||positive.done||!positive.targets)throw Error('strict pair cut');
let m=4,N=6*m,G=[],D=[];for(let j=0;j<m;j++)for(let e=0;e<E.length;e++){G.push([j*6+E[e][0],j*6+E[e][1]]);D.push(j*6+C[e])}verify(N,G,D);
let feas=0,ordinaryNo=0,patterns=0,maxWitnessMiss=0,baseMax=Math.max(...M.map(A=>6-new Set(A.map(e=>C[e])).size));
if(baseMax!==3||Math.min(...M.map(A=>6-new Set(A.map(e=>C[e])).size))!==2)throw Error('base deficit');
for(let e=0;e<G.length;e++)for(let f=e+1;f<G.length;f++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){patterns++;let pins=new Map;for(let [z,v] of [[e,a],[f,b]]){let t=Math.floor(z/E.length);if(!pins.has(t))pins.set(t,[]);pins.get(t).push([z%E.length,v])}
let local=new Map,ok=true;for(let [t,P] of pins){let A=M.find(A=>P.every(([e,b])=>(A.includes(e)?1:0)===b));if(!A){ok=false;break}local.set(t,A)}
if(!ok){ordinaryNo++;if((1-2*a)+(1-2*b)<3*(1-a-b))throw Error('uniform ordinary cut');continue}
let x=G.map((_,j)=>{let t=Math.floor(j/E.length);return local.has(t)?(local.get(t).includes(j%E.length)?3:0):1});if(x[e]!==3*a||x[f]!==3*b)throw Error('pins');
let vr=Array(2*N).fill(0),cr=Array(N).fill(0);G.forEach(([u,v],i)=>{vr[u]+=x[i];vr[N+v]+=x[i];cr[D[i]]+=x[i]});
if(vr.some(v=>v!==3))throw Error('fractional matching');let miss=cr.reduce((s,v)=>s+Math.max(0,3-v),0);if(miss>3*(2*m-1))throw Error('fractional budget');maxWitnessMiss=Math.max(maxWitnessMiss,miss/3);feas++}
return{negative,positive,stats,independentCerts,barrier:{m,N,patterns,feas,ordinaryNo,maxWitnessMiss,opt:2*m,B:2*m-1}};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
