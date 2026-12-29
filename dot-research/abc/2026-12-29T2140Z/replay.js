'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function detRank(G){let n=G.length,den=G.flat().reduce((s,r)=>s/gcd(s,r[1])*r[1],1n),a=G.map(r=>r.map(x=>x[0]*(den/x[1]))),q=1n,checks=0;
 for(let i=0;i<n-1;i++){let p=a[i][i];chk(p>0n,'positive leading minor');checks++;for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let v=a[j][k]*p-a[j][i]*a[i][k];chk(v%q===0n,'Bareiss');a[j][k]=v/q;}q=p;}
 chk(a[n-1][n-1]===0n,'full determinant zero');return checks;}
function retract(u){let p=u.reduce((k,x,i)=>Math.abs(x)>Math.abs(u[k])?i:k,0),sg=u[p]>=0?1:-1,q=u.map((x,i)=>i===p?z:R(BigInt(Math.round(x/(1+sg*u[p])*2**45)),2n**45n)),ss=dot(q,q),d=A(one,ss);return q.map((x,i)=>i===p?M(R(sg),D(S(one,ss),d)):D(M(two,x),d));}
function oneCase(N){
 let m=Math.floor(N/2),n=N-m,target=R((m+1)*(n+1),m*n),delta=R(1,8*N*N),R0=S(R(Math.floor(Math.sqrt(num(target))*1e10),10000000000n),delta);
 chk(C(M(R0,R0),target)<0&&C(M(A(R0,R(1,4*N*N)),A(R0,R(1,4*N*N))),target)>0,'rat near threshold');
 let a0=R(m+1,2*m),b0=R(n+1,2*n),alpha=m===1?one:S(a0,D(delta,R(16)));
 let crossUpper=Math.sqrt(num(M(alpha,b0))),tt=R(Math.floor((num(D(R0,two))+crossUpper)*.5*1e12),1000000000000n);
 let beta=D(M(tt,tt),alpha);
 chk(C(tt,D(R0,two))>0&&C(beta,b0)<0&&(m===1||C(alpha,a0)<0),'strict upper group caps');
 let a=m===1?z:D(S(M(R(m),alpha),one),R(m-1)),b=D(S(M(R(n),beta),one),R(n-1));
 chk(C(b,R(1,2))<0&&(m===1||C(a,R(1,2))<0),'within strict');
 let G=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?one:i<m&&j<m?a:i>=m&&j>=m?b:tt)),rank=detRank(G);
 // Independent rational coordinates from a rank-(N-1) factor.
 let d=N-1,U=[];
 for(let i=0;i<d;i++){let u=Array(d).fill(0);for(let j=0;j<=i;j++){let s=num(G[i][j]);for(let k=0;k<j;k++)s-=u[k]*(i===j?u[k]:U[j][k]);u[j]=i===j?Math.sqrt(s):s/U[j][j];}U.push(u);}
 let v=Array(d).fill(0);for(let i=0;i<d;i++){let s=num(G[N-1][i]);for(let k=0;k<i;k++)s-=v[k]*U[i][k];v[i]=s/U[i][i];}U.push(v);
 let V=U.map(retract),radius=[...Array(m).fill(one),...Array(n).fill(R0)],cap=null;
 // Distinct radii perturb: absolute perturbation << dot margin and rank window.
 let eps=D(delta,R(10000*N)),r=radius.map((x,i)=>A(x,M(R(i+1),eps)));
 let high=r.slice(m).reduce((x,y)=>C(x,y)<0?x:y),low=r.slice(0,m).reduce((x,y)=>C(x,y)>0?x:y),q=D(high,low);
 chk(C(M(A(q,R(1,4*N*N)),A(q,R(1,4*N*N))),target)>0,'distinct rank window');
 let signs=0,distinct=0,minMargin=null,P=V.map((x,i)=>scale(x,r[i]));
 for(let i=0;i<N;i++){chk(C(dot(V[i],V[i]),one)===0,'unit');chk(C(dot(P[i],P[i]),M(r[i],r[i]))===0,'physical radius');}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
  chk(C(r[i],r[j])!==0&&!eq(P[i],P[j]),'distinct');
  distinct++;let yes=(i<m)!==(j<m);
  for(let [s,t0]of [[i,j],[j,i]]){let th=D(r[s],M(two,r[t0])),v0=dot(V[s],V[t0]);chk(C(v0,th)===(yes?1:-1),'shared sign');chk(C(M(two,dot(P[s],P[t0])),dot(P[s],P[s]))===(yes?1:-1),'physical same-site sign');let gap=yes?S(v0,th):S(th,v0);if(!minMargin||C(gap,minMargin)<0)minMargin=gap;signs++;}
 }
 return{N,m,n,R:f(R0),cross:f(tt),ratioMin:f(q),rank,signs,distinct,norms:N,minMargin:num(minMargin)};
}
const data={cases:[3,4,5,6,7,8,9,12,16,24,32,48].map(oneCase)};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;