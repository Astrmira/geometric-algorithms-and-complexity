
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


const P=[[-135,195,-60],[-123,13,110],[-96,-4,100],[-87,36,51],[-63,26,37],[-55,44,11],[86,-16,-70],[94,-97,3],[113,-108,-5],[125,4,-129],[136,-86,-50]];
let R=ord(P),A=R.O[0],I=R.I,E=[0,1,2].map(r=>arcs(R,A,r));
function Kcount(E){let k=0;for(let a of E[0])for(let b of E[1])for(let c of E[2])if(I[1][a[1]]<=I[1][b[0]]&&I[2][b[1]]<=I[2][c[0]]&&I[0][c[1]]<=I[0][a[0]])k++;return k;}
let g=E[1].slice().sort((a,b)=>I[2][a[1]]-I[2][b[1]]),h=E[2].slice().sort((a,b)=>I[2][b[0]]-I[2][a[0]]);
let C=Math.min(I[1][g[0][0]],I[1][g[1][0]]),B=Math.max(I[0][h[0][1]],I[0][h[1][1]]),core=A.filter(x=>I[0][x]>=B&&I[1][x]<=C),T=A.filter(x=>!core.includes(x)),EB=[0,1,2].map(r=>arcs(R,core,r)),ET=[0,1,2].map(r=>arcs(R,T,r)),K=Kcount(E),KT=Kcount(ET),KB=Kcount(EB),J=Jcount(R,E,A),JT=Jcount(R,ET,T),JB=Jcount(R,EB,core),rainbows=[];
for(let x of A)for(let y of A)for(let z of A)if(cmp(R,0,x,y)&&cmp(R,1,y,z)&&cmp(R,2,z,x))rainbows.push([x,y,z]);
assert(P.every(p=>p.reduce((a,b)=>a+b,0)===0)&&gp(P),"actual GP");
assert(pairCount(R,E[1],E[2],1)===g.length+h.length,"one interior");
assert(K===13&&KT===8&&core.length===6&&K-KT<core.length&&J===K&&JT===KT,"counter");
console.log(JSON.stringify({P,R,E,core,T,EB,ET,K,KT,KB,J,JT,JB,rawCore:pairCount(R,EB[0],EB[1],0)+pairCount(R,EB[2],EB[0],2)-EB[0].length,loss:K-KT,rawP12:pairCount(R,E[1],E[2],1),rainbows},null,2));
