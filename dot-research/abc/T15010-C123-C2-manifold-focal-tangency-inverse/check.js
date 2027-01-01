let assertions=0,exactPowerChecks=0,focalBanks=0,focalHits=0,focalOutsiders=0,trueRankChecks=0,stripChecks=0,indefinitePatches=0,transversePatches=0,positiveDefiniteChecks=0,parabolicChecks=0,halfspaceChecks=0,regularCountChecks=0,vanishingRadiusChecks=0;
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
function graph(k,u){return [...u,div(sum(k.map((x,i)=>mul(x,sq(u[i])))),R(2))];}
function pow(B,x){return sub(distance(x,B.c),sq(B.r));}
function hpow(B,x){return sub(dot(B.n,x),B.a);}
function coeff(B,k){
 let A=add(one,B.cnorm),a=sub(norm(B.c),sq(B.r)),b=B.c.slice(0,2).map(x=>div(neg(mul(R(2),x)),A)),J=k.map(x=>div(sub(one,mul(B.c[2],x)),A));
 ok(cmp(norm(B.c),sq(B.cnorm))===0,"actual rational center norm");
 return {A,a,b,J};
}
const perturbR=(a,t)=>add(a,div(sq(sq(t)),R(2)));
for(let K of [[R(1),R(1,3)],[R(-1,2),R(2)],[z,R(-1)]]){
 for(let B of [{c:V(0,0,1),r:R(1),cnorm:R(1)},{c:V(0,0,2),r:R(2),cnorm:R(2)},{c:V(3,0,4),r:R(5),cnorm:R(5)},{c:V(0,0,100000),r:R(100001),cnorm:R(100000)}]){
   let C=coeff(B,K);for(let t of [R(1,8),R(1,32),R(1,1000)])for(let v of tuples([[-3,-2,-1,0,1,2,3].map(a=>R(a,2)),[-2,-1,0,1,2].map(a=>R(a,3))])){
     let X=graph(K,scale(v,t)),trueNormalized=div(pow(B,X),mul(C.A,sq(t)));
     let pred=add(add(div(C.a,mul(C.A,sq(t))),div(dot(C.b,v),t)),sum(C.J.map((j,i)=>mul(j,sq(v[i])))));
     let error=div(sq(X[2]),mul(C.A,sq(t)));
     ok(cmp(trueNormalized,add(pred,error))===0,"exact physical power expansion including quartic remainder");exactPowerChecks++;
   }
 }
}
for(let t of [R(1,16),R(1,64),R(1,256),R(1,1024)]){
 let K=[one,R(1,3)],B={c:V(0,0,1),r:perturbR(one,t),cnorm:one},C=coeff(B,K);
 ok(cmp(C.J[0],z)===0&&cmp(C.J[1],z)>0,"PSD singular actual focal Hessian");
 let S=[];for(let a of tuples([[-4,-3,-2,-1,0,1,2,3,4],[-4,-3,-2,-1,0,1,2,3,4]]))S.push(graph(K,a.map(v=>mul(R(v,4),t))));
 let H=S.filter(x=>cmp(pow(B,x),z)<=0);
 ok(H.length===9&&H.every(x=>cmp(x[1],z)===0),"actual focal ball thin line on coarse grid");
 let sorted=H.map(x=>norm(x)).sort(cmp),rho2=sorted[H.length-1],mth=H.find(x=>cmp(norm(x),rho2)===0);
 ok(cmp(rho2,add(sq(t),div(sq(sq(t)),R(4))))===0&&cmp(sq(mth[0]),sq(t))===0,"real mth Euclidean radius and kernel tangent");trueRankChecks++;
 let U=[];for(let u of tuples([[-4,-3,-2,-1,0,1,2,3,4].map(v=>mul(R(v,4),t)),[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(v=>mul(R(v,4),sq(t)))]))U.push(graph(K,u));
 for(let q of U){let hit=cmp(pow(B,q),z)<=0;if(hit){ok(cmp(sq(q[1]),mul(R(4),sq(sq(t))))<=0,"actual thin strip near kernel squared width");focalHits++;}else focalOutsiders++;stripChecks++;}
 ok(cmp(neg(C.a),mul(R(2),sq(sq(t))))<=0,"focal inward power quartically small");
 focalBanks++;
 let positive={c:V(0,0,R(1,2)),r:perturbR(R(1,2),t),cnorm:R(1,2)},Pcoef=coeff(positive,K);
 ok(Pcoef.J.every(v=>cmp(v,z)>0),"positive definite nonfocal Hessian");
 let hitList=S.filter(x=>cmp(pow(positive,x),z)<=0);
 ok(hitList.length===1&&cmp(norm(hitList[0]),z)===0,"positive definite cannot have mth rank at rho in this uniform control");positiveDefiniteChecks++;
 let indefinite={c:V(0,0,2),r:R(2),cnorm:R(2)},icoef=coeff(indefinite,K);
 ok(cmp(icoef.J[0],z)<0&&cmp(icoef.J[1],z)>0,"indefinite true Hessian");
 let transverse={c:V(3,0,4),r:R(5),cnorm:R(5)},tcoef=coeff(transverse,K);
 ok(cmp(tcoef.b[0],z)<0,"transverse true first derivative");
 for(let v of tuples([[3,4,5].map(a=>R(a,4)),[-1,0,1].map(a=>R(a,4))])){
   let x=graph(K,scale(v,t));ok(cmp(pow(indefinite,x),z)<0,"negative fixed chart patch true sphere");indefinitePatches++;
   ok(cmp(pow(transverse,x),z)<0,"transverse fixed chart patch true sphere");transversePatches++;
 }
 let Kp=[z,R(-1)];
 for(let a of [R(10),R(100),R(10000),R(100000000)]){
   let Cp={c:V(0,0,a),r:add(a,div(sq(t),a)),cnorm:a},Cq=coeff(Cp,Kp),h=graph(Kp,[t,z]);
   ok(cmp(Cq.J[0],div(one,add(one,a)))===0&&cmp(Cq.J[1],one)===0,"actual growing radius parabolic limit");
   ok(cmp(pow(Cp,h),z)<0&&cmp(h[2],z)===0,"true tangent-kernel hit growing radius");parabolicChecks++;
 }
 let Kh=[z,one],Hq={n:V(0,0,1),a:sq(sq(t))};
 for(let v of tuples([[-4,-3,-2,-1,0,1,2,3,4].map(a=>mul(R(a,4),t)),[-4,-3,-2,-1,0,1,2,3,4].map(a=>mul(R(a,4),sq(t)))])){
    let x=graph(Kh,v),F=hpow(Hq,x),pred=add(neg(Hq.a),div(sq(v[1]),R(2)));ok(cmp(F,pred)===0,"exact tangent halfspace Hessian");
    if(cmp(F,z)<=0)ok(cmp(sq(v[1]),mul(R(2),sq(sq(t))))<=0,"actual halfspace thin tangent strip");halfspaceChecks++;
 }
}
for(let t of [R(1,16),R(1,64),R(1,256),R(1,1024)]){
 let K=[one,R(1,3)],B={c:V(0,0,t),r:t,cnorm:t},C=coeff(B,K);
 ok(C.J.every(j=>cmp(j,R(4,5))>0),"actual vanishing radius restricted Hessian stays uniformly positive");vanishingRadiusChecks++;
}
// One finite regular graph-grid illustration; count labels exactly on physical balls.
for(let n of [16,32]){let K=[R(1),R(1,3)],P=[];for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)P.push(graph(K,[R(i,n),R(j,n)]));let N=P.length;
 for(let y0 of [[z,z],[R(1,4),R(-1,4)],[R(-1,2),z]])for(let r of [R(4,n),R(8,n)]){
   let y=graph(K,y0),C=P.filter(x=>cmp(distance(x,y),sq(r))<=0).length;
   ok(cmp(R(C),mul(R(N,100),sq(r)))>=0&&cmp(R(C),mul(R(4*N),sq(r)))<=0,"actual graph-grid local counting upper and lower");
   regularCountChecks++;
 }
}
const result={exactPowerChecks,focalBanks,focalHits,focalOutsiders,trueRankChecks,stripChecks,indefinitePatches,transversePatches,positiveDefiniteChecks,parabolicChecks,halfspaceChecks,regularCountChecks,vanishingRadiusChecks,assertions};
console.log(JSON.stringify(result));
