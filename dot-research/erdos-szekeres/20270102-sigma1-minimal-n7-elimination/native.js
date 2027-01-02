function all(n){
let cperm=Array(n).fill(0),used=Array(n).fill(0),cnt={states:0,height:0,robust:0,nonloop:0,Jbelow:0},bad=[];
function H(P,r,aa=-Infinity,cc=Infinity,skip=-1){
let Q=P.map((p,i)=>({p,i})).filter(({p,i})=>i!=skip&&p[r]>=aa&&p[(r+1)%3]<=cc).sort((x,y)=>x.p[r]-y.p[r]);let d=[],m=0;
for(let i=0;i<Q.length;i++){let v=1;for(let j=0;j<i;j++)if(Q[j].p[(r+1)%3]<Q[i].p[(r+1)%3])v=Math.max(v,d[j]+1);d.push(v);m=Math.max(m,v)}return m;
}
function bank(P,r){
let A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];
for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){T[i][j]=H(P,r,A[i-1],C[j-1]);let e=T[i][j]-T[i-1][j]-T[i][j-1]+T[i-1][j-1];if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('bad mixed');}return B;
}
function test(P){
cnt.states++;
let hs=[0,1,2].map(r=>H(P,r));if(hs.some(x=>x<2)||hs.reduce((a,b)=>a+b,0)!==n)return;cnt.height++;
for(let r=0;r<3;r++)for(let x=0;x<n;x++)if(H(P,r,-Infinity,Infinity,x)<hs[r])return;cnt.robust++;
let B=[0,1,2].map(r=>bank(P,r));if(B.some((F,r)=>F.every(([u,v])=>P.some(p=>p[r]===u&&p[(r+1)%3]===v))))return;cnt.nonloop++;
let J=0;for(let a of B[0])for(let b of B[1])for(let c of B[2]){
let u=[a[0],b[0],c[0]],l=[c[1],a[1],b[1]];if(l.some((v,r)=>v>u[r]))continue;
if(P.some(p=>p.every((v,r)=>v>=l[r]))&&P.some(p=>p.every((v,r)=>v<=u[r])))J++;
}
if(J<n){cnt.Jbelow++;bad.push({P,J,hs})}
}
function finish(){
let pred=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(cperm[i]<cperm[j])pred[i]|=1<<j;
let d=Array(n).fill(0);
function ext(mask,k){if(k===n){test(cperm.map((v,i)=>[i,v,d[i]]));return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&!(pred[i]&~mask)){d[i]=k;ext(mask|1<<i,k+1)}}ext(0,0)
}
function rec(i){if(i===n){finish();return}for(let v=0;v<n;v++)if(!used[v]){used[v]=1;cperm[i]=v;rec(i+1);used[v]=0}}rec(0);return {n,cnt,bad};
}
console.log(JSON.stringify([all(6),all(7)],null,2));
