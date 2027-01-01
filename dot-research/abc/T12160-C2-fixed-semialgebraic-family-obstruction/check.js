"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let counts={assertions:0,ramifiedPoleRootChecks:0,constantLeadingSigns:0,chosenBranchChecks:0,compactArcChecks:0,truePowerCrossChecks:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
const gt=(a,b)=>sub(a,b)[0]>0n,lt=(a,b)=>gt(b,a);
for(let m=2;m<=7;m++)for(let e=0;e<=7;e++)for(let tden of [3,17,101])for(let u of [F(1,4),F(2,3),O,F(5,4)]){
 // equation t^e z^m-u^m=0, t=s^m; z=s^-e u, ramified pole removal
 const eps=F(1,tden),t=pow(eps,m),z=div(u,pow(eps,e)),W=mul(pow(eps,e),z);
 ck(eq(mul(pow(t,e),pow(z,m)),pow(u,m))&&eq(W,u),"actual algebraic pole removed by ramification");counts.ramifiedPoleRootChecks++;
 // two real branches z=±u/s^e when m even; choose positive by a semialgebraic sign test
 if(m%2===0){ck(gt(z,Z)&&lt(neg(z),Z),"ordered positive branch");counts.chosenBranchChecks++}
}
for(let u of [F(1,3),F(1,2),F(2,3),O])for(let n=8;n<60;n++){
 const t=F(1,2n**BigInt(n)),p0=sub(sq(u),F(1,16)),p1=add(p0,mul(t,sub(F(3),u))),p2=mul(pow(t,3),sub(u,F(1,8))),p3=mul(pow(t,5),add(sub(F(1,16),sq(u)),mul(t,F(2))));
 ck(gt(p0,Z)&&gt(p1,Z)&&gt(p2,Z)&&lt(p3,Z),"generic lowest-t leading signs");counts.constantLeadingSigns+=3;
}
// Explicit semialgebraic compactification/curve with unbounded original parameter a.
for(let n=2;n<60;n++){
 let t=F(1,n),a=div(O,t),u=div(a,add(O,a)),delta=sq(t);
 ck(lt(u,O)&&gt(delta,Z)&&eq(div(u,sub(O,u)),a)&&eq(mul(delta,sq(a)),O),"compact path preserving predicate example");counts.compactArcChecks++;
 // true ball powers times common positive pole denominator: exact labels
 let A=[add(t,O),F(1,3),mul(t,t)],D=sq(t),P=A.map(v=>div(v,D)),C=[F(1,2),F(2),F(-3)],r2=add(O,sq(t));
 let truePower=sub(norm(minus(P,C)),r2),poly=add(sub(norm(A),mul(T,mul(D,dot(C,A)))),mul(sub(norm(C),r2),sq(D)));
 ck(eq(mul(sq(D),truePower),poly),"exact genuine sphere power through pole denominator");counts.truePowerCrossChecks++;
}
process.stdout.write(JSON.stringify(counts)+"\n");