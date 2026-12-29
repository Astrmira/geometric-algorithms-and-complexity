'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}


function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function cv(x){let d=x.reduce((a,b)=>a/gcd(a,b[1])*b[1],1n);return{a:x.map(y=>y[0]*(d/y[1])),d};}
function dv(x,y){return R(x.a.reduce((s,v,i)=>s+v*y.a[i],0n),x.d*y.d);}
function sc(x,r){return{a:x.a.map(v=>v*r[0]),d:x.d*r[1]};}
function sq(x){return dv(x,x)}
function distinct(x,y){return !x.a.every((v,i)=>v*y.d===y.a[i]*x.d);}
function rat(u,jit,random){let p=u.reduce((k,x,i)=>Math.abs(x)>Math.abs(u[k])?i:k,0),sg=u[p]>=0?1:-1;
 let q=u.map((x,i)=>i===p?z:A(R(BigInt(Math.round(x/(1+sg*u[p])*2**50)),2n**50n),M(jit,R(random(1999)-999,999))));
 let ss=dot(q,q),den=A(one,ss);return cv(q.map((x,i)=>i===p?M(R(sg),D(S(one,ss),den)):D(M(two,x),den)));
}
function determinant(mat){
 let a=mat.map(r=>r.slice()),d=1n,s=1n,n=a.length;
 for(let i=0;i<n-1;i++){
  if(a[i][i]===0n){let j=i+1;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];s=-s;}
  let p=a[i][i];
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let v=a[j][k]*p-a[j][i]*a[i][k];chk(v%d===0n,'Bareiss exact division');a[j][k]=v/d;}
  for(let j=i+1;j<n;j++)a[j][i]=0n;d=p;
 }
 return s*a[n-1][n-1];
}
function subsets(n,k,limit,random){
 let out=[];if(limit===null){function rec(a,i){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=n-(k-a.length);j++){a.push(j);rec(a,j+1);a.pop();}}rec([],0);}
 else{let seen=new Set();for(let h=0;h<limit;h++){let a=new Set();while(a.size<k)a.add(random(n));let b=[...a].sort((x,y)=>x-y),v=b.join(',');if(seen.has(v)){h--;continue;}seen.add(v);out.push(b);}}
 return out;
}
function oneCase(m,l,seed){
 let e=D(M(l,l),R(32n*BigInt(m)**4n)),h=D(e,R(100)),tau=D(M(l,l),R(128n*BigInt(m)**3n)),t=A(one,D(l,R(m))),rho=D(one,t),random=rnd(seed),rnum=num(rho),en=num(e),tn=num(tau),U=[];
 let Mmax=D(R(3*m*m),l);
 chk(C(M(M(tau,tau),Mmax),D(e,R(4)))<=0,'tau norm');
 chk(C(M(tau,Mmax),R(1,4))<=0,'tau tangent');
 chk(C(M(R(3),h),D(e,R(4)))<0,'relative threshold drift');
 // Lower perturbation norm estimate uses 2 sqrt epsilon < 3 lambda/(8m²).
 let err=M(R(m-1),A(D(M(R(3),l),R(8*m*m)),M(two,e)));
 chk(C(err,D(l,A(R(2*m),l)))<0,'robust rank');
 for(let i=0;i<m;i++){let u=Array(m).fill(0);for(let j=0;j<=i;j++){let s=i===j?1:(1-en)*rnum**(i-j);for(let k=0;k<j;k++)s-=u[k]*(i===j?u[k]:U[j][k]);u[j]=i===j?Math.sqrt(s):s/U[j][j];}U.push(u);}
 let jit=D(h,R(100*m)),UR=U.map(u=>rat(u,jit,random)),W=[];
 for(let j=0;j<m;j++){
  let v=Array(m).fill(0);for(let i=0;i<m;i++){let s=i===j?0:1;for(let k=0;k<i;k++)s-=U[i][k]*v[k];v[i]=s/U[i][i];}
  let d=Math.sqrt(1+tn*tn*v.reduce((s,x)=>s+x*x,0));W.push([-1,1].map(p=>rat(U[j].map((x,i)=>(x+p*tn*v[i])/d),jit,random)));
 }
 let a=Array.from({length:m},(_,i)=>pow(t,i+1)),b=a.map(x=>D(x,S(one,e))),old=a.map(x=>M(two,x)).concat(b.flatMap(x=>[x,x])),radii=[],used=new Set();
 for(let i=0;i<old.length;i++){
  let value=null;
  for(let k=0;k<=3*m;k++){let s=R((i+k)%(3*m+1)+1,6*m+2),r=M(old[i],A(one,M(h,s))),key=f(r).join('/');
   if(!used.has(key)){value=r;used.add(key);break;}}
  chk(value!==null,'distinct radii choice');chk(C(D(value,old[i]),S(one,h))>=0&&C(D(value,old[i]),A(one,h))<=0,'radius box');radii.push(value);
 }
 let allD=UR.concat(W.flat()),P=allD.map((u,i)=>sc(u,radii[i])),signs=0,minMargin=null;
 for(let i=0;i<P.length;i++){chk(C(sq(allD[i]),one)===0,'exact unit norm');chk(C(sq(P[i]),M(radii[i],radii[i]))===0,'exact radius');}
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<2;k++){
  let idx=m+2*j+k,th=D(radii[i],M(two,radii[idx])),yes=k?i<=j:i===j,dp=dv(UR[i],W[j][k]);chk(C(dp,th)===(yes?1:-1),'direction sign');chk(C(M(two,dv(P[i],P[idx])),sq(P[i]))===(yes?1:-1),'physical sign');
  let d0=yes?S(dp,th):S(th,dp);if(!minMargin||C(d0,minMargin)<0)minMargin=d0;signs++;
 }
 let all=[{a:Array(m).fill(0n),d:1n},...P],distSeen=new Set(),distances=0;
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){chk(distinct(all[i],all[j]),'point distinct');let d=S(A(sq(all[i]),sq(all[j])),M(two,dv(all[i],all[j]))),key=f(d).join('/');chk(!distSeen.has(key),'all pairwise distances distinct');distSeen.add(key);distances++;}
 let affine=all.map(p=>p.a.concat([p.d])),sphere=all.map(p=>p.a.map(x=>x*p.d).concat([p.a.reduce((s,x)=>s+x*x,0n),p.d*p.d])),na=0,ns=0;
 if(m<=16){let limit=m<=5?null:64;for(let I of subsets(all.length,m+1,limit,random)){chk(determinant(I.map(i=>affine[i]))!==0n,'affine GP');na++;}
 for(let I of subsets(all.length,m+2,limit,random)){chk(determinant(I.map(i=>sphere[i]))!==0n,'cospherical GP');ns++;}}
 return{m,lambda:f(l),radiusChecks:allD.length,signs,distances,affineChecks:na,sphereChecks:ns,allSubsets:m<=5,minMargin:num(minMargin)};
}
const data={cases:[[3,one],[4,one],[5,one],[3,R(1,100)],[4,R(1,100)],[8,one],[16,one],[8,R(1,10)],[32,one]].map(([m,l],i)=>oneCase(m,l,912+i))};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;