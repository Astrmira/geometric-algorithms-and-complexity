'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function sum(a){return a.reduce(A,z)}
function sq0(a){return M(a,a)}
function quad(G,x){return sum(G.map((r,i)=>M(x[i],dot(r,x))))}
function min(a,b){return C(a,b)<=0?a:b}function max(a,b){return C(a,b)>=0?a:b}
function boundary(r,S){let n=r.length,k=0;let G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:z));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=S[k++],l=D(min(r[i],r[j]),M(two,max(r[i],r[j]))),h=D(max(r[i],r[j]),M(two,min(r[i],r[j])));G[i][j]=G[j][i]=x===0?l:x===1?R(1,2):h;}return G;}
function checkPD(G){let den=G.flat().reduce((s,r)=>s/gcd(s,r[1])*r[1],1n),M0=G.map(r=>r.map(x=>x[0]*(den/x[1]))),d=1n,n=G.length;for(let i=0;i<n;i++){let u=M0[i][i];if(u<=0n)return false;if(i===n-1)break;for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let a=M0[j][k]*u-M0[j][i]*M0[i][k];chk(a%d===0n,'Bareiss exact');M0[j][k]=a/d;}d=u;}return true;}
function perturb(G,signs){let n=G.length,e=R(1,8*n);for(let it=0;it<80;it++){let H=G.map(r=>r.slice()),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let s=signs[k++];H[i][j]=H[j][i]=s===0?S(G[i][j],e):s===2?A(G[i][j],e):G[i][j];}if(checkPD(H))return[H,it];e=D(e,two);}throw Error("no epsilon");}
function signs(r,G,S0){let n=r.length,k=0,checks=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let s=S0[k++],y1=s===2||s===1&&C(r[i],r[j])<0,y2=s===2||s===1&&C(r[i],r[j])>0;chk(C(G[i][j],D(r[i],M(two,r[j])))===(y1?1:-1),'ordered sign');chk(C(G[j][i],D(r[j],M(two,r[i])))===(y2?1:-1),'reverse');checks+=2;}return checks;}
function projection(r,x){let n=r.length,hi=r.reduce(max),lo=r.reduce(min);chk(C(lo,one)===0&&C(hi,one)>0,'normalized');let R0=hi,R2=sq0(R0),den=S(R2,one),aa=[],bb=[],y=x.map(q=>C(q,z)>=0?q:N(q));
  for(let q of r){let a=D(S(D(R2,q),q),den),b=D(M(R0,S(q,D(one,q))),den);chk(C(a,z)>=0&&C(b,z)>=0&&C(A(a,b),one)<=0,'nonnegative projected mass');chk(C(A(a,D(b,R0)),D(one,q))===0,'first endpoint projection');chk(C(A(D(a,R0),b),D(q,R0))===0,'second endpoint projection');aa.push(a);bb.push(b);}
  const K=r.map(a=>r.map(b=>D(min(a,b),max(a,b)))),P=r.map((_,i)=>r.map((_,j)=>A(A(M(aa[i],aa[j]),M(bb[i],bb[j])),D(A(M(aa[i],bb[j]),M(bb[i],aa[j])),R0))));
  chk(C(quad(K,y),quad(P,y))>=0,'projection quadratic lower');
  let m=x.filter(q=>C(q,z)>0).length,k=x.filter(q=>C(q,z)<0).length;
  chk(m>0&&k>0,'both signs');let u=z,v=z,U=z,V=z,St=z,Tt=z,A0=z,A1=z,B0=z,B1=z;
  for(let i=0;i<n;i++){if(C(x[i],z)>0){u=A(u,M(aa[i],y[i]));v=A(v,M(bb[i],y[i]));St=A(St,y[i]);A0=A(A0,M(r[i],y[i]));A1=A(A1,D(y[i],r[i]));}else if(C(x[i],z)<0){U=A(U,M(aa[i],y[i]));V=A(V,M(bb[i],y[i]));Tt=A(Tt,y[i]);B0=A(B0,M(r[i],y[i]));B1=A(B1,D(y[i],r[i]));}}
  chk(C(A(u,M(R0,v)),A0)===0&&C(A(u,D(v,R0)),A1)===0,'positive moments');
  chk(C(A(U,M(R0,V)),B0)===0&&C(A(U,D(V,R0)),B1)===0,'negative moments');
  let signs0=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)signs0.push(C(M(x[i],x[j]),z)<0?2:0);
  let G=boundary(r,signs0),lhs=M(two,quad(G,x)),yy=dot(y,y);
  let rhs=S(A(yy,quad(K,y)),M(two,A(M(A0,B1),M(A1,B0))));
  chk(C(lhs,rhs)===0,'worst Gram exact identity');
  const S0=A(u,v),T0=A(U,V),a=S(u,v),b=S(U,V),c=S(R0,one);
  let proj=S(A(A(D(sq0(S0),R(m)),D(sq0(T0),R(k))),A(sq0(S(u,U)),sq0(S(v,V)))),z);
  proj=A(proj,D(M(two,A(M(u,v),M(U,V))),R0));proj=S(proj,M(M(two,R0),A(M(u,V),M(v,U))));
  chk(C(lhs,proj)>=0,'full projected lower');
  let coefS=A(D(one,R(m)),D(A(one,D(one,R0)),two)),coefT=A(D(one,R(k)),D(A(one,D(one,R0)),two));
  let fixed=S(A(M(coefS,sq0(S0)),M(coefT,sq0(T0))),M(A(one,R0),M(S0,T0)));
  let f=M(c,A(D(A(sq0(a),sq0(b)),M(two,R0)),M(a,b)));
  chk(C(A(fixed,f),proj)===0,'projected algebra');
  let X0=min(S0,M(R0,T0)),Y0=min(T0,M(R0,S0)),fmin=M(c,S(D(A(sq0(X0),sq0(Y0)),M(two,R0)),M(X0,Y0)));
  chk(C(f,fmin)>=0,'actual box min lower');
  const total=A(fixed,fmin);chk(C(total,z)>0,'positive lower');
  let aligned=S(A(M(A(one,R(1,m)),sq0(S0)),M(A(one,R(1,k)),sq0(T0))),M(M(two,R0),M(S0,T0)));
  let region=0;
  if(C(S0,M(R0,T0))>0){region=1;let Sb=M(R0,T0),base=S(A(M(A(one,R(1,m)),sq0(Sb)),M(A(one,R(1,k)),sq0(T0))),M(M(two,R0),M(Sb,T0)));chk(C(total,base)>0&&C(base,z)>0,'large positive ratio');}
  else if(C(T0,M(R0,S0))>0){region=2;let Tb=M(R0,S0),base=S(A(M(A(one,R(1,m)),sq0(S0)),M(A(one,R(1,k)),sq0(Tb))),M(M(two,R0),M(S0,Tb)));chk(C(total,base)>0&&C(base,z)>0,'large negative ratio');}
  else chk(C(total,aligned)===0&&C(aligned,z)>0,'aligned ratio');
  return region;
}
function nearOdd(n,id,count,full=false){
 let m=(n-1)/2,upper=Math.sqrt((m+1)/m*(m+2)/(m+1)),lower=1+1/Math.sqrt(m*(m+1)),R0=R(Math.floor((lower+0.85*(upper-lower))*1e9),1e9);
 chk(C(sq0(R0),R(m+2,m))<0&&C(M(R(m*(m+1)),sq0(S(R0,one))),one)>0,'genuine new gap');
 let rnd0=rnd(id),r=Array.from({length:n},(_,i)=>i===0?one:i===1?R0:A(one,M(S(R0,one),R(rnd0(1000),999)))),ch=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ch.push(C(r[i],r[j])===0?[0,2]:[0,1,2]);
 let grams=0,pivots=0,strict=0,itmax=0;
 function check(s){let G=boundary(r,s);chk(checkPD(G),"boundary positive");grams++;pivots+=n;if(grams<=Math.min(count,24)){let[H,it]=perturb(G,s);strict+=signs(r,H,s);itmax=Math.max(itmax,it);}}
 if(full){function rec(s,i){if(i===ch.length){check(s);return}for(let t of ch[i]){s.push(t);rec(s,i+1);s.pop();}}rec([],0);}else for(let i=0;i<count;i++)check(ch.map(x=>x[rnd0(x.length)]));
 let regions=[0,0,0];
 for(let i=0;i<150;i++){
  let x=Array.from({length:n},()=>R(rnd0(31)-15));x[0]=R(1+rnd0(15));x[1]=R(-1-rnd0(15));
  if(i%3===1)x=x.map(v=>C(v,z)>0?M(v,R(30)):v);if(i%3===2)x=x.map(v=>C(v,z)<0?M(v,R(30)):v);
  regions[projection(r,x)]++;
 }
 return{n,spread:f(R0),grams,pivots,strict,itmax,projectionCases:regions};
}
const data={cases:[nearOdd(3,4,100,true),nearOdd(3,6,100,true),nearOdd(5,12,1000,true),nearOdd(7,7,250),nearOdd(9,9,250),nearOdd(11,11,200),nearOdd(15,15,150)]};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;