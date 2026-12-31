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
let state=0x49bd013a;
function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
let moments={banks:0,nontrivialOutside:0,nonzeroSlack:0,cauchyChecked:0};
for(let bank=0;bank<1500;bank++){
 const n=3+rand(11),N=2+rand(10),raw=Array.from({length:N},()=>Array.from({length:n},()=>BigInt(rand(30))));
 const normal=Q(raw.flat().reduce((a,b)=>a+b,0n),N);if(!nonzero(normal))continue;
 const C=raw.map(row=>row.map(v=>div(Q(v),normal))),T=C.map(sum);
 const mean=xs=>div(sum(xs),Q(N));
 A(cmp(mean(T),Q(1))===0);
 const x=Array.from({length:n},(_,i)=>mean(C.map(row=>row[i])));A(cmp(sum(x),Q(1))===0);
 const aa=Q(1+rand(35),1+rand(7)),ell=Q(rand(15),1+rand(15));
 const b=Array.from({length:n},()=>Q(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const v=Q(rand(3),1+rand(100));b[i]=add(b[i],v);b[j]=add(b[j],v)}
 const Eold=mul(aa,mean(T.map(t=>sq(sub(t,Q(1)))))),Eslack=sum(b),EE=add(Eold,Eslack);
 const u=x.map((_,i)=>add(mul(aa,mean(C.map((row,t)=>mul(row[i],T[t])))),b[i]));
 A(cmp(sum(u),add(aa,EE))===0);
 const P=Array.from({length:n},(_,i)=>i).filter(i=>rand(4)===0);
 if(P.length&&P.length<n)moments.nontrivialOutside++;
 const uO=sum(P.map(i=>u[i])),xO=sum(P.map(i=>x[i])),bO=sum(P.map(i=>b[i]));
 const q=sub(aa,ell),d=u.map((v,i)=>sub(v,mul(q,x[i]))),dO=sum(P.map(i=>d[i]));
 A(cmp(sum(d),add(EE,ell))===0);
 const err=sub(aq(sub(uO,mul(aa,xO))),bO);
 if(cmp(err,Q(0))>0){A(cmp(sq(err),mul(Eold,uO))<=0);moments.cauchyChecked++}
 if(nonzero(Eslack))moments.nonzeroSlack++;
 const upperD=sub(dO,add(bO,mul(ell,xO)));
 if(cmp(upperD,Q(0))>0)A(cmp(sq(upperD),mul(Eold,uO))<=0);
 const H=Array.from({length:n},(_,i)=>i).filter(i=>!P.includes(i));const D=sum(d),hd=sum(H.map(i=>d[i]));
 const dp=d.map(v=>sub(v,div(D,Q(n))));
 if(H.length)A(cmp(sq(sub(hd,mul(Q(H.length,n),D))),mul(Q(H.length),sum(dp.map(sq))))<=0);
 moments.banks++;
}
let physical={banks:0,heavyBanks:0,controls:[]};
for(const h of [1,2,4,7])for(const m of [2,3,5,10,20,40,64]){
 const K=100000001,M=K+h,L=K-m,alphaStar=(Math.sqrt(h+m)+Math.sqrt(m))**2,alpha=alphaStar+0.1;
 const c=m*Math.ceil(alpha*K/(m*h*h)),x0=h/Math.sqrt(m*alpha),xEnd=Math.sqrt((h+m)/m)-1;
 const parts=Array.from({length:m},(_,j)=>Math.floor(M/m)+(j<M%m?1:0));
 const kap=div(sum(parts.map(k=>sub(div(Q(M),Q(k)),Q(1)))),Q(m));
 let xx,Z,U,Lb;
 for(let t=1;t<=100000;t++){
  const xf=x0+(xEnd-x0)*t/100000,x=Q(Math.round(xf*1e14),100000000000000);
  const ss=div(sq(x),Q(M));
  Z=sub(sub(Q(M-1),mul(Q(2),x)),mul(add(Q(1),mul(Q(BigInt(c)*BigInt(M)),kap)),ss));
  U=add(sub(Q(-1),mul(Q(2),x)),mul(Q(BigInt(c)*BigInt(M)-1n),ss));
  Lb=mul(Q(L,h+m),sq(add(Q(1),x)));
  if(cmp(Z,Lb)>0&&cmp(U,Z)>0){xx=x;break}
 }
 A(xx!==undefined);A(cmp(Z,Q(0))>0);A(cmp(Z,Lb)>0);A(cmp(U,Z)>0);
 const v2=div(sq(add(Q(1),xx)),Z);
 const specialSlack=mul(Q(m*(m-1),K),sub(U,Z));
 const otherSlack=mul(Q(L,K),sub(Q(h+m),mul(Q(L),v2)));
 const Eslack=add(specialSlack,otherSlack);
 const theta=mul(Q(2*m,h),xx),ell=mul(Q(h,2),theta);
 const Av=mul(Q(BigInt(c)*BigInt(m*m),K),sq(xx));
 const vT=sum(parts.map(k=>mul(Q(k,M),sq(sub(Q(M,m*k),Q(1))))));
 const Eold=mul(Av,vT),E=add(Eold,Eslack);
 const eta=div(sq(sub(mul(Q(m),Z),mul(Q(L),add(Q(1),xx)))),mul(Q(K),Z));
 const xi=mul(Q(BigInt(m*m),BigInt(K)*BigInt(M)),sq(xx));
 A(cmp(sum([E,eta,xi,mul(Q(h),theta)]),Q(h))===0);
 // Exact row masses: special rows have equal old row mass through cyclic block assignment.
 const us=div(add(add(Av,Eold),specialSlack),Q(m)),uo=div(otherSlack,Q(L));
 const R=add(Av,E),q=sub(sub(Av,ell),xi),ds=sub(us,div(q,Q(m))),do_=uo;
 const D=add(add(E,ell),xi);
 A(cmp(add(mul(Q(m),us),mul(Q(L),uo)),R)===0);
 A(cmp(add(mul(Q(m),ds),mul(Q(L),do_)),D)===0);
 const dp2=add(mul(Q(m),sq(sub(ds,div(D,Q(K))))),mul(Q(L),sq(sub(do_,div(D,Q(K))))));
 A(cmp(dp2,mul(add(Q(M,K),Eslack),eta))<=0);
 const thresh=Q(m-1,m),H=(cmp(us,thresh)>0?m:0)+(cmp(uo,thresh)>0?L:0);
 A(H>=m-1);if(H===m)physical.heavyBanks++;
 const O=uO=>uO;
 function f(q){return Number(q[0])/Number(q[1])}
 physical.banks++;physical.controls.push({h,m,K,c,theta:f(theta),Eold:f(Eold),Eslack:f(Eslack),eta:f(eta),dp2:f(dp2),H,R:f(R),uOutside:f(otherSlack),alpha:f(Q(BigInt(c)*BigInt(h*h),K))});
}
console.log(JSON.stringify({assertions,moments,physical},null,2));
