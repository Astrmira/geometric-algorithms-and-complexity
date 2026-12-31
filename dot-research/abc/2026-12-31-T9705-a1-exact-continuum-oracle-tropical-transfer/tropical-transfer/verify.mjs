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


seed=412567;
let I={stocks:0,tangentMaxDimension:0,queries:0,strictBad:0,exactIncidences:0,greedySelected:0,mintyPairs:0,cycleRows:0,patchCopies:0,foreignTests:0,periodicMandatoryRows:0};
function inv(w){return scale(w,div(O,dot(w,w)))}
function P(x,y,t){let a=vsub(x,t);return sub(y,div(dot(a,a),q(2)))}
function env(X,Y,t){let i=0;for(let j=1;j<X.length;j++)if(cmp(P(X[j],Y[j],t),P(X[i],Y[i],t))>0)i=j;return i}
function embed(X,Y,e){let E=mul(e,e);return X.map((x,i)=>scale(x,e).concat([add(O,mul(E,sub(Y[i],div(dot(x,x),q(2)))))]))}
function witness(X,Y,t,e,eta,W=null,R=null){
 let E=mul(e,e),lambda=add(O,div(E,q(2))),W0=embed(X,Y,e),i=env(X,Y,t),v=scale(t,e).concat([O]),h=sub(dot(v,W0[i]),mul(E,add(q(1,4),eta))),Q=scale(v,div(O,mul(q(2),h)));if(R){Q=R(Q);W0=W0.map(R)}
 let p=inv(W0[i]);ck(cmp(dot(Q,Q),mul(mul(lambda,lambda),dot(vsub(Q,p),vsub(Q,p))))>0,"actual original open bad ray");I.strictBad++;
 let accepted=[];for(let j=0;j<X.length;j++){let a=cmp(sub(P(X[i],Y[i],t),P(X[j],Y[j],t)),add(q(1,4),eta))<0,b=cmp(dot(vsub(Q,inv(W0[j])),vsub(Q,inv(W0[j]))),dot(Q,Q))<0;ck(a===b,"exact local affine incidence true geometry");I.exactIncidences++;if(b)accepted.push(j)}
 I.queries++;return{i,accepted,Q,W0}
}
function greedy(X,Y,T){let S=[];for(let t of T){let j=env(X,Y,t),val=P(X[j],Y[j],t),covered=S.some(s=>cmp(sub(val,P(X[s.i],Y[s.i],t)),q(1,4))<=0);if(covered)continue;
 for(let s of S){let a=vsub(X[j],X[s.i]),b=vsub(t,s.t),m=scale(vadd(a,b),q(1,2));ck(cmp(dot(a,b),q(1,4))>0&&cmp(dot(m,m),q(1,4))>0,"local Minkowski/Minty packing gap");I.mintyPairs++}S.push({i:j,t})
 }I.greedySelected+=S.length
}
let records=[];
for(let m=1;m<=5;m++)for(let b=0;b<10;b++){
 let X=[],Y=[];for(let i=0;i<12;i++){let x=Array.from({length:m},()=>q(rnd(31)-15,7));if(X.some(a=>a.every((v,j)=>eq(v,x[j]))))continue;X.push(x);Y.push(q(rnd(15)-7,20))}
 let T=Array.from({length:30},()=>Array.from({length:m},()=>q(rnd(31)-15,11))),e=q(1,500),eta=q(1,200);for(let t of T)witness(X,Y,t,e,eta);greedy(X,Y,T);I.stocks++;I.tangentMaxDimension=Math.max(I.tangentMaxDimension,m);records.push({m,n:X.length,queries:T.length})
}
let X=[[q(7,20),Z],[q(-7,40),q(303,1000)],[q(-7,40),q(-303,1000)]],Y=X.map(x=>div(dot(x,x),q(2))),T=X.map(([a,b])=>scale([sub(mul(q(3,5),a),mul(q(4,5),b)),add(mul(q(4,5),a),mul(q(3,5),b))],q(11,7)));
for(let i=0;i<3;i++){let f=witness(X,Y,T[i],q(1,1000),q(1,100));let ex=[i,(i+1)%3].sort((a,b)=>a-b);ck(f.accepted.length===2&&f.accepted.every((j,k)=>j===ex[k]),"true tangent directed cycle incidence");I.cycleRows++}
let lattice=Array.from({length:21},(_,i)=>[q(71*(i-10),100)]),Y0=lattice.map(()=>Z);for(let i=0;i<21;i++){let f=witness(lattice,Y0,lattice[i],q(1,5000),q(1,2000));ck(f.accepted.length===1&&f.accepted[0]===i,"periodic strict packing local mandatory row");I.periodicMandatoryRows++}
// Multiple rationally rotated 3D patches, cross-patch exclusion checked in actual original coordinates.
let X1=Array.from({length:9},(_,i)=>[q(i%3-1,2),q(Math.floor(i/3)-1,2)]),Y1=X1.map((x,i)=>q(i%4-1,20)),T1=X1.map(x=>vadd(x,[q(1,10),q(-1,20)])),e=q(1,2000),eta=q(1,100),patches=[];
function circ(i){let t=q(i-5,200),D=add(O,mul(t,t));return [div(sub(O,mul(t,t)),D),div(mul(q(2),t),D)]}
for(let i=0;i<12;i++){let [a,b]=circ(i),R=v=>[add(mul(a,v[0]),mul(b,v[2])),v[1],sub(mul(a,v[2]),mul(b,v[0]))],W=embed(X1,Y1,e).map(R);patches.push({R,W});I.patchCopies++}
for(let i=0;i<patches.length;i++)for(let t of T1){let f=witness(X1,Y1,t,e,eta,null,patches[i].R);for(let j=0;j<patches.length;j++)if(j!==i)for(let w of patches[j].W){let p=inv(w);ck(cmp(dot(vsub(f.Q,p),vsub(f.Q,p)),dot(f.Q,f.Q))>=0,"actual foreign patch does not improve");I.foreignTests++}}
console.log(JSON.stringify({I,assertions,records},null,2));
