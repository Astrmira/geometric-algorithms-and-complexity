"use strict";
let assertions=0,planarBanks=0,planarCircleWitnesses=0,planarSigns=0,sphericalBanks=0,triples=0,sphericalFacets=0,richNonsimplex=0,sphericalSigns=0,cycleChecks=0,arcHitChecks=0,projectionChecks=0,exponentChecks=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(c===0n)throw Error("zero denominator");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm2=a=>dot(a,a);
const nonzero=a=>a.some(sgn),pint=(...a)=>a.map(x=>Q(x));
for(let n of [2,3,5,8,16]){
 let P=[];for(let x=0;x<n;x++)for(let y=0;y<n;y++)P.push(pint(x,y,0));
 const X=P.concat([pint(0,0,5),pint(2,2,-5)]);planarBanks++;
 let I=0;for(let x=0;x<n-1;x++)for(let y=0;y<n-1;y++){
 let c=[Q(2*x+1,2),Q(2*y+1,2),Q(0)],r2=Q(1,2),cnt=0;
 for(let i=0;i<X.length;i++){let s=sgn(sub(norm2(vsub(X[i],c)),r2));ok(s>=0);if(!s)cnt++;planarSigns++}
 ok(cnt===4);I+=cnt;planarCircleWitnesses++;
 }
 ok(I<=6*P.length);
}
function dir(a,b){a=BigInt(a);b=BigInt(b);let z=a*a+b*b;return [Q(b*b-a*a,z),Q(2n*a*b,z)]}
function ring(t,z,r){return t.map(([a,b])=>{let d=dir(a,b);return [mul(r,d[0]),mul(r,d[1]),z]})}
const dirs=[[0,1],[1,2],[1,1],[2,1],[1,0],[-2,1],[-1,1],[-1,2]];
let banks=[];
for(let size of [4,8]){
 let d=size===4?[[0,1],[1,1],[1,0],[-1,1]]:dirs;
 let P=ring(d,Q(3,5),Q(4,5)).concat(ring(d,Q(-3,5),Q(4,5)));
 banks.push(P);banks.push(P.concat([pint(0,0,1),pint(0,0,-1)]));
}
banks.push(ring(dirs,Q(0),Q(1)).concat([pint(0,0,1),pint(0,0,-1)]));
for(let P of banks){
 sphericalBanks++;let n=P.length;
 for(let p of P)ok(sgn(sub(norm2(p),Q(1)))===0);
 let facets=new Map();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 triples++;let v=cross(vsub(P[j],P[i]),vsub(P[k],P[i]));if(!nonzero(v))continue;
 let vals=P.map(p=>sgn(dot(v,vsub(p,P[i]))));if(vals.includes(1)&&vals.includes(-1))continue;
 if(vals.every(v=>v===0))continue;
 if(vals.includes(-1)){v=v.map(neg);vals=vals.map(s=>-s)}
 let ids=vals.map((s,i)=>s===0?i:-1).filter(i=>i>=0);facets.set(ids.join(","),{ids,v,p:P[i]});
 }
 let I=0;for(let {ids,v,p} of facets.values()){
 sphericalFacets++;I+=ids.length;if(ids.length>3)richNonsimplex++;
 let X=P.concat([pint(0,0,4),pint(3,-2,5),pint(-2,1,-4)]);
 let eps=Q(1);function power(x){return add(sub(norm2(x),Q(1)),mul(eps,dot(v,vsub(x,p))))}
 while(X.slice(n).some(x=>sgn(power(x))<=0))eps=mul(eps,Q(1,2));
 for(let i=0;i<X.length;i++){let s=sgn(power(X[i]));ok(s===(ids.includes(i)?0:1));sphericalSigns++}
 // Recover exact convex cyclic order by all other vertices on one side of each support chord.
 let E=new Map(ids.map(i=>[i,[]]));
 for(let i of ids)for(let j of ids)if(j>i){let vs=ids.filter(k=>k!==i&&k!==j).map(k=>sgn(dot(v,cross(vsub(P[j],P[i]),vsub(P[k],P[i])))));ok(!vs.includes(0));if(!(vs.includes(1)&&vs.includes(-1))){E.get(i).push(j);E.get(j).push(i)}}
 ok([...E.values()].every(a=>a.length===2));let cyc=[ids[0]],prev=-1,cur=ids[0];while(true){let nxt=E.get(cur).find(j=>j!==prev);if(nxt===cyc[0])break;ok(!cyc.includes(nxt));cyc.push(nxt);prev=cur;cur=nxt}ok(cyc.length===ids.length);cycleChecks++;
 for(let k=1;k<=cyc.length;k++){let H=new Set(cyc.filter((_,i)=>i%k===0));ok(H.size===Math.ceil(cyc.length/k));for(let i=0;i<cyc.length;i++){ok(Array.from({length:k},(_,j)=>cyc[(i+j)%cyc.length]).some(x=>H.has(x)));arcHitChecks++}}
 // Every triple from a physical circle projects to same cyclic orientation for a common generic projection.
 // Find a rational projection normal whose dot with every face normal is nonzero, independent of cyclic order.
 let t=1;while([...facets.values()].some(f=>sgn(dot(f.v,pint(1,t,t*t)))===0))t++;
 let a=pint(-t,1,0),b=pint(-t*t,0,1),nproj=pint(1,t,t*t);
 ok(sgn(dot(v,nproj))!==0);
 let uv=i=>[dot(a,P[i]),dot(b,P[i])],orient=(i,j,k)=>{let x=uv(i),y=uv(j),z=uv(k);return sgn(sub(mul(sub(y[0],x[0]),sub(z[1],x[1])),mul(sub(y[1],x[1]),sub(z[0],x[0]))))};
 let s=orient(cyc[0],cyc[1],cyc[2]);ok(s!==0);
 for(let i=0;i<cyc.length;i++)for(let j=i+1;j<cyc.length;j++)for(let k=j+1;k<cyc.length;k++){ok(orient(cyc[i],cyc[j],cyc[k])===s);projectionChecks++}
 }
 ok(I<=6*n);ok(facets.size>=4);
}
for(let delta of [1,2,3,7,10,20]){ // delta/100, epsilon=delta/200, exact exponent check
 const a=Q(3*200+7*delta,7*200),b=Q(6,7),eps=Q(delta,200),d=Q(delta,100);
 // -a+1-b+b/3=-epsilon, rich exponent 3+7eps-6*(1/3+delta)<1
 let e=add(add(neg(a),Q(1)),add(neg(b),mul(b,Q(1,3))));
 ok(sgn(add(e,eps))===0);
 let f=sub(add(Q(3),mul(Q(7),eps)),mul(Q(6),add(Q(1,3),d)));ok(sgn(sub(f,Q(1)))<0);exponentChecks+=2;
}
console.log(JSON.stringify({assertions,planarBanks,planarCircleWitnesses,planarSigns,sphericalBanks,triples,sphericalFacets,richNonsimplex,sphericalSigns,cycleChecks,arcHitChecks,projectionChecks,exponentChecks},null,2));
