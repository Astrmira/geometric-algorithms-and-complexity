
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

const g=(F,T,r,x,y,s=false,t=false)=>{let a=F[r].findIndex(u=>s?u>x:u>=x);let b=F[(r+1)%3].findLastIndex(u=>t?u<y:u<=y);return a<0||b<0?0:T[r][a][b];};
function rects(F,T,s){const L=(...args)=>g(F,T,...args),R=[];const push=(a,c,d,y0,y1,z0,z1,t)=>{if(y1>y0&&z1>z0)R.push({a,c,d,y0,y1,z0,z1,t});};
for(const a of F[0])for(const d of F[2]){let c=s-a-d;push(a,c,d,L(1,c,d,true,true),L(1,c,d,true,false),L(2,d,a,false,true),L(2,d,a),0)}
for(const c of F[1])for(const d of F[2]){let a=s-c-d;push(a,c,d,L(1,c,d,true,false),L(1,c,d),L(2,d,a,true,true),L(2,d,a,false,true),1)}
for(const a of F[0])for(const c of F[1]){let d=s-a-c;push(a,c,d,L(1,c,d,true,false),L(1,c,d),L(2,d,a,false,true),L(2,d,a),2)}return R;}
let sums={stocks:0,offsets:0,rectangles:[0,0,0],pairLevels:0,vertexDominance:0,mixedTies:0};
for(let k=0;k<4250;k++){const n=1+R(9);let V;do{V=v(Array.from({length:n},()=>[R(81)-40,R(81)-40]));}while([0,1,2].some(r=>new Set(V.map(p=>p[r])).size<n));const{F,T}=tab(V,[0,1,2].map(()=>V.map(()=>k%3===0?1:k%3===1?R(4):1+R(5))),true);sums.stocks++;
for(const s of [0,R(121)-60]){sums.offsets++;const B=[],M=new Map;
 for(let i=0;i<3;i++)for(const a of F[i])for(const b of F[(i+1)%3]){let p=[];p[i]=a;p[(i+1)%3]=b;p[(i+2)%3]=s-a-b;if(i===0&&F[2].includes(p[2]))sums.mixedTies++;const y=g(F,T,1,p[1],p[2]),z=g(F,T,2,p[2],p[0]);if(y&&z){B.push({a:p[0],c:p[1],d:p[2],y,z});for(let u=1;u<=y;u++)for(let v=1;v<=z;v++){const key=1000*u+v,rec=M.get(key)??[Infinity,-Infinity];rec[0]=Math.min(rec[0],p[0]);rec[1]=Math.max(rec[1],p[1]);M.set(key,rec);}}}
 const R2=rects(F,T,s),seen=new Set;
 for(const r of R2){sums.rectangles[r.t]++;for(let y=r.y0+1;y<=r.y1;y++)for(let z=r.z0+1;z<=r.z1;z++){const v=1000*y+z,rec=M.get(v);if(seen.has(v)||!rec||rec[0]!==r.a||rec[1]!==r.c)throw Error(JSON.stringify({V,s,r,y,z,rec}));seen.add(v);sums.pairLevels++;}}
 if(seen.size!==M.size)throw Error("gap");
 sums.vertexDominance+=B.length;
}}
console.log(JSON.stringify(sums));
