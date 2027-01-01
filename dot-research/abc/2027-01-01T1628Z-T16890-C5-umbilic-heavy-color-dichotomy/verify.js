"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const root=process.argv[2]||".",get=n=>JSON.parse(fs.readFileSync(path.join(root,n),"utf8")),hash=x=>crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");
const surfaceControl=function surfaceControl(raw,par){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{s=String(s);if(s.includes("/")){let a=s.split("/");return rat(a[0],a[1])}let [m,e]=s.toLowerCase().split("e");e=Number(e||0);let sign=m[0]==="-"?-1n:1n;if(m[0]==="-"||m[0]==="+")m=m.slice(1);let parts=m.split("."),n=BigInt(parts.join("")||"0")*sign,d=10n**BigInt((parts[1]||"").length);if(e>0)n*=10n**BigInt(e);else d*=10n**BigInt(-e);return rat(n,d)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),two=rat(2),one=rat(1),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 const k1=parse(par.k1),k2=parse(par.k2),Rstar=div(one,k1),eta=parse(par.eta),stretch=parse(par.stretch),d=rat(1,10n**BigInt(par.deltaExp)),d2=sq(d),al=parse(par.cubic1),be=parse(par.cubic2);
 const planar=raw.points.map(p=>[mul(parse(p[0]),stretch),parse(p[1])]),stock=planar.map(([x,y])=>{let X=mul(d,x),Y=mul(d,y),q=div(add(mul(k1,sq(X)),mul(k2,sq(Y))),two),u=add(mul(al,mul(sq(X),X)),mul(be,mul(X,sq(Y))));return[X,Y,add(q,u)]}),ball=[];
 let checks=0,low=null,high=null,margin=null;
 for(let edge of raw.edges){let a=div(parse(edge.a),sq(stretch)),b=parse(edge.b),cx=mul(parse(edge.c[0]),stretch),cy=parse(edge.c[1]),K=parse(edge.K),r=div(a,b),t=div(sub(one,r),sub(k1,mul(r,k2))),A=sub(one,mul(k1,t)),B=sub(one,mul(k2,t)),l=div(A,a),KK=mul(l,K),C0=sub(add(mul(A,sq(cx)),mul(B,sq(cy))),KK),center=[mul(d,mul(A,cx)),mul(d,mul(B,cy)),t],R2=add(sq(t),mul(d2,sub(add(sq(mul(A,cx)),sq(mul(B,cy))),C0)));
  if(cmp(div(B,b),l)!==0||cmp(R2,sq(sub(Rstar,eta)))<=0||cmp(R2,sq(Rstar))>=0)throw Error("radius band or normalization");
  low=low===null||cmp(R2,low)<0?R2:low;high=high===null||cmp(R2,high)>0?R2:high;
  for(let i=0;i<stock.length;i++){let p=stock[i],q=sub(sum(p.map((v,j)=>sq(sub(v,center[j])))),R2);if(!q[0]||((q[0]<0n)!==edge.labels.includes(i)))throw Error("strict "+i);let abs=q[0]<0n?neg(q):q;margin=margin===null||cmp(abs,margin)<0?abs:margin;checks++}
  ball.push({labels:edge.labels,center:center.map(str),radiusSquared:str(R2)});
 }
 return{stock:stock.map(p=>p.map(str)),balls:ball,checks,band:[str(sub(Rstar,eta)),str(Rstar)],minRadiusSquared:str(low),maxRadiusSquared:str(high),minPower:str(margin)};
};
const raw=get("planar90.json"),ps=get("parameters.json");for(let p of ps){let r=surfaceControl(raw,p.parameters),a=p.expected;if(hash(r)!==a.hash||r.checks!==a.checks||JSON.stringify(r.band)!==JSON.stringify(a.band)||r.minRadiusSquared!==a.minRadiusSquared||r.maxRadiusSquared!==a.maxRadiusSquared||r.minPower!==a.minPower)throw Error("control");console.log("PASS",p.parameters,r.band,r.checks,a.hash);}
