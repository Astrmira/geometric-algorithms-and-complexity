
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
function match(P){let n=P.length,{E,I}=arcs(P,[0,1,2].map(()=>Array(n).fill(1))),F=P.map((p,x)=>E.map((H,r)=>H.map((v,i)=>v[0]>=I[r][x]&&v[1]<=I[(r+1)%3][x]?i:-1).filter(i=>i>=0))),A=F.map(([a,b,c])=>a.flatMap(i=>b.flatMap(j=>c.map(k=>[i,j,k].join())))),M=new Map;function go(i,S){for(let z of A[i])if(!S.has(z)){S.add(z);if(!M.has(z)||go(M.get(z),S)){M.set(z,i);return true;}}return false;}for(let i=0;i<n;i++)if(!go(i,new Set))return {P,E,I,F,A,matched:M.size};return null;}

function exact(P,W){
 let n=P.length,{E,O,I,T}=arcs(P,W),S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),cnt=0,total=0,compatible=0,mass=0,zero=0,first=0,second=0,third=0;
 for(let r=0;r<3;r++){
  let p=Array(n).fill(0),q=Array(n).fill(0);
  for(let [i,j,m,x,y] of E[r]){p[x]+=m;q[y]+=m;mass+=m;if(I[r][y]<i||I[(r+1)%3][x]>j)throw Error("support dominance");}
  if(p.some((v,i)=>v>W[r][i])||q.some((v,i)=>v>W[r][i]))throw Error("marginal");
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=E[r].filter(e=>e[0]>=i&&e[1]<=j).reduce((s,e)=>s+e[2],0);if(z!==T[r][i][j])throw Error("rectangle reconstruction");}
 }
 for(let x of E[0])for(let y of E[1])for(let z of E[2]){
  let lo=[S[z[4]][0],S[x[4]][1],S[y[4]][2]],hi=[S[x[3]][0],S[y[3]][1],S[z[3]][2]];
  if(lo.some((v,i)=>v>hi[i]))continue;
  total++;let l=lo.reduce((a,b)=>a+b),h=hi.reduce((a,b)=>a+b);if(l>0||h<0)continue;
  compatible++;cnt+=x[2]*y[2]*z[2];
  let k1=-lo[0]-lo[2],k2=-hi[1]-hi[2],k3=-lo[0]-hi[1],b1=lo[1]<=k1&&k1<hi[1],b2=lo[0]<k2&&k2<=hi[0],b3=lo[2]<=k3&&k3<=hi[2];
  if(b1+b2+b3!==1)throw Error("unique plane crossing");
  first+=b1;second+=b2;third+=b3;zero+=l===0||h===0;
 }
 let actual=cells(planeBoxes(P,O,T)).size;
 if(cnt!==actual)throw Error("rainbow formula");
 return {cnt,total,compatible,mass,zero,first,second,third,arcs:E.reduce((a,b)=>a+b.length,0)};
}

function vol(P){if(!P.length)return 0;let n=P.length,{E}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),cnt=0;for(let x of E[0])for(let y of E[1])for(let z of E[2]){let l=[S[z[4]][0],S[x[4]][1],S[y[4]][2]],h=[S[x[3]][0],S[y[3]][1],S[z[3]][2]];if(l.every((v,i)=>v<=h[i])&&l.reduce((a,b)=>a+b,0)<=0&&h.reduce((a,b)=>a+b,0)>=0)cnt++;}return cnt;}

let P=[[21482,78896],[67630,84314],[95059,47964],[33227,9747],[752,33259],[87710,27099]];function body(A){if(!A.length)return {};let {O,I}=stage(A),T=[0,1,2].map(r=>table(O,I,r,A.map(()=>1))),B=planeBoxes(A,O,T),C=[...cells(B)].sort();if(C.length!==vol(A))throw Error('DP arc mismatch');return {B,C};}let G=body(P),D=P.map((_,i)=>body(P.filter((_,j)=>j!==i)));if(D.some(x=>JSON.stringify(x.C)!==JSON.stringify(G.C)))throw Error('not redundant');let proper=[];for(let mask=1;mask<(1<<P.length)-1;mask++){let remain=P.filter((_,i)=>!(mask>>i&1));let loss=G.C.length-body(remain).C.length,k=P.length-remain.length;if(loss>=k)proper.push({mask,k,loss});}let out={P,full:G,deleted:D,batchWitnesses:proper};console.log(JSON.stringify(out));
