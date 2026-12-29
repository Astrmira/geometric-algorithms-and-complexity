'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function rnd(seed){let x=seed>>>0;return n=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x%n;};}
function zp(n){return Array(n).fill(0)}
function ratPow(t,k){return k>=0?pow(t,k):D(one,pow(t,-k))}
function grid(t,s,up){
 let k=0,v=one;
 while(C(v,s)<0){v=M(v,t);k++;chk(k<10000,'grid up');}
 while(C(v,s)>0){let v0=D(v,t);if(C(v0,s)<0)break;v=v0;k--;chk(k>-10000,'grid down');}
 if(!up && C(v,s)>0){v=D(v,t);k--;}
 chk(up?(C(v,s)>=0&&C(D(v,t),s)<0):(C(v,s)<=0&&C(M(v,t),s)>0),'exact grid rounding');
 return [k,v];
}
function retraction(p,last){let q=p.map((x,i)=>i===last?z:R(BigInt(Math.round(x/(1+p[last])*2**38)),2n**38n));let ss=dot(q,q),den=A(one,ss);return q.map((a,i)=>i===last?D(S(one,ss),den):D(M(two,a),den));}
function checkCase(bank,physical=false){
 const {t,c,a,b,V,T,id}=bank;const ns=a.length,nt=b.length;
 let xx=a.map(u=>grid(t,M(c,u),true)),yy=b.map(u=>grid(t,D(u,c),false));
 let rk=[new Set(xx.map(x=>x[0])).size,new Set(yy.map(x=>x[0])).size],all=[...new Set(xx.concat(yy).map(x=>x[0]))].sort((a,b)=>a-b);
 let normV=a.map((x,i)=>M(M(x,x),dot(V[i],V[i]))),normT=b.map((y,j)=>D(dot(T[j],T[j]),M(y,y)));
 let normMax=normV.concat(normT).reduce((x,y)=>C(x,y)>0?x:y,z);
 let delta=D(S(one,D(one,M(c,c))),M(two,A(one,normMax)));
 let Uc=a.map((u,i)=>D(u,xx[i][1])),Wc=b.map((u,i)=>D(yy[i][1],u));
 let liftsU=Uc.map((u,i)=>A(M(S(one,delta),M(u,u)),M(delta,normV[i]))),liftsW=Wc.map((u,j)=>A(M(S(one,delta),M(u,u)),M(delta,normT[j])));
 liftsU.concat(liftsW).forEach(q=>chk(C(q,one)<0,'exact norm slack'));
 const margin=pow(M(c,t),2);
 let positive=0,negative=0,eqRadius=0,reverse=0,same=0,boundary=0,allK=0,exactGap=null,labelsChecked=0;
 for(let i=0;i<ns;i++)for(let j=0;j<nt;j++){
  let theta=D(a[i],b[j]),f=dot(V[i],T[j]),yes=C(f,one)>0;chk(C(f,one)!==0,'strict sign witness');
  if(yes){positive++;chk(C(D(b[j],a[i]),margin)>=0,'positive gap promise');if(C(D(b[j],a[i]),margin)===0)boundary++;}else negative++;
  if(C(theta,one)===0)eqRadius++;
  let K=M(M(Uc[i],Wc[j]),C(xx[i][1],yy[j][1])<=0?D(xx[i][1],yy[j][1]):D(yy[j][1],xx[i][1]));
  chk(C(K,theta)<=0&&(!yes||C(K,theta)===0),'baseline comparison');
  if(C(K,theta)<0)reverse++;else same++;
  let h=A(M(S(one,delta),K),M(delta,M(theta,f)));chk(C(h,theta)===(yes?1:-1),'lift exact sign');allK++;
  let gap=yes?S(h,theta):S(theta,h);if(!exactGap||C(gap,exactGap)<0)exactGap=gap;
 }
 // Exact bound on number of occupied grid levels; logarithms not needed.
 function countBound(arr,count){let min=arr.reduce((x,y)=>C(x,y)<0?x:y),max=arr.reduce((x,y)=>C(x,y)>0?x:y);let q=D(max,min),k=0,v=one;while(C(v,q)<0){v=M(v,t);k++}chk(count<=k+1,'occupied rank bound');return k+1;}
 let rankBound=Math.min(countBound(a,rk[0]),countBound(b,rk[1]));
 if(physical){
  let L=all.length,q=V[0].length,D0=L+q+2,features=[],g=zp(L);g[0]=1;features.push(g);
  for(let k=1;k<L;k++){let p=num(ratPow(t,all[k-1]-all[k]));g=g.map(u=>u*p);g[k]=Math.sqrt(1-p*p);features.push(g);}
  function lift(arr,c0,signal,nn,last){let out=[];for(let i=0;i<arr.length;i++){
   let u=features[all.indexOf(arr[i][0])].map(x=>x*num(c0[i])*Math.sqrt(num(S(one,delta))));
   u.push(...signal[i].map(x=>x*Math.sqrt(num(delta))),0,0);u[last]=Math.sqrt(1-num(nn[i]));
   let v=retraction(u,last);chk(C(dot(v,v),one)===0,'literal exact unit norm');out.push(v);
  }return out;}
  let UP=lift(xx,Uc,V.map((v,i)=>v.map(x=>num(M(a[i],x)))),liftsU,D0-2),WP=lift(yy,Wc,T.map((v,j)=>v.map(x=>num(D(x,b[j])))),liftsW,D0-1);
  let P=UP.map((u,i)=>scale(u,M(two,a[i]))),Q=WP.map((w,j)=>scale(w,b[j]));
  for(let i=0;i<ns;i++)chk(C(dot(P[i],P[i]),M(R(4),M(a[i],a[i])))===0,'candidate price');
  for(let j=0;j<nt;j++)chk(C(dot(Q[j],Q[j]),M(b[j],b[j]))===0,'target price');
  for(let i=0;i<ns;i++)for(let j=0;j<nt;j++){let theta=D(a[i],b[j]),f=dot(V[i],T[j]);chk(C(dot(UP[i],WP[j]),theta)===(C(f,one)>0?1:-1),'literal direction sign');chk(C(M(two,dot(P[i],Q[j])),dot(P[i],P[i]))===(C(f,one)>0?1:-1),'physical literal sign');}
  let pts=P.concat(Q);for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){chk(!eq(pts[i],pts[j]),'distinct labels');labelsChecked++;}
 }
 return {id,ns,nt,d0:V[0].length,gridRatio:f(t),slackRatio:f(c),usedLevels:all.length,rankBound:Math.min(...rk),rankEstimate:rankBound,positive,negative,boundary,eqRadius,same,reverse,exactKernelAndLiftChecks:allK,squaredNormChecks:ns+nt,physical:physical?allK:0,labelsChecked,minExactMargin:num(exactGap)};
}
function randomBank(id,m,n,t,c){
 let rand=rnd(id),a=[],b=[],V=[],T=[],sc=pow(M(t,c),2);
 for(let i=0;i<m;i++){let x=R(20+rand(220),20);a.push(x);V.push([D(one,x),D(R(i+1,m+1),x)]);}
 for(let j=0;j<n;j++){let y=R(20+rand(220),20);b.push(y);let c0=R(430+rand(10),997),k=R(10+rand(80),997);T.push([M(D(y,sc),c0),M(D(y,sc),k)]);}
 // harmless per-label contraction in event of equality and separate repeated target witness
 for(let j=0;j<n;j++){
   let v=T[j],r=R(1000000-j,1000000);
   while(V.some(u=>C(dot(u,scale(v,r)),one)===0))r=S(r,R(1,10000000));
   T[j]=scale(v,r);
 }
 return{id,t,c,a,b,V,T};
}
function boundaryBank(n,t,c=t){
 let a=Array.from({length:n},(_,i)=>pow(t,i)),b=Array.from({length:n},(_,i)=>M(pow(t,i),pow(M(t,c),2))),lam=D(A(t,one),two);
 return{id:'boundary-'+n,t,c,a,b,V:a.map(x=>[D(one,x)]),T:b.map(y=>[M(D(y,pow(M(t,c),2)),lam)])};
}
const B=[];
for(let k=0;k<20;k++){let t=[R(6,5),R(9,8),R(21,20),R(5,4)][k%4],c=[t,R(101,100),R(11,10)][k%3];B.push(checkCase(randomBank(10+k,12+k%7,13+k%5,t,c),true));}
for(let k=0;k<8;k++)B.push(checkCase(randomBank(100+k,80+10*k,90+13*k,R(11,10),R(101,100)),false));
for(let k=0;k<5;k++)B.push(checkCase(boundaryBank(5+k*4,R(21,20)),true));
const data={cases:B};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;