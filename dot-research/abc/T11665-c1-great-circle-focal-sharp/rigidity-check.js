"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





const abs=a=>a[0]<0n?neg(a):a,lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
let assertions=0,powers=0,identities=0,strict=0,obstructions=0;const ck=p=>{assertions++;if(!p)throw Error("failed")};
const V=t=>{const d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(T,t),d)]};
let seed=931;const rn=()=>{seed=(1664525*seed+1013904223)>>>0;return F((seed%9)-4,3)};
const kappas=[[Z,Z],[F(1,5),F(1,7)],[F(-1,4),F(1,6)]];
for(const k of kappas)for(let j=0;j<400;j++){
 const S=rn(),X=rn(),theta=abs(rn()),v=V(rn()),w=V(rn());
 const h=sub(O,dot(k,v)),g=div(O,h),sn=mul(h,S),omega=scale(plus(scale(k,sq(X)),scale(minus(w,k),sq(theta))),F(1,2));
 const model=sub(add(sub(mul(g,sq(sn)),mul(T,mul(X,sn))),sq(X)),mul(T,dot(omega,v)));
 const tube=sub(mul(h,sq(sub(S,X))),mul(sq(theta),dot(minus(w,k),v)));
 ck(eq(model,tube));identities++;
 for(let q of [F(1,64),F(1,4096)]){
   const x=mul(q,sn),r=add(O,mul(F(1,2),mul(sub(g,O),sq(x))));
   const C=[x,...scale(v,r)],p=[mul(q,X),...scale(omega,sq(q))];
   const actual=div(sub(norm(minus(C,p)),O),sq(q));
   ck(lt(abs(sub(actual,tube)),add(mul(F(30),sq(q)),F(1,10n**40n))));powers++;
   if(tube[0]&&lt(abs(sub(actual,tube)),abs(tube))){ck((actual[0]<0n)===(tube[0]<0n));strict++}
 }
}
for(const G of [F(1,2),F(2),F(3,2)]){
 const W=sub(O,div(O,G));
 // If k dot V(t)=W constant, opposite angles force k=0 and W=0.
 for(const v of [[O,Z],[Z,O]]){ck(!eq(W,neg(W)));obstructions++}
}
process.stdout.write(JSON.stringify({assertions,powers,identities,strict,obstructions})+"\n");