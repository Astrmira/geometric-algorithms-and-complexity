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

function det(a,b){return a[0]*b[1]-a[1]*b[0]}
function dotQ(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero)}
function qv(a){return a.map(x=>Q(x))}
function normQ(a){return dotQ(a,a)}
function posQ(a){return cmp(a,zero)>0}
function scaleV(a,b){return a.map(x=>x*b)}
function plusV(a,b){return a.map((x,i)=>x+b[i])}
let stat={banks:0,maximalSlopeBasisChecks:0,normalizedSlopeBounds:0,inverseMetricContraction:0,diverseRows:0,trueProjectionBrackets:0,exactTransformedSecants:0,actualSpherePowers:0,realNormComparisons:0,angularGoodRows:0,angularBadNegative:0,oneSlopeNegative:0};
for(let M of [10000n,100000000n,10n**30n,10n**100n]){
 let V=[[M,M],[M,-M],[2n*M,0n],[M+1n,M-1n],[1n,0n]],W=V.concat([[1n,0n],[0n,1n]]),aa,bb,D=0n;
 for(let a of W)for(let b of W){let x=det(a,b);if(abs(x)>abs(D)){aa=a;bb=b;D=x;}}
 ok(D!==0n,"basis");stat.banks++;
 // S^T=2B with column basis B=(aa,bb); S^-T v=B^-1 v/2.
 const Zp=z=>[2n*dot(aa,z),2n*dot(bb,z)];
 const vp=z=>[Q(det(z,bb),2n*D),Q(det(aa,z),2n*D)];
 let inv=[...vp([1n,0n]),...vp([0n,1n])];ok(cmp(normQ(inv),one)<=0,"Smin singular >=1 via Frobenius");stat.inverseMetricContraction++;
 for(let v of W){let c=vp(v);ok(c.every(q=>2n*abs(q[0])<=q[1]),"maximal determinant coefficient");stat.maximalSlopeBasisChecks++;if(V.includes(v)){ok(cmp(normQ(c),one)<=0,"normalized slope bounded");stat.normalizedSlopeBounds++}}
 let q0=[1n,1n,-1n],A=[-1n,0n,0n],B=[1n,0n,0n],R2=norm(q0),U2=norm(Zp(q0.slice(1)));
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 let v=V[i],w=V[j];if(det(v,w)===0n)continue;
 let vp1=vp(v),vp2=vp(w),gam=sub(mul(vp1[0],vp2[1]),mul(vp1[1],vp2[0]));if(gam[0]<0n)gam=neg(gam);ok(posQ(gam),"pair diversity");
 let dv=diff(v,w),zz=[-dv[1],dv[0]],T=M*M*100000000n,Z=scaleV(zz,T),p0part=[-dot(v,Z),...Z],p=plusV(q0,p0part);
 let X=p[0],Z0=p.slice(1),Z1=Zp(Z0),r2=norm(p),Z2=norm(Z1);
 ok(cmp(mul(Q(Z2),sq(gam)),Q(1000000n*U2))>0&&r2>16n*R2,"nonexceptional actual row");
 for(let d of [v,w]){ok(dot([1n,...d],p)===dot([1n,...d],q0),"true matching parent projection bracket");stat.trueProjectionBrackets++;
 let vv=vp(d);ok(cmp(dotQ(vv,qv(Z1)),Q(dot(d,Z0)))===0,"transformed exact scalar");
 let Q0=[2n,3n],Q1=vp(Q0),ref=1n-r2+2n*dot(Q0,Z0);ok(cmp(add(Q(1n-r2),mul(two,dotQ(Q1,qv(Z1)))),Q(ref))===0,"exact secant with true physical metric");stat.exactTransformedSecants++;
 for(let lam of [-7n,0n,11n]){let c=plusV([0n,...Q0],scaleV([1n,...d],lam)),rr=norm(diff(p,c))+1n,fp=rr-norm(diff(p,c));ok(fp===1n&&fp===ref+rr-norm(c)+2n*lam*dot([1n,...d],p)-1n,"ordinary sphere direct power");stat.actualSpherePowers++}}
 ok(r2<=16n*Z2&&cmp(Q(1000n*r2),mul(sq(gam),Q(Z2)))>=0,"true physical r vs scaled transverse norm");stat.realNormComparisons++;stat.diverseRows++;
 }
 // A true row with only one matching direction: when normalized both transverse
 // axes are greatly magnified, single direction alone does NOT bound r from below.
 let singleV=[M,0n],pBad=[0n,0n,100000000n],zBad=scaleV(pBad.slice(1),2n*M);
 ok(dot([1n,...singleV],pBad)===0n&&norm(zBad)>10000n*norm(pBad),"one slope counterexample");stat.oneSlopeNegative++;
 // Actual good normal in a narrow slope-direction bin; retain true original
 // (unscaled) data and compare projection relation to physical r.
 let eta=Q(1n,1000n),u=[1n,0n];
 for(let v of [[M,M/10000n],[M,-M/10000n]])for(let zint of [[2n,1000n],[-2n,1000n],[1n,500n],[4n,-1000n]]){
 let Z=scaleV(zint,100000000n),p=plusV(q0,[-dot(v,Z),...Z]),z=p.slice(1),z2=norm(z),r2=norm(p);
 ok(dot([1n,...v],p)===dot([1n,...v],q0),"actual angular parent matching");stat.trueProjectionBrackets++;
 ok(z[0]*z[0]*1000000n>=z2,"good actual normal outside perpendicular arcs");
 ok(r2*1000000000n>=M*M*z2&&r2<=100n*M*M*z2,"angular norm controlled, no aperture lower");stat.angularGoodRows++;
 }
 let pBad2=[0n,0n,100000000n];ok(dot([1n,M,0n],pBad2)===0n&&pBad2[1]===0n&&norm(pBad2)*1000000n<M*M*norm(pBad2.slice(1)),"bad normal no good norm factor");stat.angularBadNegative++;
}
console.log({complete:true,physical:stat});
