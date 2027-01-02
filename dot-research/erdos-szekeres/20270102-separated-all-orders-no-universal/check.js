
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


let S={arbitrary:0,rawPairExtensions:0,noCoherent:0,coherent:0,actualSeparated:0,abstractSeparated:0,noUniversal:0,oneUniversal:0,twoUniversal:0,threeUniversal:0,threeCrossColors:0,cross:0,minMargin:Infinity,maxMargin:0,example:null};
function banks(R){return [0,1,2].map(r=>arcs(R,R.O[0],r));}
function checkRaw(R,E){let I=R.I,A=R.O[0],K=[],J=[];
for(let i=0;i<E[0].length;i++)for(let j=0;j<E[1].length;j++)for(let k=0;k<E[2].length;k++){let e=[E[0][i],E[1][j],E[2][k]],lo=e.map((_,r)=>I[r][e[(r+2)%3][1]]),hi=e.map((x,r)=>I[r][x[0]]);if(!lo.every((v,r)=>v<=hi[r]))continue;K.push([i,j,k]);if(A.some(x=>lo.every((v,r)=>v<=I[r][x]))&&A.some(x=>hi.every((v,r)=>v>=I[r][x])))J.push([i,j,k]);}
for(let r=0;r<3;r++){let q=(r+1)%3;for(let i=0;i<E[r].length;i++)for(let j=0;j<E[q].length;j++)if(I[q][E[r][i][1]]<=I[q][E[q][j][0]]){assert(K.some(x=>x[r]===i&&x[q]===j),"raw pair extension");S.rawPairExtensions++;}}
let rainbow=A.some(x=>A.some(y=>A.some(z=>cmp(R,0,x,y)&&cmp(R,1,y,z)&&cmp(R,2,z,x))));
if(!rainbow){assert(J.length===K.length,"no coherent K=J");S.noCoherent++;}else S.coherent++;
S.arbitrary++;return {K:K.length,J:J.length,rainbow};}
function separated(R,H,L,actual,P=null){let I=R.I,A=R.O[0],n=A.length;
assert(L.every(x=>L.every(y=>!cmp(R,1,x,y)))&&H.every(x=>H.every(y=>!cmp(R,2,x,y))),"missing colors");
let E=banks(R),Y=[0,1,2].map(r=>arcs(R,H,r)),Z=[0,1,2].map(r=>arcs(R,L,r)),F=checkRaw(R,E);
assert(!F.rainbow,"separated coherent");
let O=E[1].reduce((i,e,j)=>I[2][e[1]]<I[2][E[1][i][1]]?j:i,0),U=E[2].reduce((i,e,j)=>I[2][e[0]]>I[2][E[2][i][0]]?j:i,0);
for(let i=0;i<E[1].length;i++)for(let j=0;j<E[2].length;j++)assert((I[2][E[1][i][1]]<=I[2][E[2][j][0]])===(i===O||j===U),"star");
let p=pairCount(R,E[0],E[1],0),q=pairCount(R,E[2],E[0],2),g=E[0].length,c=E[0].filter(e=>H.includes(e[0])&&L.includes(e[1])).length;
assert(F.J===p+q-g,"exact raw star J");assert(F.J>=n+c,"full separated bound");
let univ=E.filter((B,r)=>B.some(e=>e[0]===e[1]&&I[r][e[0]]===n-1&&I[(r+1)%3][e[0]]===0)).length;S[["noUniversal","oneUniversal","twoUniversal","threeUniversal"][univ]]++;
S[actual?"actualSeparated":"abstractSeparated"]++;S.cross+=c;S.minMargin=Math.min(S.minMargin,F.J-n-c);S.maxMargin=Math.max(S.maxMargin,F.J-n-c);
let colors=new Set;for(let x of H)for(let y of L)for(let r=0;r<3;r++)if(cmp(R,r,x,y)||cmp(R,r,y,x))colors.add(r);
if(colors.size===3)S.threeCrossColors++;if(actual&&univ===1&&colors.size===3&&S.example===null)S.example={P,R,H,L,E,J:F.J,C:c,p01:p,p20:q};
}
function rawOrder(n){let a=Array.from({length:n},(_,i)=>i),c=a.slice();for(let i=n-1;i>0;i--){let j=rnd(i+1);[c[i],c[j]]=[c[j],c[i]];}let ic=[];c.forEach((x,i)=>ic[x]=i);let D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ic[i]<ic[j])D[i]|=1<<j;let d=[],mask=0;while(d.length<n){let A=a.filter(x=>!(mask>>x&1)&&!(D[x]&~mask));let x=A[rnd(A.length)];d.push(x);mask|=1<<x;}let I=[a,ic,[]];d.forEach((x,i)=>I[2][x]=i);return{O:[a,c,d],I};}
function noAnchor(nH,nL,scale){for(;;){let H=[],L=[];let d=1000,a=scale*(rnd(600)-200);for(let i=0;i<nH;i++){d+=1+rnd(100);a-=1+rnd(scale*100);H.push([a,-a-d,d]);}d=-2000;let c=scale*(rnd(600)-200);for(let i=0;i<nL;i++){d+=1+rnd(100);c-=1+rnd(scale*100);L.push([-c-d,c,d]);}let P=L.concat(H);if([0,1,2].some(r=>new Set(P.map(x=>x[r])).size!==P.length)||!gp(P))continue;return{P,R:ord(P),H:H.map((x,i)=>L.length+i),L:L.map((x,i)=>i)};}}
for(let k=0;k<450;k++){let z=noAnchor(2+rnd(7),2+rnd(7),1+rnd(30));separated(z.R,z.H,z.L,true,z.P);}
for(let k=0;k<1900;k++){let R=rawOrder(4+rnd(10)),A=R.O[0],hit=false;for(let t=1;t<A.length;t++){let L=R.O[2].slice(0,t),H=R.O[2].slice(t);if(L.some(x=>L.some(y=>cmp(R,1,x,y)))||H.some(x=>H.some(y=>cmp(R,2,x,y))))continue;separated(R,H,L,false);hit=true;break;}if(!hit)checkRaw(R,banks(R));}
console.log(JSON.stringify(S,null,2));
