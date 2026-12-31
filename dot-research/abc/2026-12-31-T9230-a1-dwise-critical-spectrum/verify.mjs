// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,bundleComparisons:0,sharpDims:0,thresholdChecks:0,emptyFaces:0,lineFaces:0,pointFaces:0,equalityThresholds:0,goldenThresholds:0};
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
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0};
 let d=a.length;
 for(let A of subsets(C)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}
function faceThreshold(C,p,r){
 if(feasible(C,p))return true;
 let d=p.length;
 for(let A of subsets(C)){if(A.length>d)continue;
  let G=gram(A),mu=solve(G,A.map(c=>c.b)),nu=solve(G,A.map(c=>dot(c.u,p)));if(!mu||!nu)continue;
  let y=combo(A,mu,d),z=vsub(p,combo(A,nu,d)),zz=dot(z,z);
  if(eq(zz,Z)){stats.pointFaces++;if(feasible(C,y)&&cmp(dot(y,y),mul(r,dot(vsub(y,p),vsub(y,p))))>0)return true;continue}
  let lo=null,hi=null,bad=false;
  for(let c of C){let a=dot(c.u,z),b=sub(c.b,dot(c.u,y));if(eq(a,Z)){if(cmp(b,Z)<0){bad=true;break}}else {let t=div(b,a);if(cmp(a,Z)>0){if(hi===null||cmp(t,hi)<0)hi=t}else if(lo===null||cmp(t,lo)>0)lo=t}}
  if(bad||lo!==null&&hi!==null&&cmp(lo,hi)>0){stats.emptyFaces++;continue}
  // max of N-rD along the feasible rational interval.
  let yp=vsub(y,p),aa=mul(sub(O,r),zz),bb=mul(q(2),sub(dot(y,z),mul(r,dot(yp,z)))),cc=sub(dot(y,y),mul(r,dot(yp,yp))),t=div(neg(bb),mul(q(2),aa));
  if(lo!==null&&cmp(t,lo)<0)t=lo;if(hi!==null&&cmp(t,hi)>0)t=hi;
  let F=add(add(mul(aa,mul(t,t)),mul(bb,t)),cc);stats.lineFaces++;if(cmp(F,Z)>0)return true
 }
 return false
}
function compareThreshold(C,p,r){ck(faceThreshold(C,p,r)===dotThreshold(C,p,r),"face-line ratio threshold");stats.thresholdChecks++}
for(let d=2;d<=5;d++)for(let b=0;b<12;b++){
 let N=d+1, V=[];while(V.length<N){let v=Array.from({length:d},()=>q(rnd(9)-4));if(eq(dot(v,v),Z)||V.some(w=>w.every((x,i)=>eq(x,v[i]))))continue;V.push(v)}
 let C=V.map(v=>halfspace(v,q(b%3,2))),p=Array.from({length:d},()=>q(rnd(9)-4));if(eq(dot(p,p),Z))p[0]=O;
 let r=q(4+b%7,2),D=disk(p,r),full=project(C,D.a),best=Z;
 for(let S of subsets(C))if(S.length<=d){let z=project(S,D.a).d2;if(cmp(z,best)>0)best=z;stats.bundleComparisons++;for(let t of [q(5,4),q(2),q(4),q(9)])compareThreshold(S,p,t)}
 ck(eq(best,full.d2),"d-wise distance max");compareThreshold(C,p,r);stats.banks++;stats["d"+d]++
}
for(let d=1;d<=6;d++){let V=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>q(i===j?2:0))),C=V.map(v=>halfspace(v)),p=Array(d).fill(q(3,2)),D=disk(p,q(4));
 let v=project(C,D.a);ck(eq(v.d2,q(d))&&eq(D.r2,q(d))&&v.size===d,"dimension sharp");
 ck(!dotThreshold(C,p,q(4)),"open tangent");for(let j=0;j<d;j++){let S=C.filter((_,i)=>i!==j);ck(eq(project(S,D.a).d2,q(d-1))&&dotThreshold(S,p,q(4)),"all d needed")}stats.sharpDims++;
 compareThreshold(C,p,q(4));compareThreshold(C,p,q(399,100))
}
let C=[halfspace([q(2),Z])],p=[q(2),q(1)];ck(dotThreshold(C,p,q(13,5))&&!dotThreshold(C,p,q(21,8)),"golden critical bounds");compareThreshold(C,p,q(13,5));compareThreshold(C,p,q(21,8));stats.goldenThresholds=2;
console.log(JSON.stringify({...stats,assertions},null,2));