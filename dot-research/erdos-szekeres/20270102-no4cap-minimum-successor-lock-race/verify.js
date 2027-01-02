'use strict';
// finite sufficient debt-flow certificate for an actual weak-anchor stock.
// Every leaf is an actual vacant or double credit; no flow is a general theorem.
const ck=(b,s='assert')=>{if(!b)throw Error(s)};
function setup(P,E,t,D){
 P=P.map(p=>p.map(BigInt));const n=P.length,S=E.map((e,i)=>e-t[i]);
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
 for(let i=0;i<n;i++){ck(i===0||P[i][0]>P[i-1][0]);for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)ck(area(i,j,k)!==0n,'GP')}
 const ranks=sign=>Array.from({length:n},(_,s)=>{const A=Array.from({length:n},()=>Array(n).fill(-1)),R=Array(n).fill(0);for(let j=s+1;j<n;j++)A[s][j]=1;for(let j=s+1;j<n;j++)for(let i=s;i<j;i++)if(A[i][j]>0){R[j]=Math.max(R[j],A[i][j]);for(let k=j+1;k<n;k++)if(BigInt(sign)*area(i,j,k)>0n)A[j][k]=Math.max(A[j][k],A[i][j]+1)}return R});
 const U=ranks(1),C=ranks(-1),u=P.map((_,i)=>Math.max(...U.map(a=>a[i]))),v=C.map(a=>Math.max(...a));ck(Math.max(...v)<=2);
 for(let i=0;i<n;i++){ck(E[i]>=u[i]&&D-S[i]>=v[i]&&t[i]>=1);for(let j=i+1;j<n;j++)ck(E[j]-S[i]>=U[i][j]+C[i][j]-1)}
 const A=Array.from({length:n},()=>Array(n).fill(0)),L=[],M=[];for(let i=n-1;i>=0;i--){L[i]=E[i];for(let j=i+1;j<n;j++)L[i]=Math.min(L[i],A[i][j]-1);M[i]=L[i];for(let h=0;h<i;h++){let z=E[i];for(let j=i+1;j<n;j++)z=Math.min(z,A[i][j]-1+(area(h,i,j)<0n?t[i]:0));M[i]=Math.max(M[i],A[h][i]=z)}}
 let rows=Array.from({length:D+2},()=>new Map());
 for(let i=0;i<n;i++){ck(L[i]>=0&&L[i]<=D+1&&M[i]>=L[i]&&M[i]<=E[i]&&S[i]<=L[i]);let d=M[i]-L[i];ck(!rows[L[i]].has(d));rows[L[i]].set(d,i);if(L[i]<D)ck(M[i]<=D&&[0,1].includes(L[i]-S[i])&&[0,1].includes(E[i]-M[i]))}
 for(let y=0;y<=D+1;y++){let h=rows[y].get(0);ck(h!==undefined&&L[h]===y&&M[h]===y&&E[h]===y&&t[h]===1);if(y>=D)ck(rows[y].size===1)}
 return {P,E,t,D,n,S,A,L,M,U,C,rows};
}
function family(u){
const sq=x=>BigInt(x*x);
function ceilDiv(a,b){return a>=0n?(a+b-1n)/b:a/b}
function det(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
for(let tweak=0;tweak<20;tweak++){
 let V=BigInt(1000*u**4+2*tweak),W=Array.from({length:u},(_,j)=>[BigInt(10*j),sq(j)]),q=[11n,V/2n],high=[q],fixed=[...W,q];
 let okay=true;for(let i=0;i<fixed.length;i++)for(let j=i+1;j<fixed.length;j++)for(let k=j+1;k<fixed.length;k++)if(det(fixed[i],fixed[j],fixed[k])===0n)okay=false;if(!okay)continue;
 for(let k=3;k<u;k++){let x=BigInt(10*(k-1)+1),prev=fixed.filter(p=>p[0]<x).slice().sort((a,b)=>a[0]<b[0]?-1:1),Y=V;
   for(let i=0;i<prev.length;i++)for(let j=i+1;j<prev.length;j++)Y=Y>(prev[j][1]+ceilDiv((x-prev[j][0])*(prev[j][1]-prev[i][1]),prev[j][0]-prev[i][0]))?Y:prev[j][1]+ceilDiv((x-prev[j][0])*(prev[j][1]-prev[i][1]),prev[j][0]-prev[i][0]);
   Y+=101n+BigInt(k);while(fixed.some((a,i)=>fixed.slice(i+1).some(b=>det(a,b,[x,Y])===0n)))Y++;let p=[x,Y];fixed.push(p);high.push(p)
 }
 let xV=BigInt(10*(u-1)),lo=ceilDiv(V-q[1],xV-q[0])+1n,hi=null;for(let j=1;j<u-1;j++){let s=(V-W[j][1])/(xV-W[j][0])-1n;hi=hi===null||s<hi?s:hi}
 let s=Array.from({length:u-2},(_,i)=>lo+(hi-lo)*BigInt(i+1)/BigInt(u));if(s.some((z,i)=>i&&z<=s[i-1]))continue;
 let xH=BigInt(10*(u+1)),YH=V+(xH-xV)*s.at(-1)+100n;
 let seq=fixed.slice().sort((a,b)=>a[0]<b[0]?-1:1);
 for(let i=0;i<seq.length;i++)for(let j=i+1;j<seq.length;j++){let v=seq[j][1]+ceilDiv((xH-seq[j][0])*(seq[j][1]-seq[i][1]),seq[j][0]-seq[i][0])+1n;if(v>YH)YH=v}
 while(fixed.some((a,i)=>fixed.slice(i+1).some(b=>det(a,b,[xH,YH])===0n)))YH++;
 for(let power=1,M=10n;power<=50;power++,M*=10n){
   let P=[],E=[],t=[];for(let j=0;j<u;j++){P.push(W[j].map(x=>x*M));E.push(j);t.push(1);if(j>=1&&j<u-1){let k=j+1;P.push(high[k-2].map(x=>x*M));E.push(k);t.push(k===2?2:k+1)}}
   let y=V*M;for(let i=1;i<u;i++){if(i>1)y+=s[i-2];P.push([xV*M+BigInt(i),y]);E.push(u+1);t.push(u+2-i)}
   P.push([xH*M,YH*M]);E.push(u);t.push(1);
   const xF=BigInt(10*(u+2))*M;let YF=0n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let v=P[j][1]+ceilDiv((xF-P[j][0])*(P[j][1]-P[i][1]),P[j][0]-P[i][0])+1n;if(v>YF)YF=v}P.push([xF,YF]);E.push(u+1);t.push(1);
   try{let R=setup(P,E,t,u);let highIndices=[];for(let j=1;j<u-1;j++)highIndices.push(2*j);let Vstart=2*u-2,hU=P.length-2;ck(highIndices.every((i,j)=>R.L[i]===0&&R.M[i]===j+2));for(let j=1;j<u;j++)ck(R.L[Vstart+j-1]===j&&R.M[Vstart+j-1]===u);let q=highIndices[0];for(let j=1;j<u;j++){let h=R.rows[j].get(0);ck(R.U[q][h]<j)}ck(R.U[q][hU]===u);return {P,E,t,D:u,power,highIndices,Vstart,score:R};}catch(e){}
 }
}
throw Error('construction not found u='+u)
}

function controlStock(X,name){
 const R=setup(X.P,X.E,X.t,X.D),{P,E,t,D,n,S,A,L,M,U,C,rows}=R;
 const area=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
 const true1=(i,j)=>{for(let k=j+1;k<n;k++)if(area(i,j,k)<=0n)return false;return true};
 const locks=q=>{let v=[];for(let r=L[q]+2;r<=Math.min(M[q]+1,D+1);r++)if(U[q][rows[r].get(0)]===r-L[q])v.push(r);return v};
 function cup(s,t0){let F=Array.from({length:n},()=>Array(n).fill(null));for(let j=s+1;j<=t0;j++)F[s][j]=[s,j];for(let j=s+1;j<t0;j++)for(let i=s;i<j;i++)if(F[i][j])for(let k=j+1;k<=t0;k++)if(area(i,j,k)>0n){let v=[...F[i][j],k];if(!F[j][k]||F[j][k].length<v.length)F[j][k]=v}
 return F.slice(s,t0).map(a=>a[t0]).filter(Boolean).sort((a,b)=>b.length-a.length)[0]}
 const ex=rows.slice(0,D).map((s,y)=>[...s].filter(([d,i])=>d>0&&S[i]===y&&E[i]===M[i]).map(([d,i])=>i).sort((a,b)=>M[a]-M[b]));
 let pairs=[],paths=0,bends=0;
 for(let y=0;y<D;y++)for(let [qi,q]of ex[y].entries())if(!locks(q).length){
  let c=M[q],z=q,rr=y+1,seq=[q];
  while(rr<=c&&rows[rr].has(c-rr)){let w=rows[rr].get(c-rr);ck(z<w&&true1(z,w)&&L[w]===L[z]+1);seq.push(w);z=w;rr++}ck(rr<c);
  let straightGap=rr;
  z=q;let s=y,k=c,bc=0;
  while(true){let r=s+1;while(r<=k&&rows[r].has(k-r)){let w=rows[r].get(k-r);ck(z<w&&true1(z,w)&&L[w]===L[z]+1);z=w;r++}ck(r<k);let a=k-r,f=0;while(rows[r].has(f))f++;if(a===f&&z<rows[r].get(f-1)){let w=rows[r].get(f-1);ck(true1(z,w));z=w;s=r;k--;bc++;continue}break}
  bends+=bc;
  let z0=q,chain=[q];
  while(M[z0]>L[z0]){let z1=-1;for(let j=z0+1;j<n;j++)if(A[z0][j]===L[z0]+1){z1=j;break}ck(z1>=0&&L[z1]===L[z0]+1&&true1(z0,z1));chain.push(z1);z0=z1;}
  ck(L[z0]>c+1,'actual min-chain no early zero');
  for(let p of ex[y].slice(qi+1))for(let r of locks(p)){
   let v=cup(p,rows[r].get(0));ck(v.length===r-y+1);for(let j=1;j<v.length;j++)ck(A[v[j-1]][v[j]]===y+j,'actual tight score');paths++;
   ck(r>c+1&&r>straightGap,'race ordering');pairs.push({row:y,q,origC:c,straightGap,bends:bc,minZero:L[z0],p,pColumn:M[p],R:r,tightPath:v});
  }
 }
 return {name,n,D,pairs,bends,paths}
}
let out=[];for(let u=4;u<=16;u++){let f=family(u);for(let i of f.highIndices)f.t[i]=f.E[i];out.push(controlStock(f,'dense-unlocked-'+u))}
out.push(controlStock({"kind":"bend-a3","P":[[0,0],[100000,0],[105000,6],[106000,150000000],[200000,100],[201000,50500000],[300000,300],[400000,401],[401000,50000000000],[401001,46000000000],[500000,602],[501000,200000000],[501001,200000500],[501002,200001001],[501003,200001503],["100000000","17000000000000"],["120000000","1000000000000000000"]],"D":6,"E":[0,1,2,4,2,3,3,4,5,5,5,7,7,7,7,6,7],"t":[1,1,2,4,1,3,1,1,5,5,1,6,5,4,3,1,1]},'genuine-bend-before-later-lock'));
const summary={stocks:out.length,pairs:out.reduce((s,v)=>s+v.pairs.length,0),tightPaths:out.reduce((s,v)=>s+v.paths,0),bends:out.reduce((s,v)=>s+v.bends,0),controls:out};
console.log(JSON.stringify(summary,null,2));