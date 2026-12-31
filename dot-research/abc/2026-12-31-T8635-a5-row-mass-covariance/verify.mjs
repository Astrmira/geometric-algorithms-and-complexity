// Exact controls: physical multiple-saving construction and heavy-coordinate lemma.
const A=(v)=>{if(!v)throw Error("assertion");++assertions}; let assertions=0;
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a); b=abs(b); while(b){const c=a%b;a=b;b=c;}return a}
function Q(n,d=1n){n=BigInt(n); d=BigInt(d);if(d<0n){n=-n;d=-d} if(!d)throw Error("zero");const g=gcd(n,d);return [n/g,d/g]}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]], sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const cmp=(x,y)=>Math.sign(Number(x[0]*y[1]-y[0]*x[1]));
const sum=xs=>xs.reduce(add,Q(0));
const nonzero=x=>x[0]!==0n;
const sq=x=>mul(x,x);
const aq=x=>[abs(x[0]),x[1]];
function solve(M,b,n){
 // Rectangular echelon; return null vector when homogeneous has one; otherwise solution (free coord zero for inhomogeneous).
 const mat=M.map((row,i)=>row.map(x=>Q(x)).concat([Q(b[i])]));
 let row=0;const piv=[];
 for(let j=0;j<n&&row<mat.length;j++){
 let p=row;while(p<mat.length&&!nonzero(mat[p][j]))p++;if(p===mat.length)continue;
 [mat[p],mat[row]]=[mat[row],mat[p]];const d=mat[row][j];mat[row]=mat[row].map(x=>div(x,d));
 for(let i=0;i<mat.length;i++){if(i===row)continue;const t=mat[i][j];if(nonzero(t))mat[i]=mat[i].map((x,k)=>sub(x,mul(t,mat[row][k])))}
 piv.push(j);row++;
 }
 for(let i=row;i<mat.length;i++)if(nonzero(mat[i][n]))return null;
 const y=Array.from({length:n},()=>Q(0));
 const free=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i));
 if(b.every(v=>v===0n)){
 if(!free.length)return null;
 y[free[0]]=Q(1)
 }
 for(let i=0;i<row;i++)y[piv[i]]=sub(mat[i][n],sum(free.map(j=>mul(mat[i][j],y[j]))));
 return y
}
let state=0x71f91d93;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function inertia(M){
 M=M.map(r=>r.slice());let p=0,n=0,z=0;
 const swap=(a,b)=>{[M[a],M[b]]=[M[b],M[a]];for(const row of M)[row[a],row[b]]=[row[b],row[a]]};
 while(M.length){
  let j=M.findIndex((r,i)=>nonzero(r[i]));
  if(j>=0){swap(0,j);const u=M[0][0];if(cmp(u,Q(0))>0)p++;else n++;
   M=M.slice(1).map((r,i)=>r.slice(1).map((v,k)=>sub(v,div(mul(r[0],M[0][k+1]),u))));
  }else{
   let a=-1,b=-1;for(let i=0;i<M.length;i++)for(let k=i+1;k<M.length;k++)if(nonzero(M[i][k])){a=i;b=k;break}
   if(a<0){z+=M.length;break}
   swap(0,a);swap(1,b);const d=M[0][1];p++;n++;
   M=M.slice(2).map(r=>r.slice(2).map((v,k)=>sub(v,div(add(mul(r[0],M[1][k+2]),mul(r[1],M[0][k+2])),d))));
  }
 }
 return [p,n,z]
}
let cov={banks:0,critical:0,rankOneIndex:0,thresholdEquality:0,positiveCounts:{}};
for(let r=1;r<=16;r++)for(let bank=0;bank<100;bank++){
 // Keep size modest for independent exact native inertia.
 const n=r+1+rand(4), ints=Array.from({length:n},()=>BigInt(rand(500)+1));
 if(bank%3===0){ints.fill(0n);for(let j=0;j<r;j++)ints[j]=1000n+BigInt(rand(5));ints[r]=800n; if(n>r+1){ints[r]=500n;ints[r+1]=300n}}
 if(bank%3===1){ints.fill(0n);for(let j=0;j<r+1;j++)ints[j]=1n}
 const T=ints.reduce((a,b)=>a+b,0n),w=ints.map(i=>Q(i,T));
 const t=bank%3===1?Q(1,r+1):Q(10001n+BigInt(rand(9)),10000n*BigInt(r+1));
 const H=w.filter(x=>cmp(x,t)>0),L=w.filter(x=>cmp(x,t)<0);
 A(H.length<=r); const mat=w.map((x,i)=>w.map((y,j)=>sub(i===j?sub(x,t):Q(0),mul(x,y))));
 const sig=inertia(mat);A(sig.reduce((a,b)=>a+b,0)===n);A(sig[0]<=r-1);cov.banks++;
 cov.positiveCounts[sig[0]]=(cov.positiveCounts[sig[0]]??0)+1;
 if(H.length===r&&H.length+L.length===n){
  const q=sum(w.map(x=>div(sq(x),sub(x,t))));
  A(cmp(q,Q(1))>0);A(sig[0]===r-1);cov.critical++;cov.rankOneIndex++;
 }
 if(bank%3===1){A(sig[0]===0);A(sig[2]===r);cov.thresholdEquality++}
}
// Exact nonnegative row sum covariance transformation controls.
// Random A, xi, ell, E satisfying q²≤(A−xi)R, and exact vectors w,x,v with w·v=(q/R)x·v.
let transform={banks:0,nonzeroCoordinate:0,negativeQ:0};
for(let i=0;i<2000;i++){
 const n=3+rand(6),a=1+rand(20),ell=rand(2*a+1),E=rand(10),R=a+E,q=a-ell;
 const d=Array.from({length:n},()=>BigInt(rand(10)+1)),e=Array.from({length:n},()=>BigInt(rand(10)+1));
 const sd=d.reduce((a,b)=>a+b,0n),se=e.reduce((a,b)=>a+b,0n);
 const x=d.map(v=>Q(v,sd)),w=e.map(v=>Q(v,se));
 // Let v orthogonal to Rw−q x but generally not to either.
 const h=x.map((v,j)=>sub(mul(Q(R),w[j]),mul(Q(q),v)));
 let j=h.findIndex(nonzero);if(j<0)continue;let k=(j+1)%n;
 const v=Array.from({length:n},()=>Q(0));v[j]=h[k];v[k]=neg(h[j]);
 const xv=sum(x.map((z,l)=>mul(z,v[l]))),wv=sum(w.map((z,l)=>mul(z,v[l])));
 A(cmp(mul(Q(R),wv),mul(Q(q),xv))===0);
 const correction=sub(mul(Q(a,R),sq(xv)),sq(wv));A(cmp(correction,Q(0))>=0);
 A(q*q<=a*R);transform.banks++;if(nonzero(xv))transform.nonzeroCoordinate++;if(q<0)transform.negativeQ++;
}
console.log(JSON.stringify({assertions,cov,transform},null,2));
