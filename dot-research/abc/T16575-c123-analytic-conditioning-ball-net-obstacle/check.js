// Exact Chebyshev torsion-window family; exact Sturm counts and coefficient norms.
"use strict";
let assertions=0,banks=0,roots=0,configurations=0,samples=0,actualTraces=0,missedHeavyChecks=0,rejected=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c;}return a;}
function R(a,b=1n){if(!b)throw Error("zero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
function trim(a){while(a.length&&a[a.length-1][0]===0n)a.pop();return a;}
function rem(a,b){a=a.map(x=>x.slice());while(a.length>=b.length&&a.length){let off=a.length-b.length,q=div(a[a.length-1],b[b.length-1]);for(let j=0;j<b.length;j++)a[j+off]=sub(a[j+off],mul(q,b[j]));trim(a);}return a;}
function toInt(a){let l=1n;for(let x of a)l=l/gcd(l,x[1])*x[1];return a.map(x=>x[0]*(l/x[1]));}
function sturm(c){let a=trim(c.map(x=>R(x))),b=trim(a.slice(1).map((x,i)=>mul(x,R(BigInt(i+1)))));if(!a.length)throw Error("degenerate");let S=[a];if(!b.length)return S.map(toInt);S.push(b);for(;;){let r=rem(a,b).map(neg);if(!r.length){if(b.length>1)throw Error("degenerate");break;}S.push(r);a=b;b=r;}return S.map(toInt);}
function evalI(c,x,d){let z=c[c.length-1],q=d;for(let i=c.length-2;i>=0;i--){z=z*x+c[i]*q;q*=d;}return z;}
function variation(S,x,d){let v=0,z=0;for(let p of S){let u=evalI(p,x,d),w=u>0n?1:u<0n?-1:0;if(w){if(z&&z!==w)v++;z=w;}}return v;}

let degrees=0,wronskianRoots=0,jetChecks=0,physicalChecks=0;
function addP(a,b){let n=Math.max(a.length,b.length),c=[];for(let i=0;i<n;i++)c.push((a[i]||0n)+(b[i]||0n));return c;}
function negP(a){return a.map(x=>-x);}
function der(a,k){let r=a.slice();while(k--){r=r.slice(1).map((x,i)=>x*BigInt(i+1));if(!r.length)r=[0n];}return r;}
function absSum(a,r){let z=0n,p=1n;for(let x of a){z+=(x<0n?-x:x)*p;p*=r;}return z;}
function val(a,x,d){return R(evalI(a,x,d),d**BigInt(a.length-1));}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
let T0=[1n],T1=[0n,1n];
for(let d=2;d<=32;d++){
 let Td=addP([0n,...T1.map(x=>2n*x)],negP(T0));T0=T1;T1=Td;
 if(d<4)continue;
 degrees++;let D=BigInt(d),P3=der(Td,3),S=sturm(P3);
 const x1=evalI(P3,1n,1n),x0=evalI(P3,-1n,1n);
 ok(x1*15n===D*D*(D*D-1n)*(D*D-4n));ok(x0!==0n);
 let count=variation(S,-1n,1n)-variation(S,1n,1n);
 ok(count===d-3);wronskianRoots+=count;
 ok(absSum(Td,4n)<=9n**D);ok(absSum(Td,1n)<=3n**D);
 ok(absSum(P3,1n)<=D**3n*3n**D);ok(x1>0n);
 const den=16n**D;
 for(let x=-4n;x<=4n;x++){
  let t=R(x,4n),c=[t,mul(t,t),div(val(Td,x,4n),R(den))];
  let c1=[R(1n),mul(R(2n),t),div(val(der(Td,1),x,4n),R(den))];
  let c2=[R(0n),R(2n),div(val(der(Td,2),x,4n),R(den))],c3=[R(0n),R(0n),div(val(P3,x,4n),R(den))];
  // Exact triangular jet determinant.
  let W=mul(mul(c1[0],c2[1]),c3[2]);ok(eq(W,div(mul(R(2n),val(P3,x,4n)),R(den))));jetChecks++;
  for(const p of [[1n,2n,3n],[-1n,0n,2n],[0n,1n,-1n]]){
   let f=R(0n),dn=R(0n),cn=R(0n);
   for(let i=0;i<3;i++){
    let pi=R(p[i],3n),q=sub(pi,c[i]);dn=add(dn,mul(q,q));cn=add(cn,mul(c[i],c[i]));
    f=add(f,sub(mul(pi,pi),mul(R(2n),mul(pi,c[i]))));
   }
   ok(eq(dn,add(f,cn)));physicalChecks++;
  }
 }
}
console.log(JSON.stringify({assertions,degrees,wronskianRoots,jetChecks,physicalChecks,maxDegree:32}));
