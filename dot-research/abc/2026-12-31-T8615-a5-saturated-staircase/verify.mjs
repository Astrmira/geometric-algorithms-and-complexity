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
let state=0x8ac5b2d1;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
// Exact positive definiteness via Schur complements, no numerical eigensolver.
function pd(M){M=M.map(row=>row.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(cmp(p,Q(0))<=0)return false;for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p));}return true}
let spectral={banks:0,rankThresholdExcluded:0,l2Excluded:0,heavyCounts:{},simplexEquality:0};
for(let r=1;r<=12;r++)for(let bank=0;bank<100;bank++){
 const n=r+2+rand(6), x=Array.from({length:n},()=>BigInt(1+rand(60)));
 if(bank%4===0){x.fill(1n);for(let j=0;j<r;j++)x[j]=BigInt(30*n)}
 if(bank%4===1){x.fill(0n);for(let j=0;j<r+1;j++)x[j]=1n}
 if(bank%4===2){x.fill(0n);for(let j=0;j<r;j++)x[j]=BigInt(18+r);x[r]=BigInt(2+r)}
 const T=x.reduce((a,b)=>a+b,0n),S2=x.reduce((a,b)=>a+b*b,0n);
 let a=0,b=x.findIndex(v=>v!==x[a]);if(b<0)continue;
 const free=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==b);
 for(let i=free.length-1;i>0;i--){const j=rand(i+1);[free[i],free[j]]=[free[j],free[i]]}
 const U=free.slice(0,r).map(j=>{let v=Array(n).fill(0n);v[j]=x[a]-x[b];v[a]=x[b]-x[j];v[b]=x[j]-x[a];return v});
 for(let s=0;s<4;s++){let p=rand(U.length),q=rand(U.length);if(p!==q){const c=BigInt(rand(5)-2);U[p]=U[p].map((v,i)=>v+c*U[q][i])}}
 for(const u of U){A(u.reduce((a,b)=>a+b,0n)===0n);A(u.reduce((a,b,i)=>a+b*x[i],0n)===0n)}
 const m=r+1;
 const t1=Q(1,m);
 const u2=Math.sqrt(Number(S2)/Number(BigInt(m)*T*T));
 const t2=Q(Math.ceil(u2*1e6)+1,1000000);
 A(cmp(mul(Q(m),sq(t2)),Q(S2,T*T))>0);
 for(const t of [t1,t2]){
   const H=x.filter(v=>cmp(Q(v,T),t)>0).length;spectral.heavyCounts[H]=(spectral.heavyCounts[H]??0)+1;
   const Mat=U.map(v=>U.map(w=>sum(v.map((vi,i)=>mul(Q(vi*w[i]),sub(Q(x[i],T),t))))));
   A(!pd(Mat));
 }
 spectral.banks++;spectral.rankThresholdExcluded++;spectral.l2Excluded++;
}
// Exact balanced nucleus controls reach both thresholds at m.
for(let m=2;m<=50;m++){let x=Q(1,m),t=x;A(cmp(mul(Q(m),sq(t)),Q(1,m))===0);A(!nonzero(sub(t,Q(1,m))));spectral.simplexEquality++}
let physical={banks:0,controls:[]};
for(const h of [1,2,4,7,12])for(const m of [2,3,5])for(const eps of [0.08,0.02,0.005,0.001]){
 const K=1e8+((h+m)%2),M=K+h,L=K-m,alphaStar=(Math.sqrt(h+m)+Math.sqrt(m))**2,alpha=alphaStar*(1+eps);
 const c=m*Math.ceil(alpha*K/(m*h*h)),x0=h/Math.sqrt(m*alpha),xEnd=Math.sqrt((h+m)/m)-1;
 const parts=Array.from({length:m},(_,j)=>Math.floor(M/m)+(j<M%m?1:0));
 const kap=div(sum(parts.map(k=>sub(div(Q(M),Q(k)),Q(1)))),Q(m));
 let xx,Z,U,Lb;
 for(let t=1;t<=20000;t++){
  const xf=x0+(xEnd-x0)*t/20000,x=Q(Math.round(xf*1e12),1000000000000);
  const ss=div(sq(x),Q(M));
  Z=sub(sub(Q(M-1),mul(Q(2),x)),mul(add(Q(1),mul(Q(BigInt(c)*BigInt(M)),kap)),ss));
  U=add(sub(Q(-1),mul(Q(2),x)),mul(Q(BigInt(c)*BigInt(M)-1n),ss));
  Lb=mul(Q(L,h+m),sq(add(Q(1),x)));
  if(cmp(Z,Lb)>0&&cmp(U,Z)>0){xx=x;break}
 }
 A(xx!==undefined);A(cmp(Z,Q(0))>0);A(cmp(Z,Lb)>0);A(cmp(U,Z)>0);
 const v2=div(sq(add(Q(1),xx)),Z); // v0²/δ
 const specialSlack=mul(Q(m*(m-1),K),sub(U,Z));
 const otherSlack=mul(Q(L,K),sub(Q(h+m),mul(Q(L),v2)));
 A(cmp(specialSlack,Q(0))>0);A(cmp(otherSlack,Q(0))>0);
 const theta=mul(Q(2*m,h),xx);
 const Av=mul(Q(BigInt(c)*BigInt(m*m),K),sq(xx));
 const vT=sum(parts.map(k=>mul(Q(k,M),sq(sub(Q(M,m*k),Q(1))))));
 const oldMean=mul(Av,vT);
 A(cmp(oldMean,Q(0))>=0);A(cmp(theta,Q(1))<0);
 // Total free mean is m sqrt Z - L v0, square /(Kδ) = (m Z - L (1+x))²/(K Z).
 const zsum=div(sq(sub(mul(Q(m),Z),mul(Q(L),add(Q(1),xx)))),mul(Q(K),Z));
 const S2norm=mul(Q(BigInt(m*m),BigInt(K)*BigInt(M)),sq(xx));
 const energy=sum([specialSlack,otherSlack,oldMean,zsum,S2norm,mul(Q(h),theta)]);
 A(cmp(energy,Q(h))===0);
 function f(q){return Number(q[0])/Number(q[1])}
 physical.banks++;physical.controls.push({h,m,eps,K,c,theta:f(theta),oldMean:f(oldMean),sameSlack:f(add(specialSlack,otherSlack)),freeMean:f(zsum),energy:energy.map(String)});
}
console.log(JSON.stringify({assertions,spectral,physical},null,2));
