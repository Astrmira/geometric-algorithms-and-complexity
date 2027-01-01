"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





const abs=a=>a[0]<0n?neg(a):a,lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
let assertions=0,comparisons=0,strict=0,zero=0;const ck=p=>{assertions++;if(!p)throw Error("failed")};
const a0=F(3,5),r0=F(4,5),lambda=F(1,8),g=mul(mul(T,lambda),pow(r0,3)),a=div(a0,mul(T,r0));
const en=[a0,r0,Z],es=[r0,neg(a0),Z],et=[Z,Z,O];
const V=t=>{const d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(T,t),d)]};
let seed=5131;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return F((seed%9)-4,2)};
for(let A of [1,2,3,4])for(let D of [32n,256n,4096n]){
 const eps=F(1n,D),q=pow(eps,4),beta=Math.max(4,8-2*A),gamma=8-A;
 for(let it=0;it<150;it++){
 const S=rand(),Tt=rand(),X=rand(),Y=rand(),Zz=rand();
 const [v,w]=V(div(mul(q,S),T)),x=add(mul(a0,v),mul(r0,w)),rr=add(sub(mul(r0,v),mul(a0,w)),mul(lambda,sq(sub(x,a0))));
 const [co,si]=V(div(mul(pow(eps,A),Tt),mul(T,r0)));
 const C=[x,mul(rr,co),mul(rr,si)],p=plus(plus(scale(es,mul(pow(eps,beta),X)),scale(et,mul(pow(eps,gamma),Y))),scale(en,mul(pow(q,2),Zz)));
 const sphereR=sub(rr,mul(lambda,sq(sub(x,a0))));ck(eq(add(sq(x),sq(sphereR)),O));ck(eq(add(sq(co),sq(si)),O));
 const actual=div(sub(norm(minus(C,p)),O),sq(q));
 let lead=sub(mul(g,sq(S)),mul(T,mul(Y,Tt)));lead=sub(lead,mul(T,Zz));
 if(beta===4){lead=sub(lead,mul(T,mul(X,S)));lead=add(lead,sq(X))}
 if(beta+2*A===8)lead=sub(lead,mul(T,mul(a,mul(X,sq(Tt)))));
 if(gamma===4)lead=add(lead,sq(Y));
 const err=abs(sub(actual,lead));ck(lt(err,mul(F(150),eps)));comparisons++;
 if(lead[0]!==0n&&D===4096n){ck((lead[0]<0n)===(actual[0]<0n));strict++}else if(!lead[0])zero++;
 }
}
process.stdout.write(JSON.stringify({assertions,comparisons,strict,zero})+"\n");
