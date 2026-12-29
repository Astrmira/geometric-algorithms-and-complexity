'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}

function rnd(seed){let k=seed>>>0;return n=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return k%n;};}
function retract(u,last){let q=u.map((x,i)=>i===last?z:R(BigInt(Math.round(x/(1+u[last])*2**44)),2n**44n)),ss=dot(q,q),d=A(one,ss);return q.map((v,i)=>i===last?D(S(one,ss),d):D(M(two,v),d));}
function oneCase(id,m,n,corner){
 let rr=rnd(id),a=Array.from({length:m},()=>R(500+rr(480),1000)),b=Array.from({length:n},()=>R(1010+rr(990),1000));
 if(corner){for(let i=0;i<m;i+=3)a[i]=one;for(let j=0;j<n;j+=3)b[j]=one;}
 let V=a.map((x,i)=>C(x,one)===0?[R(1,4),R(i+1,7*m)]:[R(105+rr(70),100),R(i+1,m+1)]);
 let T=b.map((x,j)=>C(x,one)===0?[R(80+rr(19),100),R(j+1,10*n)]:[R(80+rr(60),100),R(j+1,n+1)]);
 for(let j=0;j<n;j++){let fac=R(1000000-j,1000000);while(V.some(u=>C(dot(u,scale(T[j],fac)),one)===0))fac=S(fac,R(1,10000000));T[j]=scale(T[j],fac);}
 let gamma=null;for(let x of a)for(let y of b){let d=S(D(y,x),one);if(C(d,z)>0&&(!gamma||C(d,gamma)<0))gamma=d;}
 let c=A(one,gamma?C(gamma,one)<0?D(gamma,R(4)):R(1,4):R(1,4));
 const c2=M(c,c),c4=M(c2,c2),p=D(one,c2);let scaleU=a.map(x=>corner?(C(x,one)===0?D(one,c):M(c,x)):x),scaleW=b.map(x=>corner?(C(x,one)===0?D(one,c):D(c,x)):D(one,x));
 let bdim=corner?2:1,U=a.map((x,i)=>corner?C(x,one)===0?[num(M(scaleU[i],p)),num(scaleU[i])*Math.sqrt(1-num(p)**2)]:[num(scaleU[i]),0]:[num(scaleU[i])]),W=b.map((x,j)=>corner?C(x,one)===0?[num(scaleW[j]),0]:[num(M(scaleW[j],p)),num(scaleW[j])*Math.sqrt(1-num(p)**2)]:[num(scaleW[j])]);
 let maxNorm=V.map((v,i)=>M(M(a[i],a[i]),dot(v,v))).concat(T.map((v,j)=>D(dot(v,v),M(b[j],b[j])))).reduce((x,y)=>C(x,y)>0?x:y,z);
 let slacks=scaleU.concat(scaleW).map(u=>S(one,M(u,u))),slack=slacks.reduce((x,y)=>C(x,y)<0?x:y,one);
 chk(C(slack,z)>0,'strict baseline slack');let delta=D(slack,M(two,A(one,maxNorm))),checks=0,pos=0,neg=0,eq0=0;
 function ll(X,f,st,i,last){let norm=A(M(S(one,delta),M(st,st)),M(delta,dot(f,f)));chk(C(norm,one)<0,'cap norm');
  let u=X.map(q=>Math.sqrt(num(S(one,delta)))*q).concat(f.map(q=>Math.sqrt(num(delta))*num(q)),0,0);u[last]=Math.sqrt(num(S(one,norm)));let r=retract(u,last);chk(C(dot(r,r),one)===0,'exact unit norm');return r;}
 let UP=U.map((u,i)=>ll(u,scale(V[i],a[i]),scaleU[i],i,bdim+2)),WP=W.map((w,j)=>ll(w,scale(T[j],D(one,b[j])),scaleW[j],j,bdim+3));
 let P=UP.map((u,i)=>scale(u,M(two,a[i]))),Q=WP.map((w,j)=>scale(w,b[j]));
 for(let i=0;i<m;i++)chk(C(dot(P[i],P[i]),M(R(4),M(a[i],a[i])))===0,'exact price');
 for(let j=0;j<n;j++)chk(C(dot(Q[j],Q[j]),M(b[j],b[j]))===0,'exact price');
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  let th=D(a[i],b[j]),f0=dot(V[i],T[j]),yes=C(f0,one)>0;
  let e=C(th,one)===0;if(e){chk(!yes,'corner must negative');eq0++;}
  let same=corner?((C(a[i],one)===0)===(C(b[j],one)!==0)):true;
  let K=M(M(scaleU[i],scaleW[j]),same?one:p);
  let pred=e?D(one,c4):th;chk(C(K,pred)===0,'exact rank one plus corner');
  let z0=A(M(S(one,delta),K),M(delta,M(th,f0)));
  chk(C(z0,th)===(yes?1:-1),'exact lift sign');
  chk(C(dot(UP[i],WP[j]),th)===(yes?1:-1),'exact literal direction');
  chk(C(M(two,dot(P[i],Q[j])),dot(P[i],P[i]))===(yes?1:-1),'physical sign');
  checks++;if(yes)pos++;else neg++;
 }
 // Since the physical realization is explicit, check all labels.
 let all=P.concat(Q),labels=0;for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){chk(!eq(all[i],all[j]),'distinct labels');labels++;}
 let extrema=a.map(x=>M(two,x)).concat(b),lo=extrema.reduce((x,y)=>C(x,y)<0?x:y),hi=extrema.reduce((x,y)=>C(x,y)>0?x:y);chk(C(D(hi,lo),two)<=0,'physical combined spread bound');
 return{id,m,n,corner,ambient:bdim+4,rankChecks:checks,physicalSigns:checks,positive:pos,negative:neg,equality:eq0,norms:m+n,labels};
}
const data={cases:Array.from({length:24},(_,i)=>oneCase(5+i,6+i%9,8+i%7,i%3!==0))};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;