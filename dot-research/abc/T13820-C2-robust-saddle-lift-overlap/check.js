// Packet 267 exact local reflection physical lift mixtures.
let assertions=0, exactCases=0, detChecks=0, perturbChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),b=R(8),m=R(1,20000),delta=R(1n,10n**60n),H=R(20000);
const D=div(Array.from({length:6},()=>R(7,64)).reduce(mul,one),mul(R(4),R(72n**8n)));
const dd=R(80000n**3n);
ok(cmp(mul(R(2000),delta),div(mul(m,D),mul(R(2),dd)))<0,"explicit perturbation margin");
const ra=a=>a[0]<0n?neg(a):a;
function pow8(e){return e>=0?R(8n**BigInt(e)):R(1n,8n**BigInt(-e))}
function det(A){if(A.length===1)return A[0][0];return sum(A[0].map((x,i)=>mul(mul(x,R(i%2?-1:1)),det(A.slice(1).map(row=>row.filter((_,j)=>j!==i))))))}
function solve(A,x){const D=det(A);ok(cmp(D,z)!==0,"invertible correction map");return A[0].map((_,j)=>div(det(A.map((row,i)=>row.map((q,k)=>k===j?x[i]:q))),D))}
const vs=[R(0),...Array.from({length:8},(_,i)=>pow8(-i-1))];
const ts=[R(0),R(1,100),R(1,65),R(1,4),R(1,2),R(3,4),R(64,65),R(99,100),R(1)];
let seed=5891554;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function weighted(X,w){return X[0].map((_,j)=>sum(X.map((x,i)=>mul(w[i],x[j]))))}
const vecsub=(X,Y)=>X.map((x,i)=>sub(x,Y[i]));
const vecEq=(X,Y,m)=>X.forEach((x,i)=>ok(cmp(x,Y[i])===0,m));
for(let v of vs){
 const C=add(one,v),WW=sq(C),S_A=mul(R(2),C),S_B=mul(C,add(b,R(1,8))),S_F=mul(C,add(sq(b),R(1,64)));
 const lam=div(add(one,add(v,sq(v))),add(b,add(v,div(sq(v),b)))),t0=R(1,16);
 const ex=[mul(sub(one,lam),sub(one,t0)),mul(sub(one,lam),t0),lam].flatMap(a=>[div(a,R(2)),div(a,R(2))]);
 const pair=(U,V)=>[[U,V,mul(U,V)],[V,U,mul(U,V)]];
 const P=Array.from({length:5},(_,i)=>[mul(C,pow8(i-2)),mul(C,pow8(2-i)),WW]);
 const Q=[...pair(one,v),...pair(b,div(v,b)),...pair(add(one,div(v,b)),add(v,b))];
 const u=sub(sum(Q.map((q,i)=>mul(ex[i],add(q[0],q[1])))),S_A);
 const ub=div(u,sub(S_B,S_A)),uf=div(u,sub(S_F,S_A));
 const loWeights=[z,div(ub,R(2)),sub(one,ub),div(ub,R(2)),z];
 const hiWeights=[div(uf,R(2)),z,sub(one,uf),z,div(uf,R(2))];
 for(let t of ts)for(let rep=0;rep<4;rep++){
  const d=R(rep%2?1:-1),h1=R(rep<2?1:-1,100),h2=R(rep%2?1:-1,100),h3=R(rep<2?1:0,100);
  function lift([U,V,W]){
   const q=sum([mul(t,sq(U)),mul(sub(one,t),sq(V)),mul(d,sub(mul(U,V),W)),mul(h1,mul(U,W)),mul(h2,mul(V,W)),mul(h3,sq(W))]);
   return [U,V,W,q];
  }
  const F=P.map(lift),E=Q.map(lift),x=weighted(E,ex),lo=weighted(F,loWeights),hi=weighted(F,hiWeights);
  for(let j=0;j<3;j++)ok(cmp(x[j],lo[j])===0&&cmp(x[j],hi[j])===0,"preperturbed affine moments");
  ok(cmp(lo[3],x[3])<0&&cmp(x[3],hi[3])<0,"uniform chord bracket");
  const theta=div(sub(x[3],lo[3]),sub(hi[3],lo[3]));
  ok(cmp(theta,R(1,40))>0&&cmp(sub(one,theta),R(7,40))>0,"uniform mix");
  const pos=mix(loWeights,hiWeights,theta);
  ok([...pos,...ex].every(x=>cmp(x,m)>0),"uniform positive weights");
  vecEq(weighted(F,pos),x,"preperturbed full convex equality");
  let chosen=cmp(t,R(1,2))<=0?[0,1,2,3]:[1,2,3,4];
  for(let ii of [[0,1,2,3],[1,2,3,4]]){
   const rows=ii.map(j=>[one,F[j][0],F[j][1],F[j][3]]);
   const us=ii.map(j=>F[j][0]),vand=us.reduce((a,v,i)=>us.slice(i+1).reduce((x,w)=>mul(x,sub(w,v)),a),one);
   const prod=us.reduce(mul,one),formula=div(mul(mul(WW,vand),sub(mul(t,prod),mul(sub(one,t),sq(WW)))),sq(prod));
   ok(cmp(ra(det(rows)),ra(formula))===0,"exact Vandermonde formula");detChecks++;
  }
  const four=chosen.map(i=>[one,F[i][0],F[i][1],F[i][3]]);
  ok(cmp(ra(det(four)),D)>=0,"det lower");
  const five=[...chosen.map(i=>[one,...F[i]]),[one,...E[0]]];
  ok(cmp(ra(det(five)),D)>=0,"full determinant lower");
  function perturb(Z){return Z.map(x=>add(x,mul(R(rand()%3-1),delta)))}
  const P2=P.map(perturb),Q2=Q.map(perturb),F2=P2.map(lift),E2=Q2.map(lift);
  const r=vecsub(weighted(F2,pos),weighted(E2,ex));
  const anchor=chosen[0],cols=[...chosen.slice(1).map(i=>vecsub(F2[i],F2[anchor])),vecsub(E2[0],E2[4])];
  const correction=solve(cols[0].map((_,j)=>cols.map(c=>c[j])),r.map(neg));
  const pos2=pos.slice(),ex2=ex.slice();
  for(let j=1;j<=3;j++){pos2[chosen[j]]=add(pos2[chosen[j]],correction[j-1]);pos2[anchor]=sub(pos2[anchor],correction[j-1])}
  ex2[4]=add(ex2[4],correction[3]);ex2[0]=sub(ex2[0],correction[3]);
  ok([...pos2,...ex2].every(x=>cmp(x,z)>0),"postperturbed positive weights");
  ok(cmp(sum(pos2),one)===0&&cmp(sum(ex2),one)===0,"postperturbed normalized");
  vecEq(weighted(F2,pos2),weighted(E2,ex2),"postperturbed true normalized lift equality");
  perturbChecks++; exactCases++;
 }
}
console.log(JSON.stringify({scope:"269 full-rank interior overlap, explicit margins and exact postperturbation convex equality",exactCases,detChecks,perturbChecks,assertions}));
