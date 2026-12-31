"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,torusBanks:0,trueUnitBallCenters:0,tubeFocalSphereChecks:0,curvatureFactorChecks:0,actualQueries:0,actualRectangleLabels:0,exactLimitingSigns:0,physicalSphereSigns:0,limitMarginChecks:0,commonInteriorChecks:0,distinctStocks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const lt=(a,b)=>sub(a,b)[0]<0n,abs=x=>x[0]<0n?neg(x):x;
const vv=s=>[div(sub(O,sq(s)),add(O,sq(s))),div(mul(T,s),add(O,sq(s)))];
const cases=[{R:F(3),orient:1,levels:[2,3]},{R:F(1,2),orient:-1,levels:[2]}];
let results=[];
for(let tcase of cases)for(let l of tcase.levels){
 let R=tcase.R,ori=F(tcase.orient),K=16n,D=K*8n**BigInt(l),g0=sub(O,div(ori,R)),N=1<<l;
 let B=1n+4096n*D*D*(g0[0]/g0[1]+1n);
 const vts=Array.from({length:N},(_,t)=>{let v=[ori,Z];for(let j=1;j<=l;j++)if(t&(1<<(l-j)))v=cmul(v,vv(F(1,K*8n**BigInt(j))));return v;});
 const As=s=>{let x=0n;for(let i=l-1;i>=0;i--)x=x*B+BigInt((s>>i)&1);return F(x);};
 const q=F(1,10n**8n * D**4n * B**BigInt(5*(l+1)));
 const curve=x=>{let a=vv(div(mul(q,x),mul(T,R)));return {r:[mul(R,a[1]),mul(R,a[0]),Z],inward:[neg(a[1]),neg(a[0]),Z]};};
 let queries=[],sites=[],inside=0,maxRatio=Z;
 for(let s=0;s<N;s++)for(let t=0;t<N;t++){
   let S=As(s),V=vts[t],g=sub(O,div(V[0],R)),r=curve(S),u=plus(scale(r.inward,V[0]),[Z,Z,V[1]]),c=plus(r.r,u);
   ck(g[0]>0n&&lt(div(g0,T),g)&&lt(g,mul(T,g0)),"positive actual local curvature factor");counter.curvatureFactorChecks++;
   let hcurv=div(sub(g,O),g);ck(lt(hcurv,O)||lt(hcurv,F(1)),"other principal curvature <1 from positive g");
   qck(norm(u),O,"actual unit tube radius");qck(norm(minus(c,r.r)),O,"real focal sphere");counter.tubeFocalSphereChecks++;
   qck(add(sq(c[0]),sq(c[1])),sq(sub(R,V[0])),"genuine rational torus center");
   ck(eq(c[2],V[1]),"torus normal angle");counter.trueUnitBallCenters++;
   let c0=[Z,sub(R,ori),Z];ck(lt(norm(minus(c,c0)),O),"same true interior point");counter.commonInteriorChecks++;
   queries.push({s,t,S,V,c,g});counter.actualQueries++;
 }
 for(let i=0;i<=l;i++)for(let u=0;u<N;u+=1<<i)for(let w=0;w<N;w+=1<<(l-i)){
    let W=vts[w],h=F(1,K*8n**BigInt(i)),theta=F(B**BigInt(i),16),m=sub(O,div(sq(h),mul(F(4),g0))),X=add(As(u),mul(theta,m)),r=curve(X),hw=div(sq(theta),T),omega=[Z,neg(mul(hw,sub(W[0],div(O,R)))),mul(hw,W[1])],
       p=plus(r.r,scale(omega,sq(q)));
    sites.push({i,u,w,W,X,theta,p});counter.actualRectangleLabels++;
 }
 ck(new Set(sites.map(x=>key(x.p))).size===sites.length,"all real rectangle labels distinct");counter.distinctStocks++;
 for(let s of sites)for(let c of queries){
    let want=c.s>=s.u&&c.s<s.u+(1<<s.i)&&c.t>=s.w&&c.t<s.w+(1<<(l-s.i));
    let delta=sub(c.S,s.X),limit=sub(mul(c.g,sq(delta)),mul(sq(s.theta),dot([sub(s.W[0],div(O,R)),s.W[1]],c.V)));
    ck(limit[0]!==0n&&(limit[0]<0n)===want,"strict limiting rectangle sign");counter.exactLimitingSigns++;
    let power=sub(norm(minus(s.p,c.c)),O),actual=div(power,sq(q));
    ck(power[0]!==0n&&(power[0]<0n)===want,"actual rational sphere on curved spine sign");counter.physicalSphereSigns++;
    let err=abs(sub(actual,limit)),ratio=div(err,abs(limit));ck(lt(ratio,F(1,4)),"strict exact convergence margin");counter.limitMarginChecks++;
    if(lt(maxRatio,ratio))maxRatio=ratio;if(want)inside++;
 }
 counter.torusBanks++;results.push({spineRadius:R.join("/"),orientation:tcase.orient,depth:l,trueLabels:sites.length,trueQueries:queries.length,positiveTraceSigns:inside,certifiedRelativeErrorBelow2ToMinus:(maxRatio[0]?(()=>{let b=maxRatio[1].toString(2).length-maxRatio[0].toString(2).length;if((maxRatio[0]<<BigInt(b))>=maxRatio[1])b--;return b;})():null),qDenominatorBits:q[1].toString(2).length});
}
console.log(JSON.stringify({scope:"exact real toroidal spine tube centers, fixed unit-radius physical sphere powers and strict limiting rectangle signs",counter,results},null,2)+"\n");
