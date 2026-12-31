// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact controls for the actual planar arc law and weighted cyclic hull rounding.
let I={lowerBanks:0,lowerSites:0,lowerCross:0,arbitraryBanks:0,actualLabels:0,pairRows:0,mutualRows:0,cliqueRows:0,adjacentRows:0,originSkips:0,zeroHeightSkips:0,semicircleRows:0,circleWrapRows:0,dualRows:0,hullTransfers:0,traceRows:0,roundedRows:0};
function norm(a){return dot(a,a)}function sq(a){return mul(a,a)}function inv(a){return scale(a,div(O,norm(a)))}function dist(a,b){return norm(vsub(a,b))}
function cross(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]))}
function sign(a){return cmp(a,Z)}function abs(a){return sign(a)<0?neg(a):a}
function pow2(n){return 1n<<BigInt(n)}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function rt(a){let M=pow2(90),v=isqrt(a[0]*M*M/a[1]);return[q(v,M),q(v+1n,M)]}
function upper(a){return rt(a)[1]}function lower(a){return rt(a)[0]}
function sum(a){return a.reduce(add,Z)}
function unit(t){let z=add(O,sq(t));return[div(sub(O,sq(t)),z),div(mul(q(2),t),z)]}
function rot(a,b){return[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
function actualBad(Q,P,k){return cmp(dist(Q,P),mul(sq(k),norm(Q)))<0}
function acc(Q,P){return cmp(dist(Q,P),norm(Q))<0}
function acW(Q,w){return cmp(mul(q(2),dot(Q,w)),O)>0}
function vec(x,y){return[q(x),q(y)]}
function edgeCmp(a,b){return cmp(a[0],b[0])||cmp(a[1],b[1]);}
function hull(V){let order=V.map((_,i)=>i).sort((i,j)=>edgeCmp(V[i],V[j])),L=[],U=[];function add1(A,i){while(A.length>1&&sign(cross(vsub(V[A[A.length-1]],V[A[A.length-2]]),vsub(V[i],V[A[A.length-1]])))<=0)A.pop();A.push(i)}
 for(let i of order)add1(L,i);for(let i of [...order].reverse())add1(U,i);return L.slice(0,-1).concat(U.slice(0,-1));}
function half(u){return sign(u[1])>0||(sign(u[1])===0&&sign(u[0])>=0)?0:1}
function angcmp(u,v){return half(u)-half(v)||-sign(cross(u,v));}
function bitcount(a){return a.toString(2).replaceAll("0","").length}

// Intrinsic nonlinear rational tensor charts and the exact Minty/grazing/tube selection controls.
I={mintyBanks:0,mintyStock:0,mintyParams:0,mintySelected:0,mintyPairs:0,mintyGreedyRows:0,mintyCoverage:0,lowerBanks:0,lowerSites:0,lowerPairs:0,aspectBanks:0,tubeBanks:0,stock:0,params:0,bands:0,cells:0,multiParamCells:0,eligible:0,dominated:0,dominationRows:0,ringCalls:0,selected:0,actualBadQueries:0,actualProgress:0,tubeNonchart:0,bandCoverage:0};
function max(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}
function min(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function tensor(A){return A.reduce((x,y)=>x.flatMap(a=>y.map(b=>mul(a,b))),[O]);}
function unitD(t){let den=add(O,sq(t));return[div(mul(q(-4),t),sq(den)),div(mul(q(2),sub(O,sq(t))),sq(den))];}
function J(a){return[neg(a[1]),a[0]]}
function chart(x){let F=x.map(unit),u=tensor(F),ds=F.map((_,i)=>tensor(F.map((v,j)=>i===j?unitD(x[i]):v)));ck(eq(norm(u),O),"exact chart unit");for(let i=0;i<ds.length;i++){ck(eq(dot(ds[i],u),Z),"chart tangent orthogonal");ck(cmp(norm(ds[i]),q(4))<=0,"partial speed ≤2");for(let j=0;j<i;j++)ck(eq(dot(ds[i],ds[j]),Z),"exact tensor Jacobian orthogonality");}return{u,ds,F}}
function curveParams(k,g,clust=false){let A=[];function rec(x){if(x.length===k){A.push(x);return;}for(let i=0;i<g;i++)rec(x.concat([sub(q(i,2*(g-1)),q(1,4))]));}rec([]);if(clust){for(let i=0;i<15;i++)A.push(Array.from({length:k},()=>q(rnd(41)-20,10000)));}return A.map(x=>({x,...chart(x)}));}
function maxScore(W,u){let best=0,s=dot(W[0].w,u);for(let i=1;i<W.length;i++){let t=dot(W[i].w,u);if(cmp(t,s)>0){s=t;best=i}}return{best,s};}
function greedy(A,W,R,eta){if(!W.length||!A.length)return[];let k=A[0].x.length,K=q(8*k),M=q(2),L=q(k,2),x0=A[0].x,G=mul(q(2),mul(R,add(M,mul(K,L)))),a=div(L,G),H=A.map(p=>maxScore(W,p.u)),S=[],rec=[];
 for(let p of A)for(let j=0;j<W.length;j++)ck(cmp(norm(W[j].w),sq(mul(q(2),R)))<=0,"per ring exact size bound");
 for(let i=0;i<A.length;i++){let x=A[i].x,u=A[i].u,p=H[i].best,bad=!S.length||cmp(sub(H[i].s,max(S.map(j=>dot(W[j].w,u)))),eta)>0;if(!bad)continue;
  let w=W[p].w,grad=A[i].ds.map((v,j)=>add(dot(v,w),mul(mul(q(2),mul(R,K)),sub(x[j],x0[j])))),z=vadd(vsub(x,x0),scale(grad,a)),F=add(H[i].s,mul(mul(R,K),dist(x,x0)));
  ck(cmp(norm(grad),sq(G))<=0,"actual convexified gradient bound");
  for(let t of rec){let diff=vsub(x,A[t.i].x),fwd=sub(sub(F,t.F),dot(t.grad,diff)),rev=sub(sub(t.F,F),dot(grad,scale(diff,neg(O))));
   ck(cmp(fwd,eta)>0,"later strict Bregman witness");ck(sign(rev)>=0,"reverse subgradient inequality");ck(cmp(dot(vsub(grad,t.grad),diff),eta)>0,"Minty monotonicity margin");ck(cmp(dist(z,t.z),mul(q(2),mul(a,eta)))>0,"exact intrinsic packing separation");I.mintyPairs++;
  }
  ck(cmp(norm(z),sq(mul(q(2),L)))<=0,"Minty points bounded in parameter space");S.push(p);rec.push({i,F,grad,z});I.mintyGreedyRows++;
 }
 // Sequential one-pass is valid because coverage increases after new supports are added.
 for(let i=0;i<A.length;i++){ck(cmp(sub(H[i].s,max(S.map(j=>dot(W[j].w,A[i].u)))),eta)<=0,"exact selected actual stock support maximum");I.mintyCoverage++;}
 return S.map(i=>W[i]);
}
function makeW(A){let W=[];for(let i=0;i<A.length;i++){let w=A[i].u;if(W.every(x=>!eq(dist(x.w,w),Z)))W.push({w,r:O,id:W.length});}return W;}
for(let k of [2,3])for(let b=0;b<4;b++){
 let A=curveParams(k,k===2?5:3,b%2===0),W=makeW(A),t=q(1,1000+b*100),kap=unit(t)[0],del=sub(O,sq(kap)),S=greedy(A,W,O,div(del,q(4)));
 I.mintyBanks++;I.mintyStock+=W.length;I.mintyParams+=A.length;I.mintySelected+=S.length;
 // The grid-only part has a fixed positive angular separation; at sufficiently small delta all unit sites mandatory.
 let B=curveParams(k,k===2?5:3,false),V=makeW(B),m=max(V.flatMap((a,i)=>V.filter((_,j)=>i!==j).map(b=>dot(a.w,b.w)))),hi=div(add(O,kap),q(2));ck(cmp(m,hi)<0,"actual tensor chart separated unit stock");let h=div(add(max([m,div(sub(O,kap),q(2))]),hi),q(2));
 for(let i=0;i<V.length;i++){let Q=scale(V[i].w,div(O,mul(q(2),h)));ck(actualBad(Q,V[i].w,kap),"actual separated chart private bad query");I.lowerSites++;for(let j=0;j<V.length;j++)if(j!==i){ck(!acc(Q,V[j].w),"unit chart cross rejection");I.lowerPairs++;}}I.lowerBanks++;
}
function floor(a){let n=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?n-1n:n;}
function buildStock(A,b){let W=[],k=A[0].x.length;
 for(let i=0;i<Math.min(A.length,40);i++){let v=A[i].u,tan=tensor(A[i].F.map((a,j)=>j===0?J(a):a)),z=q((i%7)*9,55),[c,s]=unit(z),rdir=vadd(scale(v,c),scale(tan,s)),r=q(2n**BigInt((i%7)*7));if(i%3===0)r=q(1,2n**BigInt((i%5)*7));
  if(i%9===0){let p=unit(q(99,100));rdir=vadd(scale(v,p[0]),scale(tan,p[1]));}
  ck(eq(norm(rdir),O),"exact chart/grazing radial direction");let w=scale(rdir,r);if(W.every(x=>!eq(dist(x.w,w),Z)))W.push({w,r,id:W.length});}
 // Dense positive/near-grazing targets with comparable radii around the cluster.
 let base=A[A.length-1],tan=tensor(base.F.map((a,j)=>j===0?J(a):a));for(let i=0;i<12;i++){let [c,s]=unit(q(80+i,100)),r=q(100+i,100),w=scale(vadd(scale(base.u,c),scale(tan,s)),r);if(W.every(x=>!eq(dist(x.w,w),Z)))W.push({w,r,id:W.length});}
 return W;
}
function aspect(k,b,tube){let A=curveParams(k,k===2?4:3,true),W=buildStock(A,b),[kap,sdelta]=unit(q(1,50+b*20)),del=sq(sdelta),M=q(2),U=[];
 for(let p of A){let v=p.u;if(tube){let e=div(del,q(256)),[c,s]=unit(e),z=tensor(p.F.map((a,j)=>j<=1?J(a):a));v=vadd(scale(p.u,c),scale(z,s));ck(eq(norm(v),O),"actual tube unit direction");ck(cmp(dist(v,p.u),sq(div(del,q(64))))<=0,"actual certified tube radius");let n=2**(k-2);ck(sign(sub(mul(v[0],v[3*n]),mul(v[n],v[2*n])))!==0||sign(sub(mul(v[Math.min(n-1,v.length-1)],v[4*n-1]),mul(v[2*n-1],v[3*n-1])))!==0,"tube perturbs outside separable chart");I.tubeNonchart++}
  U.push({...p,v});}
 let S=new Set,groups=[],gamma=sdelta;while(cmp(gamma,O)<=0){groups.push(gamma);gamma=mul(q(2),gamma);}
 for(let gamma of groups){I.bands++;let side=div(gamma,mul(q((tube?16:8)*k),M)),cells=new Map;
  for(let p of U){let key=p.x.map(x=>floor(div(x,side)).toString()).join(",");if(!cells.has(key))cells.set(key,[]);cells.get(key).push(p);}
  for(let A0 of cells.values()){let E=W.filter(w=>A0.some(p=>{let c=div(dot(p.v,w.w),w.r);return cmp(c,gamma)>=0&&cmp(c,mul(q(2),gamma))<0}));if(!E.length)continue;I.cells++;if(A0.length>1)I.multiParamCells++;I.eligible+=E.length;
   for(let p of A0)for(let q0 of A0)ck(cmp(dist(p.v,q0.v),sq(div(gamma,q(8))))<=0,"actual cell angular diameter");
   let big=E.reduce((a,w)=>cmp(w.r,a.r)>0?w:a,E[0]),R=div(big.r,q(3));S.add(big.id);
   for(let w of E)for(let p of A0){let c=div(dot(p.v,w.w),w.r);ck(cmp(c,mul(q(7,8),gamma))>=0&&cmp(c,mul(q(17,8),gamma))<=0,"eligible band stable across actual cell");I.bandCoverage++;
    if(cmp(w.r,R)<=0){ck(cmp(dot(p.v,big.w),dot(p.v,w.w))>0,"actual largest radius domination");I.dominationRows++}}
   I.dominated+=E.filter(w=>cmp(w.r,R)<=0).length;
   for(let rr of [R,mul(q(2),R)]){let V=E.filter(w=>cmp(w.r,R)>0&&cmp(w.r,rr)>=0&&cmp(w.r,mul(q(2),rr))<0);if(!V.length)continue;let eta=div(mul(del,rr),mul(q(tube?16:8),gamma)),T=greedy(A0,V,rr,eta);I.ringCalls++;for(let w of T)S.add(w.id);
    for(let p of A0){let sel=max(T.map(w=>dot(p.v,w.w))),orig=max(V.map(w=>dot(p.v,w.w)));ck(cmp(sub(orig,sel),div(mul(del,rr),mul(q(8),gamma)))<=0,"actual tube/ordinary support slack after transfer");}
   }
  }
 }
 let T=W.filter(w=>S.has(w.id)).map(w=>inv(w.w)),P=W.map(w=>inv(w.w));
 for(let p of U)for(let i=0;i<W.length;i++){let w=W[i],ss=dot(p.v,w.w),R2=norm(w.w);if(sign(ss)<=0||cmp(sq(ss),mul(del,R2))<=0)continue;
  let lo=div(ss,q(2)),hi=ss;for(let j=0;j<12;j++){let h=div(add(lo,hi),q(2)),f=add(sub(mul(del,R2),mul(q(4),mul(h,ss))),mul(q(4),sq(h)));if(sign(f)<0)lo=h;else hi=h;}
  let Q=scale(p.v,div(O,mul(q(2),lo)));ck(actualBad(Q,P[i],kap),"actual aspect-free physical bad witness");ck(T.some(a=>acc(Q,a)),"actual aspect-free selected neighbor improves");I.actualBadQueries++;I.actualProgress++;}
 I.aspectBanks++;if(tube)I.tubeBanks++;I.stock+=W.length;I.params+=A.length;I.selected+=S.size;
}
for(let b=0;b<8;b++)aspect(b%2?3:2,b,b%3!==0);
console.log(JSON.stringify({I,assertions},null,2));