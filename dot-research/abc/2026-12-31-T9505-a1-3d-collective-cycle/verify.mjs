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

function F(a){return Number(a[0])/Number(a[1])}
let X=[[q(7,20),Z],[q(-7,40),q(303,1000)],[q(-7,40),q(-303,1000)]],T=X.map(([a,b])=>scale([sub(mul(q(3,5),a),mul(q(4,5),b)),add(mul(q(4,5),a),mul(q(3,5),b))],q(11,7)));
// from true rational projection witnesses.
const SCALE=1n<<120n;
function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y){ck(y*y<=x&&(y+1n)*(y+1n)>x,"sqrt floor");return y}y=z}}
function sqrb(x){ck(cmp(x,Z)>=0,"sqrt bound domain");let a=isqrt(x[0]*SCALE*SCALE/x[1]);return[q(a,SCALE),q(a+1n,SCALE)]}
function ia(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}
function im(a,b){ck(cmp(a[0],Z)>=0&&cmp(b[0],Z)>=0,"positive interval mult");return[mul(a[0],b[0]),mul(a[1],b[1])]}
function id(a,b){ck(cmp(b[0],Z)>0,"positive dividing interval");if(cmp(a[0],Z)>=0)return[div(a[0],b[1]),div(a[1],b[0])];if(cmp(a[1],Z)<=0)return[div(a[0],b[0]),div(a[1],b[1])];return[div(a[0],b[0]),div(a[1],b[0])]}
function nd(a,b){let x=dot(a,b),d=sqrb(mul(dot(a,a),dot(b,b)));return id([x,x],d)}
function midDot(a,b,c,d){let N=ia(ia(nd(a,c),nd(a,d)),ia(nd(b,c),nd(b,d))),l=ia([q(2),q(2)],im([q(2),q(2)],nd(a,b))),r=ia([q(2),q(2)],im([q(2),q(2)],nd(c,d))),m=im(l,r),L=sqrb(m[0]),U=sqrb(m[1]);return id(N,[L[0],U[1]])}

let I={stocks:0,cycleRows:0,guardRows:0,midpointPairs:0,radialPairs:0,activeProjection:0,mandatoryGuards:0,dispensableTargets:0,exactMaskChecks:0,exactMaskTargets:0,smallRange:0};
function str(a){return a.map(x=>x.toString())}let out=[];
let a=q(13,50),b=q(39,100);
for(let m of [4,8,16,20,32,64,128,256,1024,4096]){let e=q(1,m),E=mul(e,e),lambda=add(O,div(E,q(2))),r=mul(lambda,lambda),D=sub(r,O),rho=div(add(O,div(O,lambda)),q(2));
 let W=X.map(x=>scale(x,e).concat([O])).concat(X.map(x=>scale(x,mul(q(2),e)).concat([sub(O,mul(b,E))]))),P=W.map(w=>scale(w,div(O,dot(w,w)))),C=W.map(w=>({u:scale(w,q(2)),b:O})),mand=[],queries=[];
 for(let i=0;i<W.length;i++){
  let B=disk(P[i],r),pr=project(C.filter((_,j)=>j!==i),B.a),yes=cmp(pr.d2,B.r2)<0;ck(yes===(i>=3),"exact individual mandatory classification");
  if(i<3){I.dispensableTargets++;let j=(i+1)%3,k=(i+2)%3,d=vsub(X[j],X[k]),V=solve([X[i],d],[O,Z]),den=sub(q(5),mul(b,E)),Q=scale(V,div(mul(b,e),den)).concat([div(q(5),mul(q(2),den))]);ck(Q.every((x,i)=>eq(x,pr.x[i])),"derived analytic active projection exact");let active=pr.A.map(h=>C.indexOf(h)).sort((a,b)=>a-b),expected=[j,k,i+3].sort((a,b)=>a-b);ck(active.every((x,i)=>x===expected[i])&&active.length===3,"three named KKT constraints");I.activeProjection++}else I.mandatoryGuards++;
  mand.push({i,mandatory:yes,margin:str(sub(pr.d2,B.r2)),active:pr.A.map(h=>C.indexOf(h)),scaledLambdas:pr.lam.map(l=>str(mul(q(2),mul(E,l))))})
 }
 for(let i=0;i<(m<20?3:6);i++){
  let t=i<3?T[i]:scale(X[i-3],q(m<20?6:10)),v=scale(t,e).concat([O]),h=sub(dot(v,W[i]),mul(a,E)),Q=scale(v,div(O,mul(q(2),h)));
  ck(cmp(dot(Q,Q),mul(r,dot(vsub(Q,P[i]),vsub(Q,P[i]))))>0,"true open bad query m="+m+" i="+i);
  let coverage=W.map((w,j)=>cmp(mul(q(2),dot(Q,w)),O)>0?j:null).filter(x=>x!==null);
  let expected=i<3?[i,(i+1)%3].sort((a,b)=>a-b):[i];ck(coverage.length===expected.length&&coverage.every((x,k)=>x===expected[k]),"exact coverage incidence");if(i<3)I.cycleRows++;else I.guardRows++;
  queries.push({i,v,Q,coverage})
 }
 for(let i=0;i<3;i++)for(let j=0;j<i;j++){
  let mid=midDot(W[i],queries[i].v,W[j],queries[j].v),rad=nd(W[i],W[j]);
  if(m>=20){ck(cmp(mid[0],rho)>0,"cycle midpoints strictly closer than packing separation m="+m);I.midpointPairs++;}
  ck(cmp(rad[0],rho)>0,"cycle radial directions strictly closer than packing separation");I.radialPairs++;
 }
 let best=6,winners=[];
 if([4,20,4096].includes(m)){for(let mask=0;mask<64;mask++){let S=C.filter((_,i)=>mask&(1<<i));I.exactMaskChecks++;let all=true;for(let i=0;i<6;i++){I.exactMaskTargets++;if(dotThreshold(S,P[i],r)){all=false;break}}if(all){if(S.length<best){best=S.length;winners=[]}if(S.length===best)winners.push(mask)}}ck(best===5&&winners.length===3,"independent exhaustive true optimum and three minimizers")}
 if(m>=20)I.smallRange++;I.stocks++;out.push({m,lambda:str(lambda),mandatory:mand,queries:queries.map(x=>({i:x.i,coverage:x.coverage})),exhaustive:([4,20,4096].includes(m)?{best,winners}:null)})
}
console.log(JSON.stringify({I,stats,assertions,records:out},null,2));
