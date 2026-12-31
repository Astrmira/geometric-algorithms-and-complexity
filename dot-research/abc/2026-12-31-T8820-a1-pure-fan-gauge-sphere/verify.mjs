let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
function rank(M,N){M=M.map(r=>r.slice());let k=0;for(let j=0;j<N&&k<M.length;j++){let p=k;while(p<M.length&&!nz(M[p][j]))p++;if(p===M.length)continue;[M[p],M[k]]=[M[k],M[p]];let a=M[k][j];for(let i=k+1;i<M.length;i++){let b=M[i][j];if(nz(b))M[i]=M[i].map((x,l)=>sub(mul(x,a),mul(M[k][l],b)))}k++}return k}
function pos(v){return v.every(x=>x[0]>0n)}
function xyz(t){const D=add(Q(1),mul(Q(2),sq(t))),x=div(mul(Q(2),t),D),z=div(sub(Q(1),mul(Q(2),sq(t))),D);return[x,x,z]}
function check(Aw){return Aw.every(v=>eq(dot(v,v),Q(1))&&pos(v))}
let tanks={obstructedBanks:0,integrableBanks:0,quadraticPaths:0,rankControls:0,exactShiftControls:0,gaugePathControls:0};
for(let h=3;h<=18;h++){
 const T=[Q(1,h),Q(2,2*h+1),Q(3,3*h+2)],P=T.map(xyz);
 A(check(P));const D=P.slice(1).map(p=>vs(p,P[0]));A(rank(D,3)===2&&rank(D.concat([P[0]]),3)===2,'affine plane through origin');A(D.every(d=>!nz(dot(d,[Q(1),Q(-1),Q(0)]))));
 for(const k of [16,64,256,1024]){
  const s=Q(1,k),den=sub(Q(1),mul(Q(2),sq(s))),t=div(mul(Q(2),s),den),norm=div(add(Q(1),mul(Q(2),sq(s))),den),gamma=div(Q(1),norm),f=[t,neg(t),Q(0)];
  A(eq(sq(norm),add(Q(1),dot(f,f))));
  const U=P.map(p=>va(p,f));A(U.every(u=>eq(dot(u,u),add(Q(1),dot(f,f))))); // no linear common shift stays normalized
  const V=U.map(u=>scale(u,gamma));
  if(!check(V))continue; // near path remains positive; choose sufficiently small t.
  for(let j=1;j<P.length;j++){
   const rel=vs(vs(V[j],P[j]),vs(V[0],P[0])),target=scale(vs(P[j],P[0]),sub(gamma,Q(1)));
   A(rel.every((x,i)=>eq(x,target[i])));A(rel.some(nz));
   A(le(mul(Q(1,8),sq(dot(f,f))),sq(sub(gamma,Q(1))))&&le(sq(sub(gamma,Q(1))),sq(dot(f,f))));
  }
  tanks.quadraticPaths++;tanks.gaugePathControls++;
 }
 tanks.obstructedBanks++;tanks.rankControls++;
}
for(let j=0;j<20;j++){
 const P=[xyz(Q(1,4+j)),xyz(Q(1,5+j))];A(check(P));
 const d=vs(P[1],P[0]);A(rank([d],3)===1&&rank([d,P[0]],3)===2);
 const a=vs(P[0],scale(d,div(dot(P[0],d),dot(d,d))));const v=[Q(1),Q(-1),Q(0)];A(!nz(dot(v,d))&&!nz(dot(v,a))&&dot(a,a)[0]>0n);
 for(const k of [100,1000,10000]){
  const t=Q(1,k),aa=dot(a,a),vv=dot(v,v),D=add(aa,mul(sq(t),vv)),f=va(scale(a,div(neg(mul(Q(2),mul(sq(t),vv))),D)),scale(v,div(mul(Q(2),mul(t,aa)),D)));
  A(!nz(dot(f,d)));A(!nz(add(dot(f,f),mul(Q(2),dot(P[0],f)))));
  const Z=P.map(p=>va(p,f));A(check(Z));A(Z.every((z,i)=>vs(z,P[i]).every((x,j)=>eq(x,f[j]))));
  tanks.exactShiftControls++;
 }
 tanks.integrableBanks++;tanks.rankControls++;
}
console.log(JSON.stringify({assertions,tanks},null,2));
