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


seed=321789;
let I={banks:0,faceInterior:0,vertices:0,dmax:0,supportChecks:0,polarChecks:0,differentialChecks:0,stationarySubsets:0,singularStationary:0,validStationary:0,enumeratedOpt:0,convexCombos:0,positiveCombo:0,zeroGradient:0};
function unit(v){let s=dot(v,v),d=add(O,s);return [div(sub(O,s),d),...v.map(x=>div(mul(q(2),x),d))]}
function basis(d,m){let E=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?O:Z)),v=vsub(E[0],m),s=dot(v,v);if(eq(s,Z))return E;return E.map(x=>vsub(x,scale(v,div(mul(q(2),dot(v,x)),s))))}
function reflect(m,x){return vsub(scale(m,mul(q(2),dot(m,x))),x)}
function quad(m,x){return dot(x,reflect(m,x))}
function grad(m,p){let a=dot(m,p);return scale(vsub(p,scale(m,a)),div(mul(q(2),a),quad(m,p)))}
function hess(m,p,v){let a=dot(m,p),b=dot(v,p),Q=quad(m,p),v2=dot(v,v);return sub(div(mul(q(2),sub(mul(b,b),mul(mul(a,a),v2))),Q),div(mul(q(8),mul(mul(a,a),mul(b,b))),mul(Q,Q)))}
function* active(C,d,start=0,A=[]){if(A.length)yield A;if(A.length===d)return;for(let i=start;i<C.length;i++)yield* active(C,d,i+1,A.concat([C[i]]))}
function enumOpt(m,W){let opt=Z;
 for(let V of active(W,m.length+1)){I.stationarySubsets++;let n=V.length,M=V.map(x=>V.map(y=>dot(x,reflect(m,y))).concat([q(-1)]));M.push(Array(n).fill(O).concat([Z]));let sol=solve(M,Array(n).fill(Z).concat([O]));if(!sol){I.singularStationary++;continue}
  let w=sol.slice(0,n);if(w.some(x=>cmp(x,Z)<0))continue;let p=V.reduce((s,x,i)=>vadd(s,scale(x,w[i])),zero(m.length)),Q=quad(m,p);if(cmp(dot(m,p),Z)<=0||cmp(Q,Z)<=0)continue;I.validStationary++;if(cmp(Q,opt)>0)opt=Q
 }return opt
}
let records=[];
for(let d=2;d<=7;d++)for(let b=0;b<(d<=4?5:7);b++){
 let m=unit(Array.from({length:d-1},()=>q(rnd(31)-15,17+rnd(10)))),B=basis(d,m);ck(eq(dot(m,m),O)&&B.every((x,i)=>B.every((y,j)=>eq(dot(x,y),i===j?O:Z))),"rational orthogonal basis");
 let A=q(1+b%3),T=b%4===0?Z:q(1+b%2,4),p=vadd(scale(m,A),scale(B[1],T)),n=reflect(m,p),Q=quad(m,p),R2=dot(p,p),c=div(Q,R2);ck(cmp(Q,Z)>0&&cmp(dot(m,p),Z)>0,"positive future point");
 let f=b%(d),W=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?q(1,100):Z));W=W.concat(W.map(x=>x.map(neg)));
 if(f===0){W.push(p);I.vertices++}else{I.faceInterior++;let tangent=[vadd(scale(m,T),scale(B[1],A)),...B.slice(2)].slice(0,f),sum=zero(d);for(let x of tangent){x=scale(x,q(1,7));W.push(vadd(p,x));sum=vadd(sum,x)}W.push(vsub(p,sum))}
 for(let w of W){ck(cmp(dot(n,w),Q)<=0,"exact Lorentz KKT support");I.supportChecks++}
 let pd=scale(n,div(O,Q));for(let w of W){ck(cmp(dot(w,pd),O)<=0,"polar exact feasible");I.polarChecks++}ck(eq(dot(pd,p),O)&&eq(quad(m,pd),div(O,Q)),"polar reciprocal exact");
 let G=grad(m,p),Gd=grad(m,pd);ck(eq(dot(G,m),Z)&&G.every((x,i)=>eq(x,neg(Gd[i]))),"polar gradient sign");ck(eq(mul(mul(c,c),add(O,dot(G,G))),O),"gradient radial-normal cos identity");I.differentialChecks+=2;
 for(let j=1;j<d;j++){let h=hess(m,p,B[j]),target=j===1?neg(div(q(2),mul(c,c))):neg(add(O,div(O,c)));ck(eq(h,target),"exact spherical Hessian eigenvalue");I.differentialChecks++}
 if(eq(T,Z))I.zeroGradient++;
 if(d<=4){let opt=enumOpt(m,W);ck(eq(opt,Q),"independent exhaustive stationary Lorentz max");I.enumeratedOpt++}
 for(let k=0;k<80;k++){let a=W.map(()=>q(rnd(16))),total=a.reduce(add,Z);if(eq(total,Z))continue;let x=W.reduce((s,w,i)=>vadd(s,scale(w,div(a[i],total))),zero(d)),qv=quad(m,x);I.convexCombos++;
  if(cmp(dot(m,x),Z)>0&&cmp(qv,Z)>0){I.positiveCombo++;ck(cmp(qv,Q)<=0,"random rational future convex combo below max")}
 }
 I.dmax=Math.max(I.dmax,d);I.banks++;records.push({d,b,f,points:W.length,positiveValueSquared:Q.map(String),c:c.map(String),gradientNormSquared:dot(G,G).map(String)})
}
console.log(JSON.stringify({I,assertions,records},null,2));
