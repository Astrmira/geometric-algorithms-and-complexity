let assertions=0,ellipsoidPowerChecks=0,reflectionObstructions=0,tangentNegativeChecks=0,focalQuarticChecks=0,rectangleInnerChecks=0,rectangleOuterChecks=0,actualOblateQueries=0,peakDerivativeChecks=0,peakIntervalChecks=0;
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
function trig(t){let d=add(one,sq(t));return [div(sub(one,sq(t)),d),div(mul(R(2),t),d)];}
function sph(u,v){let [c1,s1]=trig(u),[c2,s2]=trig(v);return V(mul(c1,c2),mul(c1,s2),s1);}
function times(a,b){return a.map((x,i)=>mul(x,b[i]));}
for(let axes of [V(3,2,1),V(5,3,2),V(4,2,R(1,2))]){
 let D=axes.map(a=>div(one,sq(a))),C2=sq(axes[2]),X=[];
 for(let [u,v] of tuples([[-2,-1,0,1,2].map(q=>R(q,3)),[-3,-2,-1,0,1,2,3].map(q=>R(q,4))]))X.push(times(sph(u,v),axes));
 for(let x of X){
   ok(cmp(dot(times(D,x),x),one)===0,"true ellipsoid point");
   for(let tau of [div(C2,R(2)),C2,mul(C2,R(2))]){
    let c=minus(x,scale(times(D,x),tau)),r2=distance(x,c),B=D.map(d=>sub(one,mul(tau,d)));
    for(let y of X){
      let w=minus(y,x),F=sub(distance(y,c),r2),rhs=dot(times(B,w),w);
      ok(cmp(F,rhs)===0,"actual nearest-contact power identity");
      if(cmp(tau,C2)<=0)ok(cmp(F,z)>=0,"actual empty contact no negative point");ellipsoidPowerChecks++;
    }
    if(cmp(tau,C2)>0){
      if(cmp(x[2],z)!==0){let y=[x[0],x[1],neg(x[2])];ok(cmp(sub(distance(y,c),r2),z)<0,"actual reflected point excludes t>C^2");reflectionObstructions++;}
      else for(let s of [R(1,100),R(1,1000)]){
          let [cs,ss]=trig(s),y=[mul(x[0],cs),mul(x[1],cs),mul(axes[2],ss)];
          ok(cmp(dot(times(D,y),y),one)===0&&cmp(sub(distance(y,c),r2),z)<0,"actual nearby tangent z point excludes t>C^2");tangentNegativeChecks++;
      }
    }
   }
 }
 // Actual equator focal contacts and quartic horizontal shift; exact arbitrary rational azimuth.
 for(let phi of [-3,-2,-1,0,1,2,3].map(q=>R(q,4))){
   let [cs,ss]=trig(phi),x=V(mul(axes[0],cs),mul(axes[1],ss),0),c=minus(x,scale(times(D,x),C2)),r2=distance(x,c),B=D.map(d=>sub(one,mul(C2,d)));
   ok(cmp(B[0],z)>0&&cmp(B[1],z)>0&&cmp(B[2],z)===0,"horizontal positive exact focal form");
   for(let t of [R(1,10),R(1,100),R(1,1000)]){
     let [ct,st]=trig(t),y=V(mul(x[0],ct),mul(x[1],ct),mul(axes[2],st)),w=minus(y,x),F=sub(distance(y,c),r2);
     ok(cmp(F,z)>0&&cmp(F,dot(times(B,w),w))===0,"true focal quartic power along material meridian");
     let h=mul(sq(sq(st)),sq(C2)),ratio=div(F,h);
     ok(cmp(ratio,z)>0,"positive actual fourth-power quotient");
     // Allow a second-order azimuth shift and use fixed normal projection lower bound.
     for(let beta of [R(-2),z,R(2)]){
       let [cv,sv]=trig(mul(beta,sq(t))),yy=V(mul(axes[0],mul(ct,sub(mul(cs,cv),mul(ss,sv)))),mul(axes[1],mul(ct,add(mul(ss,cv),mul(cs,sv)))),mul(axes[2],st));
       let shift=minus(yy,x),F2=sub(distance(yy,c),r2);
       ok(cmp(dot(times(D,yy),yy),one)===0&&cmp(F2,dot(times(B,shift),shift))===0&&cmp(F2,z)>0,"true second-order transverse shift remains positive");focalQuarticChecks++;
     }
   }
 }
}
// Surface of revolution: meridian and parallel angles are genuine curvature coordinates.
// Oblate ellipsoid axes 2,2,1; focal point (2,0,0), center (3/2,0,0), radius 1/2.
let fixed=V(R(3,2),0,0),r0=R(1,2),axes=V(2,2,1);
for(let t of [R(1,4),R(1,8),R(1,16),R(1,64)]){
 let r=add(r0,sq(sq(t))),delta=sub(sq(r),sq(r0));actualOblateQueries++;
 let A=[];for(let q of [-8,-4,-2,-1,0,1,2,4,8]){A.push(mul(t,R(q,4)));A.push(mul(sq(t),R(q,4)));}A=[...new Map(A.map(v=>[v.join("/"),v])).values()].filter(v=>cmp(sq(v),R(1,4))<=0);
 for(let [u,v] of tuples([A,A])){
   let y=times(sph(u,v),axes),P=sub(distance(y,fixed),sq(r0)),q=add(sq(sq(u)),sq(v));
   ok(cmp(P,mul(R(5),q))>=0&&cmp(P,mul(R(12),q))<=0,"actual physical oblate power comparable u^4+v^2");
   if(cmp(sq(u),sq(div(t,R(4))))<=0&&cmp(sq(v),sq(div(sq(t),R(4))))<=0){ok(cmp(P,delta)<0,"true inside curvature-coordinate inner rectangle");rectangleInnerChecks++;}
   if(cmp(P,delta)<=0){ok(cmp(sq(u),sq(t))<=0&&cmp(sq(v),sq(sq(t)))<=0,"true ball hits contained outer curvature rectangle");rectangleOuterChecks++;}
 }
 // Illustrate fixed C4 stationary peak model g(u)=u^4-t^4 on K=(-t,t).
 for(let u of [-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8].map(q=>mul(t,R(q,8)))){
   let dep=sub(sq(sq(t)),sq(sq(u))),gp=mul(R(4),mul(u,sq(u))),D0=sq(sq(t)),l=mul(R(2),t);
   ok(cmp(sq(gp),sq(div(mul(R(8),D0),l)))<=0,"relative derivative bound on explicit quartic valley");peakDerivativeChecks++;
   if(cmp(sq(u),sq(div(t,R(2))))<=0)ok(cmp(dep,div(D0,R(2)))>=0,"constant high-depth interval of quartic model"),peakIntervalChecks++;
 }
}
const result={ellipsoidPowerChecks,reflectionObstructions,tangentNegativeChecks,focalQuarticChecks,rectangleInnerChecks,rectangleOuterChecks,actualOblateQueries,peakDerivativeChecks,peakIntervalChecks,assertions};
console.log(JSON.stringify(result));
