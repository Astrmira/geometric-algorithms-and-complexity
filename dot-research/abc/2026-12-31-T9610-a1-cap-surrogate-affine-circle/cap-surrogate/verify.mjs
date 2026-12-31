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


let I={stocks:0,vertices:0,originalFacets:0,deletedFacets:0,planeSupportChecks:0,annRetained:0,annContainments:0,maxRetained:0};
function unit1(t){let d=add(O,mul(t,t));return[div(sub(O,mul(t,t)),d),div(mul(q(2),t),d)]}
function rationalCircle(theta){let H=Math.PI/2,mod=(theta%(2*Math.PI)+2*Math.PI)%(2*Math.PI),k=Math.floor(mod/H),a=mod-k*H;let p=unit1(q(Math.round(1e12*Math.tan(a/2)),1000000000000));for(let j=0;j<k;j++)p=[neg(p[1]),p[0]];return p}
function hom(w){let D=w.reduce((a,x)=>a*x[1],1n);return{p:w.map(x=>x[0]*(D/x[1])),D}}
function plus(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function cross3i(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function plane(A,B,C){let u=B.p.map((x,i)=>x*A.D-A.p[i]*B.D),v=C.p.map((x,i)=>x*A.D-A.p[i]*C.D),n=cross3i(u,v),h=plus(n,A.p);if(h<0n){n=n.map(neg=>-neg);h=-h}ck(h>0n,"positive outer support");return{n,h,D:A.D,dsq:q(h*h,A.D*A.D*plus(n,n))}}
function above(pl,P){return plus(pl.n,P.p)*pl.D>pl.h*P.D}
function verifyPlane(pl,W,exclude=null){for(let i=0;i<W.length;i++)if(i!==exclude){I.planeSupportChecks++;ck(!above(pl,W[i]),"actual supporting plane")} }
let records=[];
for(let rh of [q(3,5),q(2,3)])for(let N of [16,32,64,128,256]){
 let rho=Number(rh[0])/Number(rh[1]),r2=rho*rho,c=Math.cos(Math.PI/N),cp=Math.cos(2*Math.PI/N),root=c=>(r2-(1-r2)*c*c)/(r2+(1-r2)*c*c),zc=(root(c)+root(cp))/2;
 let t=Math.sqrt((1-zc)/(1+zc)),[z,r]=unit1(q(Math.round(t*1e12),1000000000000));ck(cmp(z,Z)<0&&cmp(z,neg(rh))>0&&cmp(r,Z)>0,"correct rational latitude");
 let W=[[Z,Z,O],[Z,Z,neg(O)],...Array.from({length:N},(_,i)=>scale(rationalCircle(2*Math.PI*i/N),r).concat([z]))],rho2=mul(rh,rh);I.vertices+=W.length;let G=W.map(hom);ck(W.every(w=>eq(dot(w,w),O)),"all exactly unit points");
 for(let i=0;i<N;i++){
  let A=i+2,B=(i+1)%N+2,top=plane(G[0],G[A],G[B]),bottom=plane(G[1],G[A],G[B]);
  ck(cmp(top.dsq,rho2)>0&&cmp(bottom.dsq,rho2)>0,"original strict ball contains");I.originalFacets+=2;verifyPlane(top,G);verifyPlane(bottom,G);
  let left=(i+N-1)%N+2,right=(i+1)%N+2,newTop=plane(G[0],G[left],G[right]);ck(cmp(newTop.dsq,rho2)<0,"deleted ring vertex loses entire sphere coverage");I.deletedFacets++;verifyPlane(newTop,G,i+2);ck(above(newTop,G[i+2]),"actual removed vertex beyond new facet");
 }
 let k=sub(mul(q(2),rh),O),delta=sub(O,mul(k,k)),bound=add(k,div(delta,q(2))),S=[];
 for(let i=0;i<W.length;i++){let j=S.find(j=>cmp(dot(W[i],W[j]),bound)>=0);if(j===undefined)S.push(i);else I.annContainments++}
 I.annRetained+=S.length;I.maxRetained=Math.max(I.maxRetained,S.length);for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)ck(cmp(dot(W[S[i]],W[S[j]]),bound)<0,"true ANN selected beta packing");
 // For small/medium controls independently verify all actual bad disks using exact selected polyhedron KKT.
 let C=S.map(j=>halfspace(W[j])),lambda=div(O,k);for(let w of W)ck(!dotThreshold(C,w,mul(lambda,lambda)),"actual external ANN exact coverage");
 I.stocks++;records.push({rho:[rh[0].toString(),rh[1].toString()],N,irredundant:N+2,annRetained:S.length,z:z.map(String)})
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
