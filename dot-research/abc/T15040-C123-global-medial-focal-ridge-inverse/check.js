let assertions=0,finitePowerChecks=0,rawQuarticChecks=0,negativeCorrectedChecks=0,positiveCorrectedChecks=0,cubicSignChecks=0,exactEmptySphereChecks=0,zeroCorrectedSphereChecks=0,halfspaceQuarticChecks=0,growingAffineChecks=0,convexOutsideChecks=0;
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

const V=(...x)=>x.map(q=>Array.isArray(q)?q:R(q));
const pow=(c,r,x)=>sub(distance(c,x),sq(r));
function gjet(K,u,v){
  let u2=sq(u),v2=sq(v),u3=mul(u2,u),v3=mul(v2,v);
  let quad=div(add(mul(K.k1,u2),mul(K.k2,v2)),R(2));
  let cubic=add(add(div(mul(K.a,u3),R(6)),div(mul(K.b,mul(u2,v)),R(2))),add(div(mul(K.c,mul(u,v2)),R(2)),div(mul(K.d,v3),R(6))));
  let quartic=add(div(mul(K.e,sq(u2)),R(24)),div(mul(K.f,mul(u3,v)),R(6)));
  return add(add(quad,cubic),quartic);
}
function Jet(k1,k2,a=0,b=0,c=0,d=0,e=0,f=0){return Object.fromEntries(["k1","k2","a","b","c","d","e","f"].map((x,i)=>[x,V(k1,k2,a,b,c,d,e,f)[i]]));}
for(let sign of [-1,1]){
 let a=R(sign),K=Jet(sign,0,1,0,0,0,0,0),c=V(0,0,a),r=one;
 for(let t of [R(1,10),R(1,100),R(1,1000)]){
   let x=V(t,0,gjet(K,t,z)),y=V(neg(t),0,gjet(K,neg(t),z)),F=pow(c,r,x),G=pow(c,r,y);
   ok(cmp(F,z)===-sign&&cmp(G,z)===sign,"actual sphere cubic odd sign crosses");cubicSignChecks++;
 }
}
for(let sign of [-1,1]){
 const a=R(sign),c=V(0,0,a),r=one;
 for(let caseId=0;caseId<2;caseId++){
   let K=Jet(sign,R(sign,2),0,caseId?R(1,4):one,R(3,7),R(-2,3),0,R(4,5));
   let lam=sub(one,mul(a,K.k2)),raw=sub(div(sq(K.k1),R(4)),div(mul(a,K.e),R(12))),corr=sub(raw,div(mul(sq(a),sq(K.b)),mul(R(4),lam))),opt=div(mul(a,K.b),mul(R(2),lam));
   ok(cmp(raw,z)>0,"nonnegative raw quartic");
   ok(cmp(corr,z)===(caseId?1:-1),"mixed correction changes sign in chosen bank");
   for(let t of [R(1,100),R(1,1000),R(1,10000)])for(let beta of [R(-2),R(-1),z,R(1),R(2),opt]){
     let u=t,v=mul(beta,sq(t)),x=V(u,v,gjet(K,u,v)),truePow=pow(c,r,x),F=div(truePow,sq(sq(t))),formula=add(sub(mul(lam,sq(beta)),mul(a,mul(K.b,beta))),raw);
     ok(cmp(sq(sub(F,formula)),mul(R(10000),sq(t)))<=0,"exact fourth-order coefficient with transverse correction plus bounded remainder");finitePowerChecks++;
     if(cmp(beta,z)===0){ok(cmp(truePow,z)>0,"actual pure kernel raw quartic positive");rawQuarticChecks++;}
     if(cmp(beta,opt)===0){ok(cmp(formula,corr)===0,"minimized Schur formula");
       ok(cmp(truePow,z)===(caseId?1:-1),"true transverse-optimized physical sign");if(caseId)positiveCorrectedChecks++;else negativeCorrectedChecks++;}
   }
 }
}
// Polynomial graph entirely below lower unit-sphere quadratic bound, genuinely empty open sphere.
for(let lam of [R(1,3),R(1,2),one])for(let b of [R(1,4),one,R(3,2)]){
 let c4=div(sq(b),mul(R(8),lam)),K=Jet(1,sub(one,lam),0,b,0,0,neg(mul(R(24),c4)),0);
 let raw=sub(R(1,4),div(K.e,R(12))),corr=sub(raw,div(sq(K.b),mul(R(4),lam)));ok(cmp(corr,R(1,4))===0,"exact positive corrected quartic");
 for(let [u,v] of tuples([[-4,-3,-2,-1,0,1,2,3,4].map(x=>R(x,4)),[-4,-3,-2,-1,0,1,2,3,4].map(x=>R(x,4))])){
    let g=gjet(K,u,v),X=V(u,v,g),F=pow(V(0,0,1),one,X);
    ok(cmp(g,div(add(sq(u),sq(v)),R(2)))<=0&&cmp(F,z)>=0,"every actual graph point outside open unit sphere");exactEmptySphereChecks++;
 }
}
// Exact rational lower unit-sphere points, lowered by a nonnegative transverse square.
// This is the corrected quartic = 0 case analytically, even when the raw quartic is positive.
for(let lam of [R(1,2),one])for(let beta of [R(1,3),one,R(-2)]){
 let b=mul(R(2),mul(lam,beta)),e=sub(R(3),mul(R(12),mul(lam,sq(beta)))),raw=sub(R(1,4),div(e,R(12))),corr=sub(raw,div(sq(b),mul(R(4),lam)));
 ok(cmp(corr,z)===0&&cmp(raw,z)>0,"exact zero reduced quartic with nonzero raw");
 for(let [s,t] of tuples([[-3,-2,-1,0,1,2,3].map(x=>R(x,8)),[-3,-2,-1,0,1,2,3].map(x=>R(x,8))])){
   let z2=add(sq(s),sq(t)),den=add(one,z2),u=div(mul(R(2),s),den),v=div(mul(R(2),t),den),height=div(mul(R(2),z2),den),x0=V(u,v,height);
   let phi=mul(div(lam,R(2)),sq(sub(v,mul(beta,sq(u))))),x=V(u,v,sub(height,phi));
   ok(cmp(pow(V(0,0,1),one,x0),z)===0&&cmp(height,one)<=0&&cmp(pow(V(0,0,1),one,x),z)>=0,"actual lower sphere nonnegative lowering");zeroCorrectedSphereChecks++;
 }
}
for(let caseId=0;caseId<2;caseId++){
 let K=Jet(0,1,0,1,R(1,4),0,caseId?6:0,R(1,3)),opt=neg(div(K.b,mul(R(2),K.k2))),raw=div(K.e,R(24)),corr=sub(raw,div(sq(K.b),mul(R(8),K.k2)));
 ok(cmp(corr,z)===(caseId?1:-1),"supporting affine mixed correction sign");
 for(let t of [R(1,100),R(1,1000),R(1,10000)])for(let beta of [R(-2),R(-1),z,R(1),R(2),opt]){
   let F=gjet(K,t,mul(beta,sq(t))),q=add(add(mul(div(K.k2,R(2)),sq(beta)),mul(div(K.b,R(2)),beta)),raw);
   ok(cmp(sq(sub(div(F,sq(sq(t))),q)),mul(R(10000),sq(t)))<=0,"actual affine graph quartic limit");
   if(cmp(beta,opt)===0)ok(cmp(q,corr)===0&&cmp(F,z)===(caseId?1:-1),"actual supporting plane optimized sign");
   halfspaceQuarticChecks++;
 }
}
// Growing actual sphere tangent to a parabolic graph, limit support plane.
for(let C of [1,10,100,10000,100000000]){
 let a=R(C),c=V(0,0,a),r=a;
 for(let [u,v] of tuples([[-2,-1,0,1,2].map(x=>R(x,3)),[-2,-1,0,1,2].map(x=>R(x,3))])){
   let x=V(u,v,neg(div(sq(v),R(2)))),F=pow(c,r,x),f=div(F,mul(R(2),a));
   ok(cmp(F,z)>=0&&cmp(f,add(neg(x[2]),div(norm(x),mul(R(2),a))))===0&&cmp(neg(x[2]),z)>=0,"true empty growing ball and affine limit");growingAffineChecks++;
 }
 // Actual unit sphere outside tangent via rational parameterization.
 let C2=add(a,one),c2=V(0,0,C2),r2=a;
 for(let [s,t] of tuples([[-2,-1,0,1,2].map(x=>R(x,4)),[-2,-1,0,1,2].map(x=>R(x,4))])){
   let z2=add(sq(s),sq(t)),den=add(one,z2),x=V(div(mul(R(2),s),den),div(mul(R(2),t),den),div(sub(one,z2),den)),F=pow(c2,r2,x);
   ok(cmp(norm(x),one)===0&&cmp(F,z)>=0&&cmp(F,mul(mul(R(2),C2),sub(one,x[2])))===0,"external sphere actual empty positive-definite contact");convexOutsideChecks++;
 }
}
const result={finitePowerChecks,rawQuarticChecks,negativeCorrectedChecks,positiveCorrectedChecks,cubicSignChecks,exactEmptySphereChecks,zeroCorrectedSphereChecks,halfspaceQuarticChecks,growingAffineChecks,convexOutsideChecks,assertions};
console.log(JSON.stringify(result));
