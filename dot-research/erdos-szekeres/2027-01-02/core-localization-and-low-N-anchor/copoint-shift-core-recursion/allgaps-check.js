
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


function rawOrder(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}let I=[a,ic,[]];d.forEach((x,i)=>I[2][x]=i);return{O:[a,c,d],I};}
function Kcount(I,E){let k=0;for(let a of E[0])for(let b of E[1])for(let c of E[2])if(I[1][a[1]]<=I[1][b[0]]&&I[2][b[1]]<=I[2][c[0]]&&I[0][c[1]]<=I[0][a[0]])k++;return k;}
function banks(R,A){return[0,1,2].map(r=>arcs(R,A,r));}
function union(R,A,E){let I=R.I,g=E[1].slice().sort((a,b)=>I[2][a[1]]-I[2][b[1]]),h=E[2].slice().sort((a,b)=>I[2][b[0]]-I[2][a[0]]),U=new Set;for(let i=1;i<g.length;i++)for(let j=1;j<h.length;j++)if(I[2][g[i][1]]<=I[2][h[j][0]]){let C=Math.min(I[1][g[i][0]],Math.max(...g.slice(0,i).map(e=>I[1][e[0]]))),a=Math.max(I[0][h[j][1]],Math.min(...h.slice(0,j).map(e=>I[0][e[1]])));for(let x of A)if(I[0][x]>=a&&I[1][x]<=C)U.add(x);}
for(let x of A){let yes=false;for(let i=0;i<R.O[0].length;i++)if(rank(R,A,1,I[1][x],i)>=2&&rank(R,A,2,i,I[0][x])>=2){yes=true;break;}assert(yes===U.has(x),"core rank predicate");S.predicates++;}return U;}
function shift(A,B,t){let n=A.O[0].length,m=B.O[0].length,Q=B.O.map(X=>X.map(x=>x+n)),O=[A.O[0].concat(Q[0]),Q[1].concat(A.O[1]),A.O[2].slice(0,t).concat(Q[2],A.O[2].slice(t))],I=O.map(X=>{let T=[];X.forEach((x,i)=>T[x]=i);return T;});return{O,I};}
function clipped(R,E,m){let I=R.I,k=0;for(let g of E[1])for(let h of E[2])if(I[2][g[1]]<=I[2][h[0]]){let z=E[0].filter(f=>I[0][h[1]]<=I[0][f[0]]&&I[1][f[1]]<=I[1][g[0]]).length;k+=Math.max(0,z-m);}return k;}
let S={pairs:0,gaps:0,separatingGaps:0,nonseparatingGaps:0,predicates:0,coreAEmpty:0,coreAFullB:0,coreBOnly:0,Flevels:0,superadditive:0,coreLossDiff:0,strictSuperadd:0,minFStep:Infinity,minSepDifference:Infinity,example:null,allOuterSeparated:0,nonSepOuterSeparated:0,nonSepOuterStrict:0,allQTests:0,minAllQ:Infinity};
for(let z=0;z<550;z++){let n=1+rnd(8),m=1+rnd(7),A=rawOrder(n),B=rawOrder(m),AA=A.O[0],BB=B.O[0],EA=banks(A,AA),EB=banks(B,BB),UA=union(A,AA,EA),UB=union(B,BB,EB),KA=Kcount(A.I,EA),KB=Kcount(B.I,EB);S.pairs++;
for(let t=0;t<=n;t++){let L=A.O[2].slice(0,t),H=A.O[2].slice(t),p=rank(A,L,1),q=rank(A,H,2),R=shift(A,B,t),X=R.O[0],Y=banks(R,X),U=union(R,X,Y),K=Kcount(R.I,Y);S.gaps++;
for(let x of AA)assert(U.has(x)===UA.has(x),"old A core membership");
if(p<=1&&q<=1){S.separatingGaps++;assert(UA.size===0,"A separated");for(let x of BB)assert(U.has(n+x)===UB.has(x),"core B unchanged");
let Q=rank(A,L,2)+rank(A,H,1),P12=pairCount(A,EA[1],EA[2],1);assert(Q>=P12,"separator Q>=P12");
let F=m=>clipped(A,EA,m)+m*Q,old=F(0);assert(old===KA,"F0");
for(let k=1;k<=EA[0].length+EB[0].length+2;k++){let f=F(k);assert(f>=old,"F monotone");S.minFStep=Math.min(S.minFStep,f-old);S.Flevels++;old=f;}
assert(K===KB+F(EB[0].length)&&K>=KA+KB,"exact separator join");S.superadditive++;if(K>KA+KB)S.strictSuperadd++;
let TB=BB.filter(x=>!UB.has(x)),T=AA.concat(TB.map(x=>n+x)),ETB=banks(B,TB),EY=banks(R,T),KTB=Kcount(B.I,ETB),KT=Kcount(R.I,EY);
assert(KT===KTB+F(ETB[0].length),"exact core complement");assert(K-KT===KB-KTB+F(EB[0].length)-F(ETB[0].length),"core-loss difference");
S.coreLossDiff++;S.minSepDifference=Math.min(S.minSepDifference,F(EB[0].length)-F(ETB[0].length));if(K>KA+KB&&S.example===null)S.example={A,B,t,R,EA,EB,Y,KA,KB,K,Q,UA:[...UA],UB:[...UB],U:[...U]};
}else{S.nonseparatingGaps++;for(let x of BB)assert(U.has(n+x),"full inserted core");}
if(!UA.size){S.coreAEmpty++;S.allOuterSeparated++;assert(K>=KA+KB,"all-gap separated outer superadd");if(p>=2||q>=2){S.nonSepOuterSeparated++;if(K>KA+KB)S.nonSepOuterStrict++;}
let P12=pairCount(A,EA[1],EA[2],1),nA=AA.length;for(let u=1;u<=nA;u++)for(let v=1;v<=nA;v++){let heights=Array(u+nA+1).fill(0);function add(w,h){for(let i=1;i<=w;i++)heights[i]=Math.max(heights[i],h);}
add(Math.max(p,u),Math.max(q,v));for(let k=0;k<t;k++){let G=rank(A,L,1,-Infinity,k),H0=rank(A,L,2,k,Infinity),H1=rank(A,AA,2,k,Infinity);add(G,Math.max(H1,v+H0));}
for(let k=t;k<nA;k++){let H0=rank(A,H,2,k,Infinity),G0=rank(A,H,1,-Infinity,k),G1=rank(A,AA,1,-Infinity,k);add(Math.max(G1,u+G0),H0);}
let Q=0;for(let i=1;i<heights.length;i++)Q+=i<=u?Math.max(0,heights[i]-v):heights[i];assert(Q>=P12,"all-gap Q>=P12");S.allQTests++;S.minAllQ=Math.min(S.minAllQ,Q-P12);}}if(UA.size)S.coreAFullB++;if(UA.size===0&&p<=1&&q<=1)S.coreBOnly++;
}}
console.log(JSON.stringify(S,null,2));
