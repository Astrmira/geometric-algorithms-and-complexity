let assertions=0,bankCases=0,openCases=0,closedCases=0,smallCases=0,deepReferenceCases=0,tangentCases=0,halfspaceCases=0,positiveDepthLabels=0,physicalPowerChecks=0,containmentChecks=0,clearanceChecks=0,boundaryCases=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

function eq(a,b){return a.every((v,i)=>cmp(v,b[i])===0);}
const V=(...x)=>x.map(q=>Array.isArray(q)?q:R(q));
const rho=(n)=>{let n2=norm(n);return x=>minus(x,scale(n,div(mul(R(2),dot(x,n)),n2)));};
const rf=rho(V(1,2,2)),rfi=rho(V(3,-4,12)),tr=V(R(17,3),R(-2,7),R(11,5));
const frames=[{point:x=>x,dir:x=>x},{point:x=>plus(rf(x),tr),dir:rf},{point:x=>plus(rfi(rf(x)),scale(tr,R(-3))),dir:x=>rfi(rf(x))}];
function inside(Q,x,closed){let f=Q.half?sub(dot(Q.e,minus(x,Q.u)),z):sub(distance(x,Q.c),sq(Q.r));return closed?cmp(f,z)<=0:cmp(f,z)<0;}
function atDepth(Q,x,t){if(Q.half)return cmp(neg(dot(Q.e,minus(x,Q.u))),t)>=0;return cmp(Q.r,t)>=0&&cmp(distance(x,Q.c),sq(sub(Q.r,t)))<=0;}
function run(P,Q,x0,expectedD,beta,f,closed,category,u0=null,e0=null){
 P=P.map(f.point);x0=f.point(x0);
 let Q0=Q;if(Q.half)Q={half:true,u:f.point(Q.u),e:f.dir(Q.e)};else Q={c:f.point(Q.c),r:Q.r};
 let H=P.filter(x=>inside(Q,x,closed));ok(H.length>=2,"nontrivial hit trace");ok(H.some(x=>eq(x,x0)),"reference actual hit");
 let D=expectedD,D2=z;for(let [i,j] of choose(H.length,2)){let t=distance(H[i],H[j]);if(cmp(t,D2)>0)D2=t;}ok(cmp(D2,sq(D))===0,"exact hit diameter");
 let T=mul(beta,D),deep=H.filter(x=>atDepth(Q,x,T)),limit=div(mul(R(10),D),beta),center,rad;
 if(!Q.half&&cmp(Q.r,limit)<=0){ok(category==="small","small branch");center=Q.c;rad=Q.r;smallCases++;}
 else if(atDepth(Q,x0,mul(R(2),D))){ok(category==="deep","deep reference branch");center=x0;rad=mul(R(2),D);deepReferenceCases++;
   if(Q.half)ok(cmp(neg(dot(Q.e,minus(center,Q.u))),rad)>=0,"deep halfspace containment");
   else ok(cmp(Q.r,rad)>=0&&cmp(distance(center,Q.c),sq(sub(Q.r,rad)))<=0,"deep ball containment");containmentChecks++;
 }
 else {ok(category==="tangent","near-boundary branch");let u=f.point(u0),e=f.dir(e0),t0=neg(dot(minus(x0,u),e));ok(cmp(norm(e),one)===0&&eq(x0,minus(u,scale(e,t0)))&&cmp(t0,mul(R(2),D))<0,"exact nearby supporting point");
   if(Q.half)ok(eq(e,Q.e)&&cmp(dot(e,minus(u,Q.u)),z)===0,"same exact support plane");
   else ok(eq(u,plus(Q.c,scale(e,Q.r))),"exact sphere boundary supporting point");
   center=minus(u,scale(e,limit));rad=limit;
   if(Q.half)ok(cmp(dot(Q.e,minus(center,Q.u)),neg(rad))===0,"internally tangent halfspace");
   else ok(cmp(Q.r,rad)>0&&cmp(distance(center,Q.c),sq(sub(Q.r,rad)))===0,"internally tangent true original balls");
   tangentCases++;containmentChecks++;
   for(let x of H){ok(cmp(distance(x,u),mul(R(9),sq(D)))<0,"all hits near support");let t=neg(dot(minus(x,u),e));
     if(Q.half)ok(cmp(t,neg(dot(Q.e,minus(x,Q.u))))===0,"halfspace exact depth");
     else {ok(cmp(Q.r,t)>=0||cmp(t,z)>=0,"nonnegative supporting depth");if(cmp(Q.r,t)>=0)ok(cmp(distance(x,Q.c),sq(sub(Q.r,t)))>=0,"support depth dominates radial depth");}
   }
   for(let x of deep){let t=neg(dot(minus(x,u),e)),power=sub(distance(x,center),sq(rad));ok(cmp(t,T)>=0,"deep actual supporting plane");
     ok(cmp(power,sub(distance(x,u),mul(R(2),mul(rad,t))))===0&&cmp(power,z)<0,"true power formula");
     ok(cmp(distance(x,center),sq(sub(rad,div(T,R(2)))))<=0,"new absolute inward depth half");physicalPowerChecks++;
   }
 }
 let eta=div(sq(beta),R(20));for(let x of deep){ok(cmp(distance(x,center),sq(rad))<0,"comparison contains every deep point");ok(cmp(distance(x,center),sq(mul(rad,sub(one,eta))))<=0,"actual relative radial clearance");clearanceChecks++;}
 for(let x of P){if(!inside(Q,x,closed))ok(cmp(distance(x,center),sq(rad))>=0,"no new outside point including open ties");if(!Q.half&&cmp(distance(x,Q.c),sq(Q.r))===0)boundaryCases++;if(Q.half&&cmp(dot(Q.e,minus(x,Q.u)),z)===0)boundaryCases++;}
 if(Q.half)halfspaceCases++;
 positiveDepthLabels+=deep.length;bankCases++;if(closed)closedCases++;else openCases++;
}
let base=[V(R(1,4),0,0),V(R(1,2),R(-1,2),0),V(R(1,2),R(1,2),0),V(R(1,8),R(1,8),0),V(R(3,4),0,R(1,8)),V(R(1,2),0,R(-1,4)),V(R(1,2),0,0),V(0,0,0),V(-1,0,0),V(-2,1,0)];
let small=base.map(x=>x.slice()).filter(x=>cmp(x[0],z)>0);small.push(V(1,0,0),V(2,0,0));
let csmall=zero(3),rsmall=one,x0=V(R(1,4),0,0);
for(let f of frames)for(let closed of [false,true])for(let beta of [one,R(1,2),R(1,4),R(1,10),R(1,100)]){
  // Keep the extremal diameter 1 even when adding a closed boundary point.
  let S=small.filter(x=>cmp(x[0],R(1,2))>=0);let ref=V(R(1,2),0,0);
  run(S,{c:csmall,r:rsmall},ref,one,beta,f,closed,"small");
  for(let r of [R(10000),R(1000000000),R(1000000000000000n)]){
    run(base,{c:V(r,0,0),r},x0,one,beta,f,closed,"tangent",V(0,0,0),V(-1,0,0));
  }
  run(base,{half:true,u:V(0,0,0),e:V(-1,0,0)},x0,one,beta,f,closed,"tangent",V(0,0,0),V(-1,0,0));
  let core=base.filter(x=>cmp(x[0],z)>0);
  run(core,{c:V(0,0,0),r:R(10000)},x0,one,beta,f,closed,"deep");
  run(core,{half:true,u:V(-10,0,0),e:V(-1,0,0)},x0,one,beta,f,closed,"deep");
}
const result={bankCases,openCases,closedCases,smallCases,deepReferenceCases,tangentCases,halfspaceCases,positiveDepthLabels,physicalPowerChecks,containmentChecks,clearanceChecks,boundaryCases,assertions};
console.log(JSON.stringify(result));
