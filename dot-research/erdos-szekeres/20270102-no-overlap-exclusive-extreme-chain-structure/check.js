console.log(JSON.stringify((function(){
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function V(P){let {O,I,T,E}=arcs(P,[0,1,2].map(()=>P.map(()=>1)));return {v:cells(planeBoxes(P,O,T)).size,E,I};}
function test(P){let n=P.length,R=V(P),{E,I}=R,ov=[0,1,2].some(r=>E[r].some(e=>E[(r+2)%3].some(f=>f[4]===e[3])));if(ov)return null;let M=[0,1,2].map(r=>P.map((_,x)=>x).filter(x=>!P.some((_,y)=>y!==x&&I[r][y]>I[r][x]&&I[(r+1)%3][y]<I[(r+1)%3][x]))),del=M.map((A,r)=>{let Y=P.map((_,x)=>x).filter(x=>!A.includes(x)),Q=V(Y.map(x=>P[x]));for(let s=0;s<3;s++)if(s!==r){let Z=Q.E[s].map(e=>[Y[e[3]],Y[e[4]]].join()),G=E[s].map(e=>[e[3],e[4]].join());if(Z.length!==G.length||Z.some(v=>!G.includes(v)))throw Error("unchanged");}return R.v-Q.v;});return {P,V:R.v,M,del};}

let PS=[[[21482,78896],[67630,84314],[95059,47964],[33227,9747],[752,33259],[87710,27099]],[[82263,74174],[10013,4964],[40368,6744],[9275,35539],[27934,61262],[44386,72704],[19651,63289],[59721,81771],[43869,99025],[43961,96855],[70011,30244],[25573,20231],[36010,15376]],[[39754,73012],[30798,48202],[72355,13167],[33304,21691],[61412,58968],[55940,9492],[96889,82545],[63944,51527],[81460,70718],[19236,11111],[5812,56045],[98529,51150],[1291,50306],[94834,14782],[9291,12187],[37410,71805],[72563,72655],[59154,71200],[89281,64903],[68259,85752],[37002,13321]]];
let Q=[];for(let P of PS){let R=test(P);if(!R)throw Error("overlap");let {E}=V(P),I=P.map((_,x)=>x).filter(x=>R.M.every(A=>!A.includes(x))),supports=[];for(let r=0;r<3;r++){let Y=[...I,...R.M[r]],D=V(Y.map(x=>P[x])),A=D.E[r].map(e=>[Y[e[3]],Y[e[4]]].join()),B=E[r].map(e=>[e[3],e[4]].join());if(A.length!==B.length||A.some(x=>!B.includes(x)))throw Error("exclusive support");supports.push(A);}Q.push({...R,I,supports});}
if(Q[2].V!==60||Q[2].del.join()!=="0,0,1")throw Error("negative");return Q;})(),null,2));
