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
function abs(a){return cmp(a,Z)<0?neg(a):a}
function atLeastRadiusSquared(d2,c2,B,t){let X=sub(sub(d2,mul(mul(B,B),c2)),mul(t,t)),Y=mul(q(2),mul(B,t));return cmp(X,Z)>=0&&cmp(mul(X,X),mul(mul(Y,Y),c2))>=0}
function centerBall(P){let d=P[0].length,c=scale(P.reduce((z,p)=>vadd(z,p),zero(d)),q(1,P.length)),r=Z;for(let p of P){let d1=vsub(p,c).reduce((s,x)=>add(s,abs(x)),Z);if(cmp(d1,r)>0)r=d1}for(let p of P)ck(cmp(dot(vsub(p,c),vsub(p,c)),mul(r,r))<=0,"group containment");return{c,r}}
function group(C,c,r,lambda){let R2=mul(lambda,lambda),D=sub(R2,O),A=div(R2,D),B=div(lambda,D),t=mul(add(A,B),r),a=scale(c,A),c2=dot(c,c);
 if(eq(c2,Z)&&eq(r,Z)){stats.zeroGroup++;return{ok:true,zero:true,A:[],lam:[]}}
 let pr=project(C,a),ok=atLeastRadiusSquared(pr.d2,c2,B,t);
 if(!ok)return{ok:false};
 let n=vsub(a,pr.x),b=pr.A.reduce((v,h,i)=>add(v,mul(h.b,pr.lam[i])),Z),n2=dot(n,n),slack=sub(dot(n,a),b);
 ck(cmp(n2,Z)>0&&cmp(slack,Z)>=0&&atLeastRadiusSquared(div(mul(slack,slack),n2),c2,B,t),"dual sparse cert");stats.dualChecks++;
 ck(pr.lam.every(x=>cmp(x,Z)>=0)&&eq(slack,n2),"active separator");
 ck(n.every((x,i)=>eq(x,combo(pr.A,pr.lam,c.length)[i])),"normal combo");
 return{ok:true,A:pr.A,lam:pr.lam}
}
function allSafe(C,P,lambda){let r=mul(lambda,lambda);return P.every(p=>!dotThreshold(C,p,r))}
function tree(C,P,lambda,eta,V){let {c,r}=centerBall(P),R=group(C,c,r,lambda);stats.groupsVisited++;
 if(R.ok){stats.groupsCertified++;stats.prunedMembers+=P.length;stats.maxGroup=Math.max(stats.maxGroup,P.length);
  let truth=allSafe(C,P,lambda);stats.directLeafChecks+=P.length;ck(truth,"certified group true");
  if(!R.zero){ck(R.A.length<=c.length&&allSafe(R.A,P,lambda),"sparse group replay");stats.witnessReplays++;
   // Keep only sparse certificate constraints, reduce eta (b by eta) and enlarge lambda.
   let easy=R.A.map(h=>({u:h.u,b:sub(h.b,eta)})),ll=add(lambda,q(1,3));ck(allSafe(easy,P,ll),"looser lambda / easier eta reuse");stats.reuseChecks++;
  }
  return true
 }
 if(P.length===1){stats.leafExact++;let truth=allSafe(C,P,lambda);stats.directLeafChecks++;ck(!truth,"leaf exact");return false}
 let d=c.length,k=0,span=Z;for(let j=0;j<d;j++){let lo=P[0][j],hi=lo;for(let p of P){if(cmp(p[j],lo)<0)lo=p[j];if(cmp(p[j],hi)>0)hi=p[j]}let w=sub(hi,lo);if(cmp(w,span)>0){k=j;span=w}}
 let S=P.slice().sort((a,b)=>cmp(a[k],b[k])),mid=S.length>>1,a=tree(C,S.slice(0,mid),lambda,eta,V),b=tree(C,S.slice(mid),lambda,eta,V);if(a&&b)stats.coarseRejectedButAllSafe++;return a&&b
}
for(let d=2;d<=5;d++)for(let b=0;b<14;b++){
 let eta=q(b%3,2),lambda=q(2+b%3,1+b%2);if(cmp(lambda,O)<=0)lambda=q(3,2);
 let V=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>q(i===j?2:0)));
 if(b%3!==0)for(let i=0;i<d;i++)V.push(V[i].map(neg));
 let C=V.map(v=>halfspace(v,eta)),P=[];
 for(let i=0;i<20;i++){let p=Array.from({length:d},(_,j)=>q((b%4===0?15:0)+rnd(7)-3));if(b%4===1)p[0]=q(10+rnd(5));if(eq(dot(p,p),Z))p[0]=O;P.push(p)}
 let g=tree(C,P,lambda,eta,V),truth=allSafe(C,P,lambda);ck(g===truth,"tree exact");if(truth)stats.allRowsSafe++;
 stats.banks++;stats["d"+d]++
}
let C=[halfspace([q(2),Z]),halfspace([q(-2),Z])],P=[[q(-3),Z],[q(3),Z]];ck(!group(C,[Z,Z],q(3),q(2)).ok&&allSafe(C,P,q(2)),"coarse false alarm not row failure");ck(tree(C,P,q(2),Z,[])===true,"split restores exact");
let c=[q(10),Z],r=q(1),C2=[halfspace([q(2),Z])];ck(group(C2,c,r,q(2)).ok,"far group prune");
console.log(JSON.stringify({...stats,assertions},null,2));