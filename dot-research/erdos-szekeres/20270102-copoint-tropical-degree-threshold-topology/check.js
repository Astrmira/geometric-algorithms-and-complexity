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

function tableCuts(P,W){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I,T}=arcs(P,W),C=O.map((R,r)=>{let A=[];for(let i=0;i<n;i++){A.push({lo:S[R[i]][r],hi:S[R[i]][r],L:i,U:i,open:0});A.push({lo:i?S[R[i-1]][r]:-Infinity,hi:S[R[i]][r],L:i,U:i-1,open:1});}A.push({lo:S[R[n-1]][r],hi:Infinity,L:n,U:n-1,open:1});return A;});
let M=new Map,positive=[],generic=[],num=0,chi=0,allStrict=true,trips=0;for(let e0 of E[0])for(let e1 of E[1])for(let e2 of E[2]){let A=[e0,e1,e2],lo=A.map((_,r)=>S[A[(r+2)%3][4]][r]),hi=A.map((_,r)=>S[A[r][3]][r]),sl=lo.reduce((x,y)=>x+y),su=hi.reduce((x,y)=>x+y);if(lo.some((v,r)=>v>hi[r])||sl>0||su<0)continue;trips+=A.reduce((x,e)=>x*e[2],1);if(lo.some((v,r)=>v===hi[r])||sl===0||su===0)allStrict=false;}
for(let a of C[0])for(let b of C[1])for(let c of C[2]){let A=[a,b,c],op=A.reduce((x,y)=>x+y.open,0),lo=A.reduce((x,y)=>x+y.lo,0),hi=A.reduce((x,y)=>x+y.hi,0);if(op?!(lo<0&&hi>0):lo!==0)continue;
let g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);if(g.some(v=>!v))continue;let d=op?op-1:0,k=d%2?-1:1;chi+=k*g[0]*g[1]*g[2];num++;positive.push(g);if(d===2)generic.push(g);for(let i=1;i<=g[0];i++)for(let j=1;j<=g[1];j++)for(let k1=1;k1<=g[2];k1++){let key=[i,j,k1].join();M.set(key,(M.get(key)||0)+k);}}
if([...M.values()].some(v=>v!==1)||M.size!==trips||chi!==trips)throw Error("Euler threshold");if(allStrict&&M.size!==cells(generic).size)throw Error("strict generic capacity");
function L(q){return [0,1,2].map(r=>{let i=O[r].filter(x=>S[x][r]<q[r]).length,j=O[(r+1)%3].filter(x=>S[x][(r+1)%3]<=q[(r+1)%3]).length-1;return i<n&&j>=0?T[r][i][j]:0;});}
let winner=0;for(let t=0;t<80;t++){let q=S[rand(n)],z=S[rand(n)];if(t%3===1){let a=rand(120001)-10000,c=rand(120001)-10000;q=[a,c,-a-c];}if(t%3===2){let a=rand(120001)-10000,c=rand(120001)-10000;z=[a,c,-a-c];}
let X=[0,q[0],q[0]+q[1]],Y=[0,z[0],z[0]+z[1]],h=rand(200001)-100000,R=X.map((v,i)=>Math.max(v,Y[i]+h)),Lx=L(q),Ly=L(z),Lr=L([R[1]-R[0],R[2]-R[1],R[0]-R[2]]);for(let r=0;r<3;r++){let u=(r+1)%3;if(X[u]>=Y[u]+h&&Lr[r]<Lx[r]||X[u]<=Y[u]+h&&Lr[r]<Ly[r])throw Error("tropical center winner");winner++;}}
return {cells:num,degree:M.size,weightedTripleMass:trips,allStrict,genericChecks:allStrict?M.size:0,winner};}
let Q={banks:0,roots:0,strictBanks:0,unit:0,weighted:0};for(let i=0;i<1400;i++){let n=2+rand(7),P=stock(n),W=[0,1,2].map(()=>P.map(()=>i%2?1+rand(3):1)),R=tableCuts(P,W);Q.banks++;Q.roots+=n;Q[i%2?"weighted":"unit"]++;Q.strictBanks+=Number(R.allStrict);for(let k of ["cells","degree","weightedTripleMass","genericChecks","winner"])Q[k]=(Q[k]||0)+R[k];}
let P=[[82263,74174],[10013,4964],[40368,6744],[9275,35539],[27934,61262],[44386,72704],[19651,63289],[59721,81771],[43869,99025],[43961,96855],[70011,30244],[25573,20231],[36010,15376]],W=[0,1,2].map(()=>P.map(()=>1)),R=tableCuts(P,W);if(!R.allStrict||R.degree!==26||R.genericChecks!==26)throw Error("strict bank");Q.strictControl=R;return Q;})(),null,2));
