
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


const score=p=>[p[0],p[1]-p[0],-p[1]];
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=planeBoxes(P,O,T);let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}if(slots.length!==cells(B).size)throw Error('V');return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function order(n){let O=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i)],I=Array(3);for(let i=n-1;i>0;i--){let j=rand(i+1);[O[1][i],O[1][j]]=[O[1][j],O[1][i]];}I[0]=O[0];I[1]=Array(n);O[1].forEach((x,i)=>I[1][x]=i);let adj=Array.from({length:n},()=>[]),ind=Array(n).fill(0);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(I[1][x]<I[1][y]){adj[y].push(x);ind[x]++;}let Q=O[0].filter(x=>!ind[x]),R=[];while(Q.length){let k=rand(Q.length),x=Q.splice(k,1)[0];R.push(x);for(let y of adj[x])if(!--ind[y])Q.push(y);}O.push(R);I[2]=Array(n);R.forEach((x,i)=>I[2][x]=i);return {O,I};}

function flow(R,multi){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}let Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),B=[];for(let a of E[0])for(let b of E[1])for(let c of E[2]){let I=[a[0],b[0],c[0]],O=[c[1],a[1],b[1]],l=O.map((x,r)=>Z[x][r]),h=I.map((x,r)=>Z[x][r]);if(!l.every((x,r)=>x<=h[r]))continue;let L=[],H=[];for(let x=0;x<n;x++){if(l.every((v,r)=>v<=Z[x][r]))L.push(x);if(h.every((v,r)=>v>=Z[x][r]))H.push(x);}B.push({l,h,L,H});}
let m=B.length,N=2*n+2*m+2,s=N-2,t=N-1,C=Array.from({length:N},()=>[]);function edge(a,b,v){let e={to:b,v,rev:C[b].length},f={to:a,v:0,rev:C[a].length};C[a].push(e);C[b].push(f);}
for(let x=0;x<n;x++){edge(s,x,1);edge(n+x,t,1);}for(let j=0;j<m;j++){let u=2*n+2*j,v=u+1;edge(u,v,1);for(let x of B[j].L)edge(x,u,n+1);for(let x of B[j].H)edge(v,n+x,n+1);if(multi)for(let k=0;k<m;k++)if(k!==j&&B[k].l.every((z,r)=>z<=B[j].h[r]))edge(v,2*n+2*k,n+1);}
let f=0;while(f<n){let prev=Array(N).fill(null),Q=[s];prev[s]={};for(let i=0;i<Q.length&&!prev[t];i++)for(let e of C[Q[i]])if(e.v&&!prev[e.to]){prev[e.to]={a:Q[i],e};Q.push(e.to);}if(!prev[t])break;for(let x=t;x!==s;){let {a,e}=prev[x];e.v--;C[x][e.rev].v++;x=a;}f++;}return{f,boxes:m,B};}


function a(b,m){if(!b)throw Error(m);}
function arcsO(R){let {O,I}=R,n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,Array(n).fill(1))),E=[];for(let r=0;r<3;r++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-(i+1<n?T[r][i+1][j]:0),H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=p(i,j)-p(i,j-1);if(z)H.push([O[r][i],O[(r+1)%3][j]]);}E.push(H);}return E;}
function count(I,E,X,Y){let n=I[0].length,Z=Array.from({length:n},(_,x)=>I.map(A=>A[x])),N=0;for(let a of E[0])for(let b of E[1])for(let c of E[2]){let e=[a,b,c],l=e.map((_,r)=>Z[e[(r+2)%3][1]][r]),h=e.map((v,r)=>Z[v[0]][r]);if(l.every((v,r)=>v<=h[r])&&X.some(x=>l.every((v,r)=>v<=Z[x][r]))&&Y.some(y=>h.every((v,r)=>v>=Z[y][r])))N++;}return N;}
function sub(R,B){let O=R.O.map(A=>A.filter(x=>B.includes(x)).map(x=>B.indexOf(x))),I=O.map(o=>{let p=[];o.forEach((x,i)=>p[x]=i);return p;});return arcsO({O,I}).map(A=>A.map(e=>e.map(x=>B[x])));}


function beta(Z,verts){let edges=new Map,M=new Map;for(let e of Z){let h=0n;for(let r=0;r<3;r++){let q=(r+1)%3,k=r+":"+e[r]+","+e[q];if(!edges.has(k))edges.set(k,edges.size);h^=1n<<BigInt(edges.get(k));}while(h){let k=h.toString(2).length-1;if(M.has(k))h^=M.get(k);else{M.set(k,h);break;}}}return {b1:edges.size-verts+1-M.size,b2:Z.length-M.size,vertices:verts,edges:edges.size,triangles:Z.length,rankB2:M.size};}
function getTopo(R){let E=arcsO(R),I=R.I,F=flow(R,false),J=F.B.filter(b=>b.L.length&&b.H.length),g=E.reduce((s,A)=>s+A.length,0),Z=J.map(b=>[0,1,2].map(r=>E[r].findIndex(e=>I[r][e[0]]===b.h[r]&&I[(r+1)%3][e[1]]===b.l[(r+1)%3]))),L=E.map(A=>A.map((e,i)=>e[0]===e[1]?i:-1).filter(i=>i>=0));return {E,I,J,Z,L,B:beta(Z,g),B0:beta(Z.filter(e=>e.every((i,r)=>L[r].includes(i))),L.reduce((s,A)=>s+A.length,0))};}
function GP(P){let q=0,zeros=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let [a,b,c]=[P[i],P[j],P[k]].map(p=>p.map(BigInt));let d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);q++;if(!d)zeros.push([i,j,k]);}return {q,zeros};}

function ord(I,x,y,r){return I[r][x]<I[r][y]&&I[(r+1)%3][x]<I[(r+1)%3][y];}
function Wtest(R,S,P=null){let n=R.O[0].length,I=R.I,E=arcsO(R),A=E.map((H,r)=>H.findIndex(e=>I[r][e[0]]===n-1)),O=E.map((H,r)=>H.findIndex(e=>I[(r+1)%3][e[1]]===0));if(A.some((x,r)=>x===O[r]))return;
let T=getTopo(R),g=E.map(A=>A.length);if(T.B.triangles!==g.reduce((s,x)=>s+x,0)+1)return;let B=T.Z.filter(e=>![0,1,2].some(r=>e[(r+1)%3]===A[(r+1)%3]&&e[(r+2)%3]===O[(r+2)%3]));a(B.length===1,"exception");B=B[0];if(!B.every((x,r)=>T.L[r].includes(x)))return;
if(B.every((x,r)=>x===A[r])){I=[0,2,1].map(r=>I[r].map(x=>n-1-x));R={I,O:I.map(A=>A.map((_,i)=>i).sort((x,y)=>A[x]-A[y]))};T=getTopo(R);E=T.E;A=E.map((H,r)=>H.findIndex(e=>I[r][e[0]]===n-1));O=E.map((H,r)=>H.findIndex(e=>I[(r+1)%3][e[1]]===0));B=T.Z.filter(e=>![0,1,2].some(r=>e[(r+1)%3]===A[(r+1)%3]&&e[(r+2)%3]===O[(r+2)%3]))[0];S.dual++;}
a(B.every((x,r)=>x===O[r]),"all O");S.qual++;
let act=(r,x,j)=>I[r][x]<=I[r][E[r][j][0]]&&I[(r+1)%3][x]>=I[(r+1)%3][E[r][j][1]],W=R.O[0].filter(x=>O.every((j,r)=>act(r,x,j))),C=[0,1,2].map(()=>[]),codes=new Set;
for(let x of R.O[0]){let os=O.map((j,r)=>act(r,x,j)),is=A.map((j,r)=>act(r,x,j));for(let r=0;r<3;r++)a((os[r]||is[r])&&(is[r]||os[(r+1)%3]),"separation pattern");
if(!W.includes(x)){let k=os.findIndex(x=>!x),r=(k+2)%3,t=(r+2)%3;a(os[r]&&is[r]&&!os[k]&&is[k]&&os[t]&&!is[t],"B I O");C[r].push(x);a(I[r][x]<I[r][E[t][A[t]][1]]&&I[k][x]>I[k][E[k][O[k]][0]],"threshold");for(let w of W)if(act(t,w,A[t]))a(I[r][w]>I[r][x]&&I[k][w]<I[k][x],"F comp");S.outside++;}
for(let r=0;r<3;r++)for(let j=0;j<E[r].length;j++)if(!T.L[r].includes(j)&&act(r,x,j)){a(C[r].includes(x),"activity");S.nonloopAct++;}}
for(let r=0;r<3;r++)for(let x of C[r])for(let y of C[r])if(x!==y)a(ord(I,x,y,r)||ord(I,y,x,r),"chain");
let K=[0,1,2].map(r=>{let A=R.O[r].filter(x=>W.includes(x)),h=Array(n).fill(0);for(let i=0;i<A.length;i++){let x=A[i];h[x]=1;for(let j=0;j<i;j++)if(ord(I,A[j],x,r))h[x]=Math.max(h[x],h[A[j]]+1);}return h;});
for(let x of W){let V=K.map(A=>A[x]);a(V.every((v,r)=>(v===1||v===2)&&(v!==2||act(r,x,A[r])))&&!V.every(x=>x===2),"rank code");codes.add(V.join());}a(codes.size===W.length&&W.length<=7,"seven core");a(n<=T.B.triangles+6,"bound");
let Oroots=O.map((j,r)=>E[r][j][0]);a(new Set(Oroots).size===3,"distinct O");let k=Oroots.filter(x=>W.includes(x)).length,N=W.filter(x=>!Oroots.includes(x));a(N.length<=1&&W.length<=k+1,"one non-O");
for(let w of N){let beta=[0,1,2].map(i=>I[i][w]>I[i][Oroots[(i+1)%3]]);a(beta.every(x=>!x),"all beta zero");for(let i=0;i<3;i++){a(ord(I,w,Oroots[(i+1)%3],i),"anchor follows");S.betaChecks++;}}
for(let r=0;r<3;r++){let q=Oroots[(r+2)%3];if(W.includes(q)){a(C[r].every(x=>ord(I,q,x,r)),"prepend O");a(C[r].length+1<=E[r].length,"augmented height");S.prepend++;}}
a(n<=T.B.triangles,"full count");S.minSlack=Math.min(S.minSlack,T.B.triangles-n);S.core+=W.length;S.maxW=Math.max(S.maxW,W.length);if(P&&GP(P).zeros.length===0&&(!S.fixture||W.length>S.fixture.W.length))S.fixture={P:P.map(p=>p.slice(0,2)),I,W,C,g:T.E.map(A=>A.length),J:T.B.triangles};}
function enumerate(n,fn){let A=Array.from({length:n},(_,i)=>i),O1=A.slice();function perm(i){if(i<n){for(let j=i;j<n;j++){[O1[i],O1[j]]=[O1[j],O1[i]];perm(i+1);[O1[i],O1[j]]=[O1[j],O1[i]];}return;}let c=[];O1.forEach((x,i)=>c[x]=i);let adj=A.map(()=>[]),ind=A.map(()=>0);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(c[x]<c[y]){adj[y].push(x);ind[x]++;}let d=A.map(()=>-1),O2=[];function dfs(){if(O2.length===n){fn({O:[A,O1.slice(),O2.slice()],I:[A,c,d.slice()]});return;}for(let x=0;x<n;x++)if(ind[x]===0&&d[x]===-1){d[x]=O2.length;O2.push(x);for(let y of adj[x])ind[y]--;dfs();for(let y of adj[x])ind[y]++;O2.pop();d[x]=-1;}}dfs();}perm(0);}
let S={exhaustive:[],random:0,qual:0,dual:0,core:0,maxW:0,outside:0,nonloopAct:0,fixture:null,betaChecks:0,prepend:0,minSlack:999};for(let n=2;n<=6;n++){let k=0;enumerate(n,R=>{k++;Wtest(R,S)});S.exhaustive.push([n,k]);}seed=0x467193;for(let t=0;t<14000;t++){let n=3+rand(19);if(t%2)Wtest(order(n),S);else{let P=stock(n);Wtest(stage(P),S,P);}S.random++;}console.log(JSON.stringify(S,null,2));