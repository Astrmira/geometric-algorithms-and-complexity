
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
let S={real:0,abstract:0,roots:0,rankRows:0,strictPrefix:0,strictSuffix:0,crossArcs:0,positiveCross:0,threeCrossColors:0,minSlack:Infinity,maxSlack:0,example:null};
function check(z,actual){let {R,H,L}=z,A=R.O[0],n=A.length,I=R.I;assert(H.length&&L.length,"empty");
assert(Math.max(...L.map(x=>I[2][x]))<Math.min(...H.map(x=>I[2][x])),"d gap");
assert(!L.some(x=>L.some(y=>cmp(R,1,x,y)))&&!H.some(x=>H.some(y=>cmp(R,2,x,y))),"local colors");
let X=[0,1,2].map(r=>arcs(R,A,r)),Y=[0,1,2].map(r=>arcs(R,H,r)),Z=[0,1,2].map(r=>arcs(R,L,r));
assert(X[1].some(e=>e[0]===e[1]&&I[1][e[0]]===n-1&&I[2][e[0]]===0)&&X[2].some(e=>e[0]===e[1]&&I[2][e[0]]===n-1&&I[0][e[0]]===0),"universals");
assert(X[1].filter(e=>e[0]!==e[1]).every(e=>H.includes(e[1]))&&X[2].filter(e=>e[0]!==e[1]).every(e=>L.includes(e[0])),"separated arcs");
let a=0,b=0,c=0;for(let e of X[0]){assert(!(L.includes(e[0])&&H.includes(e[1])),"reverse arc");if(H.includes(e[1]))a++;else if(L.includes(e[0]))b++;else c++;}
let g=X[0].length,h=Y[0].length,l=Z[0].length;
let P=pairCount(R,X[0],X[1],0),Q=pairCount(R,X[2],X[0],2),PH=pairCount(R,Y[0],Y[1],0),QL=pairCount(R,Z[2],Z[0],2);
let prefix=A=>A[0].map(e=>I[1][e[1]]).sort((x,y)=>x-y),suffix=A=>A[0].map(e=>I[0][e[0]]).sort((x,y)=>y-x);
let sx=prefix(X),sy=prefix(Y),tx=suffix(X),tz=suffix(Z),pp=0,qq=0;
for(let p=0;p<h;p++){assert(sx[p]<=sy[p],"prefix order");let q=rank(R,A,1,sx[p],Infinity),r=rank(R,H,1,sy[p],Infinity);assert(q>=r&&r>=1,"prefix rank");if(sx[p]<sy[p]){pp++;assert(L.includes(R.O[1][sx[p]])&&q>=r+1,"strict prefix increment");}S.rankRows++;}
for(let p=0;p<l;p++){assert(tx[p]>=tz[p],"suffix order");let q=rank(R,A,2,-Infinity,tx[p]),r=rank(R,L,2,-Infinity,tz[p]);assert(q>=r&&r>=1,"suffix rank");if(tx[p]>tz[p]){qq++;assert(H.includes(R.O[0][tx[p]])&&q>=r+1,"strict suffix increment");}S.rankRows++;}
assert(pp===h-a&&qq===l-b,"jump counts");assert(P-g>=PH-h+pp&&Q-g>=QL-l+qq,"offaxis pressure");assert(PH>=H.length&&QL>=L.length,"two color rank count");
let J=Jcount(R,X,A);assert(J===P+Q-g&&J>=n+c,"final inequality");
let colors=new Set;for(let x of H)for(let y of L)for(let r=0;r<3;r++)if(cmp(R,r,x,y)||cmp(R,r,y,x))colors.add(r);
if(colors.size===3)S.threeCrossColors++;
S[actual?"real":"abstract"]++;S.roots+=n;S.strictPrefix+=pp;S.strictSuffix+=qq;S.crossArcs+=c;if(c)S.positiveCross++;
S.minSlack=Math.min(S.minSlack,J-n);S.maxSlack=Math.max(S.maxSlack,J-n);if(colors.size===3&&c&&S.example===null)S.example={points:z.P||null,R,H,L,E:X,J,g,h,l,c,PH,QL,p01:P,p20:Q};
}
for(let k=0;k<280;k++)check(realStock(1+rnd(7),1+rnd(7),1+rnd(25)),true);
for(let k=0;k<5000;k++){let z=abstract(4+rnd(7));if(z)check(z,false);}
console.log(JSON.stringify(S,null,2));
