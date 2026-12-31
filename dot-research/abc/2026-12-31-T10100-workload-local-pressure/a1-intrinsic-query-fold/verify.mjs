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
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}let I={banks:0,ambientDims:0,exactRows:0,foldRows:0,actualBadPairs:0,exactBadPairs:0,foldedBadPairs:0,queryRows:0,actualBadQueries:0,exactBadQueries:0,reducedMasks:0,reducedExactDegree:0,reducedFoldDegree:0,projectedZero:0,sharpRows:0};let assertions2=0;function chk(x,m){assertions2++;if(!x)throw Error(m);}
const sq=x=>mul(x,x),sum=a=>a.reduce(add,Z);function unit(t){let a=dot(t,t),b=add(O,a);return [...t.map(x=>div(mul(q(2),x),b)),div(sub(O,a),b)];}
function dist(a,b){let d=vsub(a,b);return dot(d,d);}
function vec(n,B){return Array.from({length:n},()=>q(rnd(2*B+1)-B,10));}
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function select(P,r){let n=P.length,targets=[];
 // each bad disk is excluded by some <=small-dimension active subset; direct masks checked using exact KKT.
 let best=null;for(let count=1;count<=n&&best===null;count++)for(let a=1;a<1<<n;a++)if(pop(a)===count){let C=P.filter((_,j)=>a>>j&1).map(x=>halfspace(x)),good=true;I.reducedMasks++;
  for(let i=0;i<n;i++)if(!(a>>i&1)&&dotThreshold(C,P[i],r)){good=false;break;}
  if(good){best=Array.from({length:n},(_,i)=>i).filter(i=>a>>i&1);break;}
 }chk(best!==null,"reduced admissible optimum found");return best;
}
function checkBank(d,k,lambda,eps,b){let N=6+b%3,k0=div(O,lambda),ke=add(k0,mul(q(2),eps)),r=sq(lambda),re=div(O,sq(ke)),W=[],F=[],P0=[],labels=[];
 for(let i=0;i<N;i++){let v=vec(k,30),R=q(i%3===0?1+rnd(3):1+rnd(20),10);if(i===0&&b%2===0)v=zero(k);
  let w=scale(unit(vec(d-k-1,10)),R),p=v.concat(w);if(W.some(x=>eq(dist(x,p),Z))){i--;continue;}
  W.push(p);F.push(v.concat([neg(R)]));if(cmp(dot(v,v),Z)>0){let z=scale(v,div(dot(p,p),dot(v,v)));if(P0.every(x=>!eq(dist(x,z),Z))){P0.push(z);labels.push(i);}}else I.projectedZero++;
  chk(eq(dot(w,w),sq(R)),"rational physical residual norm");}
 let fx=select(F,re),x0=select(P0,r).map(i=>labels[i]);I.reducedFoldDegree+=fx.length;I.reducedExactDegree+=x0.length;
 for(let j=0;j<80;j++){let v= j%2===0?vadd(W[j%N].slice(0,k),vec(k,2)):vec(k,25),vmax=v.reduce((m,x)=>cmp(x[0]<0n?neg(x):x,m)>0?(x[0]<0n?neg(x):x):m,Z),H=j%4===0?Z:mul(eps,div(vmax,q(2))),h=scale(unit(vec(d-k-1,10)),H),Q=v.concat(h),Qfold=v.concat([H]),Q2=dot(Q,Q),bad=false,bad0=false;
  chk(eq(dot(h,h),sq(H))&&cmp(sq(H),mul(sq(eps),Q2))<=0&&eq(dot(Qfold,Qfold),Q2),"actual angular tube and preserved source norm");
  for(let i=0;i<N;i++){let D=dist(Q,W[i]),D2=dist(Qfold,F[i]),z=sub(sub(D2,D),mul(q(4),sq(H)));chk(cmp(D2,D)>=0&&(cmp(z,Z)<=0||cmp(sq(z),mul(q(16),mul(sq(H),D)))<=0),"exact real folded distance bracket");
   chk(!(cmp(D2,Q2)<0)||cmp(D,Q2)<0,"folded improvement implies actual");I.foldRows++;
   if(cmp(mul(r,D),Q2)<0){bad=true;I.actualBadPairs++;chk(cmp(mul(re,D2),Q2)<0,"actual original bad implies folded bad");I.foldedBadPairs++;}
   if(eq(H,Z)){let v0=W[i].slice(0,k),vv=dot(v0,v0);if(cmp(vv,Z)>0){let pp=scale(v0,div(dot(W[i],W[i]),vv)),DD=dist(v,pp);
    chk((cmp(D,Q2)<0)===(cmp(DD,Q2)<0),"fictitious radial improvement equivalence");
    if(cmp(mul(r,D),Q2)<0){chk(cmp(mul(r,DD),Q2)<0,"exact subspace bad transfer");I.exactBadPairs++;}I.exactRows++;
   }else chk(cmp(D,Q2)>0,"zero projection never improving");}
  }
  if(bad){I.actualBadQueries++;chk(fx.some(i=>cmp(dist(Q,W[i]),Q2)<0),"selected actual folded neighbors certify physical query");
   if(eq(H,Z)){I.exactBadQueries++;chk(x0.some(i=>cmp(dist(Q,W[i]),Q2)<0),"selected exact intrinsic neighbors certify original");}}
  I.queryRows++;
 }I.banks++;I.ambientDims+=d;
}
for(let d of [3,5,8,12])for(let k of [1,2])for(let b=0;b<3;b++)checkBank(d,k,b%2?q(5):q(2),b%2?q(1,10):q(1,20),b);
// sharp opposite fold: actual residuals aligned; bound tight up to the chosen strict original badness.
for(let [a,h,kap] of [[q(12,13),q(5,13),q(1,5)],[q(24,25),q(7,25),q(1,4)],[q(40,41),q(9,41),q(1,3)]]){
 for(let b=1;b<=5;b++){let kp=sub(kap,q(1,100*b)),Q=[a,h],p=[a,add(h,kp)],F=[a,neg(add(h,kp))],D=dist(Q,p),D2=dist(Q,F);chk(eq(dot(Q,Q),O)&&eq(D,sq(kp))&&eq(D2,sq(add(kp,mul(q(2),h)))),"actual exact opposite-fold extremal");I.sharpRows++;}
}
console.log(JSON.stringify({I,assertions:assertions2+assertions,projectionStats:stats},null,2));