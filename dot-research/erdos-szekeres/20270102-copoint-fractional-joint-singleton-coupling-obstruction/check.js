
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
function simplex(A,b,c){let m=b.length,n=c.length,N=n+m+1,D=Array.from({length:m+1},()=>new Float64Array(N)),B=Array(m);for(let i=0;i<m;i++){for(let j=0;j<n;j++)D[i][j]=A[i][j];D[i][n+i]=1;D[i][N-1]=b[i];B[i]=n+i;}for(let j=0;j<n;j++)D[m][j]=-c[j];let cnt=0;const eps=1e-8;
for(;;){if(++cnt>20000)return {status:'limit'};let e=-1;for(let j=0;j<N-1;j++)if(D[m][j]<-eps){e=j;break;}if(e<0){let x=Array(n).fill(0);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][N-1];return {status:'optimal',x,value:D[m][N-1],cnt,dual:Array.from(D[m].slice(n,n+m))};}let l=-1,t=Infinity;for(let i=0;i<m;i++)if(D[i][e]>eps){let r=D[i][N-1]/D[i][e];if(r<t-eps||Math.abs(r-t)<=eps&&(l<0||B[i]<B[l])){t=r;l=i;}}if(l<0)return{status:'unbounded'};let z=D[l][e];for(let j=0;j<N;j++)D[l][j]/=z;for(let i=0;i<=m;i++)if(i!==l){let z=D[i][e];if(Math.abs(z)>eps)for(let j=0;j<N;j++)D[i][j]-=z*D[l][j];D[i][e]=0;}B[l]=e;}}

function build(P){let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I}=arcs(P,W),T=[];
 function ok(a){let lo=[S[a[2][4]][0],S[a[0][4]][1],S[a[1][4]][2]],hi=[S[a[0][3]][0],S[a[1][3]][1],S[a[2][3]][2]];return lo.every((v,r)=>v<=hi[r])&&lo.reduce((s,v)=>s+v)<=0&&hi.reduce((s,v)=>s+v)>=0;}
 for(let i=0;i<E[0].length;i++)for(let j=0;j<E[1].length;j++)for(let k=0;k<E[2].length;k++){let A=[E[0][i],E[1][j],E[2][k]];if(ok(A))T.push({idx:[i,j,k],A});}
 let groups=[],objects=[];for(let r=0;r<3;r++){let M=new Map;for(let i=0;i<T.length;i++){let a=T[i].idx.filter((v,j)=>j!==r).join(',');if(!M.has(a))M.set(a,[]);M.get(a).push(i);}
 for(let [key,F] of M){let A=T[F[0]].A,C=P.map((p,x)=>x).filter(x=>{let B=A.slice();B[r]=[0,0,1,x,x];return ok(B);}),options=[];
 function rec(q,H){if(q===F.length){options.push(H.slice());return;}for(let x of C){if(H.includes(x))continue;if(H.every(y=>(I[r][x]<I[r][y])===(I[(r+1)%3][x]<I[(r+1)%3][y]))){H.push(x);rec(q+1,H);H.pop();}}}
 rec(0,[]);let G=[];for(let H of options){G.push(objects.length);objects.push({kind:'pair',r,F,H});}groups.push(G);}}
 for(let i=0;i<T.length;i++){let G=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){let R=[a,b,c];if(!ok(R.map(x=>[0,0,1,x,x])))continue;G.push(objects.length);objects.push({kind:'triple',i,R});}groups.push(G);}
 let A=[],b=[],obj=objects.map(()=>1);
 for(let g of groups){let a=objects.map((v,i)=>g.includes(i)?1:0);A.push(a);b.push(1);}
 for(let i=0;i<T.length;i++)for(let r=0;r<3;r++)for(let x=0;x<n;x++){
 let a=objects.map(v=>v.kind==='pair'?(v.r===r&&v.F.includes(i)&&v.H[v.F.indexOf(i)]===x?1:0):(v.i===i&&v.R[r]===x?-1:0));if(!a.some(Boolean))continue;A.push(a,a.map(x=>-x));b.push(0,0);}
 let ans=simplex(A,b,obj);return {P,T:T.map(v=>v.idx),E,groups,objects,A,b,c:obj,goal:groups.length,ans};
}

let P=[[38239,67797],[72828,8047],[35459,40948],[69991,49708]],o=build(P),objs=o.objects,alive=objs.map(()=>true),rounds=[],certs=[];
while(true){let del=[];for(let i=0;i<objs.length;i++)if(alive[i]){let v=objs[i],bad=null;if(v.kind==='pair'){for(let q=0;q<v.F.length;q++){let t=v.F[q],x=v.H[q];if(!objs.some((o,j)=>alive[j]&&o.kind==='triple'&&o.i===t&&o.R[v.r]===x)){bad={t,r:v.r,x};break;}}}else{for(let r=0;r<3;r++){let x=v.R[r];if(!objs.some((o,j)=>alive[j]&&o.kind==='pair'&&o.r===r&&o.F.includes(v.i)&&o.H[o.F.indexOf(v.i)]===x)){bad={t:v.i,r,x};break;}}}if(bad)del.push({i,bad});}if(!del.length)break;for(let {i} of del)alive[i]=false;rounds.push(del.length);certs.push(del);}
if(alive.some(Boolean))throw Error("support survives");
let dual=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,3,0,3,0,3,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,0,8,0,8,0,8,0,8,0,0,6,0,6,0,0,0,0,0,1,0,0,0,0,0,0,2,0,0,3,0,3,0,0,0,0,5,0,5,0,5,0,0,1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,3,0,3,0,3,0,3,4,0,0,14,4,0,0,14,0,9,0,0,9,0,9,0,4,0,4,0,0,14,4,0,0,0,1,0,0,0,0,0,0,2,0,2,0,2,0,2,0,0,0,0,0,0,0,0];
let cols=o.c.map((v,j)=>o.A.reduce((s,a,i)=>s+a[j]*dual[i],0)-v),bound=o.b.reduce((s,b,i)=>s+b*dual[i],0);if(dual.some(x=>x<0)||cols.some(v=>v<0)||bound!==0)throw Error("dual");
console.log(JSON.stringify({P,T:o.T,options:objs.length,groups:o.goal,rows:o.A.length,rounds,remaining:alive.filter(Boolean).length,dual,dualMinCol:Math.min(...cols),dualBound:bound,certs},null,2));