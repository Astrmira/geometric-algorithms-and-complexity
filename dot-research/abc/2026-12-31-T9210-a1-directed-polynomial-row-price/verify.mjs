// Exact rational Apollonius disk, polyhedral projection, inversion witness controls.
let seed=71231,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,sources:0,subsets:0,goodRows:0,smallHulls:0,originInterior:0,originExtreme:0,originCollinear:0,markerTests:0,markerAccepts:0,projectionChecks:0,kktChecks:0,equalityDistances:0,apolloniusChecks:0,positiveMarginBanks:0,tangentRows:0,strictConeChecks:0,collinearZeroChecks:0,priceBanks:0,priceSources:0,priceMasks:0,feasiblePriceRows:0,negativeBaseline:0,forced:0,forbidden:0,dpTransitions:0,dpStates:0,sameRayCases:0,zeroModeWins:0,noZeroModeWins:0,smallWins:0,directedMasks:0,directedGood:0,directedRows:0,directionPriceChecks:0};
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
 else if(w===Z&&t===0){stats.collinearZeroChecks++;if(dot(W[a].p,W[b].p)>=0n)ok=false}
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
 return{order,direct,small,polyRun,witnessHull,disks,triple,adjacent,W,Z}
}
function optimize(L,C,force,ban,allowed){
 let {order,Z}=L,V=order.filter(v=>(allowed&(1<<v))&&!(ban&(1<<v))),mask=V.reduce((m,v)=>m|(1<<v),0);if((force&mask)!==force)return{cost:Infinity,M:0};
 let B=force;for(let v of V)if(C[v]<0)B|=1<<v;stats.negativeBaseline+=V.filter(v=>C[v]<0).length;
 let base=V.reduce((c,v)=>c+((B&(1<<v))?C[v]:0),0),w=v=>B&(1<<v)?0:C[v],best={cost:Infinity,M:0,mode:""};
 function take(U,W,mode){let cost0=base+W;if(cost0<best.cost)best={cost:cost0,M:B|U,mode}}
 for(let v of V)if(L.small([v]))take(1<<v,w(v),"small");
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(L.small([V[i],V[j]]))take((1<<V[i])|(1<<V[j]),w(V[i])+w(V[j]),"small");
 if(L.small([]))take(0,0,"small");
 function tails(A,f,g,zero){
  let N=A.length,D=Array.from({length:N},()=>new Map());
  if(zero){D[0].set(-1,{c:w(f),M:1<<f,a:Z,b:f})}
  else {let i=A.indexOf(f),j=A.indexOf(g);if(!L.adjacent(f,g))return;D[j].set(i,{c:w(f)+w(g),M:(1<<f)|(1<<g),a:f,b:g})}
  for(let j=0;j<N;j++)for(let [index,t] of D[j]){
   stats.dpStates++;
   if(zero){if(t.a!==Z&&t.a!==f&&L.triple(t.a,t.b,Z)&&L.triple(t.b,Z,f))take(t.M,t.c,"zero")}
   else if(!(t.a===f&&t.b===g)&&L.adjacent(t.b,f)&&L.triple(t.a,t.b,f)&&L.triple(t.b,f,g))take(t.M,t.c,"nozero");
   for(let k=j+1;k<N;k++){let c=A[k];stats.dpTransitions++;if(!L.adjacent(t.b,c)||!L.triple(t.a,t.b,c))continue;let p={c:t.c+w(c),M:t.M|(1<<c),a:t.b,b:c},old=D[k].get(j);if(!old||p.c<old.c)D[k].set(j,p)}
  }
 }
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)tails(V,V[i],V[j],false);
 for(let i=0;i<V.length;i++){let A=V.slice(i).concat(V.slice(0,i));tails(A,A[0],null,true)}
 if(Number.isFinite(best.cost)){let N=V.filter(v=>best.M&(1<<v));ck((best.M&force)===force&&!(best.M&ban)&&N.reduce((a,v)=>a+C[v],0)===best.cost&&L.direct(N),"row reconstruct");stats.feasiblePriceRows++;if(best.mode==="zero")stats.zeroModeWins++;else if(best.mode==="nozero")stats.noZeroModeWins++;else stats.smallWins++}
 return best
}
for(let bank=0;bank<62;bank++){
 let P=bank%9===0?[[0,0],[1,0],[2,0],[-1,0],[-2,0],[0,1]]:bank%9===1?[[0,0],[0,1],[1,0],[1,1],[-1,1],[1,-1]]:[];while(P.length<5+bank%3){let q=[rnd(19)-9,rnd(19)-9];if(!P.some(p=>p[0]===q[0]&&p[1]===q[1]))P.push(q)}P=P.map(q=>q.map(BigInt));let n=P.length;
 for(let s=0;s<n;s++){
 let L=local(P,s,BigInt(3+bank%3),2n,BigInt(bank%3),2n),C=P.map(()=>rnd(15)-5),F=0,B=0,A=((1<<n)-1)&~(1<<s);
 if(bank%4===0){let v=L.order[rnd(n-1)];F=1<<v;stats.forced++}if(bank%3===0){let v=L.order[rnd(n-1)];if(!(F&(1<<v))){B=1<<v;stats.forbidden++}}
 if(bank%5===0){let v=L.order[rnd(n-1)];if(!(F&(1<<v)))A&=~(1<<v)}
 for(let i=0;i<L.order.length;i++)for(let j=i+1;j<L.order.length;j++)if(cr(L.W[L.order[i]].p,L.W[L.order[j]].p)===0n&&dot(L.W[L.order[i]].p,L.W[L.order[j]].p)>0n)stats.sameRayCases++;
 let best=Infinity;for(let mask=0;mask<1<<(n-1);mask++){let N=L.order.filter((v,i)=>mask&(1<<i)),M=N.reduce((m,v)=>m|(1<<v),0);stats.priceMasks++;if((M&F)!==F||M&B||(M&A)!==M)continue;if(L.direct(N)){best=Math.min(best,N.reduce((a,v)=>a+C[v],0))}}
 let got=optimize(L,C,F,B,A);ck(got.cost===best,"price row optimum "+bank+","+s+":"+got.cost+" vs "+best);stats.priceSources++
 }stats.priceBanks++
}
console.log(JSON.stringify({...stats,assertions},null,2));