"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





const lt=(x,y)=>sub(x,y)[0]<0n,abs=x=>x[0]<0n?neg(x):x;
let counts={assertions:0,normalizedPowerChecks:0,planeLimitChecks:0,constantPlaneContacts:0,linePencilContacts:0,linePencilDerivativeChecks:0,allTripleShiftFamilies:0,disjointShiftChecks:0,greedyShiftBound:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
const evalP=(a,u,v,p)=>add(sub(mul(a,norm(p)),mul(T,dot(u,p))),v);
for(let e of [8,16,64,128]){
 let L=2n**BigInt(e);
 for(let z0 of [F(-1),Z,F(1,3)])for(let p of [[F(1),F(2),z0],[F(1,2),F(-1,3),F(9,4)],[Z,Z,z0]]){
  const a=F(1,L),u=[Z,Z,O],v=mul(T,z0),C=[Z,Z,F(L)],r2=sub(F(L*L),mul(F(2n*L),z0));
  ck(r2[0]>0n,"genuine large sphere");
  const power=sub(norm(minus(p,C)),r2),normalized=evalP(a,u,v,p);
  ck(eq(normalized,div(power,F(L))),"positive projective normalized power");counts.normalizedPowerChecks++;
  let lim=evalP(Z,u,v,p);
  ck(eq(sub(normalized,lim),mul(a,norm(p))),"exact plane limit residual");counts.planeLimitChecks++;
 }
}
const V=t=>{let d=add(O,sq(t));return [div(sub(O,sq(t)),d),div(mul(T,t),d)]};
const vd=t=>{let d=sq(add(O,sq(t)));return [div(mul(F(-4),t),d),div(mul(T,sub(O,sq(t))),d)]};
for(let b of [Z,F(1,16),F(1,4)])for(let c of [Z,F(1,8),F(1,3)]){
 for(let i=0;i<3;i++){
  let y=add(mul(F(i,2),b),c),P=[y,add(sq(y),F(i)),Z],dy=[O,mul(T,y),Z],n=[Z,Z,O];
  ck(eq(dot(n,P),Z)&&eq(dot(n,dy),Z)&&norm(dy)[0]>0n,"constant plane arc tangent");
  counts.constantPlaneContacts++;
 }
 for(let u of [F(-3,2),Z,F(2,3),F(4)]){
  let n=cat(V(u),[Z]),dn=cat(vd(u),[Z]);
  ck(eq(norm(n),O)&&eq(dot(n,dn),Z)&&norm(dn)[0]>0n,"regular plane pencil normals");
  for(let i=0;i<3;i++){
   let y=add(add(mul(b,F(i,2)),c),F(10*i)),P=[Z,Z,y],dy=[Z,Z,O];
   ck(eq(dot(n,P),Z)&&eq(dot(n,dy),Z),"true plane contact");
   counts.linePencilContacts++;
   ck(eq(dot(dn,P),Z),"derivative plane common line");counts.linePencilDerivativeChecks++;
  }
 }
}
// For all triples in each of small grids, verify pattern packing by exact translation.
function comb(a,k){let out=[];function go(t,j){if(t.length===k){out.push(t);return}for(let i=j;i<=a.length-(k-t.length);i++)go(t.concat(a[i]),i+1)}go([],0);return out}
for(let k of [4,7,10])for(let b of [0,2,5])for(const rows of comb(Array.from({length:k},(_,i)=>i),3)){
 const patterns=Array.from({length:120},(_,h)=>new Set(rows.flatMap(i=>[-1,0,1].map(e=>i+":"+(b*i+50+h+e)))));
 let used=new Set,good=0;
 for(let p of patterns)if([...p].every(t=>!used.has(t))){for(let t of p)used.add(t);good++;counts.disjointShiftChecks++}
 ck(good*(9*9+1)>=patterns.length,"greedy shift count");counts.greedyShiftBound++;counts.allTripleShiftFamilies++;
}
process.stdout.write(JSON.stringify(counts)+"\n");