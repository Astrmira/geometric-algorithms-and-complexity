function actualN585Degree4(g){
const p=65521,d=g.basis.length,mod=x=>(x%p+p)%p,pow=(a,e)=>{let r=1;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1}return r},inv=a=>pow(a,p-2),a=inv(3),mon=(s,m=0)=>s===0?[[]]:Array.from({length:d-m},(_,j)=>j+m).flatMap(j=>mon(s-1,j).map(x=>[j,...x])),key=x=>x.join(","),sort=x=>x.sort((a,b)=>a-b);
const N=g.labels.map((_,i)=>g.basis.map(v=>v[i])),un=[...new Map(N.map(x=>[key(x),x])).values()];
const high=mon(4),low=[...mon(0),...mon(1),...mon(2),...mon(3)],D=low.length,Q=high.length,idx=new Map([...high,...low].map((v,i)=>[key(v),i]));const R=[];
for(const n of un)for(const m of mon(2)){const row=new Uint32Array(Q+D);const add=(t,v)=>{let i=idx.get(key(sort([...m,...t])));row[i]=mod(row[i]+v)};add([],mod(a*a-a));for(let i=0;i<d;i++){add([i],mod((2*a-1)*n[i]));for(let j=i;j<d;j++)add([i,j],mod(n[i]*n[j]*(i===j?1:2)))}R.push(row)}
let r=0;for(let j=0;j<Q;j++){let i=r;while(i<R.length&&!R[i][j])i++;if(i===R.length)continue;[R[i],R[r]]=[R[r],R[i]];const f=inv(R[r][j]);for(let k=j;k<Q+D;k++)R[r][k]=R[r][k]*f%p;for(let k=0;k<R.length;k++){if(k===r||!R[k][j])continue;const f=R[k][j];for(let u=j;u<Q+D;u++)R[k][u]=mod(R[k][u]-f*R[r][u]%p)}r++}if(r!==Q)throw Error("degree4 not full");
const unit=i=>{let v=new Uint32Array(D);v[i]=1;return v},lidx=new Map(low.map((x,i)=>[key(x),i])),hidx=new Map(high.map((x,i)=>[key(x),i])),M=Array.from({length:d},(_,i)=>low.map(m=>{const x=sort([...m,i]);if(x.length<=3)return unit(lidx.get(key(x)));return Uint32Array.from(R[hidx.get(key(x))].slice(Q),v=>mod(-v))}));
const add=(u,v,f=1)=>Uint32Array.from(u,(x,i)=>mod(x+f*v[i])),scale=(v,q)=>Uint32Array.from(v,x=>mod(x*q));function apply(M,v){let z=new Uint32Array(D);for(let j=0;j<D;j++)if(v[j])z=add(z,M[j],v[j]);return z}
function X(n,v){let out=scale(v,a);for(let j=0;j<d;j++)if(n[j])out=add(out,apply(M[j],v),n[j]);return out}
const J=[],piv=[];
function reduce(v){v=Uint32Array.from(v);for(let i=0;i<piv.length;i++){const f=v[piv[i]];if(f)v=add(v,J[i],-f)}return v}
function push(v){v=reduce(v);const t=v.findIndex(Boolean);if(t<0)return;v=scale(v,inv(v[t]));let i=0;while(i<piv.length&&piv[i]<t)i++;piv.splice(i,0,t);J.splice(i,0,v);return v}
const queue=[];const put=v=>{const w=push(v);if(w)queue.push(w)};for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let z=0;z<D;z++)put(add(apply(M[i],M[j][z]),apply(M[j],M[i][z]),-1));
for(const n of un)for(let z=0;z<D;z++){const e=unit(z),x=X(n,e);put(add(X(n,x),x,-1))}
for(let i=0;i<queue.length;i++)for(const m of M)put(apply(m,queue[i]));const dim=D-J.length;
if(!reduce(unit(0)).some(Boolean))return {prime:p,degree4Rank:r,degree4Cols:Q,dimension:D,quotientDimension:dim,found:false};
let w=reduce(unit(0)),bits=[];for(const n of N){const z=reduce(X(n,w));if(z.some(Boolean)){bits.push(1);w=z}else bits.push(0)}const exactRows=g.rows.every(row=>row.reduce((s,i)=>s+bits[i],0)===1),weight=bits.reduce((s,x)=>s+x,0);return {prime:p,d,n:N.length,distinctNormals:un.length,degree4Rank:r,degree4Cols:Q,dimension:D,idealRank:J.length,quotientDimension:dim,found:true,exactRows,weight,bits}
}
// Input: global indexed rows and exact known kernel JSON from 0525Z. No target word input.
