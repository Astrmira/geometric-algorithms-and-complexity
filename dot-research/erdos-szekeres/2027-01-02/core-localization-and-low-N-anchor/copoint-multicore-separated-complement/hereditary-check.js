
let seed=0xa1d47e23;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function assert(v,m){if(!v)throw Error(m);}
function ord(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,x)=>x).sort((i,j)=>P[i][r]-P[j][r])),I=O.map(A=>{let p=[];A.forEach((x,i)=>p[x]=i);return p;});assert(O.every((A,r)=>A.every((x,i)=>i===0||P[A[i-1]][r]<P[x][r])),"stage tie");return {O,I};}
function rank(R,A,r,a=-Infinity,b=Infinity){let q=(r+1)%3,B=R.O[r].filter(x=>A.includes(x)&&R.I[r][x]>=a&&R.I[q][x]<=b),T=[];for(let x of B){let y=R.I[q][x],i=0;while(i<T.length&&T[i]<y)i++;T[i]=y;}return T.length;}
function arcs(R,A,r){let n=R.O[0].length,E=[],q=(r+1)%3;
let T=Array.from({length:n+1},()=>Array(n).fill(0));
for(let a=0;a<n;a++)for(let b=0;b<n;b++)T[a][b]=rank(R,A,r,a,b);
for(let a=0;a<n;a++)for(let b=0;b<n;b++){let z=T[a][b]-T[a+1][b]-(b?T[a][b-1]-T[a+1][b-1]:0);assert(z>=0&&z<=1,"arc mass");if(z)E.push([R.O[r][a],R.O[q][b]]);}
return E;}
function cmp(R,r,x,y){return R.I[r][x]<R.I[r][y]&&R.I[(r+1)%3][x]<R.I[(r+1)%3][y];}
function pairCount(R,A,B,r){let t=(r+1)%3,z=0;for(let e of A)for(let f of B)z+=R.I[t][e[1]]<=R.I[t][f[0]];return z;}
function Jcount(R,E,A){let J=0;for(let f of E[0])for(let g of E[1])for(let h of E[2]){let e=[f,g,h],lo=e.map((_,r)=>R.I[r][e[(r+2)%3][1]]),hi=e.map((x,r)=>R.I[r][x[0]]);if(lo.every((v,r)=>v<=hi[r])&&A.some(x=>lo.every((v,r)=>v<=R.I[r][x]))&&A.some(x=>hi.every((v,r)=>v>=R.I[r][x])))J++;}return J;}
function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let [x,y,z]=[P[i],P[j],P[k]].map(A=>A.map(BigInt));if((y[0]-x[0])*(z[1]-x[1])===(y[1]-x[1])*(z[0]-x[0]))return false;}return true;}
function realStock(nH,nL,scale){for(;;){let H=[],L=[];
let d=1000,a=scale*(rnd(600)-200);for(let i=0;i<nH;i++){d+=1+rnd(100);a-=1+rnd(scale*100);H.push([a,-a-d,d]);}
d=-2000;let c=scale*(rnd(600)-200);for(let j=0;j<nL;j++){d+=1+rnd(100);c-=1+rnd(scale*100);L.push([-c-d,c,d]);}
let M=100000000;L.push([1,M-1,-M]);H.push([-M+2,-2,M]);let P=L.concat(H);if([0,1,2].some(r=>new Set(P.map(x=>x[r])).size!==P.length)||!gp(P))continue;return {P,R:ord(P),H:H.map((x,i)=>L.length+i),L:L.map((x,i)=>i)};}}
function abstract(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}if(c[n-1]!==d[0]||d[n-1]!==0)return null;
let I=[a,ic,[]];d.forEach((x,i)=>I[2][x]=i);let R={O:[a,c,d],I},E=[0,1,2].map(r=>arcs(R,a,r));let G=E[1].filter(e=>e[0]!==e[1]),K=E[2].filter(e=>e[0]!==e[1]);if(!G.length||!K.length)return null;let v=Math.min(...G.map(e=>I[2][e[1]])),u=Math.max(...K.map(e=>I[2][e[0]]));if(u>=v)return null;let L=d.slice(0,u+1),H=d.slice(u+1);return{R,H,L};}


function actual(n){for(;;){let A=Array.from({length:n},()=>{let a=rnd(100001)-50000,c=rnd(100001)-50000;return[a,c,-a-c];});if([0,1,2].some(r=>new Set(A.map(x=>x[r])).size!==n)||!gp(A))continue;return A;}}
function rawOrder(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}let I=[a,ic,[]];d.forEach((x,i)=>I[2][x]=i);return{O:[a,c,d],I};}
function Kcount(I,E){let k=0;for(let a of E[0])for(let b of E[1])for(let c of E[2])if(I[1][a[1]]<=I[1][b[0]]&&I[2][b[1]]<=I[2][c[0]]&&I[0][c[1]]<=I[0][a[0]])k++;return k;}

function actual(n){for(;;){let A=Array.from({length:n},()=>{let a=rnd(100001)-50000,c=rnd(100001)-50000;return[a,c,-a-c];});if([0,1,2].some(r=>new Set(A.map(x=>x[r])).size!==n)||!gp(A))continue;return A;}}
function rawOrder(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}let I=[a,ic,[]];d.forEach((x,i)=>I[2][x]=i);return{O:[a,c,d],I};}
let S={stocks:0,rotations:0,predicates:0,subsets:0,subsetPredicates:0,strictContained:0,localizedEdges:0,duplicateClasses:0,debtRoots:0,maxDebtClass:0};
function predicate(R,A,x){let n=R.O[0].length,I=R.I;for(let t=0;t<n;t++)if(rank(R,A,1,I[1][x],t)>=2&&rank(R,A,2,t,I[0][x])>=2)return true;return false;}
function core(R,A){let I=R.I,g=arcs(R,A,1).sort((a,b)=>I[2][a[1]]-I[2][b[1]]),h=arcs(R,A,2).sort((a,b)=>I[2][b[0]]-I[2][a[0]]),B=new Set;
for(let i=1;i<g.length;i++)for(let j=1;j<h.length;j++)if(I[2][g[i][1]]<=I[2][h[j][0]]){let C=Math.min(I[1][g[i][0]],Math.max(...g.slice(0,i).map(e=>I[1][e[0]]))),A0=Math.max(I[0][h[j][1]],Math.min(...h.slice(0,j).map(e=>I[0][e[1]])));for(let x of A)if(I[0][x]>=A0&&I[1][x]<=C)B.add(x);}return B;}
function run(R){S.stocks++;let A=R.O[0],n=A.length;for(let rot=0;rot<3;rot++){let RR={O:[R.O[rot],R.O[(rot+1)%3],R.O[(rot+2)%3]],I:[R.I[rot],R.I[(rot+1)%3],R.I[(rot+2)%3]]},I=RR.I,B=core(RR,A);for(let x of A){assert(predicate(RR,A,x)===B.has(x),"rank predicate");S.predicates++;}
for(let mask=1;mask<(1<<n);mask++){let X=A.filter(x=>mask>>x&1),b=core(RR,X);for(let x of X){assert(predicate(RR,X,x)===b.has(x),"subset predicate");assert(!b.has(x)||B.has(x),"hereditary");S.subsetPredicates++;}if([...B].some(x=>X.includes(x)&&!b.has(x)))S.strictContained++;S.subsets++;}
let dMin=n,dMax=-1;for(let x of A)for(let y of A){if(!B.has(x)&&cmp(RR,1,x,y))dMin=Math.min(dMin,I[2][y]);if(!B.has(y)&&cmp(RR,2,x,y))dMax=Math.max(dMax,I[2][x]);}assert(dMax<dMin,"outside endpoint order");let t=dMin===n?n-1:dMax===-1?1:dMax+1;assert(t>0&&t<n&&dMax<t&&dMin>=t,"valid cut");
let L=RR.O[2].slice(0,t),H=RR.O[2].slice(t);for(let x of L)for(let y of L)if(cmp(RR,1,x,y)){assert(B.has(x),"low start");S.localizedEdges++;}for(let x of H)for(let y of H)if(cmp(RR,2,x,y)){assert(B.has(y),"high end");S.localizedEdges++;}
for(let r of [2,0]){let X=r===2?L:H,q=(r+1)%3,T=new Map;for(let x of X){let a=rank(RR,X.filter(y=>y===x||cmp(RR,r,y,x)),r),b=rank(RR,X.filter(y=>y===x||cmp(RR,q,x,y)),q),k=a+","+b,Q=T.get(k)||[];Q.push(x);T.set(k,Q);}for(let Q of T.values()){if(Q.length<=1)continue;S.duplicateClasses++;S.maxDebtClass=Math.max(S.maxDebtClass,Q.length);Q.sort((a,b)=>I[2][a]-I[2][b]);for(let i=0;i<Q.length-1;i++)assert(cmp(RR,r===2?1:2,Q[i],Q[i+1]),"class chain");let debt=r===2?Q.slice(0,-1):Q.slice(1);for(let x of debt)assert(B.has(x),"localized debt");S.debtRoots+=debt.length;}}
S.rotations++;}}
for(let i=0;i<40;i++)run(ord(actual(4+rnd(5))));for(let i=0;i<60;i++)run(rawOrder(4+rnd(5)));
console.log(JSON.stringify(S,null,2));
