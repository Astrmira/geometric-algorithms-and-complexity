"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const B=BigInt,abs=x=>x<0n?-x:x;
function determinant(A){let n=A.length,M=A.map(r=>r.slice()),sg=1n,prev=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sg=-sg}let piv=M[k][k];for(let a=k+1;a<n;a++)for(let b=k+1;b<n;b++){let z=M[a][b]*piv-M[a][k]*M[k][b];assert(z%prev===0n);M[a][b]=z/prev;}for(let a=k+1;a<n;a++)M[a][k]=0n;prev=piv;}return sg*M[n-1][n-1];}
function combs(n,k,fn){let I=[];function f(a){if(I.length===k){fn(I.slice());return}for(let j=a;j<=n-k+I.length;j++){I.push(j);f(j+1);I.pop()}}f(0)}
function polyMul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
const polyEval=(a,t)=>a.reduceRight((s,x)=>s*t+x,0n),pow=(t,k)=>t**B(k),g=t=>pow(t,6)+pow(t,4)+pow(t,2);
function realBall(N,A){
 A=A.map(B);let den=A.map((a,j)=>A.reduce((p,b,k)=>p*(k===j?1n:a-b),1n));let P=den.reduce((x,y)=>x*y,1n);assert(P>0n);
 let L=Array(4).fill(0n);
 for(let j=0;j<4;j++){let a=A[j],G=pow(a,6)+4n*pow(a,4)+16n*pow(a,2),q=[1n];for(let k=0;k<4;k++)if(k!==j)q=polyMul(q,[-A[k],2n]);for(let k=0;k<4;k++)L[k]+=G*q[k]*(P/den[j]);}
 let radius=L.slice(1).reduce((s,x)=>s+x*x,0n)+256n*P*L[0],mask=0;
 for(let i=1;i<=N;i++){let t=B(i),F=64n*P*g(t)-polyEval(L,t),expected=A.reduce((u,a)=>u*(2n*t-a),1n)<0n;assert(F!==0n&&(F<0n)===expected,"strict actual cubic interpolation ball sign");if(F<0n)mask|=1<<(i-1)}
 if(mask)assert(radius>0n,"positive real radius squared");return mask;
}
function geometry(N){
 let R=Array.from({length:N},(_,i)=>{let t=B(i+1);return [1n,t,t*t,t*t*t,g(t)]}),got=new Set,checks=0,support=0;
 combs(N,4,I=>{let A=I.map(i=>R[i]),d=determinant(A.map(a=>a.slice(0,4)));assert(d!==0n);let m=0;for(let j=0;j<N;j++)if(!I.includes(j)){let F=determinant([...A,R[j]]);assert(F!==0n,"no five cospherical");if((F>0n)!==(d>0n))m|=1<<j;checks++}for(let x=0;x<16;x++){let v=m;for(let i=0;i<4;i++)if(x>>i&1)v|=1<<I[i];got.add(v);}support++});
 let direct=new Set([realBall(N,[-9,-7,-5,-3])]),query=1;
 combs(N+1,2,I=>{direct.add(realBall(N,[-5,-3,...I.map(a=>2*a+1)]));query++});
 combs(N+1,4,I=>{direct.add(realBall(N,I.map(a=>2*a+1)));query++});
 assert(direct.size===got.size&&[...direct].every(m=>got.has(m)),"exact full real ball family equals two intervals");
 return {N,traceCount:got.size,support,checks,query,interpolationSigns:query*N};
}
const pop=m=>{let c=0;for(;m;m&=m-1)c++;return c};
function topRisk(m,N){let gs=[],g=0;for(let i=0;i<N;i++){if(m>>i&1){gs.push(g);g=0}else g++;}gs.push(g);gs.sort((a,b)=>b-a);return gs[0]+(gs[1]||0);}
function exactNest(N){
 let MX=(1<<N)-1,risks=new Uint8Array(1<<N),p=new Uint8Array(1<<N),tau=[];
 for(let m=0;m<=MX;m++){p[m]=pop(m);risks[m]=topRisk(m,N)}
 for(let u=1;2*u<=N;u++){let a=N;for(let m=0;m<=MX;m++)if(risks[m]<2*u)a=Math.min(a,p[m]);assert(a===Math.ceil(N/u)-1);tau[u]=a;}
 let rows=[];
 for(let v=1;2*v<=N;v++){
  let q=new Uint8Array(1<<N).fill(127);for(let m=0;m<=MX;m++)if(risks[m]<2*v)q[m]=p[m];
  for(let bit=1;bit<=MX;bit<<=1)for(let j=bit;j<=MX;j+=2*bit)for(let m=j;m<j+bit;m++)q[m]=Math.min(q[m],q[m^bit]);
  for(let u=1;u<=v;u++){let bestNum=100,bestDen=1,wl=0,wh=0;
   for(let m=0;m<=MX;m++)if(risks[m]<2*u&&q[m]!==127){let l=p[m],h=q[m],n,d;if(l*tau[v]>=h*tau[u]){n=l;d=tau[u]}else{n=h;d=tau[v]}
     if(n*bestDen<bestNum*d){bestNum=n;bestDen=d;wl=m;wh=h;}}
   let h=Math.floor(v/u),rem=v-h*u,low=p[wl];
   // exact supporting chord lower inequality multiplied by u denominator already simplified
   let rhs=rem*low+h*(u-rem)*wh+u*h-rem*(h-1)+u+v-1;
   assert(N<=rhs,"proved finite lower capacity");
   rows.push({u,v,tauLow:tau[u],tauHigh:tau[v],ratioNumerator:bestNum,ratioDenominator:bestDen,lowCount:low,highCount:wh});
  }
 }
 return {N,tau,rows};
}
function ceilDiv(a,b){return (a+b-1n)/b}
function construction(N,u,v){
 N=B(N);u=B(u);v=B(v);let h=v/u,w=v-h*u; // delta=w/u
 let den=h*u*u+w*w,ng=ceilDiv((N+1n)*u,den),nh=ceilDiv(w*ng,u),high=ng-1n,low=h*ng+nh-1n;
 let capacity= (ng-nh)*h*u+nh*v-1n;assert(capacity>=N&&nh<=ng);
 // Verify a concrete distribution and refinement at moderate sizes.
 let checks=0,highGap=0n,lowGap=0n,actualLow=0n;
 if(ng<=200000n&&N>=high){let left=N-high;
  for(let j=0n;j<ng;j++){let k=j<nh?h:h-1n,cap=j<nh?v-1n:h*u-1n;let g=left<cap?left:cap;left-=g;assert(g<=v-1n&&g<=(k+1n)*u-1n);if(g>highGap)highGap=g;
   let a=g/u;assert(a<=k);actualLow+=a;let remain=g-a*u;if(a&&u-1n>lowGap)lowGap=u-1n;if(remain>lowGap)lowGap=remain;checks++}
  assert(left===0n&&highGap*2n<2n*v&&lowGap*2n<2n*u&&actualLow+high<=low);
 }
 let tr=ceilDiv(N,u)-1n,ts=ceilDiv(N,v)-1n;
 let ratio=Math.max(Number(low)/Number(tr),Number(high)/Number(ts)),lim=(Number(v)/Number(u))/(Number(h)+(Number(w)/Number(u))**2);
 return {N:String(N),u:String(u),v:String(v),tauLow:String(tr),tauHigh:String(ts),high:String(high),low:String(low),capacity:String(capacity),ratio,lim,checkedConcreteGaps:checks};
}
let out={geometry:[geometry(8),geometry(11),geometry(14)],exactNesting:[exactNest(8),exactNest(11),exactNest(14)],large:[]};
for(let N of [10000,1000000,1000000000]){
 let u=Math.floor(Math.sqrt(N));for(let x of [1.2,Math.SQRT2,1.5,2,2.4,3.5])out.large.push(construction(N,u,Math.floor(x*u)));
}
console.log(JSON.stringify(out,null,2));