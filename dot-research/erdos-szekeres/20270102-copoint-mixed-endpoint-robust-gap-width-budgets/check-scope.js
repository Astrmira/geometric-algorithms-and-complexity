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

function families(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E,O,I}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),T=[];for(let e0 of E[0])for(let e1 of E[1])for(let e2 of E[2]){let A=[e0,e1,e2],lo=A.map((_,r)=>S[A[(r+2)%3][4]][r]),hi=A.map((_,r)=>S[A[r][3]][r]);if(lo.some((v,r)=>v>hi[r])||lo.reduce((x,y)=>x+y)>0||hi.reduce((x,y)=>x+y)<0)continue;let C=[];for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3,a0=Math.max(lo[r],-hi[u]-hi[v]),c0=Math.min(hi[u],-lo[r]-lo[v]),R=P.map((_,x)=>x).filter(x=>S[x][r]>=a0&&S[x][u]<=c0);C.push([0,1].map(k=>{let k0=A[r][3+k];return R.filter(x=>I[r][x]<=I[r][k0]&&I[u][x]>=I[u][k0]);}));}
let masks=[0,1,2].map(r=>[0,1,2].map(s=>[0,1].map(k=>{let z=C[r][k].map(x=>I[s][x]),a=Math.min(...z),b=Math.max(...z);return ((1<<b)-1)^((1<<a)-1);})));
T.push({A,C,masks});}return T;}
function good(J,n){for(let X=1;X<1<<n;X++){let k=X.toString(2).replaceAll("0","").length-1;for(let c=0;c<8;c++)if(J.filter(t=>t.C.some((R,r)=>R[c>>r&1].every(x=>X>>x&1))).length>k)return false;}return true;}

let P=[[21482,78896],[67630,84314],[95059,47964],[33227,9747],[752,33259],[87710,27099]],T=families(P),target=["5,1,4","5,1,3","5,0,4","2,1,3","2,0,4"],J=T.filter(t=>target.includes(t.A.map(e=>e[3]).join()));if(T.length!==8||J.length!==5||!good(J,6))throw Error("subfamily property");
let Q={P,fullSlots:T.length,selected:J.map(t=>({arcPairs:t.A.map(e=>[e[3],e[4]]),H:t.C})),rootSubsets:63,conventions:8,gapChecks:0,orders:0};let S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),orderSet=new Set;for(let r=0;r<3;r++)orderSet.add(P.map((_,x)=>x).sort((x,y)=>S[x][r]-S[y][r]).join());for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){if(!a&&!b)continue;let v=P.map(p=>a*p[0]+b*p[1]);if(new Set(v).size===6)orderSet.add(P.map((_,x)=>x).sort((x,y)=>v[x]-v[y]).join());}
for(let ord of orderSet){let O=ord.split(",").map(Number),I=Array(6);O.forEach((x,i)=>I[x]=i);Q.orders++;for(let c=0;c<8;c++)for(let G=1;G<1<<5;G++){let k=G.toString(2).replaceAll("0","").length,N=J.filter(t=>t.C.every((R,r)=>{let A=R[c>>r&1].map(x=>I[x]),a=Math.min(...A),b=Math.max(...A),m=((1<<b)-1)^((1<<a)-1);return m&G;})).length;if(N<k)throw Error("robust gap");Q.gapChecks++;}}
return Q;})(),null,2));
