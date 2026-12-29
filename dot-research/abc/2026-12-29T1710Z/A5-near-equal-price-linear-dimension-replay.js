'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function exactLower(m,lam=one){
 let rho=D(one,A(one,D(lam,R(m)))),eps=D(M(lam,lam),R(32n*BigInt(m)**4n)),theta=D(lam,R(4n*BigInt(m)**2n)),den=S(one,M(rho,rho));
 let k=[one];for(let x=1;x<m;x++)k.push(M(k[x-1],rho));
 let diag=A(one,M(rho,rho)),off=N(rho),checks=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  let q=M((j===0||j===m-1)?one:diag,k[Math.abs(i-j)]);
  if(j>0)q=A(q,M(off,k[Math.abs(i-j+1)]));
  if(j<m-1)q=A(q,M(off,k[Math.abs(i-j-1)]));
  chk(C(q,i===j?den:z)===0,'inverse banded product');checks++;
 }
 chk(C(M(theta,theta),M(two,eps))===0,'direction norm');
 let err=M(R(m-1),A(theta,eps)),low=D(S(one,rho),A(one,rho));
 chk(C(err,low)<0,'rank perturbation');
 chk(C(D(S(one,eps),rho),one)>0,'reverse impossible');
 let a=D(one,rho),spread=M(M(two,S(one,eps)),pow(a,m-1));chk(C(spread,R(11,2))<0,'coarse spread < 11/2');
 return{m,lambda:f(lam),inverseChecks:checks,rankError:f(err),spectralLower:f(low),radiusSpread:f(spread)};
}
function cone(p){return[D(S(one,M(p,p)),A(one,M(p,p))),D(M(two,p),A(one,M(p,p)))];}
function exactFree(m){
 let vv=Array.from({length:m},(_,i)=>cone(R(i+1,2*m)));
 vv.forEach(v=>chk(C(dot(v,v),one)===0,'unit free witness'));
 let pp=vv.map(v=>scale(v,two)),tt=[],signs=0,labels=0,rec=x=>D(one,x);
 for(let j=0;j<m;j++){
  let h=vv.reduce((s,v,i)=>i===j?s:C(dot(v,vv[j]),s)>0?dot(v,vv[j]):s,z);
  let n=scale(vv[j],D(A(one,rec(h)),two));
  let b0=rec(dot(vv[0],vv[j])),b1=j+1<m?rec(dot(vv[0],vv[j+1])):two;
  let lam=D(A(M(two,b0),b1),R(3));
  let b=scale(vv[0],lam);
  if(eq(n,b)){lam=D(A(b0,M(two,b1)),R(3));b=scale(vv[0],lam);chk(!eq(n,b),'j1 distinct');}
  for(let kind of [0,1]){let x=kind?b:n;tt.push(x);for(let i=0;i<m;i++){
   let yes=kind?i<=j:i===j;chk(C(dot(vv[i],x),one)===(yes?1:-1),'free witness strict');
   chk(C(M(two,dot(pp[i],x)),dot(pp[i],pp[i]))===(yes?1:-1),'free physical');signs++;
  }}
 }
 let all=pp.concat(tt);for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){chk(!eq(all[i],all[j]),'free distinct labels');labels++;}
 return{m,freeSigns:signs,freeLabels:labels};
}
function retraction(u){let pole=u.reduce((k,x,i)=>Math.abs(x)>Math.abs(u[k])?i:k,0),sg=u[pole]>=0?1:-1;let q=u.map((x,i)=>i===pole?z:R(BigInt(Math.round(x/(1+sg*u[pole])*2**50)),2n**50n));let ss=dot(q,q),den=A(one,ss);return q.map((x,i)=>i===pole?M(R(sg),D(S(one,ss),den)):D(M(two,x),den));}
function cv(x){let d=x.reduce((a,b)=>a/gcd(a,b[1])*b[1],1n);return{a:x.map(y=>y[0]*(d/y[1])),d};}
function cvdot(x,y){return R(x.a.reduce((s,v,i)=>s+v*y.a[i],0n),x.d*y.d);}
function cvscale(x,r){return{a:x.a.map(v=>v*r[0]),d:x.d*r[1]};}
function cveq(x,y){return x.a.every((v,i)=>v*y.d===y.a[i]*x.d);}
function physical(m,lam=one){
 let eps=D(M(lam,lam),R(32n*BigInt(m)**4n)),e=num(eps),RR=A(one,D(lam,R(m))),rho=1/num(RR),U=[];
 for(let i=0;i<m;i++){
  let u=Array(m).fill(0);
  for(let j=0;j<=i;j++){
   let s=i===j?1:(1-e)*rho**(i-j);
   for(let k=0;k<j;k++)s-=u[k]*(i===j?u[k]:U[j][k]);
   u[j]=i===j?Math.sqrt(s):s/U[j][j];
  }
  U.push(u);
 }
 let UR=U.map(x=>cv(retraction(x))),W=[],unitChecks=0,signs=0,labels=0,minMargin=null;
 for(let j=0;j<m;j++){
  let v=Array(m).fill(0);
  for(let i=0;i<m;i++){let s=i===j?0:1;for(let k=0;k<i;k++)s-=U[i][k]*v[k];v[i]=s/U[i][i];}
  let l=v.reduce((s,x)=>s+x*x,0),tau=Math.min(1/(4*l),Math.sqrt(e/(4*l)),1/4);
  let n=Math.sqrt(1+tau*tau*l),yy=[];
  for(let sg of [-1,1])yy.push(cv(retraction(U[j].map((x,i)=>(x+sg*tau*v[i])/n))));
  W.push(yy);
 }
 let allD=UR.concat(W.flat());for(let x of allD){chk(C(cvdot(x,x),one)===0,'exact rational norm');unitChecks++;}
 let a=Array.from({length:m},(_,i)=>pow(RR,i+1)),b=a.map(x=>D(x,S(one,eps))),P=UR.map((x,i)=>cvscale(x,M(two,a[i]))),Q=W.map((ws,j)=>ws.map(x=>cvscale(x,b[j])));
 for(let i=0;i<m;i++)chk(C(cvdot(P[i],P[i]),M(R(4),M(a[i],a[i])))===0,'candidate price');
 for(let j=0;j<m;j++)for(let kind=0;kind<2;kind++)chk(C(cvdot(Q[j][kind],Q[j][kind]),M(b[j],b[j]))===0,'target price');
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let kind=0;kind<2;kind++){
  let th=D(a[i],b[j]),yes=kind?i<=j:i===j,v=cvdot(UR[i],W[j][kind]);chk(C(v,th)===(yes?1:-1),'literal exact sign');
  // Independent physical identity, exact rational arithmetic.
  chk(C(M(two,cvdot(P[i],Q[j][kind])),cvdot(P[i],P[i]))===(yes?1:-1),'literal physical sign');
  let gap=yes?S(v,th):S(th,v);if(!minMargin||C(gap,minMargin)<0)minMargin=gap;signs++;
 }
 let all=P.concat(Q.flat());for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){chk(!cveq(all[i],all[j]),'physical labels');labels++;}
 return{m,lambda:f(lam),physicalSigns:signs,unitChecks,labels,minDotMargin:num(minMargin)};
}
const sizes=[3,4,5,8,16,32,64,128],data={lower:[...sizes,256].map(m=>exactLower(m)).concat([[8,R(1,10)],[16,R(1,100)],[32,R(1,1000)],[128,R(1,1000000)]].map(([m,l])=>exactLower(m,l))),free:sizes.map(exactFree),physical:[3,4,5,8,16,32,64,128].map(m=>physical(m)).concat([[8,R(1,10)],[16,R(1,100)],[8,R(1,1000)],[8,R(1,10000)]].map(([m,l])=>physical(m,l)))};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;