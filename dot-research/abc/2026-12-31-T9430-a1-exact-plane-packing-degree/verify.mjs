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
function circle(theta){let D=1000000000000n,k=Math.floor(((theta%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/(Math.PI/2)),t=((theta%(2*Math.PI))+2*Math.PI)%(2*Math.PI)-k*Math.PI/2,n=BigInt(Math.round(Number(D)*Math.tan(t/2))),x=D*D-n*n,y=2n*D*n;for(let j=0;j<k;j++)[x,y]=[-y,x];return{x,y,d:D*D+n*n}}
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


seed=869317;
const SCALE=1n<<100n;
let I={atanCalls:0,atanTerms:0,angleCalls:0,thresholdChecks:0,packChecks:0,weightedSafety:0,exactPairChecks:0,finalChecks:0,stocks:0,periodP1:0,periodP2:0,periodPmore:0,fallbacks:0,truncations:0,overshoot:0,packingEqualityControls:0,periodVertices:0,periodWindingMax:0,actualDegreeAtPackWitness:0,wideCertified:0,boundaryStocks:0,boundaryCollinear:0,boundaryVertex:0,boundaryEdge:0,boundaryFallbacks:0,boundaryFailures:0,actualGreedyStocks:0,actualFirstFailures:0,actualFullLoop:0,actualGreedyPmore:0,actualGreedyTruncations:0};
function add(a,b){return[a[0]+b[0],a[1]+b[1]]}function sub(a,b){return[a[0]-b[1],a[1]-b[0]]}
function mulr(a,p,q){ck(p>=0n&&q>0n&&a[0]>=0n,"positive interval multiply");return[a[0]*p/q,(a[1]*p+q-1n)/q]}
function atsmall(p,q){ck(p>=0n&&2n*p<=q,"series argument");I.atanCalls++;let lo=0n,hi=0n,P=p,Q=q;
 for(let k=0;k<200;k++){let nn=SCALE*P,dd=Q*BigInt(2*k+1),a=nn/dd,b=(nn+dd-1n)/dd;I.atanTerms++;
  if(a===0n){if(k%2===0)hi+=b;else lo-=b;return[lo<0n?0n:lo,hi]}
  if(k%2===0){lo+=a;hi+=b}else{lo-=b;hi-=a}P*=p*p;Q*=q*q
 }throw Error("atan convergence")
}
const PI=sub(mulr(atsmall(1n,5n),16n,1n),mulr(atsmall(1n,239n),4n,1n));
function atpos(p,q){ck(p>=0n&&q>=0n&&(p||q),"atan argument");if(q===0n)return mulr(PI,1n,2n);if(p>q)return sub(mulr(PI,1n,2n),atpos(q,p));if(2n*p>q)return sub(mulr(PI,1n,4n),atsmall(q-p,q+p));return atsmall(p,q)}
function sqrtint(x){ck(x>=0n,"sqrt nonnegative");if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y){ck(y*y<=x&&(y+1n)*(y+1n)>x,"exact sqrt floor");return y}y=z}}
function angle(a,b){let x=cp(a,b),y=dp(a,b);ck(x>=0n,"oriented small angle");I.angleCalls++;if(y<0n)return sub(PI,atpos(x,-y));return atpos(x,y)}
function alpha(ln,ld){let r=ln+ld,X=4n*ln*ln-r*r;if(X===0n)return[0n,0n];let p=sqrtint(X*SCALE*SCALE),L=atpos(p,r*SCALE),U=atpos(p+1n,r*SCALE);return[L[0],U[1]]}
function gap(a,b){if(a[1]<=b[0])return -1;if(a[0]>b[1])return 1;return 0}
function rp(p,q){return cmp(p.x*q.d,q.x*p.d)||cmp(p.y*q.d,q.y*p.d)}
function ori(a,b,c){let ux=b.x*a.d-a.x*b.d,uy=b.y*a.d-a.y*b.d,vx=c.x*a.d-a.x*c.d,vy=c.y*a.d-a.y*c.d;return sgn(ux*vy-uy*vx)}
function relp(base,a,b){return rel([base.x,base.y],[a.x,a.y],[b.x,b.y])}
function run(W,ln,ld,b,kind){
 let n=W.length,zero={x:0n,y:0n,d:1n},P=W.concat(zero),D=ln*ln-ld*ld,A=alpha(ln,ld);
 let B=mulr(A,3n*ln+ld,ln);ck(B[1]<PI[0],"full-range threshold below pi");let M=mulr(PI,2n,1n),K=Math.floor(Number(M[0])/Number(A[1]));ck(BigInt(K)*A[1]<M[0]&&BigInt(K+1)*A[0]>M[1],"exact strict packing integer");I.packChecks++;
 let hullids=hull(Array.from({length:P.length},(_,i)=>i),(a,b)=>rp(P[a],P[b]),(a,b,c)=>ori(P[a],P[b],P[c]));
 ck(hullids.length>=3&&!hullids.includes(n),"cyclic interior stock");let V=hullids.map(i=>P[i]),N=V.length;
 let H=W.map(w=>[2n*w.x,2n*w.y,w.d]),balls=W.map(w=>{let e=n2(w);return{x:ln*ln*w.x*w.d,y:ln*ln*w.y*w.d,d:D*e,rn:ln*ln*ld*ld*w.d*w.d,rd:D*D*e}});
 let E=V.map((v,i)=>{let z=V[(i+1)%N];ck(cp(v,z)>0n,"origin interior positive edges");return{x:z.y*v.d-v.y*z.d,y:v.x*z.d-z.x*v.d,d:1n}}),r=V.map((v,i)=>angle(v,V[(i+1)%N])),t=E.map((e,i)=>angle(E[(i+N-1)%N],e)),v=t.map(t=>mulr(t,ln+ld,ln));
 let sr=r.reduce(add,[0n,0n]),st=t.reduce(add,[0n,0n]);ck(sr[0]<=M[1]&&sr[1]>=M[0]&&st[0]<=M[1]&&st[1]>=M[0],"full angular budgets contain 2pi");
 function cost(i,j){let C=[0n,0n];for(let a=i;a<j;a++)C=add(C,r[a%N]);for(let a=i+1;a<j;a++)C=add(C,v[a%N]);return C}
 function inside(i,j,w){if(j-i===N)return true;let base=V[i%N];return relp(base,w,V[j%N])<=0}
 function safe(i,j){let C=[H[hullids[i%N]],H[hullids[j%N]]];for(let a=0;a<n;a++)if(inside(i,j,W[a])){I.exactPairChecks++;ck(!hits(C,balls[a]),"weighted safe chord actual exact projection")}}
 let jump=[];
 function measure(i,j){let A=[0n,0n],T=[0n,0n];for(let a=i;a<j;a++)A=add(A,r[a%N]);for(let a=i+1;a<j;a++)T=add(T,t[a%N]);return[A,T]}
 function fails(i,j){let C=[H[hullids[i%N]],H[hullids[j%N]]];for(let a=0;a<n;a++)if(inside(i,j,W[a])){I.exactPairChecks++;if(hits(C,balls[a]))return true}return false}

 for(let i=0;i<N;i++){ck(gap(cost(i,i+N),B)===1,"no full-loop threshold chord");let j=i+1,g=gap(cost(i,j),B);I.thresholdChecks++;
 if(g===0)throw Error("uncertain threshold comparison");if(g===1)I.fallbacks++;
   else{while(j+1<i+N){let h=gap(cost(i,j+1),B);I.thresholdChecks++;if(h===0)throw Error("uncertain threshold comparison");if(h===1)break;j++}}
 ck(gap(cost(i,j+1),B)===1,"first excluded cost strict");jump[i]=j-i;safe(i,j);I.weightedSafety++;let [AA,TT]=measure(i,j);if(gap(cost(i,j),B)===-1&&(AA[0]*2n>PI[1]||TT[0]*2n>PI[1]))I.wideCertified++
 }
 let seen=new Map(),i=0,seq=[];while(!seen.has(i)){seen.set(i,seq.length);seq.push(i);i=(i+jump[i])%N}let cyc=seq.slice(seen.get(i)),q=cyc.length,total=cyc.reduce((s,i)=>s+jump[i],0),p=total/N;ck(Number.isInteger(p)&&p>=1,"period winding");I.periodVertices+=q;I.periodWindingMax=Math.max(I.periodWindingMax,p);
 if(p===1)I.periodP1++;else if(p===2)I.periodP2++;else I.periodPmore++;
 // independent discrete radial/turn charge counts over period 
 let ec=Array(N).fill(0),tc=Array(N).fill(0),extra=Array(N).fill(0);
 for(let a of cyc){for(let t=a;t<a+jump[a];t++)ec[t%N]++;for(let t=a+1;t<=a+jump[a];t++)tc[t%N]++;extra[(a+jump[a])%N]++}
 ck(ec.every(x=>x===p)&&tc.every(x=>x===p)&&extra.every(x=>x<=1),"period tiling/extra charges exact");
 let start=cyc[0];if(p===1)ck(q<=K,"single winding cap");else {ck(K*p>q,"multi-winding mean advance integer");let best=-1;for(let a of cyc){let i=a;for(let k=0;k<K;k++)i+=jump[i%N];if(i-a>N){best=a;break}}ck(best>=0,"some start overshoots");start=best;I.overshoot++}
 let i0=start,count=0,S=[];while(start<i0+N){S.push(hullids[start%N]);let next=start+jump[start%N];if(next>i0+N){I.truncations++;ck(jump[start%N]>1,"strict truncation not adjacent fallback");next=i0+N;ck(gap(cost(start,next),B)===-1,"truncate safe weight");safe(start,next)}count++;start=next}
 ck(count<=K&&new Set(S).size===S.length,"exact packing number upper witness");for(let h=0;h<n;h++){I.finalChecks++;ck(!hits(S.map(j=>H[j]),balls[h]),"final selected polyhedron actual coverage")}
 if(kind==="packing"){ck(n===K&&S.length===K,"sharp shell selected all");for(let h=0;h<n;h++){I.packChecks++;ck(hits(H.filter((_,j)=>j!==h),balls[h]),"all shell points exactly mandatory")}I.packingEqualityControls++}
 
 // Independent rational actual-first-failure successor; compare weighted failure inequality and exact final degree.
 if(n<=40){
   I.actualGreedyStocks++;let J=[],solution=null;
   for(let a=0;a<N;a++){ck(!fails(a,a+1),"actual adjacent safe");let j=a+2;while(j<=a+N&&!fails(a,j))j++;
    if(j>a+N){solution=[hullids[a]];I.actualFullLoop++;break}
    ck(gap(cost(a,j),B)===1,"actual failure strict weighted charge all lambda");I.actualFirstFailures++;J[a]=j-a-1
   }
   if(!solution){let seen=new Map(),seq=[],i=0;while(!seen.has(i)){seen.set(i,seq.length);seq.push(i);i=(i+J[i])%N}
    let cyc=seq.slice(seen.get(i)),q=cyc.length,p=cyc.reduce((s,i)=>s+J[i],0)/N,start=cyc[0];ck(Number.isInteger(p),"actual winding");
    if(p>1){I.actualGreedyPmore++;ck(K*p>q,"actual winding bound");let found=false;for(let a of cyc){let x=a;for(let j=0;j<K;j++)x+=J[x%N];if(x>a+N){start=a;found=true;break}}ck(found,"actual overshoot exists")}
    let i0=start;solution=[];while(start<i0+N){solution.push(hullids[start%N]);let j=start+J[start%N];if(j>i0+N){I.actualGreedyTruncations++;j=i0+N;ck(!fails(start,j),"actual shortened prefix safe")}start=j}
   }ck(solution.length<=K,"actual greedy exact packing upper");for(let a=0;a<n;a++){I.finalChecks++;ck(!hits(solution.map(j=>H[j]),balls[a]),"actual successor full polyhedron")}
 }
 I.stocks++;return{b,kind,n,N,lambda:Number(ln)/Number(ld),packing:K,q,p,selected:S.length}

}

function boundary(W,ln,ld,b,kind){
 let n=W.length,zero={x:0n,y:0n,d:1n},P=W.concat(zero),D=ln*ln-ld*ld,A=alpha(ln,ld),B=mulr(A,3n*ln+ld,ln),M=mulr(PI,2n,1n),K=Math.floor(Number(M[0])/Number(A[1]));
 ck(B[1]<PI[0]&&BigInt(K)*A[1]<M[0]&&BigInt(K+1)*A[0]>M[1],"boundary threshold and packing");
 let hullids=hull(Array.from({length:P.length},(_,i)=>i),(a,b)=>rp(P[a],P[b]),(a,b,c)=>ori(P[a],P[b],P[c]));
 let H=W.map(w=>[2n*w.x,2n*w.y,w.d]),balls=W.map(w=>{let e=n2(w);return{x:ln*ln*w.x*w.d,y:ln*ln*w.y*w.d,d:D*e,rn:ln*ln*ld*ld*w.d*w.d,rd:D*D*e}}),S=[];
 if(hullids.length<=2){I.boundaryCollinear++;S=hullids.filter(i=>i<n)}
 else {
  let h0=hullids.indexOf(n);if(h0>=0){I.boundaryVertex++;hullids=hullids.slice(h0+1).concat(hullids.slice(0,h0))}
  else {let e=hullids.findIndex((j,i)=>cp(P[j],P[hullids[(i+1)%hullids.length]])===0n);ck(e>=0,"origin boundary edge");I.boundaryEdge++;hullids=hullids.slice(e+1).concat(hullids.slice(0,e+1))}
  let V=hullids.map(i=>P[i]),N=V.length,E=V.slice(0,-1).map((v,i)=>{let z=V[i+1];ck(cp(v,z)>0n,"positive boundary edge");return{x:z.y*v.d-v.y*z.d,y:v.x*z.d-z.x*v.d,d:1n}}),r=V.slice(0,-1).map((v,i)=>angle(v,V[i+1])),t=V.map((_,i)=>i===0||i===N-1?[0n,0n]:angle(E[i-1],E[i])),v=t.map(t=>mulr(t,ln+ld,ln));
  function inside(i,j,w){return relp(V[0],V[i],w)<=0&&relp(V[0],w,V[j])<=0}
  function cost(i,j){let C=[0n,0n];for(let k=i;k<j;k++)C=add(C,r[k]);for(let k=i+1;k<j;k++)C=add(C,v[k]);return C}
  function fails(i,j){let C=[H[hullids[i]],H[hullids[j]]];for(let a=0;a<n;a++)if(inside(i,j,W[a])){I.exactPairChecks++;if(hits(C,balls[a]))return true}return false}
  let i=0;S=[hullids[0]];while(i<N-1){
   ck(!fails(i,i+1),"boundary adjacent actual safe");let j=i+2;while(j<N&&!fails(i,j))j++;
   if(j===N){S.push(hullids[N-1]);break}
   ck(gap(cost(i,j),B)===1,"boundary actual failure strict weighted charge");I.boundaryFailures++;
   S.push(hullids[j-1]);i=j-1;
  }
 }
 ck(S.length<=K,"boundary degenerate exact packing upper");for(let i=0;i<n;i++){I.finalChecks++;ck(!hits(S.map(j=>H[j]),balls[i]),"boundary final all-target exact coverage")}
 I.boundaryStocks++;return{b,kind,n,lambda:Number(ln)/Number(ld),packing:K,selected:S.length};
}
let records=[];let params=[[9,8],[17,16],[33,32],[65,64],[129,128],[3,2],[2,1],[3,1],[5,1],[20,1],[100,1],[10000,1],[1000000,1]];
for(let [ln,ld] of params){let lambda=ln/ld,K=Math.ceil(2*Math.PI/Math.acos((1+1/lambda)/2))-1;
 for(let type of [0,1,2,3,4,5,6,7,8]){
  let n=[K,K+1,K+2,2*K+1,3*K+3,15,23,3,7][type],W=[];
  if(type===7)W=[circle(0),circle(2.6),circle(4.5)];
  else if(type===8){ // very flat convex chain: several radial angles over a broad angular arc
   W=[{x:1n,y:-8n,d:4n},{x:11n,y:-4n,d:40n},{x:3n,y:0n,d:10n},{x:11n,y:4n,d:40n},{x:1n,y:8n,d:4n},{x:-2n,y:1n,d:1n},{x:-2n,y:-1n,d:1n}]
  }else {for(let h=0;h<n;h++){let phase=2*Math.PI*(h+(type===5?(rnd(31)-15)/100:0))/n,p=circle(phase),rr=type===6?1+(rnd(21)-10)/40:1,D=100000n,R=BigInt(Math.round(rr*Number(D)));W.push({x:p.x*R,y:p.y*R,d:p.d*D})}
   if(type===5){for(let h=0;h<5;h++){let p=circle(.18+h*1.2);W.push({x:p.x,y:p.y,d:4n*p.d})}}
  }records.push(run(W,BigInt(ln),BigInt(ld),ln+"/"+ld+":"+type,type===0?"packing":"physical-"+type))
 }
 for(let t of [0,1,2]){let W=[];
  if(t===0){W=Array.from({length:15},(_,i)=>i===0?{x:1n,y:0n,d:1n}:i===14?{x:-1n,y:0n,d:1n}:circle(Math.PI*i/14))}
  if(t===1){W=Array.from({length:13},(_,i)=>{let p=circle(2*Math.PI*i/13);return{x:3n*p.d+p.x,y:p.y,d:p.d}})}
  if(t===2){W=Array.from({length:16},(_,i)=>({x:BigInt(i-8),y:2n*BigInt(i-8),d:2n})).filter(w=>w.x)}
  records.push(boundary(W,BigInt(ln),BigInt(ld),ln+"/"+ld+":b"+t,"boundary-"+t))
 }
}
console.log(JSON.stringify({I,assertions,stats,records},null,2));
