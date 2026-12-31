"use strict";
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("den");let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return[n/a,d/a]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]),Q=x=>M(x,x),sg=x=>x[0]>0n?1:x[0]<0n?-1:0,C=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v>0n?1:v<0n?-1:0},one=F(1),two=F(2);
const E=t=>{let d=A(one,Q(t));return[D(S(one,Q(t)),d),D(M(two,t),d)]};
const rho=(t,type)=>type===0?one:type===1?A(one,D(A(t,Q(t)),F(8))):type===2?A(F(3,2),D(M(Q(t),t),F(9))):D(A(F(4),Q(t)),A(F(3),Q(t)));
function power(X,c,r2){return S(A(A(Q(S(X[0],c[0])),Q(S(X[1],c[1]))),Q(S(X[2],c[2]))),r2)}
let out={checks:0,revolutionCharts:0,extrudedCharts:0,revolutionPhysicalComparisons:0,extrudedPhysicalComparisons:0,trueInside:0,trueOutside:0,trueBoundary:0,offAxisComparisons:0,axialComparisons:0,distinctBoundaryRadii:0};
const assert=(v,m)=>{out.checks++;if(!v)throw Error(m)};
const ts=Array.from({length:9},(_,i)=>F(i-4,5)),vs=Array.from({length:8},(_,i)=>F(i-3,5));
for(let type=0;type<4;type++){
 out.revolutionCharts++;
 let pts=[];for(let z of vs)for(let t of ts){let rr=rho(z,type),ang=E(t);assert(sg(rr)>0,"positive analytic radius");pts.push({z,t,rr,ang,X:[M(rr,ang[0]),M(rr,ang[1]),z]})}
 for(let s of [F(0),F(1,8),F(1,2),F(2)])for(let a of [F(-1),F(0),F(2,3)])for(let b of [F(-1,3),F(1,2)]){
  let ec=E(a),c=[M(s,ec[0]),M(s,ec[1]),b],rp=pts[(type*17+(sg(s)?13:2))%pts.length],rad=power(rp.X,c,F(0));
  for(let r2 of [F(1,8),F(1),F(4),rad]){if(sg(r2)<=0)continue;if(C(r2,rad)===0)out.distinctBoundaryRadii++;
   for(let p of pts){let P=power(p.X,c,r2),q=D(S(A(A(Q(S(p.z,b)),Q(p.rr)),Q(s)),r2),p.rr),w=M(M(two,s),A(M(p.ang[0],ec[0]),M(p.ang[1],ec[1])));
    assert(C(P,M(p.rr,S(q,w)))===0,"direct revolution sphere/separated exact value");
    out.revolutionPhysicalComparisons++;if(sg(s))out.offAxisComparisons++;else out.axialComparisons++;if(sg(P)<0)out.trueInside++;else if(sg(P)>0)out.trueOutside++;else out.trueBoundary++;
   }
  }
 }
}
for(let type=0;type<3;type++){
 out.extrudedCharts++;let pts=[];
 for(let t of ts)for(let v of vs){let e=E(t),rr=rho(t,2),g=type===0?[t,D(Q(t),two)]:type===1?[M(rr,e[0]),M(rr,e[1])]:[A(t,M(Q(t),t)),D(Q(Q(t)),F(3))];pts.push({g,v,X:[g[0],g[1],v]})}
 for(let a of [F(-1,2),F(0),F(1,3)])for(let b of [F(-1,3),F(1,2)])for(let z of [F(0),F(2,3)]){
  let c=[a,b,z],rad=power(pts[(type*5+9)%pts.length].X,c,F(0));
  for(let r2 of [F(1,8),F(1),F(4),rad]){if(sg(r2)<=0)continue;if(C(r2,rad)===0)out.distinctBoundaryRadii++;
   for(let p of pts){let P=power(p.X,c,r2),q=Q(S(p.v,z)),w=S(r2,A(Q(S(p.g[0],a)),Q(S(p.g[1],b))));
    assert(C(P,S(q,w))===0,"direct extruded sphere/separated exact value");out.extrudedPhysicalComparisons++;if(sg(P)<0)out.trueInside++;else if(sg(P)>0)out.trueOutside++;else out.trueBoundary++;
   }
  }
 }
}
console.log(JSON.stringify(out));
