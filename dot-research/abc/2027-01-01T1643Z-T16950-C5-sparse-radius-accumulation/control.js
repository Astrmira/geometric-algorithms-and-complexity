function sparseControl(raw,pars){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{s=String(s);if(s.includes("/")){let a=s.split("/");return rat(a[0],a[1])}let [m,e]=s.toLowerCase().split("e");e=Number(e||0);let sign=m[0]==="-"?-1n:1n;if(m[0]==="-"||m[0]==="+")m=m.slice(1);let parts=m.split("."),n=BigInt(parts.join("")||"0")*sign,d=10n**BigInt((parts[1]||"").length);if(e>0)n*=10n**BigInt(e);else d*=10n**BigInt(-e);return rat(n,d)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),two=rat(2),four=rat(4),one=rat(1),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;

 const template=[{cx:rat(1,4),cy:rat(1,2),K:rat(2,5),labs:[0,1]},{cx:rat(3,4),cy:rat(1,2),K:rat(2,5),labs:[1,2]},{cx:rat(1,2),cy:rat(-1),K:rat(3,2),labs:[0,2]}],X=[rat(0),rat(1,2),rat(1)],Y=[rat(0),rat(1),rat(0)],d=rat(1,10n**BigInt(pars.deltaExp)),d2=sq(d),sp=parse(pars.sPath),st=parse(pars.sTemplate),eta=parse(pars.eta),tol=parse(pars.e),P=raw.points.map(p=>[parse(p[0]),rat(0)]),edges=raw.edges.filter(e=>e.kind==="path").map(e=>({a:one,b:div(one,sq(sp)),c:[parse(e.c[0]),mul(sp,parse(e.c[1]))],K:parse(e.K),labels:e.labels,kind:"path"}));
 const abs=a=>a[0]<0n?neg(a):a;
 if(new Set(P.map(p=>str(p[0]))).size!==P.length)throw Error("abscissae not distinct");
 for(let s of raw.stage){let lambda=s.lev===0?rat(1,100):one,mu=mul(lambda,st),sy=mul(sp,parse(s.y));for(let k=0;k<s.ids.length;k+=3){let ids=s.ids.slice(k,k+3),base=s.lev===0?X[k/3]:rat(0);for(let h=0;h<3;h++)P[ids[h]][1]=add(sy,mul(mu,Y[h]));for(let e of template)edges.push({kind:"block",a:div(one,sq(lambda)),b:div(one,sq(mu)),c:[add(base,mul(lambda,e.cx)),add(sy,mul(mu,e.cy))],K:e.K,labels:e.labs.map(i=>ids[i])});}}
 for(let [x,y] of P){if(cmp(abs(y),eta)>=0)throw Error("point vertical");}
 const stock=P.map(([x,y])=>[mul(d,x),mul(d,y),div(mul(d2,sub(sq(x),sq(y))),two)]);
 function radicalSign(a,b,r){if(!a[0])return b[0]>0n?1:b[0]<0n?-1:0;if(!b[0])return a[0]>0n?1:-1;let sa=a[0]>0n?1:-1,sb=b[0]>0n?1:-1;if(sa===sb)return sa;let c=cmp(sq(a),mul(sq(b),r));return c===0?0:c>0?sa:sb;}
 const balls=[],radiusCounts={},ratioCounts={};let checks=0,robustChecks=0,projectionChecks=0;
 for(let e of edges){let {a,b,c:[cx,cy],K}=e;
 const gap=sub(eta,abs(cy));if(gap[0]<=0n||cmp(mul(b,sq(gap)),K)<=0)throw Error("ellipse vertical projection");projectionChecks++;
 const r=div(a,b),rx=e.kind==="path"?sq(sp):sq(st);if(cmp(r,rx))throw Error("ratio");ratioCounts[str(r)]=(ratioCounts[str(r)]||0)+1;
 const xgap=sub(rat(4),abs(cx));if(xgap[0]<=0n||cmp(mul(a,sq(xgap)),K)<=0)throw Error("horizontal projection");
 let l=div(two,add(a,b)),A=mul(l,a),B=mul(l,b),K0=mul(l,K),R=div(sub(B,A),two),C0=sub(add(mul(A,sq(cx)),mul(B,sq(cy))),K0),vx=mul(d,mul(A,cx)),vy=mul(d,mul(B,cy)),D=sub(add(sq(mul(A,cx)),sq(mul(B,cy))),C0),z2=sub(sq(R),mul(d2,D));if(R[0]<=0n||z2[0]<=0n)throw Error("radius");
 if(cmp(R,div(sub(one,rx),add(one,rx))))throw Error("prescribed radius");radiusCounts[str(R)]=(radiusCounts[str(R)]||0)+1;
  for(let i=0;i<P.length;i++){let [x,y]=P[i],f=sub(add(mul(a,sq(sub(x,cx))),mul(b,sq(sub(y,cy)))),K);if(!f[0]||((f[0]<0n)!==e.labels.includes(i)))throw Error("planar sign "+e.kind+" "+i);
   let err=mul(a,add(mul(two,mul(abs(sub(x,cx)),tol)),sq(tol)));if(cmp(err,abs(f))>=0)throw Error("uniform horizontal slack "+e.kind+" "+i);robustChecks++;
   let [px,py,pz]=stock[i],Q=add(add(sq(sub(px,vx)),sq(sub(py,vy))),add(sq(pz),sub(z2,sq(R)))),S=neg(mul(two,pz)),sig=radicalSign(Q,S,z2);if(!sig||((sig<0)!==e.labels.includes(i)))throw Error("radical sign "+e.kind+" "+i);checks++;
  }
  balls.push({labels:e.labels,centerXY:[str(vx),str(vy)],positiveCenterZSquared:str(z2),radius:str(R),radiusSquared:str(sq(R))});
 }
 return{n:P.length,checks,robustChecks,projectionChecks,radiusCounts,ratioCounts,abscissae:P.map(p=>str(p[0])),stock:stock.map(p=>p.map(str)),balls,pars};
}