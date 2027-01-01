"use strict";
const fs=require("fs"),path=require("path");
const lift=function liftControl(stock,balls){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},r=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{let [a,b=1]=String(s).split("/");return r(a,b)},add=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),sq=a=>mul(a,a),sum=a=>a.reduce(add,r(0)),two=r(2),four=r(4),one=r(1);
 let P=stock.map(p=>p.map(parse)),count=0;
 for(let b of balls){let c=b.center.map(parse),R2=parse(b.radiusSquared),R2s=mul(R2,r(1,4)),z=sub(one,R2s);if(R2[0]<=0n||z[0]<=0n)throw Error("scale");let c0=sub(sum(c.map(sq)),R2);for(let i=0;i<P.length;i++){
   let p=P[i],ps=p.map(x=>mul(x,r(1,2))),cs=c.map(x=>mul(x,r(1,2))),power=sub(sum(p.map((v,j)=>sq(sub(v,c[j])))),R2),unit=sub(add(sum(ps.map((v,j)=>sq(sub(v,cs[j])))),z),one),half=add(sub(sum(p.map(sq)),mul(two,sum(p.map((v,j)=>mul(v,c[j]))))),c0);
   if(sub(mul(power,r(1,4)),unit)[0]!==0n||sub(power,half)[0]!==0n||!power[0]||((power[0]<0n)!==b.labels.includes(i)))throw Error("lift sign");count++;
 }}
 return{points:P.length,queries:balls.length,unitPrimalDualChecks:count,halfspacePrimalDualChecks:count,scale:"1/2"};
};
const source=process.argv[2],get=n=>JSON.parse(fs.readFileSync(path.join(source,n),"utf8"));if(!source)throw Error("pass main theorem T16875 packet dir");const P=get("main90-physical-points-0.json"),B=[0,1,2].flatMap(j=>get("main90-physical-balls-"+j+".json")),r=lift(P,B),expected={"points":90,"queries":171,"unitPrimalDualChecks":15390,"halfspacePrimalDualChecks":15390,"scale":"1/2"};if(JSON.stringify(r)!==JSON.stringify(expected))throw Error("counts");console.log("PASS",r);
