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

seed=489271;
let I={unitTrials:0,unitPairs:0,exactProduct:0,equalityProduct:0,coplanar:0,shellStocks:0,physicalStocks:0,physicalMandatory:0,physicalPairs:0,nonmandatory:0,midpointSeparation:0,strictWitness:0,grazing:0,zeroH:0,maxDimension:0};
function unit(v){let s=dot(v,v),d=add(O,s);return [div(sub(O,s),d),...v.map(x=>div(mul(q(2),x),d))]}
function un(d){return unit(Array.from({length:d-1},()=>q(rnd(41)-20,2+rnd(20))))}
function checkProduct(r,u,s,v,tag){I.unitTrials++;let c=dot(r,u),d=dot(s,v),N=dot(vadd(r,u),vadd(s,v)),Z1=dot(vadd(r,u),vadd(r,u)),Z2=dot(vadd(s,v),vadd(s,v));
 if(cmp(c,Z)<=0||cmp(d,Z)<=0||cmp(N,Z)<0)return false;
 ck([r,u,s,v].every(x=>eq(dot(x,x),O)),"rational unit vector");
 let p=dot(u,s),z=dot(v,r),C2=div(mul(N,N),mul(Z1,Z2)),X=mul(sub(O,mul(c,c)),sub(O,mul(d,d))),L=add(sub(sub(mul(q(2),mul(p,z)),mul(c,d)),mul(q(2),C2)),O);
 // pq≥(1+cd−sqrtX)/2 −1+C2 iff L≥−sqrtX
 ck(cmp(L,Z)>=0||cmp(mul(L,L),X)<=0,"dimension-free midpoint product exact");
 I.unitPairs++;I.exactProduct++;if(cmp(L,Z)<=0&&eq(mul(L,L),X))I.equalityProduct++;
 if(tag==="plane"){I.coplanar++;ck(cmp(L,Z)<=0&&eq(mul(L,L),X),"coplanar aligned equality exact")}
 if(eq(c,O)||eq(d,O))I.zeroH++;
 return true
}
for(let d=2;d<=8;d++){I.maxDimension=d;for(let i=0;i<1800;i++)checkProduct(un(d),un(d),un(d),un(d),"random")}
function rot(v,w,c,s){return vadd(scale(v,c),scale(w,s))}
for(let i=0;i<240;i++){let a=unit([q(rnd(10),20)]),b=unit([q(rnd(10),20)]),m=unit([q(rnd(10),20)]),n=unit([q(rnd(10),20)]); // fixed first midpoint, second rotation; upright tangent
 let e=[O,Z],f=[Z,O],g=n,h=[neg(n[1]),n[0]];
 let r=rot(e,f,a[0],a[1]),u=rot(e,f,a[0],neg(a[1])),s=rot(g,h,b[0],b[1]),v=rot(g,h,b[0],neg(b[1]));
 if(cmp(dot(r,u),Z)>0&&cmp(dot(s,v),Z)>0&&cmp(dot(e,g),Z)>=0)checkProduct(r,u,s,v,"plane")
}
// Certified normalized directions from true rational projection witnesses.
const SCALE=1n<<120n;
function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let z=(y+x/y)>>1n;if(z>=y){ck(y*y<=x&&(y+1n)*(y+1n)>x,"sqrt floor");return y}y=z}}
function sqrb(x){ck(cmp(x,Z)>=0,"sqrt bound domain");let a=isqrt(x[0]*SCALE*SCALE/x[1]);return[q(a,SCALE),q(a+1n,SCALE)]}
function ia(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}
function im(a,b){ck(cmp(a[0],Z)>=0&&cmp(b[0],Z)>=0,"positive interval mult");return[mul(a[0],b[0]),mul(a[1],b[1])]}
function id(a,b){ck(cmp(b[0],Z)>0,"positive dividing interval");if(cmp(a[0],Z)>=0)return[div(a[0],b[1]),div(a[1],b[0])];if(cmp(a[1],Z)<=0)return[div(a[0],b[0]),div(a[1],b[1])];return[div(a[0],b[0]),div(a[1],b[0])]}
function nd(a,b){let x=dot(a,b),d=sqrb(mul(dot(a,a),dot(b,b)));return id([x,x],d)}
function midDot(a,b,c,d){let N=ia(ia(nd(a,c),nd(a,d)),ia(nd(b,c),nd(b,d))),l=ia([q(2),q(2)],im([q(2),q(2)],nd(a,b))),r=ia([q(2),q(2)],im([q(2),q(2)],nd(c,d))),m=im(l,r),L=sqrb(m[0]),U=sqrb(m[1]);return id(N,[L[0],U[1]])}
function bank(W,lambda,b,kind){
 let d=W[0].length,r=mul(lambda,lambda),D=sub(r,O),delta=div(D,r),rho=div(add(O,div(O,lambda)),q(2)),P=W.map(w=>scale(w,div(O,dot(w,w)))),C=W.map(w=>({u:scale(w,q(2)),b:O})),mandatory=[];
 for(let i=0;i<W.length;i++){let B=disk(P[i],r),pr=project(C.filter((_,j)=>j!==i),B.a);
  if(cmp(pr.d2,B.r2)<0){let x=pr.x,w=W[i];ck(cmp(dot(x,w),Z)>0&&cmp(mul(dot(x,w),dot(x,w)),mul(delta,mul(dot(x,x),dot(w,w))))>0,"mandatory actual bad ray");ck(!feasible([C[i]],x)&&feasible(C.filter((_,j)=>j!==i),x),"actual private projection witness");I.strictWitness++;mandatory.push({i,x});
   if(cmp(mul(dot(x,w),dot(x,w)),mul(q(11,10),mul(delta,mul(dot(x,x),dot(w,w)))))<0)I.grazing++;
  }else I.nonmandatory++;
 }
 for(let i=0;i<mandatory.length;i++)for(let j=0;j<i;j++){let a=mandatory[i],b=mandatory[j],v=midDot(W[a.i],a.x,W[b.i],b.x);ck(cmp(v[1],rho)<0,"strict actual mandatory midpoint angular packing outward intervals");I.physicalPairs++;I.midpointSeparation++}
 I.physicalStocks++;I.physicalMandatory+=mandatory.length;if(kind==="shell"){ck(mandatory.length===W.length,"true strict shell all mandatory");I.shellStocks++}
 return {d,b,kind,n:W.length,lambda:Number(lambda[0])/Number(lambda[1]),mandatory:mandatory.length};
}
let records=[];
for(let d=2;d<=7;d++)for(let b=0;b<10;b++){let n=5+b%4,W=[];
 for(let i=0;i<n;i++){let w=un(d),r=b%3===0?O:b%3===1?q(1+rnd(20),10):q(1+rnd(100),20);W.push(scale(w,r))}
 let lam=[q(5,4),q(3,2),q(2),q(5),q(100)][b%5];records.push(bank(W,lam,b,"mixed"))
}
for(let d=2;d<=7;d++){
 let W=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?O:Z));W=W.concat(W.map(w=>w.map(neg)));
 // all antipodal coordinate axes have separation >= π/2, strictly above α for every λ
 records.push(bank(W,q(100),200+d,"shell"))
}
console.log(JSON.stringify({I,stats,assertions,records},null,2));
