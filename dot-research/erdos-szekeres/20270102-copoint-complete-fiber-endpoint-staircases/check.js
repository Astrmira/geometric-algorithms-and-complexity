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

function check(P,W){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I,T}=arcs(P,W),Q={pairs:0,subsets:0,conventions:0,arcTests:0,special:0,stair:0};
for(let e1 of E[1])for(let e2 of E[2]){
let C=S[e1[3]][1],d1=S[e1[4]][2],D=S[e2[3]][2],A=S[e2[4]][0];if(d1>D)continue;let a0=Math.max(A,-C-D),c0=Math.min(C,-A-d1),R=P.map((_,x)=>x).filter(x=>S[x][0]>=a0&&S[x][1]<=c0),F=E[0].filter(e=>S[e[3]][0]>=a0&&S[e[4]][1]<=c0);if(!F.length)continue;
Q.pairs++;for(let m=1;m<1<<n;m++){let X=P.map((_,x)=>x).filter(x=>m>>x&1),chain=[...X].sort((x,y)=>S[x][0]-S[y][0]).every((x,j,A)=>!j||S[A[j-1]][1]<S[x][1]),inside=X.every(x=>R.includes(x));Q.subsets++;
for(let c=0;c<8;c++){let v1=e1[3+(c>>1&1)],v2=e2[3+(c>>2&1)],dom=(x,v,r)=>S[x][r]<=S[v][r]&&S[x][(r+1)%3]>=S[v][(r+1)%3],X1=X.filter(x=>dom(x,v1,1)&&S[x][2]<=D),X2=X.filter(x=>dom(x,v2,2)&&S[x][2]>=d1),
P1=X1.map(x=>[-D-S[x][1],Math.min(S[x][1],-A-S[x][2])]),P2=X2.map(x=>[Math.max(S[x][0],-C-S[x][2]),-d1-S[x][0]]);
let pref=(L)=>{L.sort((x,y)=>x[0]-y[0]);let p=-Infinity;return L.map(([s,t])=>[s,p=Math.max(p,t)]);},p1=pref(P1.slice()),p2=pref(P2.slice()),p0=pref(X.filter(x=>R.includes(x)).map(x=>[S[x][0],S[x][1]])),F0=(p,a)=>{let l=0,h=p.length;while(l<h){let q=(l+h)>>1;if(p[q][0]<=a)l=q+1;else h=q;}return l?p[l-1][1]:-Infinity;};
let mass=0,direct=0,Wmass=0,Wroots=new Set;for(let x of R){let a=S[x][0],b=S[x][1];if(b<=F0(p1,a)&&b<=F0(p2,a))Wroots.add(x);}
for(let e0 of F){let a=S[e0[3]][0],b=S[e0[4]][1],v0=e0[3+(c&1)],f1=b<=F0(p1,a),f2=b<=F0(p2,a),f0=S[v0][1]<=F0(p0,S[v0][0]);
let a1=Math.max(b,-a-D),b1=Math.min(D,-A-b),a2=Math.max(d1,-a-C),b2=Math.min(a,-b-d1),
g1=X.some(x=>dom(x,v1,1)&&S[x][1]>=a1&&S[x][2]<=b1),g2=X.some(x=>dom(x,v2,2)&&S[x][2]>=a2&&S[x][0]<=b2),g0=X.some(x=>R.includes(x)&&dom(x,v0,0));
if(f0!==g0||f1!==g1||f2!==g2)throw Error("fiber formulas");if(f1&&f2)Wmass+=e0[2];if(f0&&f1&&f2)mass+=e0[2];if(g0&&g1&&g2)direct+=e0[2];Q.arcTests++;
if(chain||inside){let H1=P1.every(([s,t])=>P1.some(([u,v])=>u<=s&&v>=t&&!P1.some(([ss,tt])=>ss<u||tt>v))),H2=P2.every(([s,t])=>P2.some(([u,v])=>u<=s&&v>=t&&!P2.some(([ss,tt])=>ss<u||tt>v)));if(!H1||!H2)throw Error("single rectangle");Q.special++;}}
if(mass!==direct)throw Error("mass");if(Wroots.size){let Y=[...Wroots].map(x=>P[x]),w=[...Wroots].map(x=>W[0][x]),{O:oo,I:ii}=stage(Y),h=table(oo,ii,0,w)[0][Y.length-1];if(Wmass>h)throw Error("staircase mass bound");}else if(Wmass)throw Error("empty staircase");Q.stair++;Q.conventions++;
}}
}
return Q;}
let Q={banks:0,roots:0,unit:0,weighted:0};for(let i=0;i<220;i++){let P=stock(2+rand(6)),W=[0,1,2].map(()=>P.map(()=>i%2?1+rand(3):1)),R=check(P,W);Q.banks++;Q.roots+=P.length;Q[i%2?"weighted":"unit"]++;for(let k in R)Q[k]=(Q[k]||0)+R[k];}return Q;})(),null,2));
