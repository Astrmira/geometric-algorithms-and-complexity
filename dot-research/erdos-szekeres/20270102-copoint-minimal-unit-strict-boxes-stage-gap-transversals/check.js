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

function strict(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),W=[0,1,2].map(()=>P.map(()=>1)),{E,O,I,T}=arcs(P,W),K=[],boundary=0,sing=0,shared=0,pair=0;
for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3;for(let e1 of E[u])for(let e2 of E[v]){
let C=S[e1[3]][u],d1=S[e1[4]][v],D=S[e2[3]][v],A=S[e2[4]][r];if(d1>D)continue;pair++;if(d1===D)shared++;
let a0=Math.max(A,-C-D),c0=Math.min(C,-A-d1),p=e1[3],q=e2[4];if(![p,q].some(x=>S[x][r]>=a0&&S[x][u]<=c0))throw Error("pair endpoint witness");if(!E[r].some(e=>S[e[3]][r]>=a0&&S[e[4]][u]<=c0))throw Error("pair extension");}}
for(let e0 of E[0])for(let e1 of E[1])for(let e2 of E[2]){let B=[e0,e1,e2],lo=B.map((_,r)=>S[B[(r+2)%3][4]][r]),hi=B.map((_,r)=>S[B[r][3]][r]),sl=lo.reduce((x,y)=>x+y),su=hi.reduce((x,y)=>x+y);if(lo.some((v,r)=>v>hi[r])||sl>0||su<0)continue;
let H=[],bnd=lo.some((v,r)=>v===hi[r])||sl===0||su===0;if(bnd)boundary++;
for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3,a0=Math.max(lo[r],-hi[u]-hi[v]),c0=Math.min(hi[u],-lo[r]-lo[v]);
for(let j=0;j<2;j++){let k=B[r][3+j],X=S.map((z,x)=>x).filter(x=>S[x][r]>=a0&&S[x][u]<=c0&&S[x][r]<=S[k][r]&&S[x][u]>=S[k][u]);if(!X.includes(k))throw Error("physical endpoint missing");if(X.length===1)sing++;if(j===0&&(lo[r]===hi[r]||su===0)&&X.length!==1)throw Error("strict input");if(j===1&&(lo[u]===hi[u]||sl===0)&&X.length!==1)throw Error("strict output");H.push(X);}}
if(bnd&&!H.some(v=>v.length===1))throw Error("boundary singleton");K.push({B,lo,hi,H});}
let V=cells(planeBoxes(P,O,T)).size;if(V!==K.length)throw Error("volume");return {E,K,V,boundary,sing,pair,shared};}
function treeGaps(n){let O=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let i=rand(j+1);[O[j],O[i]]=[O[i],O[j]];}let I=Array(n);O.forEach((x,i)=>I[x]=i);let T=Array.from({length:n-1},(_,i)=>[i+1,rand(i+1)]),A=T.map(([x,y])=>Array.from({length:Math.abs(I[x]-I[y])},(_,k)=>Math.min(I[x],I[y])+k)),M=new Map;
function go(i,S){for(let j of A[i])if(!S.has(j)){S.add(j);if(!M.has(j)||go(M.get(j),S)){M.set(j,i);return true;}}return false;}for(let i=0;i<n-1;i++)if(!go(i,new Set))throw Error("tree-gap");let cnt=0;if(n<10)for(let m=1;m<1<<(n-1);m++){let J=A.flatMap((v,i)=>m>>i&1?v:[]),k=m.toString(2).replaceAll("0","").length;if(new Set(J).size<k)throw Error("forest gaps");cnt++;}return cnt;}
let Q={banks:0,roots:0,triples:0,boundary:0,sing:0,pairs:0,shared:0,treeFamilies:3000,gapChecks:0};for(let t=0;t<1800;t++){let n=2+rand(11),P=stock(n),R=strict(P);Q.banks++;Q.roots+=n;Q.triples+=R.V;Q.boundary+=R.boundary;Q.sing+=R.sing;Q.pairs+=R.pair;Q.shared+=R.shared;}for(let t=0;t<Q.treeFamilies;t++)Q.gapChecks+=treeGaps(2+rand(15));
let P=[[82263,74174],[10013,4964],[40368,6744],[9275,35539],[27934,61262],[44386,72704],[19651,63289],[59721,81771],[43869,99025],[43961,96855],[70011,30244],[25573,20231],[36010,15376]],R=strict(P);if(R.V!==26||R.boundary||R.sing||R.shared||!R.E.every(E=>E.some(e=>e[3]!==e[4])))throw Error("negative bank");Q.negative={P,...R};return Q;})(),null,2));
