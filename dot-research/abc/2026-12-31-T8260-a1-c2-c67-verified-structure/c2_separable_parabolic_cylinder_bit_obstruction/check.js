"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(n,d=1n){if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sq=a=>mul(a,a), int=x=>[x,1n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const diff=(a,b)=>a.map((x,i)=>x-b[i]), norm=x=>dot(x,x);
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function ok(x,msg){if(!x)throw Error(msg)}
const zero=Q(0n), one=Q(1n), two=Q(2n);

const sumQ=a=>a.reduce((s,x)=>add(s,x),zero),dotQ=(a,b)=>sumQ(a.map((x,i)=>mul(x,b[i]))),normQ=a=>dotQ(a,a),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function read(s,b){let x=0n;for(let z of s.toString(2))x=x*b+BigInt(z);return x}
const count={banks:0,actualStrictScoreSigns:0,actualMatchingDLower:0,actualHorizontalOutsideBracket:0,actualMatchingDUpper:0,actualNonmatchingDNegative:0,exactNormalizationIdentities:0,normalizedErrorBounds:0,verticalProjectionSeparation:0,normalDyadicComparisons:0,actualBallRealizationSigns:0,positiveRealRadii:0};
for(let d=2;d<=5;d++){let n=1<<d,D=4n**BigInt(d),B=4096n*D*D,R=B**BigInt(d),L=4096n*D*D*R,aa=Array.from({length:n},(_,s)=>L*read(s,B)),tt=Array.from({length:n},(_,t)=>D+read(t,4n));
 let rows=[];for(let i=0;i<=d;i++){let w=1<<i,h=1<<(d-i),U=B**BigInt(i),V=4n**BigInt(d-i),H=256n*D*R*U;
 for(let s=0;s<n;s+=w)for(let t=0;t<n;t+=h){let tau=tt[t],M=isqrt((4n*tau*tau-V*V)*(128n*D)**2n),x=aa[s]+R*U*M,y=H*H,z=-2n*y*tau;rows.push({x,y,z,s,t,w,h,i})}}
 count.banks++;
 for(let r of rows)for(let s=0;s<n;s++)for(let t=0;t<n;t++){let E=(aa[s]-r.x)**2n+tt[t]*tt[t]*r.y+tt[t]*r.z,yes=r.s<=s&&s<r.s+r.w&&r.t<=t&&t<r.t+r.h;ok(E!==0n&&(E<0n)===yes,"true strict separable dyadic sign");count.actualStrictScoreSigns++}
 for(let r of rows.filter(r=>r.w>=4)){
 let a0=aa[r.s+Math.floor(r.w/2)],low=aa[r.s],high=aa[r.s+r.w-1],dist2=(a0-low)**2n<(high-a0)**2n?(a0-low)**2n:(high-a0)**2n;
 let hasBoth=r.s>0&&r.s+r.w<n,W=hasBoth?(aa[r.s+r.w]-aa[r.s-1])**2n:(aa[n-1]-aa[0])**2n*100n,delta=(a0-r.x)**2n;
 let V=t=>-tt[t]*tt[t]*r.y-tt[t]*r.z,vt=r.t;
 for(let t=0;t<n;t++){let Dt=V(t)-delta,yes=r.t<=t&&t<r.t+r.h;
 if(yes){ok(Dt>dist2,"true matching lower from horizontal extremes");count.actualMatchingDLower++;
  if(hasBoth){ok(r.x>aa[r.s-1]&&r.x<aa[r.s+r.w],"true outside neighbors bracket x");count.actualHorizontalOutsideBracket++;
   ok(V(t)*4n<W&&Dt*4n<W,"true upper physical horizontal interval width");count.actualMatchingDUpper++;}}
 else{ok(Dt<0n,"all misses implies negative secant a0");count.actualNonmatchingDNegative++;}
 }
 // exact normalized score in any local two-column relative bin; true ratio of c values used to check error.
 for(let t=0;t+1<n;t++){let ct=tt[t]*tt[t],cn=tt[t+1]*tt[t+1],c0=ct,xi=Q(cn-c0,c0);
 let normalized=Q(V(t+1)-delta,cn),hat=sub(add(Q(-r.y),Q(-tt[t+1]*r.z,cn)),Q(delta,c0));
 // -d_t/c_t*z -F/c -y -delta/c0.
 let err=sub(hat,normalized);ok(cmp(err,sub(Q(delta,cn),Q(delta,c0)))===0&&cmp(err,zero)<=0,"true normalized shift identity");count.exactNormalizationIdentities++;
 ok(cmp(neg(err),mul(xi,Q(delta,c0)))<=0,"true factor-bin error bound");count.normalizedErrorBounds++;
 let n0=Q(V(t)-delta,c0),hit=r.t<=t&&t<r.t+r.h,hitNext=r.t<=t+1&&t+1<r.t+r.h;
 if(hit&&!hitNext){ok(cmp(n0,hat)>0,"true matched earlier normalized projection");count.verticalProjectionSeparation++}
 }}
 // physical support normal Z=(-z,-1), dyadic bands of |Z| through squared length.
 let groups=new Map();for(let r of rows){let n2=r.z*r.z+1n,index=Math.floor((n2.toString(2).length-1)/2),old=groups.get(index);if(old!==undefined){ok(n2<=4n*old&&old<=4n*n2,"actual support normal component marker ratio");count.normalDyadicComparisons++}else groups.set(index,n2)}
 // Build genuine ordinary 3D sphere sign realization of the ideal score at depth2.
 if(d===2){let big=rows.reduce((p,r)=>[r.x,r.y,r.z].reduce((m,v)=>Math.max(m,abs(v).toString(2).length),p),0),lam=Q(1n,1n<<BigInt(4*big+40)),eps=sq(lam),phys=[];
 for(let r of rows){let w=[Q(r.x),sub(mul(lam,Q(r.y)),one),mul(lam,Q(r.z))],H=normQ(w),V0=mul(lam,H);phys.push({p:w.map(x=>div(x,V0)),V0});}
 for(let s=0;s<n;s++)for(let t=0;t<n;t++){let a=one,b=Q(-2n*aa[s]),c=Q(tt[t]*tt[t]),dd=Q(tt[t]),e=Q(aa[s]*aa[s]),U=add(c,mul(lam,add(a,e))),LL=[b,add(div(c,lam),two),div(dd,lam)],K=div(one,lam),C=LL.map(x=>neg(div(x,mul(two,U)))),rr=sub(normQ(C),div(K,U));ok(cmp(rr,zero)>0,"actual positive true radius");count.positiveRealRadii++;
 for(let i=0;i<rows.length;i++){let r=rows[i],yes=r.s<=s&&s<r.s+r.w&&r.t<=t&&t<r.t+r.h,p=phys[i].p,F=sub(rr,normQ(vsub(p,C)));ok(cmp(F,zero)!==0&&(cmp(F,zero)>0)===yes,"actual genuine sphere sign from parabolic scores");count.actualBallRealizationSigns++;}}
 }
}
console.log({complete:true,physicalScoreControl:count});
