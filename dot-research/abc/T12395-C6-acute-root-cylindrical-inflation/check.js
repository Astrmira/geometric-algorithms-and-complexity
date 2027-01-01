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

let C=[[rat(0),rat(0)],[rat(4),rat(0)],[rat(0),rat(4)]],xy=[[rat(2),rat(0)],[rat(0),rat(2)],[rat(3),rat(3)],[rat(0),rat(0)],[R(1n,2n),rat(0)],[rat(4),rat(0)],[rat(4),R(1n,2n)],[rat(0),rat(4)],[R(1n,2n),rat(4)]],E=[[0,1,3,4],[0,2,5,6],[1,2,7,8]],z=xy.map(p=>neg(C.map(c=>norm(minus(p,c))).reduce(min))),P=[],F=[];
let stats={baseSupport:0,derivativeChecks:0,supportTriangles:0,cylinderPowers:0,actualSpherePowers:0,finalSpherePowers:0,angleChecks:0,banks:[]};
for(let e=0;e<E.length;e++){
 for(let i=0;i<xy.length;i++){A(sign(add(norm(minus(xy[i],C[e])),z[i]))===(E[e].includes(i)?0:1),"base strict cylinder");stats.baseSupport++;}
 let Q=E[e].map(i=>xy[i].concat([z[i]])),D=Q.slice(1).map(q=>minus(q,Q[0]));A(sign(dot(D[0],cross(D[1],D[2])))!==0,"base independent tetra");
}
let delta=R(1n,10000n),tiny=R(1n,10000n),S=[rat(100),rat(0)],offs=[[rat(0),rat(0)],[tiny,rat(0)],[tiny,mul(tiny,R(1n,100n))]];
for(let i=0;i<xy.length;i++){
 let p=xy[i],h=add(neg(norm(p)),mul(delta,z[i])),slope=plus(scale(p,rat(-2)),scale(S,delta)),b=sub(h,dot(slope,p));
 F.push({ids:[3*i,3*i+1,3*i+2],slope,b});
 for(let [j,v] of offs.entries()){let x=plus(p,v),hh=add(h,dot(slope,v));P.push(x.concat([hh]));if(j){for(let e=0;e<E.length;e++)if(E[e].includes(i)){let g=plus(minus(scale(p,rat(2)),scale(C[e],rat(2))),S);A(sign(dot(g,v))>0,"selected common derivative cone");stats.derivativeChecks++;}}}
}
for(let plane of F)for(let i=0;i<P.length;i++){let pow=sub(add(dot(plane.slope,P[i].slice(0,2)),plane.b),P[i][2]);A(sign(pow)===(plane.ids.includes(i)?0:1),"all root upper planes strict");stats.supportTriangles++;}
let T=E.map(e=>e.map(i=>3*i));for(let e=0;e<E.length;e++)for(let i=0;i<P.length;i++){
 let p=P[i],x=p.slice(0,2),h=p[2],z0=div(add(h,norm(x)),delta),pow=add(norm(minus(x,C[e])),z0);A(sign(pow)===(T[e].includes(i)?0:1),"transformed strict support all contacts");stats.cylinderPowers++;
}
for(let ee of [5,6,7]){
 let eta=R(1n,10n**BigInt(ee)),Q=P.map(([x,y,h])=>[x,y,mul(eta,h)]),S0=[];
 for(let e of T){let [a,b,c,d]=gaussian(e.map(i=>P[i].concat([rat(1)])),e.map(i=>norm(Q[i]))),center=[div(a,rat(2)),div(b,rat(2)),div(c,mul(rat(2),eta))],s={C:center,r2:add(norm(center),d),ids:e};A(sign(s.r2)>0,"positive sphere radius");for(let i=0;i<Q.length;i++){A(sign(power(Q[i],s))===(e.includes(i)?0:1),"actual small eta strict");stats.actualSpherePowers++;}S0.push(s);}
 let O=V(0,0,-1),sh=0;while(S0.some(s=>sign(power(O,s))!==1)||F.some(f=>sign(add(mul(eta,f.b),neg(O[2])))!==1)){O=scale(O,rat(2));sh++;}
 let Y=[V(0,0,0),...Q.map(q=>{let X=minus(q,O);return scale(X,div(rat(1),norm(X)));})],S=[],maxTan=rat(0);
 for(let f of F){let normal=[neg(mul(eta,f.slope[0])),neg(mul(eta,f.slope[1])),rat(1)],b=sub(mul(eta,f.b),dot(normal,O));A(sign(b)>0,"origin inward");let center=scale(normal,div(rat(1),mul(rat(2),b))),tan=div(norm(center.slice(0,2)),mul(center[2],center[2])),expect=mul(mul(eta,eta),norm(f.slope));A(sign(sub(tan,expect))===0,"exact root angular shrink");if(sign(sub(tan,maxTan))>0)maxTan=tan;stats.angleChecks++;S.push({C:center,r2:norm(center),ids:[0,...f.ids.map(i=>i+1)]});}
 for(let s of S0){let A0=power(O,s),center=scale(minus(s.C,O),div(rat(1),A0));S.push({C:center,r2:div(s.r2,mul(A0,A0)),ids:s.ids.map(i=>i+1)});}
 for(let s of S){let e=s.ids,D=e.slice(1).map(i=>minus(Y[i],Y[e[0]]));A(sign(dot(D[0],cross(D[1],D[2])))!==0,"actual final volume");for(let i=0;i<Y.length;i++){A(sign(power(Y[i],s))===(e.includes(i)?0:1),"strict final sphere");stats.finalSpherePowers++;}}
 stats.banks.push({eta:eta.map(String),sites:Y.length,edges:S.length,maxRootTanSq:maxTan.map(String),originDoublings:sh});
}
console.log(JSON.stringify(stats,null,2));
