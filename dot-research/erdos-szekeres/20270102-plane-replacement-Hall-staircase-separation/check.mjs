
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

function lower(f,x){let l=0,r=f.length;while(l<r){let m=(l+r)>>1;if(f[m]<x)l=m+1;else r=m;}return l}
function data(V){const {T,F}=tab(V,[0,1,2].map(()=>V.map(()=>1)),true),n=V.length,E=T.map((H,r)=>{const Z=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const h=(i,j)=>i<n&&j>=0?H[i][j]:0;const m=h(i,j)-h(i+1,j)-h(i,j-1)+h(i+1,j-1);if(m<0||m>1)throw Error("unit arc");if(m)Z.push([F[r][i],F[(r+1)%3][j]]);}return Z;});
const A=F[0],C=[...F[1]].reverse().map(x=>-x),root=V.map(([a,c])=>[lower(A,a),lower(C,-c)]),pivot=[];
for(const [c,dlo] of E[1])for(const [dhi,a] of E[2])if(dlo<=dhi){const a0=Math.max(a,-c-dhi),c0=Math.min(c,-a-dlo);const i=lower(A,a0),j=lower(C,-c0),h=i<n&&j<n?T[0][i][n-1-j]:0;if(h)pivot.push([i,j,h]);}
return{root,pivot};}
function solve(root,pivot,D){const n=root.length,G=Array.from({length:n},()=>Array(n).fill(0));for(let x=0;x<n;x++){const [i,j]=root[x];G[i][j]+=D[x];}for(const [i,j,b] of pivot)G[i][j]-=b;
let prev=Array(n+1).fill(0),choice=[];
for(const row of G){let v=-Infinity,q=-1,p=0,curr=[],P=[];for(let h=n;h>=0;h--){if(prev[h]>=v){v=prev[h];q=h;}curr[h]=v;P[h]=q;}
for(let h=1;h<=n;h++){p+=row[h-1];curr[h]+=p;}choice.push(P);prev=curr;}
let h=prev.indexOf(Math.max(...prev)),max=prev[h],profile=[];for(let i=n-1;i>=0;i--){profile[i]=h;h=choice[i][h];}
let mask=0;root.forEach(([i,j],x)=>{if(j<profile[i])mask|=1<<x});return {max,mask,profile};}
function exhaustive(root,pivot,D){const n=root.length,arc=pivot.map(([i,j,b])=>[root.reduce((m,[x,y],k)=>m|((x>=i&&y>=j)?1<<k:0),0),b]);function score(S){let k=0;for(let i=0;i<n;i++)if(S>>i&1)k+=D[i];for(const [u,b] of arc)if(u&S)k-=b;return k;}let max=0;for(let S=1;S<1<<n;S++)max=Math.max(max,score(S));return {max,score};}
let Q={stocks:0,searches:0,pivots:0,subsets:0,unitDeficits:0,syntheticDeficits:0,minGridEntries:0};
for(let k=0;k<3200;k++){
const n=1+R(10);let V;do{V=v(Array.from({length:n},()=>[R(81)-40,R(81)-40]));}while([0,1,2].some(r=>new Set(V.map(p=>p[r])).size<n));
const {root,pivot}=data(V);Q.stocks++;Q.pivots+=pivot.length;
for(let q=0;q<3;q++){const h=q===0?pivot:pivot.map(([i,j,b])=>[i,j,R(2*b+1)]),D=V.map(()=>q===0?1:R(q===1?3:8));const b=exhaustive(root,h,D),f=solve(root,h,D);
if(b.max!==f.max||b.score(f.mask)!==f.max||f.profile.some((v,i)=>i>0&&v>f.profile[i-1]))throw Error(JSON.stringify({V,root,h,D,f,n,b:b.max}));
Q.searches++;Q.subsets+=1<<n;if(f.max>0)Q[q===0?"unitDeficits":"syntheticDeficits"]++;
}}
console.log(JSON.stringify(Q));

{

function profile(root,pivot){
 const n=root.length,G=Array.from({length:n},()=>Array(n).fill(0));for(const [i,j,b] of pivot)G[i][j]+=b;
 const B=[];for(const[i,j]of root)B[i]=j;
 let V=Array.from({length:n+1},()=>Array(n+1).fill(Infinity));V[0].fill(0);
 for(let i=0;i<n;i++){const p=[0];for(const b of G[i])p.push(p.at(-1)+b);
 const Q=Array.from({length:n+1},()=>Array(n+1).fill(Infinity));for(let k=0;k<=i;k++){let u=Infinity;for(let h=n;h>=0;h--){u=Math.min(u,V[k][h]);Q[k+(h>B[i]?1:0)][h]=u+p[h];}}V=Q;
 }
 return V.map(v=>Math.min(...v));}
const Q={s:0,total:0,gaps:0,tightProper:0,reachable:0};
for(let k=0;k<1600;k++){
 const n=1+R(10);let V;do{V=v(Array.from({length:n},()=>[R(81)-40,R(81)-40]));}while([0,1,2].some(r=>new Set(V.map(p=>p[r])).size<n));
 const {root,pivot}=data(V),r=profile(root,pivot),out=Array(n+1).fill(Infinity);
 const E=exhaustive(root,pivot,Array(n).fill(1));
 let D=root.map(([a,c])=>root.reduce((m,[b,d],i)=>m|(b<=a&&d<=c?1<<i:0),0));
 for(let m=0;m<1<<n;m++){let q=0,bad=false;for(let i=0;i<n;i++)if(m>>i&1){if((m&D[i])!==D[i]){bad=true;break}q++;}if(!bad){Q.total++;out[q]=Math.min(out[q],q-E.score(m));}}
 if(r.some((x,i)=>x!==out[i]))throw Error(JSON.stringify({V,r,out}));
 Q.s++;Q.tightProper+=r.slice(1,n).some((v,i)=>v===i+1);Q.reachable+=r.filter(Number.isFinite).length;Q.gaps+=r.slice(1,n).some((v,i)=>v<i+1);
}
console.log(JSON.stringify(Q));
}