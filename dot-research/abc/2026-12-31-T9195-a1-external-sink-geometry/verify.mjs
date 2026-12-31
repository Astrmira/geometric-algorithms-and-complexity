// Exact rational Apollonius disk, polyhedral projection, inversion witness controls.
let seed=71231,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,sources:0,subsets:0,goodRows:0,smallHulls:0,originInterior:0,originExtreme:0,originCollinear:0,markerTests:0,markerAccepts:0,projectionChecks:0,kktChecks:0,equalityDistances:0,apolloniusChecks:0,positiveMarginBanks:0,tangentRows:0,strictConeChecks:0,collinearZeroChecks:0,directedMasks:0,directedGood:0,directedRows:0,directionPriceChecks:0};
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
function local(P,s,ln,ld,en,ed){
 let Z=P.length, R=P.map((v,i)=>vec(P[s],v)),W=R.map((p,i)=>({p:p.map(x=>x*ed),d:i===s?1n:dot(p,p)*ed+en}));W.push({p:[0n,0n],d:1n});
 let base=[1n,1n],order=P.map((_,i)=>i).filter(i=>i!==s).sort((i,j)=>rel(base,R[i],R[j])||i-j),D=ln*ln-ld*ld;
 let disks=order.map(i=>({x:ln*ln*R[i][0],y:ln*ln*R[i][1],d:D,rn:ln*ln*ld*ld*dot(R[i],R[i]),rd:D*D}));
 // Independent algebra test with rational query coordinates k/2.
 for(let i of order)for(let k=0;k<12;k++){
 let x=BigInt(rnd(25)-12),y=BigInt(rnd(25)-12),q=[x-2n*R[i][0],y-2n*R[i][1]],a=disks[order.indexOf(i)];
 let left=ld*ld*(x*x+y*y)>ln*ln*dot(q,q),dx=x*a.d-2n*a.x,dy=y*a.d-2n*a.y,right=(dx*dx+dy*dy)*a.rd<a.rn*4n*a.d*a.d;
 ck(left===right,"Apollonius algebra");stats.apolloniusChecks++
 }
 function orient(a,b,c){let A=W[a],B=W[b],C=W[c];return sgn(cr(A.p,B.p)*C.d+cr(B.p,C.p)*A.d+cr(C.p,A.p)*B.d)}
 function compare(a,b){let A=W[a],B=W[b];return cmp(A.p[0]*B.d,B.p[0]*A.d)||cmp(A.p[1]*B.d,B.p[1]*A.d)}
 function nonImprove(v){let w=W[v];return[2n*w.p[0],2n*w.p[1],w.d]}
 function cone(a,w){let A=W[a],B=W[w];return[A.p[0]*B.d-B.p[0]*A.d,A.p[1]*B.d-B.p[1]*A.d,0n]}
 function direct(U){let C=U.map(nonImprove);return !disks.some(a=>hitKKT(C,a))}
 function small(U){let C=U.map(nonImprove);return !disks.some(a=>hits(C,a))}
 let cache=new Map();
 function triple(a,w,b){let key=a+","+w+","+b;if(cache.has(key))return cache.get(key);let t=orient(a,w,b),ok=true;
 if(w===Z?t<0:t<=0)ok=false;
 else if(w===Z&&t===0)stats.collinearZeroChecks++;
 else {stats.strictConeChecks++;let C=[cone(a,w),cone(b,w),nonImprove(w)];ok=!disks.some(p=>hits(C,p))}
 cache.set(key,ok);return ok
 }
 function adjacent(a,b){return a===Z||b===Z||cr(W[a].p,W[b].p)>0n}
 function witnessHull(U){let H=hull([Z,...U],compare,orient),W0=H.filter(v=>v!==Z),marker=-1,kind="small";if(W0.length>=3){let j=H.indexOf(Z);if(j>=0){marker=H[(j+1)%H.length];kind="extreme"}else {for(let i=0;i<H.length;i++){let a=H[i],b=H[(i+1)%H.length];if(orient(a,b,Z)===0&&dot(W[a].p,W[b].p)<0n){marker=b;kind="collinear";break}}if(marker<0)kind="interior"}}return{W0,marker,kind}}
 function polyRun(U,marker){let z={first:[],tail:[],count:0,seen:false};
 function append(v){let a=z.tail.at(-1);if(a!==undefined&&!adjacent(a,v))return false;if(z.tail.length===2&&!triple(z.tail[0],z.tail[1],v))return false;if(z.first.length<2)z.first.push(v);z.tail=z.tail.concat(v).slice(-2);return true}
 for(let v of order)if(U.includes(v)){if(v===marker){if(!append(Z))return false;z.seen=true}if(!append(v))return false;z.count++}
 return z.count>=3&&z.seen===(marker>=0)&&adjacent(z.tail[1],z.first[0])&&triple(z.tail[0],z.tail[1],z.first[0])&&triple(z.tail[1],z.first[0],z.first[1])
 }
 return{order,direct,small,polyRun,witnessHull,disks}
}
let explicit=[{P:[[0,0],[3,0]],ln:2,ld:1,en:3,ed:1},{P:[[0,0],[3,0]],ln:3,ld:2,en:3,ed:1},{P:[[0,0],[1,0],[-1,0],[0,1]],ln:2,ld:1,en:0,ed:1},{P:[[0,0],[1,0],[-1,0],[0,1],[0,-1]],ln:2,ld:1,en:0,ed:1},{P:[[0,0],[6,0],[5,5],[0,6]],ln:2,ld:1,en:0,ed:1}];
for(let b=0;b<38;b++){let info=b<explicit.length?explicit[b]:{P:[],ln:2+b%2+b%3,ld:1+b%2,en:b%3,ed:1+b%3};while(info.P.length<5+b%3&&b>=explicit.length){let q=[rnd(17)-8,rnd(17)-8];if(!info.P.some(p=>p[0]===q[0]&&p[1]===q[1]))info.P.push(q)}let P=info.P.map(q=>q.map(BigInt)),n=P.length;
 for(let s=0;s<n;s++){let L=local(P,s,BigInt(info.ln),BigInt(info.ld),BigInt(info.en),BigInt(info.ed));stats.sources++;
 for(let mask=0;mask<1<<(n-1);mask++){let N=L.order.filter((v,i)=>mask&(1<<i)),truth=L.direct(N),H=L.witnessHull(N),accept=H.W0.length<=2?L.small(H.W0):L.polyRun(H.W0,H.marker);stats.subsets++;if(truth)stats.goodRows++;if(H.kind==="small")stats.smallHulls++;if(H.kind==="extreme")stats.originExtreme++;if(H.kind==="interior")stats.originInterior++;if(H.kind==="collinear")stats.originCollinear++;ck(accept===truth,"Apollonius witness iff");
 if(b===0&&N.length===1){ck(truth,"exact tangent allowed");stats.tangentRows++}if(b===1&&N.length===1)ck(!truth,"strict bad-ball intrusion");
 if(N.length>=3)for(let marker of [-1,...N]){stats.markerTests++;if(L.polyRun(N,marker)){stats.markerAccepts++;ck(truth,"bad acceptance")}}
 }
 }
 stats.banks++;if(info.en)stats.positiveMarginBanks++
}
// Directed purchase bits on a plane fan, with both per-arc and underlying-segment prices.
for(let bank=0;bank<6;bank++){
 let n=4+bank%3,P=Array.from({length:n},(_,i)=>{let x=BigInt(i-2);return[x,x*x]});
 let triangles=[];for(let i=1;i+1<n;i++)triangles.push([0,i,i+1]);
 let E=[],by=new Map();for(let t of triangles)for(let i=0;i<3;i++){let u=Math.min(t[i],t[(i+1)%3]),v=Math.max(t[i],t[(i+1)%3]),k=u+","+v;if(!by.has(k)){let e={u,v,i:E.length,a:rnd(11)-5,b:rnd(11)-5,joint:rnd(11)-5,count:0};E.push(e);by.set(k,e)}by.get(k).count++}
 let rows=P.map((p,s)=>local(P,s,BigInt(2+bank%2),1n,0n,1n)),limit=1<<(2*E.length);
 for(let j=0;j<160;j++){let M=j===0?limit-1:j===1?0:rnd(limit),good=true;
  for(let s=0;s<n;s++){let N=[];for(let e of E){if(e.u===s&&(M&(1<<(2*e.i))))N.push(e.v);if(e.v===s&&(M&(1<<(2*e.i+1))))N.push(e.u)}
   let L=rows[s],truth=L.direct(N),H=L.witnessHull(N),ok=H.W0.length<=2?L.small(H.W0):L.polyRun(H.W0,H.marker);ck(truth===ok,"directed source witness");good&&=truth;stats.directedRows++}
  let arc=0,joint=0,arc2=0,joint2=0;
  for(let e of E){let a=!!(M&(1<<(2*e.i))),b=!!(M&(1<<(2*e.i+1)));arc+=(a?e.a:0)+(b?e.b:0);joint+=a||b?e.joint:0}
  for(let t of triangles)for(let i=0;i<3;i++){let e=by.get(Math.min(t[i],t[(i+1)%3])+","+Math.max(t[i],t[(i+1)%3])),a=!!(M&(1<<(2*e.i))),b=!!(M&(1<<(2*e.i+1)));arc2+=2*((a?e.a:0)+(b?e.b:0))/e.count;joint2+=2*(a||b?e.joint:0)/e.count}
  ck(2*arc===arc2&&2*joint===joint2,"directed price share");stats.directionPriceChecks++;stats.directedMasks++;if(good)stats.directedGood++
 }
}
console.log(JSON.stringify({...stats,assertions},null,2));