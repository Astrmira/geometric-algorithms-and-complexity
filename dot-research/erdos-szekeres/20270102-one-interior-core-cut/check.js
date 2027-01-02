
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
let S={actual:0,abstract:0,roots:0,noCoherent:0,coherent:0,bothBad:0,leftEmpty:0,rightEmpty:0,bothEmpty:0,equalD:0,endpointChecks:0,badCrossChecks:0,duplicateRoots:0,leftDuplicates:0,rightDuplicates:0,coreRank:0,maxCoreRank:0,example:null};
function check(R,act,P=null){
let I=R.I,A=R.O[0],n=A.length,Z=[0,1,2].map(r=>arcs(R,A,r));if(Z[1].length<2||Z[2].length<2||pairCount(R,Z[1],Z[2],1)!==Z[1].length+Z[2].length)return;
let g=Z[1].slice().sort((a,b)=>I[2][a[1]]-I[2][b[1]]),h=Z[2].slice().sort((a,b)=>I[2][b[0]]-I[2][a[0]]),D=I[2][g[1][1]],E=I[2][h[1][0]],C=Math.min(I[1][g[0][0]],I[1][g[1][0]]),B=Math.max(I[0][h[0][1]],I[0][h[1][1]]);
assert(D<=E,"one interior");if(D===E)S.equalD++;
for(let i=0;i<g.length;i++)for(let j=0;j<h.length;j++)assert((I[2][g[i][1]]<=I[2][h[j][0]])===(i===0||j===0||(i===1&&j===1)),"star+one");
let core=A.filter(x=>I[0][x]>=B&&I[1][x]<=C),beta=rank(R,core,0),K=Kcount(I,Z),p=pairCount(R,Z[0],Z[1],0),q=pairCount(R,Z[2],Z[0],2);
assert(K===p+q-Z[0].length+beta,"cycle count");S.coreRank+=beta;S.maxCoreRank=Math.max(S.maxCoreRank,beta);
let J=Jcount(R,Z,A),rainbow=A.some(x=>A.some(y=>A.some(z=>cmp(R,0,x,y)&&cmp(R,1,y,z)&&cmp(R,2,z,x))));if(rainbow)S.coherent++;else{S.noCoherent++;assert(K===J,"no coherent");}
let Lm=R.O[2].slice(0,E+1),Hm=R.O[2].slice(D),starts=B=>B.filter(z=>B.some(y=>cmp(R,1,z,y))),ends=B=>B.filter(w=>B.some(y=>cmp(R,2,y,w))),X=starts(Lm),Y=ends(Hm);
assert(X.every(x=>I[1][x]<=C)&&Y.every(x=>I[0][x]>=B),"endpoint rectangles");
let Xbad=X.filter(x=>I[0][x]<B),Ybad=Y.filter(x=>I[1][x]>C),t;
for(let x of Xbad)for(let y of Ybad){assert(I[2][x]>I[2][y],"outside core order");S.badCrossChecks++;}
if(Xbad.length&&Ybad.length){S.bothBad++;t=Math.max(...Ybad.map(y=>I[2][y]))+1;assert(t<=Math.min(...Xbad.map(x=>I[2][x]))&&t>D&&t<=E,"middle cut");}
else if(!Xbad.length){S.leftEmpty++;if(!Ybad.length)S.bothEmpty++;t=E+1;}else{S.rightEmpty++;t=D;}
assert(0<t&&t<n,"nonempty cut");let L=R.O[2].slice(0,t),H=R.O[2].slice(t),U=starts(L),V=ends(H);assert(rank(R,L,1)<=2&&rank(R,H,2)<=2,"heights");
for(let x of U.concat(V)){assert(core.includes(x),"core endpoint");S.endpointChecks++;}
function codes(A,r){let q=(r+1)%3,T=new Map;for(let x of A){let p=rank(R,A,r,-Infinity,I[q][x]),s=rank(R,A,q,I[q][x],Infinity);
 // Compute actual ending and starting chain ranks, not complete prefix/suffix ranks.
 let X=A.filter(z=>z===x||cmp(R,r,z,x)),Y=A.filter(z=>z===x||cmp(R,q,x,z));p=rank(R,X,r);s=rank(R,Y,q);
 let k=p+","+s,a=T.get(k)||[];a.push(x);T.set(k,a);}return T;}
let dupL=[],dupH=[];for(let B of codes(L,2).values()){assert(B.length<=2,"L two");if(B.length===2){B.sort((x,y)=>I[2][x]-I[2][y]);assert(cmp(R,1,B[0],B[1])&&core.includes(B[0]),"L dup");dupL.push(B[0]);}}
for(let B of codes(H,0).values()){assert(B.length<=2,"H two");if(B.length===2){B.sort((x,y)=>I[2][x]-I[2][y]);assert(cmp(R,2,B[0],B[1])&&core.includes(B[1]),"H dup");dupH.push(B[1]);}}
S.leftDuplicates+=dupL.length;S.rightDuplicates+=dupH.length;S.duplicateRoots+=dupL.length+dupH.length;S[act?"actual":"abstract"]++;S.roots+=n;
if(act&&Xbad.length&&Ybad.length&&dupL.length+dupH.length&&S.example===null)S.example={P,R,Z,D,E,C,B,core,beta,K,J,L,H,Xbad,Ybad,dupL,dupH};
}
for(let k=0;k<10000;k++){let P=actual(5+rnd(10));check(ord(P),true,P);}
for(let k=0;k<10000;k++)check(rawOrder(5+rnd(10)),false,null);
console.log(JSON.stringify(S,null,2));
