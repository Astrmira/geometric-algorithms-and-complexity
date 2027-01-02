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

function run(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),{E}=arcs(P,[0,1,2].map(()=>P.map(()=>1))),T=[],Q={boxes:0,subset:0,bad:null};for(let e0 of E[0])for(let e1 of E[1])for(let e2 of E[2]){let A=[e0,e1,e2],lo=A.map((_,r)=>S[A[(r+2)%3][4]][r]),hi=A.map((_,r)=>S[A[r][3]][r]);if(lo.some((v,r)=>v>hi[r])||lo.reduce((x,y)=>x+y)>0||hi.reduce((x,y)=>x+y)<0)continue;
let C=[];for(let r=0;r<3;r++){let u=(r+1)%3,v=(r+2)%3,a=Math.max(lo[r],-hi[u]-hi[v]),b=Math.min(hi[u],-lo[r]-lo[v]),R=P.map((_,x)=>x).filter(x=>S[x][r]>=a&&S[x][u]<=b),F=[A[r][3]],M=new Set(F);for(let h=0;h<F.length;h++)for(let y of R){let x=F[h];if(!M.has(y)&&(S[x][r]-S[y][r])*(S[x][u]-S[y][u])<0){M.add(y);F.push(y);}}if(!M.has(A[r][4]))throw Error("cross comp arc");C.push(F.reduce((m,x)=>m|1<<x,0));}
T.push({A,C,lo,hi});Q.boxes++;}
for(let m=1;m<1<<n;m++){let X=P.filter((_,i)=>m>>i&1),R=arcs(X,[0,1,2].map(()=>X.map(()=>1))),V=cells(planeBoxes(X,R.O,R.T)).size,N=T.filter(t=>t.C.every(q=>q&m)).length;Q.subset++;if(N<V){Q.bad={P,m,X,V,N,T};return Q;}}return Q;}
let Q={banks:0,boxes:0,subsets:0,bad:null};for(let t=0;t<1500;t++){let P=stock(2+rand(7)),A=run(P);Q.banks++;Q.boxes+=A.boxes;Q.subsets+=A.subset;if(A.bad){Q.bad=A.bad;break;}}return Q;})(),null,2));
