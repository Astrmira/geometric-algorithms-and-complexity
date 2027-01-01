"use strict";
const fs=require("fs"),crypto=require("crypto");
const exact=function discreteControl(raw,deltaExp=40,M=50){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{s=String(s);if(s.includes("/")){let a=s.split("/");return rat(a[0],a[1])}let [m,e]=s.toLowerCase().split("e");e=Number(e||0);let sign=m[0]==="-"?-1n:1n;if(m[0]==="-"||m[0]==="+")m=m.slice(1);let parts=m.split("."),n=BigInt(parts.join("")||"0")*sign,d=10n**BigInt((parts[1]||"").length);if(e>0)n*=10n**BigInt(e);else d*=10n**BigInt(-e);return rat(n,d)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),two=rat(2),four=rat(4),one=rat(1),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 const template=[{cx:rat(1,4),cy:rat(1,2),K:rat(2,5),labs:[0,1]},{cx:rat(3,4),cy:rat(1,2),K:rat(2,5),labs:[1,2]},{cx:rat(1,2),cy:rat(-1),K:rat(3,2),labs:[0,2]}],X=[rat(0),rat(1,2),rat(1)],Y=[rat(0),rat(1),rat(0)],d=rat(1,10n**BigInt(deltaExp)),d2=sq(d),stretch=rat(2),P=raw.points.map(p=>p.map(parse)),edges=raw.edges.filter(e=>e.kind==="path").map(e=>({a:rat(1,4),b:one,c:[mul(stretch,parse(e.c[0])),parse(e.c[1])],K:parse(e.K),labels:e.labels,kind:"path"}));
 for(let j=0;j<raw.stage.length;j++){let s=raw.stage[j],lambda=s.lev===0?rat(1,100):one,mu=div(lambda,rat(1n<<BigInt(M)));
  for(let k=0;k<s.ids.length;k+=3){let ids=s.ids.slice(k,k+3),base=s.lev===0?X[k/3]:rat(0);
   for(let h=0;h<3;h++)P[ids[h]][1]=add(parse(s.y),mul(mu,Y[h]));
   for(let e of template)edges.push({kind:"block",a:div(one,sq(mul(stretch,lambda))),b:div(one,sq(mu)),c:[mul(stretch,add(base,mul(lambda,e.cx))),add(parse(s.y),mul(mu,e.cy))],K:e.K,labels:e.labs.map(i=>ids[i])})
  }
 }
 P.forEach(p=>p[0]=mul(stretch,p[0]));
 const stock=P.map(([x,y])=>[mul(d,x),mul(d,y),div(mul(d2,sub(sq(x),sq(y))),two)]);
 function radicalSign(a,b,r){if(!a[0])return b[0]>0n?1:b[0]<0n?-1:0;if(!b[0])return a[0]>0n?1:-1;let sa=a[0]>0n?1:-1,sb=b[0]>0n?1:-1;if(sa===sb)return sa;let c=cmp(sq(a),mul(sq(b),r));return c===0?0:c>0?sa:sb;}
 const balls=[],radiusCounts={};let checks=0;
 for(let e of edges){let {a,b,c:[cx,cy],K}=e,l=div(two,add(a,b)),A=mul(l,a),B=mul(l,b),K0=mul(l,K),R=div(sub(B,A),two),C0=sub(add(mul(A,sq(cx)),mul(B,sq(cy))),K0),vx=mul(d,mul(A,cx)),vy=mul(d,mul(B,cy)),D=sub(add(sq(mul(A,cx)),sq(mul(B,cy))),C0),z2=sub(sq(R),mul(d2,D));if(R[0]<=0n||z2[0]<=0n)throw Error("radius");
  let j=e.kind==="path"?1:M+1,r0=rat((1n<<BigInt(2*j))-1n,(1n<<BigInt(2*j))+1n);if(cmp(R,r0)!==0)throw Error("radius not prescribed");radiusCounts[str(R)]=(radiusCounts[str(R)]||0)+1;
  for(let i=0;i<P.length;i++){let [x,y]=P[i],f=sub(add(mul(a,sq(sub(x,cx))),mul(b,sq(sub(y,cy)))),K);if(!f[0]||((f[0]<0n)!==e.labels.includes(i)))throw Error("planar sign "+e.kind+" "+i);
   let [px,py,pz]=stock[i],Q=add(add(sq(sub(px,vx)),sq(sub(py,vy))),add(sq(pz),sub(z2,sq(R)))),S=neg(mul(two,pz)),s=radicalSign(Q,S,z2);if(!s||((s<0)!==e.labels.includes(i)))throw Error("radical sign "+e.kind+" "+i);checks++;
  }
  balls.push({labels:e.labels,centerXY:[str(vx),str(vy)],positiveCenterZSquared:str(z2),radius:str(R),radiusSquared:str(sq(R))});
 }
 return{n:P.length,checks,radiusCounts,stock:stock.map(p=>p.map(str)),balls,deltaExp,M};
};
const r=exact(JSON.parse(fs.readFileSync(process.argv[2]||"input90.json","utf8")),40,50);const h=crypto.createHash("sha256").update(JSON.stringify(r)).digest("hex");if(h!=="5f64536970e3ce7a7c49baa9fd388ad4b7533b5943fe0ad274c9f7795a74499f"||r.checks!==15390||r.n!==90)throw Error("result");console.log("PASS",r.n,r.checks,r.radiusCounts,h);
