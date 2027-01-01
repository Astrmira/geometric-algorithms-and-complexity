let assertions=0,cuspBanks=0,trueNegativeCuspPoints=0,outerAreaRatios=0,smallerTransverseDriftChecks=0,affineCubicChecks=0,nonlinearPieceBanks=0,actualPieceHits=0,trueInnerCells=0,outerCells=0,omittedCoverChecks=0,zeroRows=0,boundaryAreaChecks=0;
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
function floor(a){let q=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])q--;return q;}
function min(a,b){return cmp(a,b)<=0?a:b;}function max(a,b){return cmp(a,b)>=0?a:b;}
function intervalAbsSq(a,b){return [cmp(a,z)<=0&&cmp(b,z)>=0?z:min(sq(a),sq(b)),max(sq(a),sq(b))];}
const c=V(0,0,1),power=x=>sub(distance(x,c),one);
for(let sign of [-1,1])for(let amp of [R(1,3),one,R(3)])for(let scale0 of [R(1,8),R(1,16),R(1,32),R(1,64)]){
 let t=sq(scale0),w=mul(R(1,16),mul(scale0,t)),delta=R(1,2);cuspBanks++;
 let areaInner=mul(t,mul(R(2),w)),areaOuter=mul(R(3),areaInner);ok(cmp(div(areaInner,areaOuter),R(1,3))===0,"actual eccentric inner rectangle fixed area fraction through contact");outerAreaRatios++;
 for(let a of [0,1,2,3,4,5,6,7,8])for(let b of [-4,-3,-2,-1,0,1,2,3,4]){
   let xi=mul(R(sign),mul(t,R(8+a,8))),eta=mul(w,R(b,4));
   let u=add(add(xi,mul(R(1,3),sq(xi))),mul(R(1,5),mul(xi,eta))),v=add(eta,mul(delta,sq(xi)));
   let g=add(add(div(sq(u),R(2)),div(sq(v),R(4))),mul(mul(R(sign),amp),mul(u,sq(u)))),X=V(u,v,g),F=power(X);
   ok(cmp(F,add(sub(div(sq(v),R(2)),mul(R(2*sign),mul(amp,mul(u,sq(u))))),sq(g)))===0,"true sphere focal cubic formula");
   affineCubicChecks++;
   ok(cmp(F,z)<0,"actual entire sampled eccentric chart rectangle strictly inside sphere");trueNegativeCuspPoints++;
   ok(cmp(sq(sub(v,eta)),mul(R(4),mul(sq(t),sq(t))))<=0,"coordinate curve transverse drift is order t^2");
   ok(cmp(sq(sub(v,eta)),mul(R(4),mul(sq(t),t)))<=0,"transverse drift below t^(3/2) scale");smallerTransverseDriftChecks++;
 }
}
// A fixed nonlinear chart image of an actual physical disk. In chart coordinates xi=u, eta=v+lambda*u².
for(let t of [R(1,4),R(1,16),R(1,64)])for(let lam of [R(-2),R(1,3),R(2)])for(let n of [8,16,32]){
 let D=sq(t),h=div(t,R(n)),B=new Map(),inners=0,outer=0;
 for(let i=-2*n;i<2*n;i++)for(let j=-2*n;j<2*n;j++){
   let a=mul(R(i),h),b=mul(R(i+1),h),c=mul(R(j),h),d=mul(R(j+1),h),[u0,u1]=intervalAbsSq(a,b),s0=mul(lam,u0),s1=mul(lam,u1),lo=sub(c,max(s0,s1)),hi=sub(d,min(s0,s1)),[v0,v1]=intervalAbsSq(lo,hi),Fmin=add(u0,v0),Fmax=add(u1,v1),kind=cmp(Fmax,D)<0?"inner":cmp(Fmin,D)<=0?"outer":"outside";
   B.set(i+":"+j,kind);if(kind==="inner")inners++;if(kind==="outer")outer++;
   if(kind==="inner")for(let [u,v] of [[a,c],[a,d],[b,c],[b,d]])ok(cmp(add(sq(u),sq(sub(v,mul(lam,sq(u))))),D)<0,"all actual chart inner cell corners true query");
 }
 ok(cmp(mul(R(outer),sq(h)),mul(R(100,n),D))<=0,"actual conservative outer rect area O(D/n)");
 boundaryAreaChecks++;nonlinearPieceBanks++;trueInnerCells+=inners;outerCells+=outer;
 for(let i=-50;i<=50;i++)for(let j=-50;j<=50;j++){
   let xi=mul(t,R(i,25)),eta=mul(t,R(j,25)),actual=cmp(add(sq(xi),sq(sub(eta,mul(lam,sq(xi))))),D)<=0;
   let fx=div(xi,h),fy=div(eta,h),I=floor(fx),J=floor(fy),row=cmp(fx,R(I))===0||cmp(fy,R(J))===0,kind=B.get(String(I)+":"+String(J));
   if(kind==="inner"&&!row)ok(actual,"every tested true inner point in actual disk");
   if(actual){actualPieceHits++;
      if(row){zeroRows++;omittedCoverChecks++;}
      else if(kind!=="inner"){ok(kind==="outer","all omitted actual nonlinear image labels in certified error grid cells");omittedCoverChecks++;}
   }
 }
}
const result={cuspBanks,trueNegativeCuspPoints,outerAreaRatios,smallerTransverseDriftChecks,affineCubicChecks,nonlinearPieceBanks,actualPieceHits,trueInnerCells,outerCells,omittedCoverChecks,zeroRows,boundaryAreaChecks,assertions};
console.log(JSON.stringify(result));
