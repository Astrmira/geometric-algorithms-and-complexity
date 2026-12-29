'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero denominator');let g=gcd(a,b);return[a/g,b/g];}
const A=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),S=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),M=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),D=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),C=(x,y)=>{let z=x[0]*y[1]-y[0]*x[1];return z>0n?1:z<0n?-1:0},num=x=>Number(x[0])/Number(x[1]),zero=Q(0),one=Q(1),half=Q(1,2);
const dot=(x,y)=>x.reduce((s,a,i)=>A(s,M(a,y[i])),zero);
function chk(v,s){if(!v)throw Error(s);}
function exactPSD(G){let A0=G.map(r=>r.slice()),n=G.length,rank=0;
 // PSD Schur reduction with diagonal pivots. If all diagonal zero, all entries
 // should be zero. Each positive diagonal pivot preserves PSD equivalence.
 for(let k=0;k<n;k++){
  let j=k;while(j<n&&C(A0[j][j],zero)===0)j++;
  if(j===n){for(let i=k;i<n;i++)for(let l=k;l<n;l++)chk(C(A0[i][l],zero)===0,'zero Schur block');break;}
  chk(C(A0[j][j],zero)>0,'positive Schur pivot');
  if(j!==k){[A0[j],A0[k]]=[A0[k],A0[j]];for(let i=0;i<n;i++)[A0[i][j],A0[i][k]]=[A0[i][k],A0[i][j]];}
  let q=A0[k][k];for(let i=k+1;i<n;i++)for(let l=k+1;l<n;l++)A0[i][l]=S(A0[i][l],D(M(A0[i][k],A0[k][l]),q));rank++;
 }
 return rank;
}
function factor(G,d){
 let n=G.length,U=Array.from({length:n},()=>Array(d).fill(0)),k=0;
 for(let i=0;i<n;i++){
  let g=num(G[i][i])-U[i].reduce((s,v)=>s+v*v,0);
  if(g<1e-9){chk(g>-1e-8,'numeric semidefinite factor');continue;}
  chk(k<d,'rank factor proposal');U[i][k]=Math.sqrt(g);
  for(let j=i+1;j<n;j++){let z=num(G[j][i]);for(let l=0;l<k;l++)z-=U[j][l]*U[i][l];U[j][k]=z/U[i][k];}
  k++;
 }
 chk(k===d,'numeric proposed dimension');return U;
}
function rationalUnit(u){
 let d=u.length;if(d===1){return[Q(u[0]>=0?1:-1)];}
 let s=u[d-1]>=0?1:-1,k=2**48;
 let t=u.slice(0,-1).map(x=>Q(BigInt(Math.round(k*x/(1+s*u[d-1]))),BigInt(k)));
 let q=dot(t,t),den=A(one,q),v=t.map(x=>D(M(Q(2),x),den));v.push(M(Q(s),D(S(one,q),den)));
 chk(C(dot(v,v),one)===0,'rational physical unit');return v;
}
function test(N,kp,km){
 const singles=N-2*(kp+km),expected=N-kp-Math.max(0,km-1,km>0?1:0);
 let G=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?one:half));
 let ty=Array.from({length:N},()=>Array(N).fill('M'));
 for(let j=0;j<kp+km;j++){let a=2*j,b=a+1,q=j<kp?one:km===1?Q(-1,1+kp+singles):zero;
  G[a][b]=G[b][a]=q;ty[a][b]=ty[b][a]=j<kp?'B':'N';}
 let rank=exactPSD(G);chk(rank===expected,'exact contrast-plus-mean rank');
 let den=12*N*(N*N-1),r=Array.from({length:N},(_,i)=>Q(den+i,den)),R=D(r[N-1],r[0]);chk(C(S(R,one),Q(1,6*(N*N-1)))<0,'explicit small-spread window');
 let unit=factor(G,rank).map(rationalUnit),p=unit.map((u,i)=>u.map(x=>M(x,r[i])));
 let ord=0,mid=0,both=0,neither=0;for(let i=0;i<N;i++){
  chk(C(dot(p[i],p[i]),M(r[i],r[i]))===0,'prescribed exact physical length');
  for(let j=0;j<N;j++)if(i!==j){let positive=ty[i][j]==='B'||(ty[i][j]==='M'&&i<j),side=C(M(Q(2),dot(p[i],p[j])),M(r[i],r[i]));
   chk(side===(positive?1:-1),'physical strict directional sign');ord++;if(ty[i][j]==='M')mid++;else if(ty[i][j]==='B')both++;else neither++;}
 }
 return{N,kp,km,rank,ord,mid,both,neither,rSpread:R.map(String)};
}
let data=[];for(let N=2;N<=12;N++)for(let k=0;k<=Math.floor(N/2);k++)for(let kp=0;kp<=k;kp++)data.push(test(N,kp,k-kp));
for(let N of[16,20,24,32,48])for(let [kp,km]of[[0,0],[1,0],[0,1],[1,1],[0,Math.floor(N/2)],[Math.floor(N/2),0],[Math.floor(N/4),Math.floor(N/2)-Math.floor(N/4)]])data.push(test(N,kp,km));
let out={cases:data,totalSigns:data.reduce((s,x)=>s+x.ord,0),unitChecks:data.reduce((s,x)=>s+x.N,0)};
if(typeof console!=='undefined')console.log(JSON.stringify(out));out;