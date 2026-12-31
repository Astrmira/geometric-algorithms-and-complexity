let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
let state=0x551fc42a;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function point(d){return sphere(Array.from({length:d-1},()=>rand(9)-4))}
function sigma(p,q){const e=vs(p,q),ll=dot(e,e),P=sm(outer(e,e),div(Q(1),ll)),c=scale(va(p,q),Q(1,2));return ma(ma(sm(ms(id(p.length),P),ll),sm(P,mul(Q(4),dot(c,c)))),sm(ma(outer(e,c),outer(c,e)),Q(2)))}
let edge={banks:0,antipodal:0,close:0,trace:0,derivative:0};
for(let d=2;d<=8;d++)for(let t=0;t<70;t++){
 const p=point(d);let q=t%9===0?scale(p,Q(-1)):point(d);if(p.every((x,i)=>eq(x,q[i])))q=scale(p,Q(-1));
 const e=vs(p,q),ll=dot(e,e),P=sm(outer(e,e),div(Q(1),ll)),c=scale(va(p,q),Q(1,2));
 let m=va(e,Array.from({length:d},()=>Q(rand(11)-5,19)));if(!nz(dot(m,m)))m=e;
 const R=ref(e),S=ref(m),res=vs(mv(S,p),q),s2=sub(Q(1),div(sq(dot(e,m)),mul(ll,dot(m,m))));
 const v=vs(m,mv(P,m));const term=nz(dot(v,v))?div(sq(dot(c,v)),dot(v,v)):Q(0);
 A(eq(dot(res,res),mul(Q(4),mul(s2,add(mul(ll,Q(1,4)),term)))),'exact finite reflection residual');
 const Sig=sigma(p,q),Pq=ms(id(d),outer(q,q));
 A(mv(Sig,q).every(x=>!nz(x)),'tangent residual covariance');
 A(eq(tr(Sig),add(Q(4),mul(Q(d-2),ll))),'trace spectral split');
 A(meq(mm(ms(Sig,sm(Pq,ll)),ms(Sig,sm(Pq,Q(4)))),zero(d,d)),'stiff/soft polynomial');
 // independently sum transformed orthogonal projector columns, scaled to avoid sqrt ell.
 const Pn=ms(id(d),P),J=T(Pn).map(z=>va(scale(e,mul(Q(2),dot(c,z))),scale(z,ll)));
 const Sig2=sm(J.reduce((a,z)=>ma(a,outer(z,z)),zero(d,d)),div(Q(1),ll));
 A(meq(Sig,Sig2),'projected coordinate derivative covariance');
 edge.banks++;edge.trace++;edge.derivative++;if(eq(ll,Q(4)))edge.antipodal++;if(le(ll,Q(1,4)))edge.close++;
}
let deterministic={banks:0,pointBounds:0,projection:0},GLS={banks:0,edgeAdditions:0,anchorsAdded:0,BLUE:0};
for(let bank=0;bank<16;bank++){
 const d=3+bank%2,n=4+bank%3,p=[];while(p.length<n){const u=point(d);if(!p.some(v=>u.every((x,i)=>eq(x,v[i]))))p.push(u)}
 const edges=Array.from({length:n-1},(_,i)=>[i,i+1]);edges.push([0,n-1]);if(n>4)edges.push([1,n-1]);const weights=edges.map(()=>Q(1+rand(3)));
 const B=zero(edges.length*d,(n-1)*d),r=[];
 edges.forEach(([i,j],k)=>{const e=vs(p[i],p[j]),m=va(e,Array.from({length:d},()=>Q(rand(7)-3,100)));const R=ref(m);
  if(j>0)for(let s=0;s<d;s++)B[k*d+s][(j-1)*d+s]=Q(1);
  if(i>0)for(let s=0;s<d;s++)for(let t=0;t<d;t++)B[k*d+s][(i-1)*d+t]=neg(R[s][t]);
  r.push(...vs(p[j],mv(R,p[i])))
 });
 const W=B.map((row,i)=>scale(row,weights[Math.floor(i/d)])),L=mm(T(B),W),rhs=mv(T(W),r),ee=scale(mv(inv(L),rhs),Q(-1)),Be=mv(B,ee),weighted=vs(va(r,Be),r);
 A(mv(T(W),va(r,Be)).every(x=>!nz(x)),'exact normal equations');
 const norm=v=>sum(v.map((x,i)=>mul(weights[Math.floor(i/d)],sq(x))));
 A(eq(norm(r),add(norm(Be),norm(va(r,Be)))),'projection pythagoras');A(le(norm(Be),norm(r)),'residual factor 1');
 const Ls=zero(n-1,n-1);for(let k=0;k<edges.length;k++){let [i,j]=edges[k];if(i>0)Ls[i-1][i-1]=add(Ls[i-1][i-1],weights[k]);if(j>0)Ls[j-1][j-1]=add(Ls[j-1][j-1],weights[k]);if(i>0&&j>0){Ls[i-1][j-1]=sub(Ls[i-1][j-1],weights[k]);Ls[j-1][i-1]=sub(Ls[j-1][i-1],weights[k])}}
 const RR=inv(Ls);for(let i=1;i<n;i++){const v=ee.slice((i-1)*d,i*d);A(le(dot(v,v),mul(RR[i-1][i-1],norm(r))),'effective resistance true geometry point bound');deterministic.pointBounds++}
 deterministic.banks++;deterministic.projection++;
 // Tangent orthonormal bases make the exact GLS independent covariance calculation native rational.
 const D=d-1,Tb=p.map(basis);
 function getInfo(es){
  let Bt=zero(es.length*D,(n-1)*D),C=zero(es.length*D,es.length*D),Ci=zero(es.length*D,es.length*D);
  es.forEach(([i,j],k)=>{const R=ref(vs(p[i],p[j])),Bij=mm(T(Tb[j]),mm(R,Tb[i])),S=mm(T(Tb[j]),mm(sigma(p[i],p[j]),Tb[j])),Si=inv(S);
   if(j>0)for(let s=0;s<D;s++)Bt[k*D+s][(j-1)*D+s]=Q(1);
   if(i>0)for(let s=0;s<D;s++)for(let t=0;t<D;t++)Bt[k*D+s][(i-1)*D+t]=neg(Bij[s][t]);
   for(let s=0;s<D;s++)for(let t=0;t<D;t++){C[k*D+s][k*D+t]=S[s][t];Ci[k*D+s][k*D+t]=Si[s][t]}
  });
  const L=mm(T(Bt),mm(Ci,Bt)),Li=inv(L),Est=mm(Li,mm(T(Bt),Ci));
  A(meq(mm(Est,Bt),id(L.length)),'locally exact GLS');A(meq(mm(Est,mm(C,T(Est))),Li),'GLS covariance exact');
  return {Bt,C,Ci,L,Li,Est}
 }
 const tree=getInfo(edges.slice(0,n-1)),full=getInfo(edges);
 A(psd(ms(tree.Li,full.Li)),'adding independent edge estimates covariance decreases');
 const idx=Array.from({length:full.L.length-D},(_,i)=>i+D),subM=(M,I)=>I.map(i=>I.map(j=>M[i][j]));
 A(psd(ms(subM(full.Li,idx),inv(subM(full.L,idx)))),'anchoring additional vertex decreases covariance');
 // Choose a different exact left inverse by adding arbitrary matrix times (I-B Est).
 const k=zero(full.Est.length,full.Est[0].length);for(let i=0;i<k.length;i++)for(let j=0;j<k[i].length;j++)if((i+j)%7===0)k[i][j]=Q(rand(5)-2,3);
 const Alt=ma(full.Est,mm(k,ms(id(full.Bt.length),mm(full.Bt,full.Est))));
 A(meq(mm(Alt,full.Bt),id(full.L.length)),'alternative exact linear decoder');
 A(psd(ms(mm(Alt,mm(full.C,T(Alt))),full.Li)),'BLUE PSD optimum');
 GLS.banks++;GLS.edgeAdditions++;GLS.anchorsAdded++;GLS.BLUE++;
}
let bits={banks:0,enumerated:0};
for(let bank=0;bank<150;bank++){
 const m=2+rand(5),B=rand(10),c=Array.from({length:m},()=>Q(1+rand(20),1+rand(11)));const b=Array(m).fill(0);
 function loss(b){return sum(b.map((x,i)=>div(c[i],Q(4n**BigInt(x)))))}
 for(let j=0;j<B;j++){let k=0;for(let i=1;i<m;i++)if(!le(div(c[i],Q(4n**BigInt(b[i]))),div(c[k],Q(4n**BigInt(b[k])))))k=i;b[k]++}
 const greedy=loss(b);let min=null;
 function rec(v,rem){if(v.length===m-1){const z=loss(v.concat(rem));if(min===null||!le(min,z))min=z;bits.enumerated++;return}for(let k=0;k<=rem;k++)rec(v.concat(k),rem-k)}
 rec([],B);A(eq(greedy,min),'integer bit greedy equals exhaustive optimum');bits.banks++
}
console.log(JSON.stringify({assertions,edge,deterministic,GLS,bits},null,2));
