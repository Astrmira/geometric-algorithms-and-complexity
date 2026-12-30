"use strict";
// Exact rational and Q(sqrt(3)) control for two strictly convex residual-gap families.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const radd=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rn=a=>[-a[0],a[1]],rs=(a,b)=>radd(a,rn(b)),rm=(a,b)=>R(a[0]*b[0],a[1]*b[1]),rd=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,rc=(a,b)=>sg(rs(a,b)),rz=R(0),ro=R(1),str=a=>a.map(String).join("/");
const Q=(a=0,b=0)=>[Array.isArray(a)?a:R(a),Array.isArray(b)?b:R(b)],z=Q(),o=Q(1);
const add=(a,b)=>[radd(a[0],b[0]),radd(a[1],b[1])],neg=a=>[rn(a[0]),rn(a[1])],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[radd(rm(a[0],b[0]),rm(R(3),rm(a[1],b[1]))),radd(rm(a[0],b[1]),rm(a[1],b[0]))];
function sgn(a){const x=sg(a[0]),y=sg(a[1]);if(!x)return y;if(!y||x===y)return x;const cs=rc(rm(a[0],a[0]),rm(R(3),rm(a[1],a[1])));return cs===0?0:(cs>0?x:y)}
const abs=a=>sgn(a)<0?neg(a):a, P=(p,v,w=z)=>[p,v,w,z,z],padd=(a,b)=>a.map((x,i)=>add(x,b[i])),psub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
function pmul(a,b){let c=[z,z,z,z,z];for(let i=0;i<5;i++)for(let j=0;j<5-i;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c}
function psign(a){for(const v of a){const s=sgn(v);if(s)return s}return 0}
function peval(a,e){return a.reduceRight((v,x)=>add(x,mul(e,v)),z)}
const dist=(p,q)=>padd(pmul(psub(p[0],q[0]),psub(p[0],q[0])),pmul(psub(p[1],q[1]),psub(p[1],q[1])));
const cross=(p,q,r)=>psub(pmul(psub(q[0],p[0]),psub(r[1],p[1])),pmul(psub(q[1],p[1]),psub(r[0],p[0])));
const h=Q(0,R(1,2)),ih=Q(0,R(1,3));
const F8=[
 [P(Q(-1),z),P(z,ih)],
 [P(z,Q(-1)),P(z,z,Q(R(1,100)))],
 [P(z,o),P(z,z,Q(R(1,100)))],
 [P(z,Q(4)),P(z,z,Q(R(4,25)))],
 [P(o,o),P(z,Q(0,2))],
 [P(Q(R(1,2)),z),P(h,z)],
 [P(Q(R(-1,2)),z),P(h,z)],
 [P(Q(R(-3,2)),Q(R(3,4))),P(h,Q(0,R(-1,30)))]
];
const F6=[[P(Q(0,-1),z),P(Q(2),o)],[P(Q(0,-1),Q(-3)),P(z,Q(R(1,10)))],[P(z,z),P(Q(-1),z)],[P(Q(R(6,5)),z),P(Q(R(-6,5)),z)],[P(Q(0,1),z),P(z,Q(-6))],[P(z,z),P(o,z)]];
const kedge=(i,j)=>i<j?""+i+j:""+j+i, intersects=(e,f)=>{const[a,b]=e.split("").map(Number),[c,d]=f.split("").map(Number);return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
function analyze(n,sign,distCmp){const forced=new Set(),rankings=[];
 for(let t=0;t<n;t++){const a=Array.from({length:n},(_,s)=>s).filter(s=>s!==t).sort((i,j)=>distCmp(i,t,j,t));if(distCmp(a[0],t,a[1],t)>=0)throw Error("NN tie");rankings.push(a);forced.add(kedge(a[0],t))}
 const rows=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){const opts=[];for(let u=0;u<n;u++)if(u!==s&&distCmp(u,t,s,t)<0)opts.push(kedge(s,u));if(!opts.some(e=>forced.has(e)))rows.push({s,t,opts:opts.sort()})}
 return {forced:[...forced].sort(),rows,rankings}
}
function covers(rows,edges){return rows.every(r=>r.opts.some(e=>edges.includes(e)))}
function plane(edges){return edges.every((e,i)=>edges.slice(i+1).every(f=>!intersects(e,f)))}
const sqrtFloor=(n)=>{if(n<0n)throw Error("neg sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function exactRadiusInterval(x,bits=32){const S=10n**BigInt(bits);const l=sqrtFloor(x[0]*S*S/x[1]);return [l,l+1n]}
function finiteCosts(n,stock){const D=stock.map(p=>stock.map(q=>{const x=rs(p[0],q[0]),y=rs(p[1],q[1]);return radd(rm(x,x),rm(y,y))}));
 const a=analyze(n,null,(i,t,j,v)=>rc(D[i][t],D[j][v]));const rel=[...new Set(a.rows.flatMap(r=>r.opts))].sort(),len=rel.map(e=>exactRadiusInterval(D[Number(e[0])][Number(e[1])]));let uLow=null,uHigh=null,cLow=null,cHigh=null,uMask=null,cMask=null,feas=0,pfeas=0,univ=[],plan=[];
 for(let mask=0;mask<(1<<rel.length);mask++){let E=[],L=0n,H=0n;for(let i=0;i<rel.length;i++)if(mask&(1<<i)){E.push(rel[i]);L+=len[i][0];H+=len[i][1]}if(!covers(a.rows,E))continue;feas++;univ.push([L,E]);if(uLow===null||L<uLow)uLow=L;if(uHigh===null||H<uHigh){uHigh=H;uMask=E}if(!plane([...a.forced,...E]))continue;pfeas++;plan.push([L,E]);if(cLow===null||L<cLow)cLow=L;if(cHigh===null||H<cHigh){cHigh=H;cMask=E}}
 if(uLow===null||cLow===null)throw Error("infeasible");const allE=Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>kedge(i,j+i+1))).flat();let distinct=new Set(allE.map(e=>str(D[+e[0]][+e[1]]))).size===allE.length;
 let convex=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let x=rs(stock[j][0],stock[i][0]),y=rs(stock[j][1],stock[i][1]),X=rs(stock[k][0],stock[i][0]),Y=rs(stock[k][1],stock[i][1]);if(sg(rs(rm(x,Y),rm(y,X)))<=0)throw Error("nonconvex");convex++}
 const uUnique=univ.every(([L,E])=>E.join(",")===uMask.join(",")||L>uHigh),cUnique=plan.every(([L,E])=>E.join(",")===cMask.join(",")||L>cHigh);
 return{a,rel:rel.length,feas,pfeas,uUnique,cUnique,allMasks:1<<rel.length,convex,distinct,uMask,cMask,uLower:String(uLow),uUpper:String(uHigh),cLower:String(cLow),cUpper:String(cHigh),ratioLowerFloor12:String(cLow*10n**12n/uHigh),ratioUpperCeil12:String((cHigh*10n**12n+uLow-1n)/uLow)}
}
function certify(F,U,C){const n=F.length,D=F.map(p=>F.map(q=>dist(p,q))),polys=[];
 let convex=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let c=cross(F[i],F[j],F[k]);if(psign(c)<=0)throw Error("lex convex "+[i,j,k]);polys.push(c);convex++}
 const allE=Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,j+i+1])).flat();
 let ties=0;for(let i=0;i<allE.length;i++)for(let j=i+1;j<allE.length;j++){let [a,b]=allE[i],[c,d]=allE[j],diff=psub(D[a][b],D[c][d]);if(psign(diff))polys.push(diff);else ties++}
 let localTies=0;for(let t=0;t<n;t++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i!==t&&j!==t&&!psign(psub(D[i][t],D[j][t])))localTies++;
 const a=analyze(n,null,(i,t,j,v)=>psign(psub(D[i][t],D[j][v])));
 if(!covers(a.rows,U)||!covers(a.rows,C)||!plane([...a.forced,...C]))throw Error("required covers");
 let K=0;while(true){const e=Q(R(1n,1n<<BigInt(K)));if(polys.every(p=>{const j=p.findIndex(x=>sgn(x)!==0);return sgn(sub(abs(p[j]),mul(e,p.slice(j+1).reduce((a,x)=>add(a,abs(x)),z))))>0}))break;if(++K>1000)throw Error("no finite interval")}
 let control=[];for(const k of [K,K+4,K+12,K+24]){const e=R(1n,1n<<BigInt(k)),bits=2*k+80,B=1n<<BigInt(bits),sqrt3=R(sqrtFloor(3n*B*B),B);
 const stock=F.map(p=>p.map(c=>{const v=peval(c,Q(e));return radd(v[0],rm(v[1],sqrt3))}));
 const r=finiteCosts(n,stock);if(JSON.stringify(r.a)!==JSON.stringify(a))throw Error("rational physical mismatch");
 control.push({k,perturbed:false,...r,stock:stock.map(p=>p.map(str))});
 if(n===8){const delta=R(1n,1n<<BigInt(bits+12));let good=null;
 for(let j=1;j<=30;j++){let perturb=stock.map((p,i)=>p.map((x,l)=>radd(x,rm(delta,R((i+1)**(l+2)+j*(i+1)**(3-l))))));let rr=finiteCosts(n,perturb);if(JSON.stringify(rr.a)===JSON.stringify(a)&&rr.distinct){good={k,perturbed:true,...rr,stock:perturb.map(p=>p.map(str))};break}}
 if(!good)throw Error("generic perturbation failed");control.push(good)}
 }
 return {n,uniformK:K,polynomials:polys.length,identicalDistancePairs:ties,identicalLocalDistancePairs:localTies,convex,a,control}
}
const result={six:certify(F6,["14"],["15","24"]),eight:certify(F8,["15","26"],["06","35","56"])};
if(typeof process!=="undefined")console.log(JSON.stringify(result));
