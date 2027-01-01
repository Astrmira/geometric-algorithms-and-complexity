function exteriorInversionControl(raw,pars){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{s=String(s);if(s.includes("/")){let a=s.split("/");return rat(a[0],a[1])}let [m,e]=s.toLowerCase().split("e");e=Number(e||0);let sign=m[0]==="-"?-1n:1n;if(m[0]==="-"||m[0]==="+")m=m.slice(1);let parts=m.split("."),n=BigInt(parts.join("")||"0")*sign,d=10n**BigInt((parts[1]||"").length);if(e>0)n*=10n**BigInt(e);else d*=10n**BigInt(-e);return rat(n,d)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),two=rat(2),four=rat(4),one=rat(1),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;

 const template=[{cx:rat(1,4),cy:rat(1,2),K:rat(2,5),labs:[0,1]},{cx:rat(3,4),cy:rat(1,2),K:rat(2,5),labs:[1,2]},{cx:rat(1,2),cy:rat(-1),K:rat(3,2),labs:[0,2]}],X=[rat(0),rat(1,2),rat(1)],Y=[rat(0),rat(1),rat(0)],d=rat(1,10n**BigInt(pars.deltaExp)),d2=sq(d),sp=parse(pars.sPath),st=parse(pars.sTemplate),eta=parse(pars.eta),tol=parse(pars.e),P=raw.points.map(p=>[parse(p[0]),rat(0)]),edges=raw.edges.filter(e=>e.kind==="path").map(e=>({a:one,b:div(one,sq(sp)),c:[parse(e.c[0]),mul(sp,parse(e.c[1]))],K:parse(e.K),labels:e.labels,kind:"path"}));
 const abs=a=>a[0]<0n?neg(a):a;
 if(new Set(P.map(p=>str(p[0]))).size!==P.length)throw Error("abscissae not distinct");
 for(let s of raw.stage){let lambda=s.lev===0?rat(1,100):one,mu=mul(lambda,st),sy=mul(sp,parse(s.y));for(let k=0;k<s.ids.length;k+=3){let ids=s.ids.slice(k,k+3),base=s.lev===0?X[k/3]:rat(0);for(let h=0;h<3;h++)P[ids[h]][1]=add(sy,mul(mu,Y[h]));for(let e of template)edges.push({kind:"block",a:div(one,sq(lambda)),b:div(one,sq(mu)),c:[add(base,mul(lambda,e.cx)),add(sy,mul(mu,e.cy))],K:e.K,labels:e.labs.map(i=>ids[i])});}}
 for(let [x,y] of P){if(cmp(abs(y),eta)>=0)throw Error("point vertical");}

 const stock=P.map(([x,y])=>[mul(d,x),mul(d,y),div(mul(d2,sub(sq(x),sq(y))),two)]), aPole=rat(1),op=[rat(0),rat(0),aPole],vdot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),vscale=(c,a)=>a.map(x=>mul(c,x)),norm2=a=>vdot(a,a),allI=stock.map(p=>{let v=vsub(p,op);return vadd(op,vscale(div(one,norm2(v)),v));});
 function radicalSign(a,b,r){if(!a[0])return b[0]>0n?1:b[0]<0n?-1:0;if(!b[0])return a[0]>0n?1:-1;let sa=a[0]>0n?1:-1,sb=b[0]>0n?1:-1;if(sa===sb)return sa;let c=cmp(sq(a),mul(sq(b),r));return c===0?0:c>0?sa:sb;}
 const balls=[],radiusCounts={};let checks=0,sourceChecks=0,poleChecks=0,exactRadiusChecks=0;
 for(let e of edges){let {a,b,c:[cx,cy],K}=e,r=div(a,b),l=div(two,add(a,b)),A=mul(l,a),B=mul(l,b),K0=mul(l,K),R=div(sub(one,r),sub(one,mul(rat(3),r))),C0=sub(add(mul(A,sq(cx)),mul(B,sq(cy))),K0),vx=mul(d,mul(A,cx)),vy=mul(d,mul(B,cy)),D=sub(add(sq(mul(A,cx)),sq(mul(B,cy))),C0);
 // G=||c-o||²-s² exactly positive root of alpha G²+2B0G-B0²-4aPole²δ²D=0
 let B0=add(sq(aPole),mul(d2,C0)),alpha=sub(mul(four,mul(sq(aPole),sq(R))),one),C=add(sq(B0),mul(four,mul(sq(aPole),mul(d2,D)))),rad=add(sq(B0),mul(alpha,C));if(R[0]<=0n||alpha[0]<=0n||rad[0]<=0n)throw Error("radical");let G0=neg(div(B0,alpha)),G1=neg(div(one,alpha)),t0=div(sub(B0,G0),mul(two,aPole)),t1=neg(div(G1,mul(two,aPole)));
 let ps=(x,y)=>[x,y],pa=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],pn=x=>[neg(x[0]),neg(x[1])],pd=(x,y)=>pa(x,pn(y)),pm=(x,y)=>[add(mul(x[0],y[0]),mul(mul(x[1],y[1]),rad)),add(mul(x[0],y[1]),mul(x[1],y[0]))],pq=x=>pm(x,x),pp=x=>[x,rat(0)],pScale=(a,x)=>[mul(a,x[0]),mul(a,x[1])],pSign=x=>radicalSign(x[0],x[1],rad);
 let G=ps(G0,G1),t=ps(t0,t1),s2=pa(pq(t),pp(mul(d2,D))),rhs=pScale(sq(R),pq(G));let identity=pd(s2,rhs);if(identity[0][0]||identity[1][0])throw Error("radius identity");exactRadiusChecks++;if(pSign(G)>=0||pSign(t)<=0||pSign(s2)<=0)throw Error("positive source");poleChecks++;
 radiusCounts[str(R)]=(radiusCounts[str(R)]||0)+1;
 let cm=[pp(vx),pp(vy),pd(t,pp(aPole))];
 for(let i=0;i<P.length;i++){
  let [x,y]=P[i],f=sub(add(mul(a,sq(sub(x,cx))),mul(b,sq(sub(y,cy)))),K);if(!f[0]||((f[0]<0n)!==e.labels.includes(i)))throw Error("planar sign");
  let [px,py,pz]=stock[i],source=pd(pa(pp(add(sq(sub(px,vx)),sq(sub(py,vy)))),pq(pd(pp(pz),t))),s2),ss=pSign(source);if(!ss||((ss<0)!==e.labels.includes(i)))throw Error("source sign");sourceChecks++;
  if(i===e.labels[0]||i===P.findIndex((_,j)=>!e.labels.includes(j))){let V=vsub(allI[i],op),VV=V.map((z,j)=>pd(pScale(z,G),cm[j])),inv=pd(VV.map(pq).reduce(pa,pp(rat(0))),rhs),is=pSign(inv);if(!is||is!==-ss)throw Error("inverted exterior sign");checks++;
  // Strong check: denominator-cleared inversion identity is G/(||p-o||²) times source power.
  let inversionId=pd(inv,pm(pScale(div(one,norm2(vsub(stock[i],op))),G),source));if(inversionId[0][0]||inversionId[1][0])throw Error("inversion identity");}
 }
 balls.push({labels:e.labels,R:str(R),sourceCenterXY:[str(vx),str(vy)],sourceCenterZ:[str(t0),str(t1)],polePower:[str(G0),str(G1)],radicand:str(rad)});
 }
 return{n:P.length,checks,sourceChecks,poleChecks,exactRadiusChecks,radiusCounts,stock:allI.map(p=>p.map(str)),balls,pars};
}
const fs=require('fs'),crypto=require('crypto');const r=exteriorInversionControl(JSON.parse(fs.readFileSync('input.json')),JSON.parse(fs.readFileSync('parameters.json'))),e=JSON.parse(fs.readFileSync('result.json'));const b=JSON.stringify({stock:r.stock,balls:r.balls});const h=crypto.createHash('sha256').update(b).digest('hex');if(h!==e.stockAndBallsSHA256.sha256||b.length!==e.stockAndBallsSHA256.bytes||r.n!==e.n||r.checks!==e.directExteriorChecks||r.sourceChecks!==e.sourceChecks||r.poleChecks!==e.negativePoleChecks||r.exactRadiusChecks!==e.exactRadiusChecks||JSON.stringify(r.radiusCounts)!==JSON.stringify(e.radiusCounts))throw Error(JSON.stringify({h,len:b.length,n:r.n,checks:r.checks}));console.log('PASS',r.n,r.sourceChecks,r.checks,r.poleChecks,h);
