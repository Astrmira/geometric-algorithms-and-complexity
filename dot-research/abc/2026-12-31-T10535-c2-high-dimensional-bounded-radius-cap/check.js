"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,dimensionsTested:0,activeSphereBanks:0,actualDistinctLabels:0,genuineRepresentativeSpheres:0,strictPhysicalPoleChecks:0,actualSourceTraceSigns:0,actualInvertedTraceSigns:0,exactPhysicalPowerIdentities:0,invertedCenterChecks:0,invertedRadiusChecks:0,exactUniformPhysicalCapChecks:0,actualCappedTraceSigns:0,trueLimitSpherePoints:0,actualLimitConvergenceChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],inv=p=>scale(p,div(O,norm(p)));
function qval(q,p){return add(add(dot(q.a,p.map(sq)),dot(q.b,p)),q.f);}
function grid(m,vals){let out=[];function rec(a){if(a.length===m){out.push(a);return;}for(let x of vals)rec(a.concat([x]));}rec([]);return out;}
for(let m of [3,4]){
 let d=2*m-1,P=grid(m,[F(-1,2),F(1,5),F(3,4)]),qs=[];
 for(let bank=1;bank<=4;bank++){
  let a=[O,...Array.from({length:m-1},(_,i)=>F(i+bank+1,bank+1))],b=Array.from({length:m},(_,i)=>F(i-bank,7)),f=F(-bank,3);qs.push({a,b,f});
 }
 for(let r=1;r<m;r++)for(let rho of [O,F(-2,3)])for(let Tn of [F(4),F(16),F(64)]){
  let j0=r,ta=div(O,mul(F(10000),sq(Tn))),del=div(O,mul(F(1000),sq(Tn))),eps=div(O,mul(F(10n**14n),pow(Tn,6))),R2=div(O,mul(F(4),sq(rho)));
  let pre=P.map(p=>{
   let u=p.map((x,i)=>i<r?x:i===j0?sub(mul(eps,x),rho):mul(del,x)),z=u.slice(1).map((x,k)=>{let i=k+1;return i<r?mul(ta,sq(x)):i===j0?mul(Tn,sub(sq(x),sq(rho))):sq(x);});
   return cat(u,z);
  }),X=pre.map(inv);ck(new Set(X.map(x=>x.map(v=>v.join("/")).join(","))).size===P.length,"actual distinct high-dim inverted sites");counter.actualDistinctLabels+=P.length;
  let bank=[],rmax=Z;
  for(let q of qs){
   let A=q.a.map((a,i)=>i<r?a:i===j0?div(a,sq(eps)):div(a,sq(del))),B=q.b.map((b,i)=>i<r?b:i===j0?add(mul(T,mul(A[i],rho)),div(b,eps)):div(b,del)),
       Fprime=add(add(mul(A[j0],sq(rho)),mul(div(q.b[j0],eps),rho)),q.f),Fnew=add(Fprime,mul(sub(A[j0],O),sq(rho))),
       lin=cat(B,A.slice(1).map((a,k)=>div(sub(a,O),k+1<r?ta:k+1===j0?Tn:O))),c=scale(lin,neg(F(1,2))),r2=sub(norm(c),Fnew),
       ci=scale(c,div(O,Fnew)),ri2=div(r2,sq(Fnew));ck(Fnew[0]>0n&&r2[0]>0n&&ri2[0]>0n,"true positive sphere origin/inversion radius");counter.strictPhysicalPoleChecks++;counter.genuineRepresentativeSpheres++;
   let pole=zeros(m);pole[j0]=div(rho,eps);ck(qval(q,pole)[0]>0n,"escaped scaled source pole strictly outside representative");
   qck(Fnew,add(qval(q,pole),mul(sub(A[j0],O),sq(rho))),"exact corrected actual origin power");
   let cLim=zeros(d);cLim[j0]=neg(div(O,mul(T,rho)));cLim[m+j0-1]=neg(div(O,mul(F(4),mul(Tn,sq(rho)))));
   let rLim2=add(R2,div(O,mul(F(16),mul(sq(Tn),pow(rho,4)))));
   ck(le(norm(minus(ci,cLim)),F(1,10n**12n)),"actual inverted sphere center convergence");counter.invertedCenterChecks++;
   ck(le(abs(sub(ri2,rLim2)),F(1,10n**6n)),"actual inverted sphere radius convergence");counter.invertedRadiusChecks++;
   for(let i=0;i<P.length;i++){let src=qval(q,P[i]),prePower=sub(norm(minus(pre[i],c)),r2),physPower=sub(norm(minus(X[i],ci)),ri2);
    qck(prePower,add(src,norm(pre[i].slice(m))),"actual high-dimensional thin corrected sphere power");
    qck(physPower,div(prePower,mul(Fnew,norm(pre[i]))),"actual d-dimensional inverted power");
    ck((src[0]<0n)===(prePower[0]<0n),"exact actual source membership");counter.actualSourceTraceSigns++;
    ck((src[0]<0n)===(physPower[0]<0n),"exact actual inverted ordinary ball membership");counter.actualInvertedTraceSigns++;counter.exactPhysicalPowerIdentities+=2;
   }
   if(lt(rmax,ri2))rmax=ri2;bank.push({q,ci,ri2});
  }
  let k=lt(R2,rmax)?div(R2,rmax):O,Xc=X.map(z=>scale(z,k));
  for(let {q,ci,ri2} of bank){
   let c=scale(ci,k),r2=mul(ri2,sq(k));ck(le(r2,R2),"exact finite actual sharp uniform radius cap");counter.exactUniformPhysicalCapChecks++;
   ck(le(sub(R2,r2),div(F(5),sq(Tn))),"actual capped radius tends to modeled sphere carrier radius");
   for(let i=0;i<P.length;i++){let v=sub(norm(minus(Xc[i],c)),r2);ck((qval(q,P[i])[0]<0n)===(v[0]<0n),"exact actual capped ball trace");counter.actualCappedTraceSigns++;}
  }
  let center=zeros(d);center[j0]=neg(div(O,mul(T,rho)));
  for(let i=0;i<P.length;i++){
   let line=zeros(d);for(let k=0;k<r;k++)line[k]=P[i][k];line[j0]=neg(rho);let Y=inv(line);
   qck(norm(minus(Y,center)),R2,"actual limiting r-dimensional sphere");counter.trueLimitSpherePoints++;
   ck(le(norm(minus(Xc[i],Y)),div(F(100),pow(Tn,4))),"actual capped physical higher-dimensional circular carrier convergence");counter.actualLimitConvergenceChecks++;
  }
  counter.activeSphereBanks++;
 }
 counter.dimensionsTested++;
}
console.log(JSON.stringify(counter,null,2));
