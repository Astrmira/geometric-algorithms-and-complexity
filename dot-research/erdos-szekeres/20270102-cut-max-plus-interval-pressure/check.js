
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
let S={actual:0,abstract:0,cuts:0,rectangles:0,splitTerms:0,weightedRectangles:0,intervalRows:0,slabUnits:0,strictExtraRows:0,extraTail:0,maxExtra:0,example:null};
function wr(R,A,r,W){let n=A.length,q=(r+1)%3,B=R.O[r].filter(x=>A.includes(x)),T=[];let best=0;for(let i=0;i<B.length;i++){let x=B[i],v=W[x];for(let j=0;j<i;j++)if(R.I[q][B[j]]<R.I[q][x])v=Math.max(v,W[x]+T[j]);T[i]=v;best=Math.max(best,v);}return best;}
function check(R,act,P=null){let A=R.O[0],I=R.I,n=A.length,X=[0,1,2].map(r=>arcs(R,A,r)),g=X[0].length,PS=pairCount(R,X[0],X[1],0),QS=pairCount(R,X[2],X[0],2),sx=X[0].map(e=>I[1][e[1]]).sort((a,b)=>a-b),tx=X[0].map(e=>I[0][e[0]]).sort((a,b)=>b-a),W=A.map(()=>1+rnd(4));S[act?"actual":"abstract"]++;
 for(let k=1;k<n;k++){let L=R.O[2].slice(0,k),H=R.O[2].slice(k),Y=[0,1,2].map(r=>arcs(R,H,r)),Z=[0,1,2].map(r=>arcs(R,L,r)),h=Y[0].length,l=Z[0].length,PH=pairCount(R,Y[0],Y[1],0),QL=pairCount(R,Z[2],Z[0],2),sy=Y[0].map(e=>I[1][e[1]]).sort((a,b)=>a-b),tz=Z[0].map(e=>I[0][e[0]]).sort((a,b)=>b-a);
 for(let r=0;r<3;r++)for(let a=0;a<n;a++)for(let b=0;b<n;b++){
  let q=(r+1)%3,B=A.filter(x=>I[r][x]>=a&&I[q][x]<=b),L0=B.filter(x=>L.includes(x)),H0=B.filter(x=>H.includes(x)),f=0,w=0;
  if(r===0){for(let u=-1;u<n;u++)for(let v=-1;v<n;v++){let X=H0.filter(x=>I[0][x]<=u&&I[1][x]<=v),Y=L0.filter(x=>I[0][x]>u&&I[1][x]>v);f=Math.max(f,rank(R,X,r)+rank(R,Y,r));w=Math.max(w,wr(R,X,r,W)+wr(R,Y,r,W));S.splitTerms++;}}
  else {let c=r===1?1:0;for(let v=-1;v<n;v++){let X=L0.filter(x=>I[c][x]<=v),Y=H0.filter(x=>I[c][x]>v);f=Math.max(f,rank(R,X,r)+rank(R,Y,r));w=Math.max(w,wr(R,X,r,W)+wr(R,Y,r,W));S.splitTerms++;}}
  assert(f===rank(R,B,r)&&w===wr(R,B,r,W),"exact splice");S.rectangles++;S.weightedRectangles++;
 }
 let G=0,B=0;for(let p=0;p<h;p++){let z=rank(R,L.filter(x=>I[1][x]>=sx[p]&&I[1][x]<sy[p]),1),m=rank(R,A,1,sx[p],Infinity),r=rank(R,H,1,sy[p],Infinity);assert(m>=r+z,"H interval");G+=z;S.intervalRows++;S.slabUnits+=z;if(z>1)S.strictExtraRows++;}
 for(let p=h;p<g;p++){let z=Math.max(1,rank(R,L,1,sx[p],Infinity))-1;G+=z;S.extraTail+=z;}
 for(let p=0;p<l;p++){let z=rank(R,H.filter(x=>I[0][x]>tz[p]&&I[0][x]<=tx[p]),2),m=rank(R,A,2,-Infinity,tx[p]),r=rank(R,L,2,-Infinity,tz[p]);assert(m>=r+z,"L interval");B+=z;S.intervalRows++;S.slabUnits+=z;if(z>1)S.strictExtraRows++;}
 for(let p=l;p<g;p++){let z=Math.max(1,rank(R,H,2,-Infinity,tx[p]))-1;B+=z;S.extraTail+=z;}
 assert(PS-g>=PH-h+G&&QS-g>=QL-l+B,"strong pressure");let C=X[0].filter(e=>H.includes(e[0])&&L.includes(e[1])).length,extra=G+B-(h+l-g+C);assert(extra>=0,"old pressure difference");if(extra>S.maxExtra){S.maxExtra=extra;S.example={P,R,L,H,PS,QS,g,PH,QL,h,l,C,G,B,extra};}S.cuts++;
 }}
for(let i=0;i<35;i++){let P=actual(4+rnd(5));check(ord(P),true,P);}
for(let i=0;i<35;i++)check(rawOrder(4+rnd(5)),false,null);
console.log(JSON.stringify(S,null,2));
