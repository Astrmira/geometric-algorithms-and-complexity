let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
let seed=0x937a81bc;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function signs(d){return Array.from({length:1<<d},(_,i)=>Array.from({length:d},(_,j)=>((i>>>j)&1)?1:-1))}
function rationalSphere(v){const S=v.reduce((s,x)=>s+BigInt(x)*BigInt(x),0n),D=1n+S;return[Q(1n-S,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function box(a){return signs(a.length).map(s=>a.map((v,i)=>mul(v,Q(s[i]))))}
const chooseMax=(P,q)=>{const ss=P.map(p=>dot(p,q)),m=ss.reduce((a,b)=>le(a,b)?b:a);return ss.map((x,i)=>eq(x,m)?i:-1).filter(i=>i>=0)}
const name=s=>s.join(',');
let geom={banks:0,queryChecks:0,exactMetricChecks:0,boundaryUnfreezes:0,permutationDisagreements:0,positiveGroupChecks:0,deliberateUnfreezes:0};
for(let D=2;D<=5;D++)for(const H of [16,64,256,1024,4096]){
 const R=Q(1,H),t=mul(R,Q(1,8)),den=add(Q(1),mul(Q(2),sq(t))),a=div(mul(Q(2),t),den),c=div(sub(Q(1),mul(Q(2),sq(t))),den),tau=mul(Q(2),sq(a));
 A(eq(add(sq(c),mul(Q(2),sq(a))),Q(1)));
 const b=[sub(Q(1),mul(Q(2),sq(a))),neg(mul(Q(2),mul(a,c)))],p=[Q(1),Q(0)],p2=[Q(-1),Q(0)],v1=vs(b,p),v2=vs(b,p2);
 A(eq(dot(v1,v2),neg(sq(tau))));A(le(mul(Q(1,8),R),a)&&le(a,mul(Q(1,2),R)));A(le(mul(Q(1,64),sq(R)),tau)&&le(tau,mul(Q(1,2),sq(R))));
 let Z1,Z2;
 if(D===2){Z1=box([Q(3,5),Q(4,5)]);Z2=box([Q(4,5),Q(3,5)])}
 else if(D===3){Z1=box([Q(1,3),Q(2,3),Q(2,3)]);Z2=box([Q(2,3),Q(1,3),Q(2,3)])}
 else{
  const A1=rationalSphere(Array.from({length:D-1},(_,i)=>i+1)).map(x=>[abs(x[0]),x[1]]),A2=A1.slice(1).concat([A1[0]]);
  Z1=box(A1);Z2=box(A2)
 }
 A(Z1.every(x=>eq(dot(x,x),Q(1)))&&Z2.every(x=>eq(dot(x,x),Q(1))));
 const lift=Z=>[[...p,...Array(D).fill(Q(0))],[...p2,...Array(D).fill(Q(0))],...Z.map(z=>b.concat(scale(z,tau)))];
 const L1=lift(Z1),L2=lift(Z2);A([...L1,...L2].every(x=>eq(dot(x,x),Q(1))));
 const perm=Z1.slice(1).concat([Z1[0]]),LP=lift(perm);
 for(let k=0;k<Z1.length;k++)A(le(dot(vs(L1[k+2],LP[k+2]),vs(L1[k+2],LP[k+2])),mul(Q(4),sq(tau))));
 for(let batch=0;batch<100;batch++){
  const u=rationalSphere(Array.from({length:D-1},()=>rand(13)-6)),r=Q(1+rand(5),1+rand(4));
  const w1=chooseMax(Z1,u),w2=chooseMax(Z2,u),wp=chooseMax(perm,u);const h1=dot(Z1[w1[0]],u),h2=dot(Z2[w2[0]],u);A(eq(dot(perm[wp[0]],u),h1));A(h1[0]>=0n&&h2[0]>=0n);
  // Only generic query directions for exact label disagreement; ties tested separately by full label set.
  if(!eq(h1,h2)&&name(w1)===name(w2)){const det=sub(mul(v1[0],v2[1]),mul(v1[1],v2[0])),rhs=neg(mul(mul(tau,r),mul(Q(1,2),add(h1,h2)))),X=[div(sub(mul(rhs,v2[1]),v1[1]),det),div(sub(v1[0],mul(rhs,v2[0])),det)],q=X.concat(scale(u,r)),a1=chooseMax(L1,q),a2=chooseMax(L2,q);A(a1.every(i=>i>=2)!==a2.every(i=>i>=2),'deliberate exact anchor boundary between distinct support heights');geom.deliberateUnfreezes++;}
  let gcount1=0,gcount2=0,common=0,diff=0,kcount=0;
  for(let s=0;s<25;s++){
   const X=[mul(R,Q(rand(61)-30,10)),Q(rand(61)-30,10)],q=X.concat(scale(u,r));
   const f1=chooseMax(L1,q),f2=chooseMax(L2,q),fp=chooseMax(LP,q);
   const group=(h)=>[v1,v2].every(v=>add(dot(v,X),mul(mul(tau,r),h))[0]>0n),G1=group(h1),G2=group(h2);
   if(G1)A(f1.every(i=>i>=2));if(G2)A(f2.every(i=>i>=2));
   if(f1.every(i=>i>=2)&&G1)A(name(f1)===name(w1.map(i=>i+2)));
   if(f2.every(i=>i>=2)&&G2)A(name(f2)===name(w2.map(i=>i+2)));
   geom.queryChecks++;
   // Exclude anchor/group exact ties and all nonunique winners.
   if(f1.length!==1||f2.length!==1||fp.length!==1||w1.length!==1||w2.length!==1||wp.length!==1)continue;
   const internal=w1[0]!==w2[0], Dfull=f1[0]!==f2[0];
   A(Dfull===(G1!==G2||(G1&&G2&&internal)),'exact disjoint disagreement decomposition');
   if(G1)A(f1[0]!==fp[0]&&fp[0]>=2,'permuted cluster labels differ despite tiny vector displacement');
   if(name(w1)===name(w2)&&G1!==G2)geom.boundaryUnfreezes++;
   if(G1)geom.permutationDisagreements++;
   if(dot(v1,X)[0]>0n&&dot(v2,X)[0]>0n){A(G1&&G2);geom.positiveGroupChecks++}
   if(G1)gcount1++;if(G2)gcount2++;if(G1&&G2)common++;if(Dfull)diff++;kcount++;
  }
  if(kcount){A(common===Math.min(gcount1,gcount2),'nested group events');A(diff===Math.abs(gcount1-gcount2)+(name(w1)!==name(w2)?common:0),'exact conditional group probability formula');geom.exactMetricChecks++}
 }
 geom.banks++;
}
console.log(JSON.stringify({assertions,geom},null,2));
