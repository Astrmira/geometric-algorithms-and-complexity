let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
let state=0x8a76490f;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function signs(d){return Array.from({length:1<<d},(_,i)=>Array.from({length:d},(_,j)=>((i>>>j)&1)?1:-1))}
function box(a){return signs(a.length).map(s=>a.map((v,i)=>mul(v,Q(s[i]))))}
function maxset(P,q){const ss=P.map(v=>dot(v,q)),m=ss.reduce((a,b)=>le(a,b)?b:a);return ss.map((x,i)=>eq(x,m)?i:-1).filter(i=>i>=0)}
function maxid(a){let x=0;for(let i=1;i<a.length;i++)if(le(a[x],a[i]))x=i;return a.filter(v=>eq(v,a[x])).length===1?x:-1}
function rank(M,N){M=M.map(r=>r.slice());let k=0;for(let j=0;j<N&&k<M.length;j++){let p=k;while(p<M.length&&!nz(M[p][j]))p++;if(p===M.length)continue;[M[p],M[k]]=[M[k],M[p]];let x=M[k][j];for(let i=k+1;i<M.length;i++){let y=M[i][j];if(nz(y))M[i]=M[i].map((a,l)=>sub(mul(a,x),mul(M[k][l],y)))}k++}return k}
let geom={banks:0,exactQueryChecks:0,nestedGaugeChecks:0,relativeBoundaryChecks:0,subsetGroupChecks:0,permutationRankChanges:0,commonGaugeRanks:[]};
for(const w of [2,3])for(const D of [2,3,4])for(const H of [16,64,256]){
 const tauT=Q(1,H*2),den=add(Q(1),sq(tauT)),tau=div(mul(Q(2),tauT),den),c=div(sub(Q(1),sq(tauT)),den),sig=div(tau,c);
 A(eq(add(sq(tau),sq(c)),Q(1)));
 const ab=w===2?[Q(3,5),Q(4,5)]:[Q(1,3),Q(2,3),Q(2,3)],b=box(ab),m=b.length,E=[];
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(signs(w)[i].filter((x,k)=>x!==signs(w)[j][k]).length===1)E.push([i,j]);
 let az;if(D===2)az=[Q(3,5),Q(4,5)];else if(D===3)az=[Q(1,3),Q(2,3),Q(2,3)];else az=sphere([1,2,3]).map(x=>[abs(x[0]),x[1]]);
 let bz=az.slice(1).concat([az[0]]);const Z=box(az),ZZ=box(bz),n=Z.length,LIFT=zs=>zs.flatMap((z,i)=>z.map(u=>scale(b[i],c).concat(scale(u,tau))));
 const base=Array.from({length:m},()=>Z),common=Array.from({length:m},()=>ZZ),mixed=Array.from({length:m},(_,i)=>i%2?ZZ:Z),perm=base.map((z,i)=>i===0?z.slice(1).concat([z[0]]):z);
 const P=LIFT(base),C=LIFT(common),Qm=LIFT(mixed),PM=LIFT(perm);
 A([P,C,Qm,PM].flat().every(v=>eq(dot(v,v),Q(1))));
 for(let i=0;i<P.length;i++)A(le(dot(vs(P[i],PM[i]),vs(P[i],PM[i])),mul(Q(4),sq(tau))));
 for(let k=0;k<100;k++){
  const z=sphere(Array.from({length:D-1},()=>rand(9)-4)),s=Q(1+rand(3)),h0=dot(Z[maxset(Z,z)[0]],z),h1=dot(ZZ[maxset(ZZ,z)[0]],z),iz0=maxset(Z,z),iz1=maxset(ZZ,z),hs=Array.from({length:m},(_,i)=>i%2?h1:h0);
  A(iz0.join(',')===iz1.join(','),'shared internal sign-fan');
  const X=Array.from({length:w},()=>Q(rand(81)-40,10));const q=X.concat(scale(z,s)),p0=maxset(P,q),p1=maxset(Qm,q),pc=maxset(C,q),pp=maxset(PM,q);
  A(p0.join(',')===pc.join(','),'common support gauge exact labels');
  geom.nestedGaugeChecks++;
  const g0=maxid(b.map(v=>dot(v,X))),g1=maxid(b.map((v,i)=>add(dot(v,X),mul(mul(sig,s),hs[i]))));
  if(g0>=0&&g1>=0&&iz0.length===1){A(p0.length===1&&p1.length===1);A(Math.floor(p0[0]/n)===g0&&Math.floor(p1[0]/n)===g1);A((p0[0]!==p1[0])===(g0!==g1));geom.exactQueryChecks++;
    if(g0===0){A(pp.length===1&&Math.floor(pp[0]/n)===g0&&pp[0]!==p0[0]);geom.permutationRankChanges++}
  }
  if(!eq(h0,h1)){
   for(const [i,j] of E)if((i%2)!==(j%2)){
    const normal=vs(b[i],b[j]),center=va(b[i],b[j]),mid=neg(div(mul(mul(sig,s),sub(hs[i],hs[j])),mul(Q(2),dot(normal,normal)))),X0=va(center,scale(normal,mid));
    const g=maxid(b.map(v=>dot(v,X0))),g1=maxid(b.map((v,k)=>add(dot(v,X0),mul(mul(sig,s),hs[k]))));if(g>=0&&g1>=0){A((g===i&&g1===j)||(g===j&&g1===i),'actual switched coarse interface');const q0=X0.concat(scale(z,s)),f0=maxset(P,q0),f1=maxset(Qm,q0);A(f0.every(x=>Math.floor(x/n)===g)&&f1.every(x=>Math.floor(x/n)===g1));geom.relativeBoundaryChecks++}
   }
  }
 }
 // common flat box fan modes: each group's support derivative is d(width)·|u|;
 // gauge dimension is D minus rank of the group width rows.
 const equalRank=rank(Array.from({length:m},()=>az),D),mixedRank=rank(Array.from({length:m},(_,i)=>i%2?bz:az),D);
 A(equalRank===1&&mixedRank===2);geom.commonGaugeRanks.push({w,D,H,m,equalGauge:D-equalRank,mixedGauge:D-mixedRank});
 geom.banks++;
}
console.log(JSON.stringify({assertions,geom},null,2));
