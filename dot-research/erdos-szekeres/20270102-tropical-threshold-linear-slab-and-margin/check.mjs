
let seed=0x754031a;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function v(P){return P.map(([x,y])=>[x,y-x,-y])}
function tab(V,W,useBIT){const n=V.length,O=[0,1,2].map(r=>[...V.keys()].sort((a,b)=>V[a][r]-V[b][r])),I=O.map(l=>{let q=[];l.forEach((x,i)=>q[x]=i);return q;});let T=[];
for(let r=0;r<3;r++){const q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0),B=Array(n+1).fill(0);
for(let i=a;i<n;i++){const x=O[r][i],b=I[q][x];let best=0;if(useBIT){for(let k=b;k;k-=k&-k)best=Math.max(best,B[k]);}else{for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)best=Math.max(best,d[j]);}
const ww=W[r][x]+best;d[i]=ww;L[a][b]=Math.max(L[a][b],ww);if(useBIT)for(let k=b+1;k<=n;k+=k&-k)B[k]=Math.max(B[k],ww);}
for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b-1],L[a][b]);}T.push(L);}
return {T,F:O.map((p,r)=>p.map(x=>V[x][r]))}}
function corn(A,T,n){return A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0)}
function legacy(F,T,lo,hi){const n=F[0].length,J=F.map(f=>f.map((x,k)=>({a:x,b:x,L:k,U:k,open:false})).concat(Array.from({length:n+1},(_,k)=>({a:k?f[k-1]:-Infinity,b:k<n?f[k]:Infinity,L:k,U:k-1,open:true}))));let Q=[];for(let a of J[0])for(let b of J[1])for(let c of J[2]){let u=a.a+b.a+c.a,w=a.b+b.b+c.b;const open=a.open||b.open||c.open;if(u>hi||w<lo||(u===hi||w===lo)&&open)continue;const Z=corn([a,b,c],T,n);if(Z.every(Boolean))Q.push(Z);}return Q;}
function fast(F,T,s){const n=F[0].length;const Q=[],rank=(x,f,upper)=>{let a=0,b=n;while(a<b){const i=(a+b)>>1;if(f[i]<x||(upper&&f[i]===x))a=i+1;else b=i;}return a;};
for(let r=0;r<3;r++){const next=(r+1)%3,k=(r+2)%3;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=s-F[r][i]-F[next][j],A=[];A[r]={L:i,U:i};A[next]={L:j,U:j};A[k]={L:rank(x,F[k],false),U:rank(x,F[k],true)-1};const Z=corn(A,T,n);if(Z.every(Boolean))Q.push(Z);}}return Q;}
const contains=(S,t)=>S.some(q=>q.every((a,i)=>a>=t[i]));
function extremes(V){let lo=0,hi=0,down=null,up=null;for(let x=0;x<V.length;x++)for(let y=0;y<V.length;y++)for(let z=0;z<V.length;z++){let a=V[x],b=V[y],c=V[z];if(a[0]<b[0]&&b[0]<c[0]&&b[1]<c[1]&&c[1]<a[1]&&c[2]<a[2]&&a[2]<b[2]){const m=b[0]+c[1]+a[2];if(m<lo){lo=m;down=[x,y,z]}if(m>hi){hi=m;up=[x,y,z]}}}return {lo,hi,down,up};}

function front(F,T,r,u){const n=F[r].length,B=[];let j=0;for(let i=0;i<n;i++){while(j<n&&T[r][i][j]<u)j++;if(j===n)break;let p=[F[r][i],F[(r+1)%3][j]];if(B.at(-1)?.[1]===p[1])B.pop();B.push(p);}return B}
function shape(F,T,u,s){
 const P=F.map((z,r)=>front(F,T,r,u[r])), [A,B,C]=P;if(P.some(p=>!p.length))return {cells:[],segments:[],area2:0};
 const lo=F[0][0],hi=F[0].at(-1),k=[...F[0]];
 for(let i=0;i<B.length;i++){k.push(s-B[i][0]-B[i][1]);if(i+1<B.length)k.push(s-B[i][0]-B[i+1][1]);}
 const X=[...new Set(k)].filter(x=>lo<=x&&x<=hi).sort((a,b)=>a-b);
 const lower=(x)=>[A.find(q=>q[0]>=x)?.[1],C.findLast(q=>q[1]<=x)?.[0]];
 const U=(a)=>Math.max(...B.map(([c,d])=>Math.min(c,s-a-d)));
 const segments=[],cells=[];let area2=0;
 for(let a of X){let [f,g]=lower(a),y0=Math.max(f,s-a-g),y1=U(a);if(y0<=y1)segments.push([a,y0,y1]);}
 for(let i=0;i+1<X.length;i++){let x=X[i],y=X[i+1],[f,g]=lower((x+y)/2);if(f===undefined||g===undefined)continue;let Ux=U(x),m=(U(y)-Ux)/(y-x);if(m!==0&&m!==-1)throw Error("slope");
  let H=[x,y],z=s-g-f;if(x<z&&z<y)H.splice(1,0,z);
  for(let j=0;j+1<H.length;j++){let a=H[j],b=H[j+1],d=(a+b)/2,ml=f>=s-d-g?0:-1,cl=ml===0?f:s-g,c=Ux-m*x;
   const p=m-ml,h=c-cl;if(p===0&&h<0)continue;if(p>0)a=Math.max(a,-h/p);if(p<0)b=Math.min(b,-h/p);if(a>b)continue;
   cells.push({a,b,m,c,ml,cl});area2+=(b-a)*(p*(a+b)+2*h);}
  }
 return {segments,cells,area2};}
let Q={stocks:0,queries:0,samples:0,dimensionZeroOrOne:0,positiveArea:0,area2:0,parts:0};
for(let k=0;k<1350;k++){
let n=1+R(7),V;do{V=v(Array.from({length:n},()=>[R(13)-6,R(13)-6]));}while([0,1,2].some(r=>new Set(V.map(p=>p[r])).size<n));
const W=[0,1,2].map(()=>V.map(()=>k%2?R(4):1)),{F,T}=tab(V,W,true);Q.stocks++;
for(let j=0;j<6;j++){let s=j%2?R(17)-8:0,u=F.map((a,r)=>1+(j<2?0:R(Math.max(1,T[r][0][n-1]+1))));const S=shape(F,T,u,s);Q.queries++;Q.parts+=S.cells.length+S.segments.length;
 let area2=0;
 for(let a=F[0][0];a<=F[0].at(-1);a++)for(let b=F[1][0];b<=F[1].at(-1);b++)
 for(let [p,q] of [[0,0],[0,1],[1,0],[1,1],[2,2],[1,2]]){
  let x=3*a+p,y=3*b+q;
  // Exact comparisons below use scaled integer coordinates.
  const got=S.cells.some(t=>3*t.a<=x&&x<=3*t.b&&3*t.cl+t.ml*x<=y&&y<=3*t.c+t.m*x)||S.segments.some(([a,l,h])=>3*a===x&&3*l<=y&&y<=3*h);
  const VV=[x,y,3*s-x-y],exact=VV.every((x,r)=>{const p=F[r].findIndex(t=>3*t>=x),q=F[(r+1)%3].findLastIndex(t=>3*t<=VV[(r+1)%3]);return p>=0&&q>=0&&T[r][p][q]>=u[r]});
  if(got!==exact)throw Error(JSON.stringify({V,s,u,x,y,S,exact}));
  if(exact&&p===q&&p>0)area2++;Q.samples++;
 }
 if(area2!==S.area2)throw Error("area");
 if(area2>0)Q.positiveArea++;else if(S.cells.length||S.segments.length)Q.dimensionZeroOrOne++;
 Q.area2+=area2;
}}
console.log(JSON.stringify(Q));
