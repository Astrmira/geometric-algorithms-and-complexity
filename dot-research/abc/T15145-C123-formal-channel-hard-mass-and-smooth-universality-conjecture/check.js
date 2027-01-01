let assertions=0,circleExactControls=0,circleFormalResiduals=0,lineExactControls=0,lineFormalResiduals=0,sphereExactControls=0,sphereFormalResiduals=0,planeFormalResiduals=0,dualGradientChecks=0,ordersChecked=0;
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
function pow(x,n){let t=one;for(let i=0;i<n;i++)t=mul(t,x);return t;}
function trig(u){let d=add(one,sq(u));return [div(sub(one,sq(u)),d),div(mul(R(2),u),d)];}
function form(Z,x){return add(add(mul(Z.k,norm(x)),neg(mul(R(2),dot(Z.U,x)))),Z.V);}
function grad(Z,x){return minus(scale(x,mul(R(2),Z.k)),scale(Z.U,R(2)));}
const p=V(1,0,0),Sc={k:R(-1),U:zero(3),V:one},Tc={k:z,U:V(0,0,-1),V:z},
 Sl={k:z,U:V(1,0,0),V:R(2)},Tl={k:z,U:V(0,2,0),V:z},Sp={k:z,U:V(0,0,1),V:z};
ok(rank([grad(Sc,p),grad(Tc,p)])===2,"actual circle independent gradients");dualGradientChecks++;
ok(rank([grad(Sl,p),grad(Tl,p)])===2,"actual line independent gradients");dualGradientChecks++;
for(let m of [2,3,4,7,12,20,32]){
 for(let u of [-3,-2,-1,1,2,3].map(q=>R(q,8))){
  let [a,b]=trig(u),c=V(a,b,0),l=V(1,0,u),e=pow(u,m+1),f=pow(u,m+2);
  ok(cmp(form(Sc,c),z)===0&&cmp(form(Tc,c),z)===0,"actual circle two frozen powers");circleExactControls++;
  let cp=plus(c,V(e,0,f)),S=form(Sc,cp),T=form(Tc,cp);
  ok(cmp(S,neg(add(mul(R(2),mul(a,e)),add(sq(e),sq(f)))))===0&&cmp(T,mul(R(2),f))===0,"finite-order formal circle residuals exact");
  ok(cmp(sq(div(S,e)),R(20))<=0&&cmp(sq(div(T,e)),R(20))<=0,"carrier residual controlled at reproduced order");
  ok(cmp(T,z)!==0,"perturbed formal approximant not actual circle");circleFormalResiduals++;
  ok(cmp(form(Sl,l),z)===0&&cmp(form(Tl,l),z)===0,"actual line two frozen planes");lineExactControls++;
  let lp=plus(l,V(e,f,0));ok(cmp(form(Sl,lp),mul(R(-2),e))===0&&cmp(form(Tl,lp),mul(R(-4),f))===0,"finite-order formal line residuals exact");
  ok(cmp(form(Sl,lp),z)!==0,"perturbed approximant not actual line");lineFormalResiduals++;
 }
 for(let [u,v] of tuples([[-2,-1,0,1,2].map(a=>R(a,8)),[-2,-1,0,1,2].map(a=>R(a,8))])){
   let h0=add(sq(u),sq(v));if(cmp(h0,z)===0)continue;let den=add(one,h0),X=V(div(mul(R(2),u),den),div(mul(R(2),v),den),div(sub(one,h0),den)),h=pow(h0,m);
   ok(cmp(form(Sc,X),z)===0,"actual physical spherical graph");sphereExactControls++;
   let Y=scale(X,add(one,h)),res=form(Sc,Y);ok(cmp(res,neg(add(mul(R(2),h),sq(h))))===0&&cmp(res,z)<0,"finite-order spherical residual exact and nonzero");
   ok(cmp(sq(div(res,h)),R(9))<=0,"fixed sphere residual order");sphereFormalResiduals++;
   let plane=V(u,v,h);ok(cmp(form(Sp,plane),mul(R(-2),h))===0,"finite order formal plane residual exact");planeFormalResiduals++;
 }
 ordersChecked++;
}
const result={circleExactControls,circleFormalResiduals,lineExactControls,lineFormalResiduals,sphereExactControls,sphereFormalResiduals,planeFormalResiduals,dualGradientChecks,ordersChecked,assertions};
console.log(JSON.stringify(result));
