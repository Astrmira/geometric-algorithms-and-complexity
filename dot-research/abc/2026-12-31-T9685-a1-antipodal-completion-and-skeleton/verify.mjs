// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}
function solve(A,b){let n=A.length;if(!n)return[];let T=A.map((a,i)=>a.slice().concat([b[i]]));for(let i=0;i<n;i++){let j=T.findIndex((a,k)=>k>=i&&!eq(a[i],Z));if(j<0)return null;[T[i],T[j]]=[T[j],T[i]];let p=T[i][i];T[i]=T[i].map(x=>div(x,p));for(let k=0;k<n;k++)if(k!==i){let c=T[k][i];if(!eq(c,Z))T[k]=T[k].map((x,t)=>sub(x,mul(c,T[i][t])))} }return T.map(a=>a[n])}
function gram(A){return A.map(a=>A.map(b=>dot(a.u,b.u)))}
function combo(A,c,d){let z=zero(d);for(let i=0;i<A.length;i++)z=vadd(z,scale(A[i].u,c[i]));return z}
function subsets(C){let out=[];for(let mask=0;mask<(1<<C.length);mask++)out.push(C.filter((_,i)=>mask&(1<<i)));return out}
function project(C,a){
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0,x:a,A:[],lam:[]};
 let d=a.length;
 for(let A of subsets(C)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length,x,A,lam}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}


seed=315987;

const SCALE=1n<<120n;
function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y){ck(y*y<=x&&(y+1n)*(y+1n)>x,"sqrt floor");return y}y=z}}
function sqrb(x){ck(cmp(x,Z)>=0,"sqrt bound domain");let a=isqrt(x[0]*SCALE*SCALE/x[1]);return[q(a,SCALE),q(a+1n,SCALE)]}
function ia(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}
function im(a,b){ck(cmp(a[0],Z)>=0&&cmp(b[0],Z)>=0,"positive interval mult");return[mul(a[0],b[0]),mul(a[1],b[1])]}
function id(a,b){ck(cmp(b[0],Z)>0,"positive dividing interval");if(cmp(a[0],Z)>=0)return[div(a[0],b[1]),div(a[1],b[0])];if(cmp(a[1],Z)<=0)return[div(a[0],b[0]),div(a[1],b[1])];return[div(a[0],b[0]),div(a[1],b[0])]}
function nd(a,b){let x=dot(a,b),d=sqrb(mul(dot(a,a),dot(b,b)));return id([x,x],d)}
function midDot(a,b,c,d){let N=ia(ia(nd(a,c),nd(a,d)),ia(nd(b,c),nd(b,d))),l=ia([q(2),q(2)],im([q(2),q(2)],nd(a,b))),r=ia([q(2),q(2)],im([q(2),q(2)],nd(c,d))),m=im(l,r),L=sqrb(m[0]),U=sqrb(m[1]);return id(N,[L[0],U[1]])}

let I={stocks:0,dmax:0,containmentChecks:0,oneGuardConvexChecks:0,mixedSamples:0,mixedFailures:0,largeQueryBand:0,smallQueryBand:0,derivativeChecks:0,bandChecks:0,planeStocks:0,mixedEdges:0,completionSamples:0,sharpEndpoints:0,fiberStocks:0,fiberQueries:0,transitionChecks:0,sharpBandChecks:0,sharpBandStocks:0,sharpBandRows:0,doubleEndpointRows:0,largeBandConstructed:0};
function contained(w,g,k){let A=dot(g,g),B=dot(w,w),delta=sub(O,mul(k,k)),X=sub(mul(q(2),dot(g,w)),mul(delta,B));return cmp(X,Z)>=0&&cmp(mul(X,X),mul(q(4),mul(mul(k,k),mul(A,B))))>=0}
function rp(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1])}
function orient(a,b,c){let x=vsub(b,a),y=vsub(c,a);return cmp(sub(mul(x[0],y[1]),mul(x[1],y[0])),Z)}
function hull(P){let ids=Array.from({length:P.length},(_,i)=>i).sort((i,j)=>rp(P[i],P[j])),uniq=ids.filter((i,j)=>!j||rp(P[ids[j-1]],P[i])!==0);if(uniq.length<=2)return uniq;let lo=[],hi=[];for(let i of uniq){while(lo.length>=2&&orient(P[lo.at(-2)],P[lo.at(-1)],P[i])<=0)lo.pop();lo.push(i)}for(let i of uniq.slice().reverse()){while(hi.length>=2&&orient(P[hi.at(-2)],P[hi.at(-1)],P[i])<=0)hi.pop();hi.push(i)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
function inv(x){return scale(x,div(O,dot(x,x)))}
function f(x,w,delta){return add(sub(mul(delta,dot(w,w)),mul(q(2),dot(x,w))),dot(x,x))}
function zStar(k,D){let U=sqrb(add(mul(k,k),q(8))),L=div(add(k,U[0]),q(4)),H=div(add(k,U[1]),q(4)),delta=sub(O,mul(k,k));return [div(mul(q(2),mul(D,mul(L,sub(L,k)))),delta),div(mul(q(2),mul(D,mul(H,sub(H,k)))),delta)]}
function sharpBand(x,k,D){let z=zStar(k,D),delta=sub(O,mul(k,k)),d=x.length-1,a=x[d];if(cmp(a,Z)<0)a=neg(a);ck(cmp(a,mul(delta,z[0]))<0,"exact sharp axial height");ck(cmp(mul(q(2),mul(D,mul(a,a))),mul(delta,mul(z[0],dot(x,x))))<0,"exact sharp angular band");I.sharpBandChecks++}
function eqband(x,delta){let d=x.length-1,X=sub(mul(x[d],x[d]),mul(q(6),mul(delta,dot(x,x))));return cmp(X,Z)<=0||cmp(mul(X,X),mul(q(32),mul(mul(delta,delta),mul(dot(x,x),dot(x,x)))))<=0}
function row(Y,W,lambda,index){let Q=inv(Y),p=inv(index),R=mul(lambda,lambda);ck(cmp(dot(Q,Q),mul(R,dot(vsub(Q,p),vsub(Q,p))))>0,"actual completion bad query");return W.map((w,i)=>cmp(dot(vsub(Q,inv(w)),vsub(Q,inv(w))),dot(Q,Q))<0?i:null).filter(i=>i!==null)}
function verifyMix(w,z,t,W,D,k){let d=w.length,delta=sub(O,mul(k,k)),v=vadd(scale(w,t),scale(z,sub(O,t)));if(eq(dot(v,v),Z))return;
 let C=W.slice(0,2).map(g=>({u:scale(g,q(2)),b:O})),P=inv(v),lambda=div(O,k),B=disk(P,mul(lambda,lambda)),pr=project(C,B.a);I.mixedSamples++;
 if(cmp(pr.d2,B.r2)>=0)return;
 I.mixedFailures++;let x=inv(pr.x),diff=vsub(w,z),n2=dot(x,x),deltaD=mul(q(2),mul(delta,D));
 ck(cmp(f(x,w,delta),Z)>=0&&cmp(f(x,z,delta),Z)>=0&&cmp(f(x,v,delta),Z)<0,"physical completed mixed but endpoints covered");
 ck(cmp(dot(x,diff),mul(delta,dot(z,diff)))>0&&cmp(dot(x,diff),mul(delta,dot(w,diff)))<0,"exact endpoint derivative bracket");I.derivativeChecks++;
 ck(cmp(mul(dot(x,diff),dot(x,diff)),mul(mul(deltaD,deltaD),dot(diff,diff)))<=0,"normalized derivative bound");
 if(cmp(n2,mul(mul(D,D),delta))>=0)I.largeQueryBand++;else {I.smallQueryBand++;ck(cmp(mul(q(4),mul(x[d-1],x[d-1])),mul(delta,n2))<=0,"small guard-sink tighter band")}
 ck(eqband(x,delta),"exact equatorial band algebraic");I.bandChecks++;sharpBand(x,k,D);
}
function bank(d,lambda,b){let k=div(O,lambda),delta=sub(O,mul(k,k)),D=q(10),gp=Array(d-1).fill(Z).concat([D]),gm=gp.map(neg),W=[gp,gm],plus=[gp],minus=[gm];for(let s of [1,-1])for(let i=0;i<5;i++){let j=0;while(true){let w=Array.from({length:d-1},()=>q(rnd(25)-12,10)).concat([q(s*(1+rnd(80)),10)]);if(contained(w,s===1?gp:gm,k)){W.push(w);(s===1?plus:minus).push(w);I.containmentChecks++;break}if(++j>5000){throw Error("rejection")} }}
 for(let S of [plus,minus])for(let i=0;i<20;i++){let weights=S.map(()=>q(1+rnd(5))),n=weights.reduce(add,Z),v=S.reduce((s,w,j)=>vadd(s,scale(w,div(weights[j],n))),zero(d));ck(contained(v,S[0],k),"one guard convexification exact");I.oneGuardConvexChecks++}
 for(let i=0;i<plus.length;i++)for(let j=0;j<minus.length;j++)for(let t of [q(1,4),q(1,2),q(3,4)])verifyMix(plus[i],minus[j],t,W,D,k);
 if(d===2){let H=hull(W),S=[0,1],mixed=0;for(let j=0;j<H.length;j++){let i=H[j],h=H[(j+1)%H.length];if(cmp(W[i][1],Z)*cmp(W[h][1],Z)<0){mixed++;S.push(i,h)}}S=[...new Set(S)];ck(mixed<=2&&S.length<=6,"mixed edges at most two");I.mixedEdges+=mixed;let C=S.map(i=>({u:scale(W[i],q(2)),b:O}));for(let j=0;j<H.length;j++)for(let t of [q(1,5),q(2,5),q(3,5),q(4,5)]){let v=vadd(scale(W[H[j]],t),scale(W[H[(j+1)%H.length]],sub(O,t)));if(!eq(dot(v,v),Z)){ck(!dotThreshold(C,inv(v),mul(lambda,lambda)),"actual sampled completed boundary covered");I.completionSamples++}}I.planeStocks++}
 if(d>2){ // exact azimuth plane using h=e0
  let P=W.map(w=>[w[0],w[d-1]]),H=hull(P),S=[0,1];for(let j=0;j<H.length;j++){let i=H[j],h=H[(j+1)%H.length];if(cmp(P[i][1],Z)*cmp(P[h][1],Z)<0)S.push(i,h)}S=[...new Set(S)];ck(S.length<=6,"fiber bound");
  let C=S.map(i=>({u:scale(P[i],q(2)),b:O}));for(let i=0;i<10;i++){let a=plus[rnd(plus.length)],b=minus[rnd(minus.length)],v0=vadd(scale(a,q(1,2)),scale(b,q(1,2))),v=[v0[0],v0[d-1]];if(!eq(dot(v,v),Z)){// projected actual small ball must be covered
    ck(!dotThreshold(C,inv(v),mul(lambda,lambda)),"fiber projected completion coverage");I.fiberQueries++
  }}I.fiberStocks++;
 }
 // transition slope exact bisection-free via enumerating pair tie slopes and checking max.
 if(d>=3){function tie(h){let candidates=[];for(let a of plus)for(let z of minus){let H=x=>dot(x.slice(0,-1),h),b=div(sub(H(z),H(a)),sub(a[d-1],z[d-1])),V=add(H(a),mul(b,a[d-1]));if(plus.every(w=>cmp(add(H(w),mul(b,w[d-1])),V)<=0)&&minus.every(w=>cmp(add(H(w),mul(b,w[d-1])),V)<=0))candidates.push(b)}ck(candidates.length>0&&candidates.every(x=>eq(x,candidates[0])),"unique exact transition");return candidates[0]}
   let h=Array(d-1).fill(Z);h[0]=O;let l=Array(d-1).fill(Z);l[0]=q(3,5);l[1]=q(4,5);let a=tie(h),b=tie(l),bound=div(delta,mul(k,k)),dist=dot(vsub(h,l),vsub(h,l));
   ck(cmp(mul(a,a),bound)<=0&&cmp(mul(b,b),bound)<=0&&cmp(mul(sub(a,b),sub(a,b)),mul(bound,dist))<=0,"transition band and Lipschitz exact");I.transitionChecks++
 }
 I.stocks++;I.dmax=Math.max(I.dmax,d)
}
for(let d=2;d<=5;d++)for(let b=0;b<5;b++)bank(d,[q(5,4),q(3,2),q(2),q(3),q(5)][b],b);
for(let k of [q(4,5),q(9,10),q(99,100),q(999,1000)]){let delta=sub(O,mul(k,k)),B=div(q(2),delta),D=mul(q(3),B),W=[[Z,D],[Z,neg(D)],[O,B],[O,neg(B)],[q(-1),B],[q(-1),neg(B)]],t=q(7,4),y=div(mul(t,t),mul(q(6),B));for(let s of [1,-1])for(let z of [1,-1]){let Y=[mul(q(s),t),mul(q(z),y)],v=[q(s),Z],got=row(Y,W,div(O,k),v),expected=2+(s===1?0:2)+(z===1?0:1);ck(got.length===1&&got[0]===expected,"all four mixed endpoints indispensable for completion");I.sharpEndpoints++}}

let sharpRecords=[];
for(let k of [q(1,10),q(1,4),q(1,2),q(4,5),q(95,100),q(99,100),q(999,1000)]){
 let K=Number(k[0])/Number(k[1]),delta=sub(O,mul(k,k)),dd=Number(delta[0])/Number(delta[1]),c0=(K+Math.sqrt(K*K+8))/4,R=2*(c0-K)/dd,z0=R*c0,r0=R*Math.sqrt(1-c0*c0),SCALE0=1e14,z=q(Math.round(z0*SCALE0),SCALE0),rr=q(Math.floor(r0*SCALE0)-10,SCALE0),gp=[Z,O],gm=[Z,q(-1)],w=[rr,z],wm=[rr,neg(z)],W=[gp,gm,w,wm];ck(contained(w,gp,k)&&contained(wm,gm,k),"actual rational near-tangent guards");I.sharpBandStocks++;
 for(let off of [.1,.03,.01,.003]){let bb=dd*z0*(1-off),b=q(Math.floor(bb*SCALE0),SCALE0),x=q(Math.ceil(Math.sqrt(2*bb-bb*bb)*SCALE0)+10,SCALE0); // re-evaluate using exact rounded b
  let Bn=Number(b[0])/Number(b[1]);x=q(Math.ceil(Math.sqrt(2*Bn-Bn*Bn)*SCALE0)+10,SCALE0);let Y=[x,b],v=[rr,div(b,delta)];
  ck(cmp(v[1],z)<0,"sharp mixed target lies in actual segment");
  ck(cmp(dot(Y,Y),mul(q(2),b))>=0,"actual guard boundary/slightly outside");
  ck(cmp(f(Y,v,delta),Z)<0,"actual near-tangent completion bad");
  ck(row(Y,W,div(O,k),v).every(i=>i>=2),"exact original query no guard accepts");sharpBand(Y,k,O);I.sharpBandRows++;
  if(cmp(dot(Y,Y),delta)>=0)I.largeBandConstructed++;
  sharpRecords.push({k:k.map(String),offset:off,latitudeRatio:Bn/Math.sqrt(Number(dot(Y,Y)[0])/Number(dot(Y,Y)[1]))/Math.sqrt(dd*z0/2)})
 }
}
// doubled horizontal endpoints actual controls; choose any strict code at acos k.
for(let k of [q(4,5),q(9,10),q(99,100)]){
 let delta=sub(O,mul(k,k)),K=Math.ceil(2*Math.PI/Math.acos(Number(k[0])/Number(k[1])))-1,B=div(q(2),delta),D=mul(q(3),B),gp=[Z,Z,D],gm=[Z,Z,neg(D)],X=[];
 for(let i=0;i<K;i++){let a=2*Math.PI*i/K,H=Math.PI/2,j=Math.floor(a/H),t=q(Math.round(1e12*Math.tan((a-j*H)/2)),1000000000000),d=add(O,mul(t,t)),p=[div(sub(O,mul(t,t)),d),div(mul(q(2),t),d)];for(let k=0;k<j;k++)p=[neg(p[1]),p[0]];X.push(p)}
 let max=Z;for(let i=0;i<K;i++)for(let j=0;j<i;j++){let u=dot(X[i],X[j]);ck(cmp(u,k)<0,"strict wider horizontal code");if(cmp(u,max)>0)max=u}
 let t=div(add(cmp(add(O,max),q(3,2))>0?add(O,max):q(3,2),add(O,k)),q(2)),W=[gp,gm];for(let x of X)W.push(x.concat([B]),x.concat([neg(B)]));
 // increase B uniformly if necessary for the endpoint queries to lie in the true small ball.
 let h=div(mul(t,sub(q(2),t)),mul(q(2),B)),rm=add(mul(sub(t,O),sub(t,O)),mul(h,h));
 if(cmp(rm,mul(k,k))>=0){throw Error("explicit B insufficient")}
 for(let i=0;i<K;i++)for(let s of [1,-1]){let Y=scale(X[i],t).concat([mul(q(s),h)]),v=X[i].concat([Z]),got=row(Y,W,div(O,k),v),exp=2+2*i+(s===1?0:1);ck(got.length===1&&got[0]===exp,"one doubled endpoint uniquely accepts actual completion query");I.doubleEndpointRows++}
}
console.log(JSON.stringify({I,stats,assertions,sharpRecords},null,2));
