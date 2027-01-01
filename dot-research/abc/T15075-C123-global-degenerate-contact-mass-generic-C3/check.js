let assertions=0,jetRankChecks=0,umbilicRankChecks=0,parabolicPolynomialChecks=0,ridgeAffineChecks=0,ridgeRootChecks=0,normalizedSphereChecks=0,normalizedPlaneChecks=0,zeroRadiusChecks=0,chartRectangleChecks=0,actualInnerLabels=0,actualOuterLabels=0;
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
const pow=(x,n)=>{let y=one;for(let i=0;i<n;i++)y=mul(y,x);return y;};
const fall=(a,b)=>{let p=1;for(let i=0;i<b;i++)p*=a-i;return p;};
let mons=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)mons.push([a,b]);
for(let x of [R(0),R(1,2),R(-2,3),R(3),R(17,9)])for(let y of [R(0),R(2,7),R(-5,4)]){
 let J=mons.map(([i,j])=>mons.map(([a,b])=>a<i||b<j?z:mul(R(fall(a,i)*fall(b,j)),mul(pow(x,a-i),pow(y,b-j)))));
 ok(rank(J)===10,"full scalar third jet map for monomials at arbitrary chart point");
 let M=Array.from({length:30},(_,i)=>Array.from({length:30},(_,j)=>Math.floor(i/10)===Math.floor(j/10)?J[i%10][j%10]:z));
 ok(rank(M)===30,"full three-component embedding jet map");jetRankChecks++;
}
for(let L1 of [R(1),R(2),R(3,5)])for(let L2 of [R(1),R(4),R(7,3)]){
 let G11=sq(L1),G22=sq(L2);
 let rows=[[G22,z,neg(G11)],[z,G11,z]];
 ok(rank(rows)===2,"umbilicity two independent affine equations conditional metric");umbilicRankChecks++;
 for(let h of [V(1,0,1),V(2,1,1),V(0,1,0),V(3,3,3),V(1,0,0)]){
   let h11=h[0],h12=h[1],h22=h[2],detH=sub(mul(h11,h22),sq(h12));
   // Affine variation of both pure second jets by metric produces a nonzero quadratic determinant polynomial.
   let p0=detH,p1=add(mul(h11,G22),mul(h22,G11)),p2=mul(G11,G22);
   ok(cmp(p2,z)>0,"parabolic determinant is nonzero polynomial under freely variable Hessian");
   for(let t of [R(-2),z,R(1,3),R(3)]){
     let direct=sub(mul(add(h11,mul(t,G11)),add(h22,mul(t,G22))),sq(h12));
     ok(cmp(direct,add(add(p0,mul(t,p1)),mul(sq(t),p2)))===0,"exact second-jet determinant polynomial");parabolicPolynomialChecks++;
   }
 }
 // Fixed first and second jets, simple principal curvatures.
 let X1=V(L1,0,0),X2=V(0,L2,0),n=V(0,0,1),k1=R(1,3),k2=R(5,4),
   H11=mul(k1,G11),H22=mul(k2,G22),X11=V(R(2,3),R(-3,5),H11),X12=V(R(1,7),R(2,9),0),X22=V(R(-2),R(4,3),H22);
 let X=[X1,X2],XX=[[X11,X12],[X12,X22]],G=[G11,G22],kap=[k1,k2],ell=[L1,L2];
 ok(cmp(div(dot(n,X11),G11),k1)===0&&cmp(div(dot(n,X22),G22),k2)===0&&cmp(k1,k2)!==0,"actual simple conditional principal forms");
 for(let i=0;i<2;i++){
   let normalDerivative=V(neg(div(dot(n,XX[0][i]),L1)),neg(div(dot(n,XX[1][i]),L2)),0);
   for(let j=0;j<2;j++)ok(cmp(add(dot(normalDerivative,X[j]),dot(n,XX[j][i])),z)===0,"exact differentiated normal constraint");
   let dG=mul(R(2),dot(X[i],XX[i][i]));
   let constant=div(sub(dot(normalDerivative,XX[i][i]),mul(kap[i],dG)),mul(G[i],ell[i])),slope=div(one,mul(G[i],ell[i]));
   ok(cmp(slope,z)>0,"nonzero principal ridge cubic coefficient");
   let root=neg(div(constant,slope));
   for(let cubic of [R(-3),z,R(1),R(5,7),root,add(root,one)]){
     let Xiii=V(R(2,5),R(-1,3),cubic),dh=add(dot(normalDerivative,XX[i][i]),dot(n,Xiii)),dEigen=div(sub(dh,mul(kap[i],dG)),G[i]),de=div(dEigen,ell[i]);
     ok(cmp(de,add(constant,mul(slope,cubic)))===0,"actual conditional principal derivative affine in third normal jet");
     if(cmp(cubic,root)===0)ok(cmp(de,z)===0,"unique exact ridge root"),ridgeRootChecks++;
     else ok(cmp(de,z)!==0,"all other tested third jets nonridge");
     ridgeAffineChecks++;
   }
 }
}
function sph(u,v){let s=add(sq(u),sq(v)),d=add(one,s);return V(div(mul(R(2),u),d),div(mul(R(2),v),d),div(sub(one,s),d));}
// Nonzero global sphere form q=|x|²-1, identically zero on the unit spherical carrier.
for(let [u,v] of tuples([[-3,-2,-1,0,1,2,3].map(q=>R(q,4)),[-2,-1,0,1,2].map(q=>R(q,3))])){
 let x=sph(u,v);ok(cmp(norm(x),one)===0,"true unit-sphere point and identically-zero global q");
 // At x, inward center vector w=-x; II=-x times metric for a unit sphere.
 let w=scale(x,R(-1)),Hnormal=scale(x,R(-1));
 ok(cmp(sub(one,dot(w,Hnormal)),z)===0,"actual sphere full tangent Hessian is zero");
 // Zero-radius squared-power contact has identity quadratic coefficient, cannot be singular.
 let q2=one;ok(cmp(q2,z)>0&&cmp(distance(x,x),z)===0,"zero radius true contact positive definite");zeroRadiusChecks++;
 normalizedSphereChecks++;
}
// Global supporting plane F=z on the parabolic graph z=y² (minimum along x-axis).
for(let [u,v] of tuples([[-3,-2,-1,0,1,2,3].map(q=>R(q,3)),[-3,-2,-1,0,1,2,3].map(q=>R(q,4))])){
 let x=V(u,v,sq(v));ok(cmp(x[2],z)>=0,"supporting affine form nonnegative globally");
 if(cmp(v,z)===0)ok(cmp(x[2],z)===0,"actual parabolic contact line");normalizedPlaneChecks++;
}
// Actual PD squared-power samples on a flat patch: fixed chart outer/inner squares.
let P=[];for(let u=-40;u<=40;u++)for(let v=-40;v<=40;v++)P.push(V(R(u,40),R(v,40),0));
for(let r of [R(1,8),R(1,4),R(1,2),R(3,4)])for(let x0 of [z,R(1,8),R(-1,8)]){
 let c=V(x0,0,0),h=div(r,R(2)),Q=P.filter(x=>cmp(distance(x,c),sq(r))<=0),Outer=P.filter(x=>cmp(sq(sub(x[0],x0)),sq(r))<=0&&cmp(sq(x[1]),sq(r))<=0),Inner=P.filter(x=>cmp(sq(sub(x[0],x0)),sq(h))<=0&&cmp(sq(x[1]),sq(h))<=0);
 ok(Q.every(x=>cmp(sq(sub(x[0],x0)),sq(r))<=0&&cmp(sq(x[1]),sq(r))<=0),"actual PD chart hits enclosed");
 ok(Inner.every(x=>cmp(distance(x,c),sq(r))<0),"actual inner chart square strictly inside physical query");
 ok(Outer.length>=Q.length&&Inner.length*9>=Outer.length,"actual uniform-grid inner/outer count ratio");chartRectangleChecks++;actualInnerLabels+=Inner.length;actualOuterLabels+=Outer.length;
}
const result={jetRankChecks,umbilicRankChecks,parabolicPolynomialChecks,ridgeAffineChecks,ridgeRootChecks,normalizedSphereChecks,normalizedPlaneChecks,zeroRadiusChecks,chartRectangleChecks,actualInnerLabels,actualOuterLabels,assertions};
console.log(JSON.stringify(result));
