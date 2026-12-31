// Exact rational Apollonius disk, polyhedral projection, inversion witness controls.
let seed=71231,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,projectionChecks:0,kktChecks:0,equalityDistances:0,apolloniusChecks:0,targetBundles:0,wholeMasks:0,mandatory:0,mandatoryPairs:0,exceptionPairs:0,cyclicOrders:0,packingStocks:0,packingVertices:0,packingPairs:0,greaterFinitePacking:0,maxRatioToPacking:0};;
function vec(a,b){return[b[0]-a[0],b[1]-a[1]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}function cr(a,b){return a[0]*b[1]-a[1]*b[0]}function sgn(a){return a>0n?1:a<0n?-1:0}function cmp(a,b){return a<b?-1:a>b?1:0}function half(a){return a[1]>0n||(a[1]===0n&&a[0]>=0n)?0:1}
function ang(a,b){return half(a)-half(b)||-sgn(cr(a,b))}function rel(base,a,b){return ang([dot(base,a),cr(base,a)],[dot(base,b),cr(base,b)])}
function hull(ids,compare,orient){let a=ids.slice().sort(compare);if(a.length<=2)return a;let L=[],R=[];for(let i of a){while(L.length>1&&orient(L.at(-2),L.at(-1),i)<=0)L.pop();L.push(i)}for(let i of a.slice().reverse()){while(R.length>1&&orient(R.at(-2),R.at(-1),i)<=0)R.pop();R.push(i)}return L.slice(0,-1).concat(R.slice(0,-1))}
function normalize(x,y,d){if(d<0n){x=-x;y=-y;d=-d}return{x,y,d}}
function feasible(C,p){return C.every(([a,b,c])=>a*p.x+b*p.y<=c*p.d)}
function dist2(p,q){let x=p.x*q.d-q.x*p.d,y=p.y*q.d-q.y*p.d,z=p.d*q.d;return[x*x+y*y,z*z]}
function candidates(C,a){
 let V=[a];for(let i=0;i<C.length;i++){let [u,v,w]=C[i],D=u*u+v*v;if(D===0n)continue;let z=u*a.x+v*a.y-w*a.d;V.push(normalize(a.x*D-u*z,a.y*D-v*z,a.d*D));for(let j=0;j<i;j++){let[r,s,t]=C[j],e=u*s-r*v;if(e!==0n)V.push(normalize(w*s-v*t,u*t-w*r,e))}}
 return V.filter(p=>feasible(C,p))
}
function hits(C,a){stats.projectionChecks++;for(let p of candidates(C,a)){let [n,d]=dist2(p,a);if(n*a.rd===a.rn*d)stats.equalityDistances++;if(n*a.rd<a.rn*d)return true}return false}
function kkt(C,p,a){
 let dx=a.x*p.d-p.x*a.d,dy=a.y*p.d-p.y*a.d;if(dx===0n&&dy===0n)return true;
 let V=C.filter(([u,v,w])=>u*p.x+v*p.y===w*p.d).map(([u,v])=>[u,v]);let q=[dx,dy];
 for(let i=0;i<V.length;i++){let u=V[i];if(cr(u,q)===0n&&dot(u,q)>0n)return true;for(let j=0;j<i;j++){let v=V[j],D=cr(u,v);if(D!==0n&&sgn(cr(q,v))*sgn(D)>=0&&sgn(cr(u,q))*sgn(D)>=0)return true}}
 return false
}
function hitKKT(C,a){let V=candidates(C,a),p=V.find(p=>kkt(C,p,a));ck(!!p,"projection KKT witness");stats.kktChecks++;let [n,d]=dist2(p,a);return n*a.rd<a.rn*d}
function circle(theta){let D=1000000n,k=Math.floor(((theta%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/(Math.PI/2)),t=((theta%(2*Math.PI))+2*Math.PI)%(2*Math.PI)-k*Math.PI/2,n=BigInt(Math.round(Number(D)*Math.tan(t/2))),x=D*D-n*n,y=2n*D*n;for(let j=0;j<k;j++)[x,y]=[-y,x];return{x,y,d:D*D+n*n}}
function makeW(n,b){let W=[];for(let i=0;i<n;i++){
 let t=2*Math.PI*(i+((b%4===1?rnd(60)-30:0)/100))/n,r=1;
 if(b%6===1)r=2**(rnd(17)-8);
 if(b%6===2){t=i<n-3?0.02+0.3*i/(n-4):2.0+(i-(n-3))*1.4;r=i<n-3?2**(i-(n>>1)):1}
 if(b%6===3)r=i%2?1/8:8;
 if(b%6===5)r=1+(rnd(21)-10)/100;
 let p=circle(t);
 if(b%6===4){let a=BigInt(2+b%4),off=(a*100n-1n);W.push({x:100n*a*p.x+off*p.d,y:100n*p.y,d:100n*p.d})}
 else {let D=1000000n,R=BigInt(Math.round(r*Number(D)));W.push({x:p.x*R,y:p.y*R,d:p.d*D})}
 }return W}
function cp(a,b){return a.x*b.y-a.y*b.x}function dp(a,b){return a.x*b.x+a.y*b.y}function n2(a){return dp(a,a)}
function bitcount(m){let c=0;while(m){m&=m-1;c++}return c}

seed=1962871;let out={stocks:0,originInterior:0,originVertex:0,originEdge:0,collinear:0,greedyQueries:0,failedArcs:0,localSmall:0,exactTangents:0,actualNonExtreme:0,rayProjections:0,strictLocal:0,finalChecks:0,maxEdgeCharge:0,maxTurnCharge:0,grazing:0,minGrazingRatio:null,preferredWitness:0};
function rp(p,q){return cmp(p.x*q.d,q.x*p.d)||cmp(p.y*q.d,q.y*p.d)}
function ori(a,b,c){let ux=b.x*a.d-a.x*b.d,uy=b.y*a.d-a.y*b.d,vx=c.x*a.d-a.x*c.d,vy=c.y*a.d-a.y*c.d;return sgn(ux*vy-uy*vx)}
function eq(a,b){return !rp(a,b)}
function R(p){return[p.x,p.y]}
function ratio(n,d){let a=n.toString(),b=d.toString();return Number(a.slice(0,15))/Number(b.slice(0,15))*10**(a.length-b.length-Math.min(15,a.length)+Math.min(15,b.length))}
function checkStock(W,ln,ld,b,type){
 let n=W.length,zero={x:0n,y:0n,d:1n},P=W.concat(zero),D=ln*ln-ld*ld;
 let hullids=hull(Array.from({length:P.length},(_,i)=>i),(a,b)=>rp(P[a],P[b]),(a,b,c)=>ori(P[a],P[b],P[c]));
 let H=W.map(w=>[2n*w.x,2n*w.y,w.d]),balls=W.map(w=>{let e=n2(w);return{x:ln*ln*w.x*w.d,y:ln*ln*w.y*w.d,d:D*e,rn:ln*ln*ld*ld*w.d*w.d,rd:D*D*e}});
 if(hullids.length<=2){out.collinear++;let s=hullids.filter(i=>i<n);for(let i=0;i<n;i++){ck(!hits(s.map(j=>H[j]),balls[i]),"collinear farthest rays");out.finalChecks++}out.stocks++;return {b,type,n,lambda:Number(ln)/Number(ld),hull:hullids.length,selected:s.length,failures:0,small:0}}
 let closed=true,h0=hullids.indexOf(n);
 if(h0>=0){out.originVertex++;hullids=hullids.slice(h0+1).concat(hullids.slice(0,h0));closed=false}
 else {let e=hullids.findIndex((j,i)=>cp(P[j],P[hullids[(i+1)%hullids.length]])===0n);if(e>=0){out.originEdge++;ck(dp(P[hullids[e]],P[hullids[(e+1)%hullids.length]])<0n,"origin lies on edge");hullids=hullids.slice(e+1).concat(hullids.slice(0,e+1));closed=false}else out.originInterior++}
 let chain=hullids.slice();if(closed)chain.push(chain[0]);
 let V=chain.map(j=>P[j]),base=R(V[0]),norm=[];
 for(let i=0;i+1<V.length;i++){let a=V[i],z=V[i+1];ck(cp(a,z)>0n,"strict nonzero edge radial arc");let ex=z.x*a.d-a.x*z.d,ey=z.y*a.d-a.y*z.d;norm.push({x:ey,y:-ex,d:1n})}
 function inside(i,j,w){if(rel(base,R(V[i]),R(w))>0)return false;if(closed&&j===V.length-1)return true;return rel(base,R(w),R(V[j]))<=0}
 function findProjection(C,a){for(let q of [{x:1n,y:0n,d:1n},{x:-1n,y:0n,d:1n},...candidates(C,a)]){if(!feasible(C,q))continue;let [u,v]=dist2(q,a);if(u*a.rd<a.rn*v){if(q.d===1n&&q.y===0n&&(q.x===1n||q.x===-1n))out.preferredWitness++;return q}}return null}
 function fail(i,j){
   let C=[H[chain[i]],H[chain[j]]];
   for(let k=0;k<n;k++)if(inside(i,j,W[k])){out.greedyQueries++;let q=findProjection(C,balls[k]);if(q)return{k,q}}
   return null
 }
 let rad=Array(V.length-1).fill(0),turn=Array(V.length).fill(0),i=0,s=[chain[0]],f=0,small=0;
 while(i<V.length-1){
  ck(!fail(i,i+1),"adjacent chord covers radial sector");
  let j=i+2,F;while(j<V.length&&!(F=fail(i,j)))j++;
  if(j===V.length){s.push(chain.at(-1));break}
  let {k,q}=F,w=W[k],L=V[i],U=V[j],a=norm[i],z=norm[j-1];f++;out.failedArcs++;
  if(!hullids.includes(k))out.actualNonExtreme++;
  for(let e=i;e<j;e++){rad[e]++;ck(rad[e]<=2,"radial charge");out.maxEdgeCharge=Math.max(out.maxEdgeCharge,rad[e])}
  for(let e=i+1;e<j;e++){turn[e]++;ck(turn[e]<=1,"normal turn charge");out.maxTurnCharge=Math.max(out.maxTurnCharge,turn[e])}
  // exact outward radial projection onto a genuine edge in this failing arc
  let e=i;while(e<j&&(cp(V[e],w)<0n||cp(w,V[e+1])<0n))e++;
  ck(e<j,"target ray intersects failing subarc");let v=V[e],t=V[e+1],X=cp(v,t),Y=cp(v,w)*t.d+cp(w,t)*v.d;
  ck(X>0n&&Y>0n&&X*w.d>=Y,"outward radial projection");let p={x:X*w.x,y:X*w.y,d:Y};ck(ori(v,t,p)===0,"projection on edge");out.rayProjections++;
  // For all failures, validate actual bad direction and own strict progress.
  ck(dp(q,w)>0n&&dp(q,w)**2n*ln**2n>D*n2(q)*n2(w),"strict bad ray, not tangent");
  ck(!feasible([H[k]],q),"own strict");
  ck(feasible([H[chain[i]],H[chain[j]]],q),"both endpoints sinks");
  let quarter=(u,v)=>dp(u,v)>0n&&cp(u,v)>=0n;
  let radSmall=V.slice(i,j+1).every(u=>quarter(L,u))&&V.slice(i,j+1).every((u,k)=>!k||cp(V[i+k-1],u)>=0n);
  let normalSmall=norm.slice(i,j).every(u=>quarter(a,u))&&norm.slice(i,j).every((u,k)=>!k||cp(norm[i+k-1],u)>=0n);
  if(radSmall&&normalSmall){
    small++;out.localSmall++;ck(quarter(L,w)&&quarter(w,U)&&quarter(a,q)&&quarter(q,z),"target and witness interior angles");
    let plusTan=(a,b,c)=>{let x=cp(a,b),y=dp(a,b),u=cp(b,c),v=dp(b,c);ck(x>=0n&&u>=0n&&y>0n&&v>0n,"tangent factors");return[x*v+u*y,y*v]};
    let [A,B]=plusTan(L,w,U),[C,E]=plusTan(a,q,z);
    ck(A*C*ln**2n>=B*E*D,"exact local shifted-factor consequence");out.exactTangents++;
    if(A*C*ln**2n>B*E*D)out.strictLocal++;
    let r=ratio(dp(q,w)**2n*ln**2n,D*n2(q)*n2(w));if(r<1.05)out.grazing++;
    out.minGrazingRatio=Math.min(out.minGrazingRatio??Infinity,r);
  }
  s.push(chain[j-1]);i=j-1;
 }
 let S=[...new Set(s)];for(let i=0;i<n;i++){ck(!hits(S.map(j=>H[j]),balls[i]),"final all-stock whole-polyhedron coverage");out.finalChecks++}
 out.stocks++;return{b,type,n,lambda:Number(ln)/Number(ld),hull:hullids.length,selected:S.length,failures:f,small}
}
let records=[];
for(let b=0;b<70;b++){
 let n=12+b%10,den=[8,16,32,64,128][b%5],W=makeW(n,b);
 if(b%7===0){ // convex shell plus true interior points 
   W=W.concat(Array.from({length:5},(_,i)=>{let p=circle(.11+1.1*i);return{x:p.x,y:p.y,d:3n*p.d}}))
 }
 if(b%7===1){ // origin strictly outside original hull, now its own vertex 
   W=W.map(w=>({x:w.x+300n*w.d,y:w.y,d:w.d}))
 }
 if(b%7===2){ // exact origin-on-edge stock (upper semicircle with opposite endpoints)
   W=Array.from({length:n},(_,i)=>circle(Math.PI*i/(n-1))).map((w,i)=>i===0?{x:1n,y:0n,d:1n}:i===n-1?{x:-1n,y:0n,d:1n}:w)
 }
 if(b%7===3){W=Array.from({length:n},(_,i)=>({x:BigInt(2*i-n),y:BigInt(4*i-2*n),d:3n})).filter(w=>w.x!==0n)}
 if(b%7===4){ // elongated ellipse with origin near boundary 
   W=Array.from({length:n},(_,i)=>{let p=circle(2*Math.PI*i/n);return{x:40n*p.x+39n*p.d,y:p.y,d:p.d}})
 }
 records.push(checkStock(W,BigInt(den+1),BigInt(den),b,b%7));
}
for(let j of [8,16,32,64,128,256,512,1024]){
 let m=BigInt(j),den=2n*m*m+2n;
 // genuine near-grazing spike with both endpoint dot products 0.49; add interior target along same ray.
 let W=[{x:49n,y:40n*m,d:100n},{x:1n,y:m,d:1n},{x:49n,y:160n*m,d:100n},{x:99n,y:99n*m,d:100n}];
 records.push(checkStock(W,den+1n,den,100+j,8));
}
console.log(JSON.stringify({out,stats,assertions,records},null,2));
