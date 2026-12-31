console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
let stats={asserts:0,banks:0,cells:0,tieSamples:0,crossPairs:0,swapEvents:0,genericBanks:0,thresholdChecks:0,boundaryChecks:0,exposedBanks:0,hiddenBanks:0,hiddenExactExamples:0,unionBoundChecks:0};
const A=(x,s)=>{stats.asserts++;if(!x)throw Error(s||"assert")},f=(l,t)=>add(mul(R(l[0]),t),R(l[1])),pair=(i,j,n)=>i*n+j,choose2=n=>n*(n-1)/2;
function events(P){let E=[];for(let g=0;g<2;g++)for(let i=0;i<P[g].length;i++)for(let j=i+1;j<P[g].length;j++){let a=P[g][i],b=P[g][j];if(a[0]===b[0])continue;E.push({t:R(b[1]-a[1],a[0]-b[0]),g,i,j})}return E.sort((a,b)=>cmp(a.t,b.t))}
function rank(L,W,t){let v=L.map(l=>f(l,t));return v.map(x=>v.reduce((s,y,i)=>s+(cmp(y,x)<=0?W[i]:0),0))}
let banks=[];
function run(P,W,name,generic=false,exposed=false,hiddenExpected=null){let before={...stats},[m,n]=P.map(p=>p.length),E=events(P),T=[];
for(let e of E)if(!T.length||cmp(e.t,T.at(-1)))T.push(e.t);
let cells=[T.length?sub(T[0],R(1)):R(0)];for(let i=1;i<T.length;i++)cells.push(div(add(T[i-1],T[i]),R(2)));if(T.length)cells.push(add(T.at(-1),R(1)));
let D=Array(m*n).fill(Infinity),mnA=Array(m).fill(Infinity),mnB=Array(n).fill(Infinity),rows=[];
for(let t of cells){let a=rank(P[0],W[0],t),b=rank(P[1],W[1],t);for(let i=0;i<m;i++){mnA[i]=Math.min(mnA[i],a[i]);for(let j=0;j<n;j++)D[pair(i,j,n)]=Math.min(D[pair(i,j,n)],a[i]+b[j])}for(let j=0;j<n;j++)mnB[j]=Math.min(mnB[j],b[j]);rows.push([a,b]);stats.cells++}
for(let t of T){let a=rank(P[0],W[0],t),b=rank(P[1],W[1],t);for(let i=0;i<m;i++)for(let j=0;j<n;j++)A(a[i]+b[j]>=D[pair(i,j,n)],"ties cannot improve over open cells");stats.tieSamples++}
let WA=W[0].reduce((a,b)=>a+b,0),WB=W[1].reduce((a,b)=>a+b,0),a0=Math.min(...W[0]),b0=Math.min(...W[1]),ma=Math.max(...mnA.map((x,i)=>x-W[0][i])),mb=Math.max(...mnB.map((x,i)=>x-W[1][i])),Dmax=Math.max(...D);
let lower=Math.min(Math.max(WA/2+b0+a0/2,WA+b0-ma),Math.max(WB/2+a0+b0/2,WB+a0-mb));A(Dmax>=lower,"weighted interval lower");stats.crossPairs+=m*n;
if(exposed){A(ma===0&&mb===0);let target=Math.min(WA+b0,WB+a0);A(Dmax===target,"all-exposed equal-in-group exact");stats.exposedBanks++}
else{stats.hiddenBanks++}
if(hiddenExpected!==null){A(Dmax===hiddenExpected);stats.hiddenExactExamples++}
for(let g=0;g<2;g++){let Wg=W[g],mins=g===0?mnA:mnB;
for(let i=0;i<P[g].length;i++){let k=rows.findIndex(r=>r[g][i]===mins[i]);A(k>=0);for(let a=0;a<rows.length;a++)for(let b=a+1;b<rows.length;b++){if(a<=k&&k<=b){let cap=Math.max(rows[a][g][i],rows[b][g][i])+mins[i]-Wg[i];for(let t=a;t<=b;t++){A(rows[t][g][i]<=cap);stats.unionBoundChecks++}}else{let cap=rows[a][g][i]+rows[b][g][i]-Wg[i];let t=(a+b)>>1;A(rows[t][g][i]<=cap);stats.unionBoundChecks++}}}
}
let boundary=null,threshold=null;if(generic){A(E.length===T.length);A(W.flat().every(w=>w===1));stats.genericBanks++;let F=[Array(m).fill(0),Array(n).fill(0)];for(let i=0;i<E.length;i++){let e=E[i],a=rows[i][e.g],b=rows[i+1][e.g],r=Math.min(a[e.i],a[e.j]);A(Math.abs(a[e.i]-a[e.j])===1);A(b[e.i]===a[e.j]&&b[e.j]===a[e.i]);for(let k=0;k<a.length;k++)if(k!==e.i&&k!==e.j)A(a[k]===b[k]);A(rows[i][1-e.g].every((x,k)=>x===rows[i+1][1-e.g][k]));F[e.g][r]++;stats.swapEvents++}
for(let g=0;g<2;g++){let N=P[g].length;for(let r=1;r<N;r++){A(F[g][r]>=Math.min(r,N-r));stats.boundaryChecks++}}
threshold=[];for(let k=2;k<=m+n;k++){let I=0;for(let a=1;a<=m;a++)for(let b=1;b<=n;b++)if(a+b<=k)I++;let useful=F[0].reduce((s,x,a)=>s+(a>=1&&k-a>=1&&k-a<=n?x:0),0)+F[1].reduce((s,x,a)=>s+(a>=1&&k-a>=1&&k-a<=m?x:0),0),U=choose2(m)+choose2(n);for(let a=1;a<m;a++)if(k-a<1||k-a>n)U-=Math.min(a,m-a);for(let a=1;a<n;a++)if(k-a<1||k-a>m)U-=Math.min(a,n-a);let count=D.filter(c=>c<=k).length;
A(count<=I+useful&&useful<=U,"swap budget");stats.thresholdChecks++;let prev=0,seen=new Set();for(let r=0;r<rows.length;r++){let s=0;for(let i=0;i<m;i++)for(let j=0;j<n;j++)if(rows[r][0][i]+rows[r][1][j]<=k){let id=pair(i,j,n);if(!seen.has(id)){seen.add(id);s++}}if(r)A(s<=1);else A(s===I)}A(seen.size===count);threshold.push({k,count,initial:I,useful,bound:I+U})}
boundary=F;
}
stats.banks++;banks.push({name,P,W,Dmax,lower,mnA,mnB,D,boundary,threshold,counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-before[k]]))})
}
run([[[0,0],[3,-12],[4,-12]],[[0,0],[3,-3],[4,-8]]],[[1,1,1],[1,1,1]],"three-hidden-cross-rank3",true,false,3);
run([[[0,0],[1,-10],[2,-12],[3,-12]],[[0,0],[400,-1000],[420,-1400],[422,-1401]]],[[1,1,1,1],[1,1,1,1]],"four-hidden-cross-rank4",true,false,4);
const gen=(n,q,b)=>Array.from({length:n},(_,i)=>{let x=i*q+b;return[-2*x,x*x]});
for(let k=0;k<10;k++){let m=3+k%6,n=3+((3*k+2)%7),A0=gen(m,2,-4+k),B0=gen(n,3,1-k);run([A0,B0],[Array(m).fill(1+k%3),Array(n).fill(1+(k+1)%4)],"all-exposed-"+k,false,true)}
let seed=2145001,rand=()=>((seed=(1664525*seed+1013904223)>>>0)%2000001)-1000000;
for(let k=0;k<18;k++){let m=3+k%8,n=3+(k*3)%9;let P;
for(;;){P=[Array.from({length:m},(_,i)=>[13*i+k,rand()]),Array.from({length:n},(_,i)=>[17*i+2*k,rand()])];let E=events(P);if(E.every((e,j)=>!j||cmp(e.t,E[j-1].t)!==0))break}
run(P,[Array(m).fill(1),Array(n).fill(1)],"generic-random-"+k,true,false);
if(k<8)run(P,[Array.from({length:m},()=>1+Math.abs(rand())%7),Array.from({length:n},()=>1+Math.abs(rand())%9)],"weighted-random-"+k)
}
return {stats,banks};
})(),null,2));