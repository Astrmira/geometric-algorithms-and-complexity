"use strict";
// No CAS or external packages. Fraction-free polynomial algebra and tensor Bernstein subdivision.
function checkOldN(Gn,Gd,extra=true){
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
 const norm=(m,d)=>{if(d<0n){m=new Map([...m].map(([i,v])=>[i,-v]));d=-d}let g=d;for(const [i,v] of m){if(!v)m.delete(i);else g=gcd(g,v)}if(g!==1n){for(const [i,v] of m)m.set(i,v/g);d/=g;}return [m,d]};
 const c=(n,d=1n)=>norm(new Map([[0,BigInt(n)]]),BigInt(d)),unit=i=>[new Map([[32**i,1n]]),1n];
 const add=(A,B)=>{const d=lcm(A[1],B[1]),m=new Map([...A[0]].map(([i,v])=>[i,v*(d/A[1])]));for(const [j,w] of B[0])m.set(j,(m.get(j)||0n)+w*(d/B[1]));return norm(m,d)};
 const neg=A=>[new Map([...A[0]].map(([i,v])=>[i,-v])),A[1]],sub=(A,B)=>add(A,neg(B));
 const prod=(A,B)=>{const m=new Map();for(const [i,v] of A[0])for(const [j,w] of B[0])m.set(i+j,(m.get(i+j)||0n)+v*w);return norm(m,A[1]*B[1])},mul=(...X)=>X.reduce(prod),sq=A=>prod(A,A);
 const [x,y,z,w]=[0,1,2,3].map(unit),a=BigInt(Gn)**2n,b=BigInt(Gd)**2n,K=c(a,b),o=c(1),h=c(a,a-b),k1=sub(K,o),Kinv=c(b,a);
 const C=add(h,mul(sub(K,h),x)),s=add(h,mul(sub(C,h),y)),r=add(o,mul(sub(mul(k1,s,Kinv),o),z)),J=add(o,mul(sub(r,o),w));
 const D=mul(c(2),s,sub(mul(K,k1,s),mul(sub(sq(K),o),r)));
 const Ebase=sub(mul(sub(r,c(2)),C),J),tight=extra?sub(Ebase,mul(sub(C,o),sub(r,J))):Ebase;
 const N=mul(r,sub(add(add(mul(J,sq(s)),mul(r,C)),mul(K,sub(r,J),s,sub(s,r))),mul(K,s,sub(mul(k1,s),mul(K,r)),tight)));
 const P=sub(mul(sq(k1),sq(N)),mul(r,J,sq(D),sub(mul(sq(k1),C),mul(K,sq(sub(C,o))))));
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const comb=(n,k)=>{if(k<0||k>n)return 0n;let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t};
 function certify(A){
  const degs=[0,0,0,0];for(const [id] of A[0])for(let i=0;i<4;i++)degs[i]=Math.max(degs[i],Math.floor(id/(32**i))%32);
  const ds=degs.map(d=>d+1),str=[1,1,1,1];for(let i=1;i<4;i++)str[i]=str[i-1]*ds[i-1];const vol=str[3]*ds[3];
  let g=Array(vol).fill(0n),den=A[1];for(const [id,v] of A[0])g[degs.reduce((s,d,a)=>s+(Math.floor(id/(32**a))%32)*str[a],0)]=v;
  function forlines(a,fn){let step=str[a],block=step*ds[a];for(let j=0;j<vol;j+=block)for(let k=0;k<step;k++)fn(j+k,step)}
  for(let a=0;a<4;a++){let d=degs[a],L=1n;for(let i=0;i<=d;i++)L=lcm(L,comb(d,i));const H=Array(vol).fill(0n);forlines(a,(j,step)=>{for(let t=0;t<=d;t++)for(let i=0;i<=t;i++)H[j+t*step]+=g[j+i*step]*comb(t,i)*(L/comb(d,i))});g=H;den*=L}
  function divide(g,a){const L=Array(vol),R=Array(vol),d=degs[a];forlines(a,(j,step)=>{let v=Array.from({length:d+1},(_,k)=>g[j+step*k]);for(let t=0;t<=d;t++){L[j+t*step]=v[0]<<BigInt(d-t);R[j+(d-t)*step]=v[d-t]<<BigInt(d-t);for(let k=0;k<d-t;k++)v[k]+=v[k+1]}});return [L,R]}
  const mn=g=>g.reduce((u,v)=>u<v?u:v,g[0]),bad=g=>g.reduce((u,v)=>u+(v<=0n?1:0),0);let depth=0,leaves=0,lower=null;
  function rec(g,den,k){const m=mn(g);if(m>0n){depth=Math.max(k,depth);leaves++;if(!lower||lower[0]*den>m*lower[1]){const gg=gcd(m,den);lower=[m/gg,den/gg]}return 'L'}
   assert(k<22,"unresolved at depth "+k);let choice=null;
   for(let a=0;a<4;a++){const [l,r]=divide(g,a),m1=mn(l),m2=mn(r),mm=m1<m2?m1:m2,n=bad(l)+bad(r),d=1n<<BigInt(degs[a]);if(!choice||n<choice.n||(n===choice.n&&mm*choice.d>choice.mm*d))choice={a,l,r,mm,d,n}}
   const {a,l,r,d}=choice;return [a,rec(l,den*d,k+1),rec(r,den*d,k+1)]}
  const tree=rec(g,den,0);return {degs,depth,leaves,lower:lower.map(String),tree};
 }
 return {G:Gn+"/"+Gd,extra,N:certify(N)};
}
if(false&&typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(checkCase(103,50),null,2));

"use strict";
// No CAS or external packages. Fraction-free polynomial algebra and tensor Bernstein subdivision.
function checkSplit(Gn,Gd,left=true){
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
 const norm=(m,d)=>{if(d<0n){m=new Map([...m].map(([i,v])=>[i,-v]));d=-d}let g=d;for(const [i,v] of m){if(!v)m.delete(i);else g=gcd(g,v)}if(g!==1n){for(const [i,v] of m)m.set(i,v/g);d/=g;}return [m,d]};
 const c=(n,d=1n)=>norm(new Map([[0,BigInt(n)]]),BigInt(d)),unit=i=>[new Map([[32**i,1n]]),1n];
 const add=(A,B)=>{const d=lcm(A[1],B[1]),m=new Map([...A[0]].map(([i,v])=>[i,v*(d/A[1])]));for(const [j,w] of B[0])m.set(j,(m.get(j)||0n)+w*(d/B[1]));return norm(m,d)};
 const neg=A=>[new Map([...A[0]].map(([i,v])=>[i,-v])),A[1]],sub=(A,B)=>add(A,neg(B));
 const prod=(A,B)=>{const m=new Map();for(const [i,v] of A[0])for(const [j,w] of B[0])m.set(i+j,(m.get(i+j)||0n)+v*w);return norm(m,A[1]*B[1])},mul=(...X)=>X.reduce(prod),sq=A=>prod(A,A);
 const [x,y,z,w]=[0,1,2,3].map(unit),a=BigInt(Gn)**2n,b=BigInt(Gd)**2n,K=c(a,b),o=c(1),kappa=left?c(1):c(2,9),omega=left?c(1):K,delta=left?sq(K):K,h=mul(add(K,kappa),c(b,a-b)),k1=sub(K,o),Kinv=c(b,a);
 const C=add(h,mul(sub(K,h),x)),s=add(h,mul(sub(C,h),y)),r=add(o,mul(sub(mul(sub(mul(k1,s),kappa),Kinv),o),z)),J=add(o,mul(sub(r,o),w));
 const A=sub(sub(mul(k1,s),mul(K,r)),kappa),q=add(r,kappa),D=mul(c(2),s,add(mul(K,A),mul(omega,q)));
 const Ebase=sub(mul(sub(r,c(2)),C),J),tight=sub(Ebase,mul(sub(C,o),sub(r,J)));
 const N=sub(add(mul(omega,add(mul(q,J,sq(s)),mul(q,r,C))),mul(delta,sub(r,J),q,s,sub(s,r))),mul(K,r,s,A,tight));
 const P=sub(mul(sq(k1),sq(N)),mul(r,J,sq(D),sub(mul(sq(k1),C),mul(K,sq(sub(C,o))))));
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const comb=(n,k)=>{if(k<0||k>n)return 0n;let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t};
 function certify(A){
  const degs=[0,0,0,0];for(const [id] of A[0])for(let i=0;i<4;i++)degs[i]=Math.max(degs[i],Math.floor(id/(32**i))%32);
  const ds=degs.map(d=>d+1),str=[1,1,1,1];for(let i=1;i<4;i++)str[i]=str[i-1]*ds[i-1];const vol=str[3]*ds[3];
  let g=Array(vol).fill(0n),den=A[1];for(const [id,v] of A[0])g[degs.reduce((s,d,a)=>s+(Math.floor(id/(32**a))%32)*str[a],0)]=v;
  function forlines(a,fn){let step=str[a],block=step*ds[a];for(let j=0;j<vol;j+=block)for(let k=0;k<step;k++)fn(j+k,step)}
  for(let a=0;a<4;a++){let d=degs[a],L=1n;for(let i=0;i<=d;i++)L=lcm(L,comb(d,i));const H=Array(vol).fill(0n);forlines(a,(j,step)=>{for(let t=0;t<=d;t++)for(let i=0;i<=t;i++)H[j+t*step]+=g[j+i*step]*comb(t,i)*(L/comb(d,i))});g=H;den*=L}
  function divide(g,a){const L=Array(vol),R=Array(vol),d=degs[a];forlines(a,(j,step)=>{let v=Array.from({length:d+1},(_,k)=>g[j+step*k]);for(let t=0;t<=d;t++){L[j+t*step]=v[0]<<BigInt(d-t);R[j+(d-t)*step]=v[d-t]<<BigInt(d-t);for(let k=0;k<d-t;k++)v[k]+=v[k+1]}});return [L,R]}
  const mn=g=>g.reduce((u,v)=>u<v?u:v,g[0]),bad=g=>g.reduce((u,v)=>u+(v<=0n?1:0),0);let depth=0,leaves=0,lower=null;
  function rec(g,den,k){const m=mn(g);if(m>0n){depth=Math.max(k,depth);leaves++;if(!lower||lower[0]*den>m*lower[1]){const gg=gcd(m,den);lower=[m/gg,den/gg]}return 'L'}
   assert(k<26,"unresolved at depth "+k);let choice=null;
   for(let a=0;a<4;a++){const [l,r]=divide(g,a),m1=mn(l),m2=mn(r),mm=m1<m2?m1:m2,n=bad(l)+bad(r),d=1n<<BigInt(degs[a]);if(!choice||n<choice.n||(n===choice.n&&mm*choice.d>choice.mm*d))choice={a,l,r,mm,d,n}}
   const {a,l,r,d}=choice;return [a,rec(l,den*d,k+1),rec(r,den*d,k+1)]}
  const tree=rec(g,den,0);return {degs,depth,leaves,lower:lower.map(String),tree};
 }
 return {G:Gn+"/"+Gd,left,N:certify(N),P:certify(P)};
}
if(false&&typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(checkCase(103,50),null,2));

function certify(){return {G:'53/25',old:checkOldN(53,25),left:checkSplit(53,25,true),right:checkSplit(53,25,false)}}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(certify(),null,2));
