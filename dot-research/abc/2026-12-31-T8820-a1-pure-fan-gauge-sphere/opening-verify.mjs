let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
function rank(M,N){M=M.map(r=>r.slice());let k=0;for(let j=0;j<N&&k<M.length;j++){let p=k;while(p<M.length&&!nz(M[p][j]))p++;if(p===M.length)continue;[M[p],M[k]]=[M[k],M[p]];let a=M[k][j];M[k]=M[k].map(x=>div(x,a));for(let i=k+1;i<M.length;i++){let b=M[i][j];if(nz(b))M[i]=M[i].map((x,l)=>sub(x,mul(b,M[k][l])))}k++}return k}
function pos(v){return v.every(x=>x[0]>0n)}
function xyz(t){const D=add(Q(1),mul(Q(2),sq(t))),x=div(mul(Q(2),t),D),z=div(sub(Q(1),mul(Q(2),sq(t))),D);return[x,x,z]}
function check(Aw){return Aw.every(v=>eq(dot(v,v),Q(1))&&pos(v))}

function nullbasis(M,N){let X=M.map(row=>row.slice()),k=0,piv=[];for(let j=0;j<N&&k<X.length;j++){let p=k;while(p<X.length&&!nz(X[p][j]))p++;if(p===X.length)continue;[X[p],X[k]]=[X[k],X[p]];const a=X[k][j];X[k]=X[k].map(x=>div(x,a));for(let i=0;i<X.length;i++)if(i!==k&&nz(X[i][j])){let z=X[i][j];X[i]=X[i].map((x,l)=>sub(x,mul(z,X[k][l])))}piv.push(j);k++}
 return Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)).map(f=>{const v=Array.from({length:N},(_,j)=>Q(j===f?1:0));for(let i=0;i<piv.length;i++)v[piv[i]]=neg(X[i][f]);return v})
}
function positivePoint(n,k){let v=Array.from({length:n-1},(_,i)=>Q(i+1,10*n+k));const S=dot(v,v),D=add(Q(1),S);return [div(sub(Q(1),S),D),...scale(v,div(Q(2),D))]}
let opening={banks:0,allOpened:0,persistent:0,obstructed:0,ranks:[]};
const configs=[];
for(let D=2;D<=5;D++)for(let m of [2,D+1]){
 const p=positivePoint(D,0);configs.push({P:Array.from({length:m},()=>p),kind:'identical'});
 if(m>=2){const q=positivePoint(D,3);configs.push({P:Array.from({length:m},(_,i)=>i%2?p:q),kind:'two widths'})}
}
configs.push({P:[xyz(Q(1,4)),xyz(Q(1,5)),xyz(Q(1,6))],kind:'obstructed plane'});
for(let {P,kind} of configs){
 const m=P.length,D=P[0].length,kAll=m*(D-1),r0=rank(P,D),K0=nullbasis(P,D),Co=nullbasis(T(P),m),s=Math.min(K0.length,Co.length);
 A(check(P)&&K0.length===D-r0&&Co.length===m-r0);
 A(K0.every(f=>P.every(p=>!nz(dot(p,f))))&&Co.every(f=>T(P).every(p=>!nz(dot(p,f)))));
 const hb=Array.from({length:m},(_,i)=>Array.from({length:D},(_,j)=>sum(Array.from({length:s},(_,k)=>mul(Co[k][i],K0[k][j])))));
 A(hb.every((h,i)=>!nz(dot(h,P[i]))),'actual gauge opening tangent');
 const B=P.map(basis),A0=zero((m-1)*D,kAll);
 for(let i=1;i<m;i++)for(let a=0;a<D;a++)for(let l=0;l<D-1;l++){A0[(i-1)*D+a][l]=neg(B[0][a][l]);A0[(i-1)*D+a][i*(D-1)+l]=B[i][a][l]}
 const rF=rank(A0,kAll);A(rF===kAll-(D-r0));
 const curv=zero((m-1)*D,K0.length);
 for(let i=1;i<m;i++)for(let a=0;a<D;a++)for(let l=0;l<K0.length;l++)curv[(i-1)*D+a][l]=sub(mul(dot(hb[0],K0[l]),P[0][a]),mul(dot(hb[i],K0[l]),P[i][a]));
 A(rank(A0.map((r,i)=>r.concat(curv[i])),kAll+K0.length)===rF+s,'exact first-order opening');
 let moved=null;for(const T0 of [1000n,100000n,100000000n]){
  const t=Q(1n,T0),Qm=P.map((p,i)=>{const x=scale(hb[i],t),v=dot(x,x),den=add(Q(1),v);return va(scale(p,div(sub(Q(1),v),den)),scale(x,div(Q(2),den)))});
  if(check(Qm)&&rank(Qm,D)===Math.min(m,D)){moved=Qm;break}
 }
 A(moved!==null,'actual nearby rank maximal widths');
 if(s===K0.length)opening.allOpened++;if(D>m)opening.persistent++;if(kind==='obstructed plane')opening.obstructed++;
 opening.ranks.push({m,D,kind,r0,k0:K0.length,s,rF,genericFiber:Math.max(D-m,0)});opening.banks++;
}
console.log(JSON.stringify({assertions,opening},null,2));
