
function audit(Z){
const require=(b,s)=>{if(!b)throw Error(s)};
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),pc=m=>{let k=0;while(m){k+=m&1;m>>=1}return k};
const K=BigInt(Z.K),U=Z.P.map(([x,y])=>{x=BigInt(x);y=BigInt(y);let q=x*x+y*y;return [2n*K*x,2n*K*y,q-K*K,q+K*K]});
require(U.length===10&&U.every(u=>dot(u.slice(0,3),u.slice(0,3))===u[3]**2n),"bad sphere directions");
let results=[],physicalSigns=0,radonCoordinates=0;
const B=10n**80n;
for(let n=0;n<Z.cases.length;n++){
 const C=Z.cases[n],s=BigInt(C.sign);require(s===(n===0?1n:-1n),"bad branch");
 const keys=Object.keys(C.triples).map(Number);
 const probes=s===1n?[[1n,1000n,1000n,1n],[1n,3n,4n,1n],[1n,5n,7n,1n],[B-3n,B-1n,B,B]]:[[1n,1n,1000n,1n],[1n,2n,3n,1n],[1n,5n,7n,1n],[B-2n,B-1n,B,B]];
 let endpointSigns=0,covered=0;
 for(const [mask0,W] of Object.entries(C.triples)){
  const m=Number(mask0);require(pc(m)===3&&W.length===2,"bad trace");
  const den=W.map(q=>BigInt(q.den)),a=W.map(q=>q.coef.map(BigInt));require(den.every(x=>x>0n),"den");
  for(let e=0;e<2;e++){
   let hit=0;
   for(let i=0;i<U.length;i++){
    let u=U[i],h=s*(e?2n*u[2]*u[2]+u[1]*u[1]:u[2]*u[2]);
    let pow=den[e]*h+dot(a[e],u)*u[3];require(pow!==0n,"endpoint tie");if(pow>0n)hit|=1<<i;endpointSigns++;
   }require(hit===m,"endpoint weighted trace wrong");
  }
  for(const [l,middle,h,R] of probes){
   const L=h*h-l*l,theta=h*h-middle*middle;require(L>0n&&theta>=0n&&theta<=L,"bad axes");
   const theta2=s===1n?2n*theta:2n*(L-theta);require(theta2>=0n&&theta2<=L,"wrong orientation");
   // Normalize endpoint 1 by factor two, then convex-combine both endpoint affine scores.
   const d=2n*den[0]*den[1]*L;
   const coeff=a[0].map((x,j)=>2n*den[1]*(L-theta2)*x+den[0]*theta2*a[1][j]);
   const axes=s===1n?[h,middle,l]:[l,middle,h];
   const centerCoeffBase=s===1n?h*h:l*l,product=axes[0]*axes[1]*axes[2],E=R*R*d*product;
   const av=axes.map((x,j)=>R*L*coeff[j]*(product/x)),bv=(centerCoeffBase*d+L*coeff[3])*product;
   require(4n*E*bv+dot(av,av)>0n,"nonpositive physical radius");
   let hit=0;
   for(let i=0;i<U.length;i++){
    let u=U[i],p=axes.map((x,j)=>x*u[j]),Q=R*u[3];
    let pow=dot(av,p)*Q+bv*Q*Q-E*dot(p,p);require(pow!==0n,"physical tie");if(pow>0n)hit|=1<<i;physicalSigns++;
   }require(hit===m,"physical trace wrong");
  }
 }
 for(let m=0;m<1<<10;m++)if(pc(m)===5){require(keys.some(t=>(t&m)===t),"uncovered five");covered++}
 const F=C.F.reduce((m,i)=>m|1<<i,0),seen=new Set;require(pc(F)===4,"bad safe four");
 for(const Q of C.radon){
  const T=Q.T.reduce((m,i)=>m|1<<i,0),w=Q.W.map(BigInt);
  require(pc(T)===3&&(T&F)===T&&!seen.has(T),"bad safe triangle");seen.add(T);
  require(w.some(x=>x>0n)&&w.some(x=>x<0n)&&w.every((x,i)=>x===0n||(x>0n)===Boolean(T&(1<<Q.I[i]))),"invalid signs");
  for(let k=0;k<4;k++){require(w.reduce((v,x,i)=>v+x*U[Q.I[i]][k]*U[Q.I[i]][3],0n)===0n,"affine residual");radonCoordinates++}
  for(let e=0;e<2;e++){const h=w.reduce((v,x,i)=>{let u=U[Q.I[i]];return v+x*s*(e?2n*u[2]**2n+u[1]**2n:u[2]**2n)},0n);require(h===BigInt(e?Q.R1:Q.R0)&&h<0n,"quadratic residual");radonCoordinates++}
 }require(seen.size===4,"incomplete safe four");
 results.push({sign:String(s),commonTriples:keys.length,endpointSigns,coveredFives:covered,safeMask:F});
}
let capSigns=0,sixes=0;
const masks=Object.keys(Z.cap).map(Number);
for(const [m0,W] of Object.entries(Z.cap)){
 const m=Number(m0),w=W.map(BigInt);require(pc(m)===3,"bad cap target");
 require(4n*(1n+w[3])+dot(w.slice(0,3),w.slice(0,3))>0n,"bad cap radius");
 let hit=0;for(let i=0;i<U.length;i++){let u=U[i],D=u[3],p=u.slice(0,3);let pow=(1n+w[3])*D*D+dot(w.slice(0,3),p)*D-dot(p,p);require(pow!==0n,"cap tie");if(pow>0n)hit|=1<<i;capSigns++}require(hit===m,"cap trace wrong");
}
for(let m=0;m<1<<10;m++)if(pc(m)===6){require(masks.some(t=>(t&m)===t),"uncovered sphere six");sixes++}
return {branches:results,physicalSigns,radonCoordinates,sphere:{triples:masks.length,capSigns,coveredSixes:sixes}};
}
if(typeof require!=="undefined"&&require.main===module){
const fs=require("fs"),path=require("path"),file=process.argv[2]||"certificate.json",data=JSON.parse(fs.readFileSync(file,"utf8")),base=path.dirname(file);
const read=x=>typeof x==="string"?JSON.parse(fs.readFileSync(path.join(base,x),"utf8")):x;
data.cases=data.cases.map(read).map(c=>({...c,radon:read(c.radon)}));data.cap=read(data.cap);console.log(JSON.stringify(audit(data),null,2));
}