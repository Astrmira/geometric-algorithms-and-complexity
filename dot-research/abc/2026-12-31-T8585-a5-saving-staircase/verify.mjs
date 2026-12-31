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
let state=0xcafe12a5;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
let lemma={banks:0,zeroHeavy:0,heavyInvertible:0,equal:0};
for(let r=2;r<=12;r++)for(let bank=0;bank<200;bank++){
 const n=r+1+rand(12), x=Array.from({length:n},()=>BigInt(rand(19)));
 if(bank%5===0){x.fill(0n);for(let j=0;j<r-1;j++)x[j]=BigInt(80+r);x[r-1]=BigInt(23);x[n-1]=1n}
 if(bank%5===1){x.fill(1n);for(let j=0;j<r-1;j++)x[j]=BigInt(20*n)}
 const T=x.reduce((a,b)=>a+b,0n);if(!T)continue;
 let a=0,b=x.findIndex(v=>v!==x[a]);if(b<0)continue;
 const free=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==b);
 for(let i=free.length-1;i>0;i--){const j=rand(i+1);[free[i],free[j]]=[free[j],free[i]]}
 const U=free.slice(0,r-1).map(j=>{let v=Array(n).fill(0n);v[j]=x[a]-x[b];v[a]=x[b]-x[j];v[b]=x[j]-x[a];return v});
 // Mix basis columns with arbitrary integer shear, preserving independence.
 for(let t=0;t<12;t++){let p=rand(U.length),q=rand(U.length);if(p!==q){const c=BigInt(rand(7)-3);U[p]=U[p].map((v,i)=>v+c*U[q][i])}}
 const H=Array.from({length:n},(_,i)=>i).filter(i=>BigInt(r)*x[i]>T);
 A(H.length<=r-1);
 const M=H.map(i=>U.map(v=>v[i]));let y=solve(M,H.map(()=>0n),r-1);
 if(y){lemma.zeroHeavy++}
 else {A(H.length===r-1);const rhs=H.map((_,i)=>i===0?1n:0n);y=solve(M,rhs,r-1);A(y!==null);lemma.heavyInvertible++}
 const v=Array.from({length:n},(_,i)=>sum(U.map((u,j)=>mul(Q(u[i]),y[j]))));
 A(v.some(nonzero));A(!nonzero(sum(v)));A(!nonzero(sum(v.map((w,i)=>mul(w,Q(x[i]))))));
 const mass=sum(v.map(aq));const wx=sum(v.map((w,i)=>mul(aq(w),Q(x[i]))));
 const difference=sub(mul(Q(T),mass),mul(Q(r),wx));
 A(cmp(difference,Q(0))>=0);if(!nonzero(difference))lemma.equal++;
 lemma.banks++;
}
let construction={banks:0,upperChecks:0,oddM:0,evenM:0,minimumRelativeGap:1,controls:[]};
for(const h of [1,2,4,7,12])for(let m=2;m<=8;m++)for(const K of [100000,100001]){
 const M=K+h,L=K-m,alphaStar=(Math.sqrt(h+m)+Math.sqrt(m))**2,alpha=alphaStar*1.07;
 const c=m*Math.ceil(alpha*K/(m*h*h));const x0=h*Math.sqrt(m/alpha)/m;
 const xEnd=Math.sqrt((h+m)/m)-1; // θ* endpoint in x coordinates.
 let xn=-1,Z,U,Lb,kappa;
 const parts=Array.from({length:m},(_,j)=>Math.floor(M/m)+(j<M%m?1:0));
 kappa=div(sum(parts.map(k=>sub(div(Q(M),Q(k)),Q(1)))),Q(m));
 A(parts.reduce((a,b)=>a+b,0)===M);A(c%m===0);A(parts.every(k=>k>0));
 for(let t=1;t<=20000;t++){
  const x=x0+(xEnd-x0)*t/20000;
  const n=Math.round(x*1e8), q=Q(n,100000000);
  const ss=div(sq(q),Q(M));
  Z=sub(sub(Q(M-1),mul(Q(2),q)),mul(add(Q(1),mul(Q(BigInt(c)*BigInt(M)),kappa)),ss));
  U=add(sub(Q(-1),mul(Q(2),q)),mul(Q(BigInt(c)*BigInt(M)-1n),ss));
  Lb=mul(Q(L,h+m),sq(add(Q(1),q)));
  if(cmp(Z,Lb)>0&&cmp(U,Z)>0){xn=n;break}
 }
 A(xn>=0);A(cmp(Z,Q(0))>0);A(cmp(Z,Lb)>0);A(cmp(U,Z)>0);
 const x=Q(xn,100000000),ss=div(sq(x),Q(M));
 // For all special labels, each total old norm equals cM κ s²; disjoint block pairs = -cM s².
 for(let j=0;j<m;j++){
  const scores=parts.map((k,t)=>t===j?sub(div(Q(M),Q(k)),Q(1)):Q(-1));
  A(!nonzero(sum(scores.map((v,t)=>mul(v,Q(parts[t]))))));
  A(scores.every(v=>cmp(v,Q(-1))>=0));
  const norm=sum(scores.map((v,t)=>mul(sq(v),Q(parts[t]))));
  A(cmp(norm,mul(Q(M),sub(div(Q(M),Q(parts[j])),Q(1))))===0);
  for(let k=j+1;k<m;k++){
   const prod=sum(scores.map((v,t)=>mul(mul(v,t===k?sub(div(Q(M),Q(parts[k])),Q(1)):Q(-1)),Q(parts[t]))));
   A(cmp(prod,Q(-M))===0);
  }
 }
 const v2=div(sq(add(Q(1),x)),Z); // v0²/δ
 A(cmp(v2,Q(h+m,L))<0); A(cmp(v2,Q(M-1))<0);
 // all other pair dots: free dot /δ = (L v2-(M-1))/(L-1), ≤ -1.
 A(cmp(div(sub(mul(Q(L),v2),Q(M-1)),Q(L-1)),Q(-1))<0);
 construction.banks++;if(M%2)construction.oddM++;else construction.evenM++;
 construction.minimumRelativeGap=Math.min(construction.minimumRelativeGap,Number(sub(U,Z)[0])/Number(sub(U,Z)[1])/K,Number(sub(Z,Lb)[0])/Number(sub(Z,Lb)[1])/K);
 construction.controls.push({h,m,K,c,xn,Z:Z.map(String),U:U.map(String),Lb:Lb.map(String)});
}
console.log(JSON.stringify({assertions,lemma,construction},null,2));
