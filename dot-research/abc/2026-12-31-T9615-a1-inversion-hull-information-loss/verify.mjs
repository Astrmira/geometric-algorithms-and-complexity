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


let I={stocks:0,originalNeighbors:0,augmentedNeighbors:0,containment:0,actualOriginalCoverage:0,actualAugmentedCoverage:0,guardRows:0,horizontalRows:0,originalMasks:0,augmentedMasks:0,maskTargetChecks:0,maxRatio:0,maxCode:0};
function circle(theta){let H=Math.PI/2,mod=(theta%(2*Math.PI)+2*Math.PI)%(2*Math.PI),k=Math.floor(mod/H),a=mod-k*H,t=q(Math.round(1e12*Math.tan(a/2)),1000000000000),d=add(O,mul(t,t)),p=[div(sub(O,mul(t,t)),d),div(mul(q(2),t),d)];for(let j=0;j<k;j++)p=[neg(p[1]),p[0]];return p}
function inv(x){return scale(x,div(O,dot(x,x)))}
function row(Y,W,i,lambda,expected){let Q=inv(Y),p=inv(W[i]),r=mul(lambda,lambda);ck(cmp(dot(Q,Q),mul(r,dot(vsub(Q,p),vsub(Q,p))))>0,"actual original bad query");let got=[];for(let j=0;j<W.length;j++){let v=inv(W[j]);if(cmp(dot(vsub(Q,v),vsub(Q,v)),dot(Q,Q))<0)got.push(j)}ck(expected.length===got.length&&expected.every((j,k)=>j===got[k]),"actual original strict acceptance incidence")}
function maskMin(W,lambda,aug){let P=W.map(inv),C=W.map(w=>({u:scale(w,q(2)),b:O})),r=mul(lambda,lambda),best=W.length;for(let mask=0;mask<(1<<W.length);mask++){let S=C.filter((_,j)=>mask&(1<<j));if(aug)I.augmentedMasks++;else I.originalMasks++;let ok=true;for(let p of P){I.maskTargetChecks++;if(dotThreshold(S,p,r)){ok=false;break}}if(ok)best=Math.min(best,S.length)}return best}
let records=[];
for(let d=2;d<=5;d++)for(let lambda of [q(5,4),q(2),q(10),q(17,16),q(65,64)]){
 let k=div(O,lambda),delta=sub(O,mul(k,k)),rho=div(add(O,k),q(2)),B=div(q(2),delta),D=mul(q(3),B),X=[];
 if(d===2)X=[[O],[q(-1)]];
 else {let M=Math.ceil(2*Math.PI/Math.acos(Number(rho[0])/Number(rho[1])))-1;for(let i=0;i<M;i++)X.push(circle(2*Math.PI*i/M).concat(Array(d-3).fill(Z)));for(let i=2;i<d-1;i++){let a=Array(d-1).fill(Z);a[i]=O;X.push(a,a.map(neg))}}
 for(let i=0;i<X.length;i++)for(let j=0;j<i;j++)ck(cmp(dot(X[i],X[j]),rho)<0,"strict horizontal code");
 let N=X.length,gp=Array(d-1).fill(Z).concat([D]),gm=Array(d-1).fill(Z).concat([neg(D)]),W=[gp,gm];for(let x of X)W.push(x.concat([B]),x.concat([neg(B)]));let Wp=W.concat(X.map(x=>x.concat([Z]))),guards=[{u:scale(gp,q(2)),b:O},{u:scale(gm,q(2)),b:O}],r=mul(lambda,lambda);
 for(let i=0;i<W.length;i++){ck(!dotThreshold(guards,inv(W[i]),r),"actual finite original coverage by two guards");I.actualOriginalCoverage++}
 for(let i=2;i<W.length;i++){let g=i%2===0?gp:gm,w=W[i],Y=sub(mul(q(2),dot(g,w)),mul(delta,dot(w,w)));ck(cmp(Y,Z)>0&&cmp(mul(Y,Y),mul(q(4),mul(mul(k,k),mul(dot(g,g),dot(w,w)))))>0,"strict exact guard contains endpoint small ball");I.containment++}
 for(let W0 of [W,Wp]){row(gp,W0,0,lambda,[0]);row(gm,W0,1,lambda,[1]);I.guardRows+=2}
 for(let i=0;i<N;i++){let x=X[i],h0=div(sub(O,k),q(2));for(let j=0;j<N;j++)if(i!==j&&cmp(dot(x,X[j]),h0)>0)h0=dot(x,X[j]);let h=div(add(h0,rho),q(2)),Y=scale(x,mul(q(2),h)).concat([Z]);row(Y,Wp,W.length+i,lambda,[2+2*i,3+2*i,W.length+i]);I.horizontalRows++;
  // independent own midpoint constraints; all other targets already tested against the guards.
  ck(!dotThreshold([{u:scale(Wp[W.length+i],q(2)),b:O}],inv(Wp[W.length+i]),r),"actual midpoint covers self");I.actualAugmentedCoverage++;
 }
 if(d===2){ck(maskMin(W,lambda,false)===2&&maskMin(Wp,lambda,true)===2+N,"exhaustive exact degrees")}
 I.stocks++;I.originalNeighbors+=W.length;I.augmentedNeighbors+=Wp.length;I.maxRatio=Math.max(I.maxRatio,(2+N)/2);I.maxCode=Math.max(I.maxCode,N);
 records.push({d,lambda:lambda.map(String),horizontalCode:N,original:2,augmented:2+N,ratio:(2+N)/2})
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
