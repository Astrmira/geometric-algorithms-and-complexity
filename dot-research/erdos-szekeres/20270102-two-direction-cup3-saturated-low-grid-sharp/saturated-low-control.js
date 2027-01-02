
function stock(b){
  const B=[[0n,0n]];
  let P=B;
  for(let m=2;m<=b+1;m++){
    const L=Array.from({length:m},(_,j)=>{let x=BigInt(j);return [x,2n*BigInt(m)*x-x*x]});
    let leftmax=L[L.length-1][0], rx=P[0][0], X=leftmax+1n-rx;
    let mx=0n;
    for(let G of [L,P])for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){
      const dx=G[j][0]-G[i][0],dy=G[j][1]-G[i][1];
      let ceil=(dy+dx-1n)/dx;if(ceil>mx)mx=ceil;
    }
    const D=P[P.length-1][0]+X-L[0][0], Y=D*(mx+1n)+L[L.length-1][1]-P[0][1]+1n;
    P=L.concat(P.map(([x,y])=>[x+X,y+Y]));
  }
  return P;
}
function clone(B,b,s){
  let R=1n;
  for(const p of B) for(const x of p) if(x>=R)R=x+1n;
  let Q=128n*R*BigInt((s+1)**2), pos=0, cloneidx=new Set();
  for(let m=b+1;m>=1;m--){
    pos+=m;if(m<=b)cloneidx.add(pos-1);
  }
  const P=[];
  for(let i=0;i<B.length;i++){
    const [x,y]=B[i];
    const cnt=cloneidx.has(i)?s+1:1;
    for(let j=0;j<cnt;j++)P.push([x*Q+BigInt(j),y*Q-BigInt(j*j)]);
  }return P;
}
const det=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
function chain(P,cup,neg=false){
 const n=P.length, L=Array.from({length:n},()=>Array(n).fill(0));let max=0, end=Array(n).fill(1);
 for(let j=0;j<n;j++)for(let i=0;i<j;i++)if(!neg||P[j][1]<P[i][1]){
   L[i][j]=1;
   for(let k=0;k<i;k++)if(L[k][i]&&(cup?det(P[k],P[i],P[j])>0n:det(P[k],P[i],P[j])<0n)){
      L[i][j]=Math.max(L[i][j],1+L[k][i]);
   }
   max=Math.max(max,L[i][j]); end[j]=Math.max(end[j],L[i][j]+1);
 }return {max,end};
}
function convex(P){
 const n=P.length;let best=n?1:0;
 for(let a=0;a<n;a++){
  let U=Array.from({length:n},()=>Array(n).fill(0)),D=Array.from({length:n},()=>Array(n).fill(0)),cap=Array(n).fill(0),cup=Array(n).fill(0);
  for(let j=a+1;j<n;j++){
   U[a][j]=D[a][j]=2;
   for(let i=a+1;i<j;i++)for(let k=a;k<i;k++){
    let z=det(P[k],P[i],P[j]);
    if(z<0n&&U[k][i])U[i][j]=Math.max(U[i][j],U[k][i]+1);
    if(z>0n&&D[k][i])D[i][j]=Math.max(D[i][j],D[k][i]+1);
   }
   for(let i=a;i<j;i++){cap[j]=Math.max(cap[j],U[i][j]);cup[j]=Math.max(cup[j],D[i][j]);}
   best=Math.max(best,cap[j]+cup[j]-2);
  }
 }return best;
}
function check(b,s){
 const P=clone(stock(b),b,s),n=P.length, K=b+s+2, M=(b+1)*(b+2)/2;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(P[i][0]>=P[j][0]||P[i][1]===P[j][1])throw Error("projection");
  for(let k=j+1;k<n;k++)if(det(P[i],P[j],P[k])===0n)throw Error("GP");
 }
 const R=P.map(([x,y])=>[-y,x]).sort((a,b)=>a[0]<b[0]?-1:1);
 const ux=chain(P,true).max,uy=chain(R,true).max,uc=chain(P,true,true).max,C=chain(P,false),low=C.end.filter(c=>c<=b+1).length,chi=convex(P);
 if(ux>2||uy>b||uc>1||low!==M||chi!==K||C.max+1!==K-1||n!==M+b*s)throw Error("failed "+JSON.stringify({b,s,n,K,M,ux,uy,uc,low,chi,cap:C.max+1}));
 return {b,s,n,K,M,ux,uy,uc,low,chi,cap:C.max+1};
}
const out=[];for(let b=2;b<=6;b++)for(let s=0;s<=3;s++)out.push(check(b,s));console.log(JSON.stringify(out,null,2));
