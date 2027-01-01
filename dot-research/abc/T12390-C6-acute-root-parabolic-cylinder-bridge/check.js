"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

const sign=a=>a[0]>0n?1:a[0]<0n?-1:0,power=(p,S)=>sub(norm(minus(p,S.C)),S.r2);
function gaussian(M,y){let a=M.map((r,i)=>r.concat([y[i]])),n=M.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!a[j][i][0])j++;A(j<n,"affine contact invertible");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(v=>div(v,p));for(let j=0;j<n;j++)if(j!==i){let c=a[j][i];a[j]=a[j].map((v,k)=>sub(v,mul(c,a[i][k])));}}return a.map(r=>r[n]);}
let B=[[0,0],[2,0],[0,2],[3,2]],eps=R(1n,100n),P=[],rootPlanes=[],stats={cylinderSigns:0,rootSupports:0,actualSphereSigns:0,invertedSigns:0,slabChecks:0,acuteBounds:0,banks:[]};
for(let [a,b] of B){let ids=[],base=[rat(a),rat(b)],s=dot(base,base);for(let delta of [[rat(0),rat(0)],[eps,rat(0)],[rat(0),eps]]){let v=plus(base,delta),h=sub(s,mul(rat(2),dot(base,v)));ids.push(P.length);P.push(v.concat([h]));}
 rootPlanes.push({ids,base,s});}
let T=[0,3,6,9];
for(let i=0;i<P.length;i++){let [x,y,h]=P[i],v=add(add(mul(x,x),mul(y,y)),h);A(sign(v)===(T.includes(i)?0:1),"strict cylinder support");stats.cylinderSigns++;}
for(let f of rootPlanes)for(let i=0;i<P.length;i++){let p=P[i],val=sub(sub(f.s,mul(rat(2),dot(f.base,p.slice(0,2)))),p[2]);A(sign(val)===(f.ids.includes(i)?0:1),"root upper triangle strict");stats.rootSupports++;}
{
 let eta=R(1n,10n),Q=P.map(([x,y,h])=>[x,y,mul(eta,h)]),[a,b,c,d]=gaussian(T.map(i=>P[i].concat([rat(1)])),T.map(i=>norm(Q[i]))),C=[div(a,rat(2)),div(b,rat(2)),div(c,mul(rat(2),eta))],S={C,r2:add(norm(C),d)};let bad=Q.map((p,i)=>({i,pow:power(p,S)})).filter(z=>!T.includes(z.i)&&sign(z.pow)<=0);A(bad.length>0,"oversize eta negative control");stats.oversizeEta={eta:["1","10"],bad:bad.map(z=>({i:z.i,power:z.pow.map(String)}))};
}
for(let ee of [3,4,5,6]){
 let eta=R(1n,10n**BigInt(ee)),Q=P.map(([x,y,h])=>[x,y,mul(eta,h)]),rows=T.map(i=>P[i].concat([rat(1)])),rhs=T.map(i=>norm(Q[i])),[a,b,c,d]=gaussian(rows,rhs),center=[div(a,rat(2)),div(b,rat(2)),div(c,mul(rat(2),eta))],S0={C:center,r2:add(norm(center),d),ids:T};
 A(sign(S0.r2)>0,"actual positive radius");
 for(let i=0;i<Q.length;i++){A(sign(power(Q[i],S0))===(T.includes(i)?0:1),"actual scaled strict sphere");stats.actualSphereSigns++;}
 let D2=rat(0);for(let p of Q)for(let q of Q){let z=norm(minus(p,q));if(sign(sub(z,D2))>0)D2=z;}
 let O=V(0,0,-1),sh=0;while(sign(power(O,S0))!==1){O=scale(O,rat(2));sh++;}
 let Y=[V(0,0,0),...Q.map(q=>{let z=minus(q,O);return scale(z,div(rat(1),norm(z)));})],S=[];
 for(let f of rootPlanes){let normal=[mul(rat(2),mul(eta,f.base[0])),mul(rat(2),mul(eta,f.base[1])),rat(1)],offset=mul(eta,f.s),b=sub(offset,dot(normal,O));A(sign(b)>0,"origin strictly inward");let C0=scale(normal,div(rat(1),mul(rat(2),b)));S.push({C:C0,r2:norm(C0),ids:[0,...f.ids.map(i=>i+1)]});
  A(sign(sub(mul(rat(52),mul(eta,eta)),div(add(mul(C0[0],C0[0]),mul(C0[1],C0[1])),mul(C0[2],C0[2]))))>=0,"acute tangent bound");stats.acuteBounds++;
  for(let i of f.ids){let z=Q[i][2];A(sign(sub(mul(D2,add(mul(normal[0],normal[0]),mul(normal[1],normal[1]))),mul(z,z)))>=0,"top slab rational bound");stats.slabChecks++;}
 }
 let A0=power(O,S0),C1=scale(minus(S0.C,O),div(rat(1),A0));S.push({C:C1,r2:div(S0.r2,mul(A0,A0)),ids:T.map(i=>i+1)});
 for(let s of S){let e=s.ids,D=e.slice(1).map(i=>minus(Y[i],Y[e[0]]));A(sign(dot(D[0],cross(D[1],D[2])))!==0,"inverted tetra nondegenerate");
  for(let i=0;i<Y.length;i++){A(sign(power(Y[i],s))===(s.ids.includes(i)?0:1),"all actual inverted sphere signs");stats.invertedSigns++;}
 }
 stats.banks.push({eta:eta.map(String),sites:Y.length,tetra:S.length,originDoublings:sh,maxTanSq:mul(rat(52),mul(eta,eta)).map(String)});
}
console.log(JSON.stringify(stats,null,2));
