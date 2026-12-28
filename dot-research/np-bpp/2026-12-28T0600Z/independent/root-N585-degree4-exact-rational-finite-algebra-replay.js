function exactN585(g){
const d=g.basis.length,mon=(s,m=0)=>s===0?[[]]:Array.from({length:d-m},(_,j)=>j+m).flatMap(j=>mon(s-1,j).map(x=>[j,...x])),key=x=>x.join(","),sort=x=>x.sort((a,b)=>a-b),gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
function primitive(v){let z=0n;for(const x of v){z=gcd(z,x);if(z===1n)break}if(z>1n)v=v.map(x=>x/z);const first=v.find(x=>x!==0n);if(first<0n)v=v.map(x=>-x);return v}
function eliminate(v,w,j){if(!v[j])return v;const a=w[j],b=v[j],z=gcd(a,b);return primitive(v.map((x,k)=>x*(a/z)-w[k]*(b/z)))}
const N=g.labels.map((_,i)=>g.basis.map(v=>v[i])),un=[...new Map(N.map(x=>[key(x),x])).values()],high=mon(4),low=[...mon(0),...mon(1),...mon(2),...mon(3)],D=low.length,Q=high.length,idx=new Map([...high,...low].map((v,i)=>[key(v),i]));let rows=[];
for(const n of un)for(const m of mon(2)){const row=Array(Q+D).fill(0n);const add=(t,v)=>{row[idx.get(key(sort([...m,...t])))]+=BigInt(v)};add([],-2);for(let i=0;i<d;i++){add([i],-3*n[i]);for(let j=i;j<d;j++)add([i,j],9*n[i]*n[j]*(i===j?1:2))}rows.push(primitive(row))}
let r=0;for(let j=0;j<Q;j++){let i=r;while(i<rows.length&&rows[i][j]===0n)i++;if(i===rows.length)continue;[rows[i],rows[r]]=[rows[r],rows[i]];const a=rows[r];for(let k=0;k<rows.length;k++)if(k!==r&&rows[k][j]!==0n)rows[k]=eliminate(rows[k],a,j);r++}if(r!==Q)throw Error("degree4 rank");
const lidx=new Map(low.map((x,i)=>[key(x),i])),hidx=new Map(high.map((x,i)=>[key(x),i]));let den=3n;for(let j=0;j<Q;j++)den=lcm(den,rows[j][j]<0n?-rows[j][j]:rows[j][j]);const unit=(i,z=1n)=>{let v=Array(D).fill(0n);v[i]=z;return v};const M=Array.from({length:d},(_,i)=>low.map(m=>{const x=sort([...m,i]);if(x.length<=3)return unit(lidx.get(key(x)),den);const j=hidx.get(key(x)),w=rows[j];return w.slice(Q).map(v=>-v*(den/w[j]))}));
const add=(u,v,f=1n)=>u.map((x,i)=>x+f*v[i]),scale=(v,q)=>v.map(x=>x*q);function apply(M,v){let z=Array(D).fill(0n);for(let j=0;j<D;j++)if(v[j])z=add(z,M[j],v[j]);return z}
function X(n,v){let out=scale(v,den/3n);for(let j=0;j<d;j++)if(n[j])out=add(out,apply(M[j],v),BigInt(n[j]));return out}
const J=[],piv=[];function reduce(v){for(let i=0;i<piv.length;i++)if(v[piv[i]])v=eliminate(v,J[i],piv[i]);return primitive(v)}
const queue=[];function put(v){v=reduce(v);const t=v.findIndex(x=>x!==0n);if(t<0)return;let i=0;while(i<piv.length&&piv[i]<t)i++;piv.splice(i,0,t);J.splice(i,0,v);queue.push(v)}
for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let z=0;z<D;z++)put(add(apply(M[i],M[j][z]),apply(M[j],M[i][z]),-1n));
for(const n of un)for(let z=0;z<D;z++){const e=unit(z),x=X(n,e);put(add(X(n,x),scale(x,den),-1n))}
for(let i=0;i<queue.length;i++)for(const m of M)put(apply(m,queue[i]));const dim=D-J.length;
if(!reduce(unit(0)).some(x=>x!==0n))return {d,n:N.length,degree4Rank:r,dimension:D,quotientDimension:dim,found:false};
let w=reduce(unit(0)),bits=[];for(const n of N){const z=reduce(X(n,w));if(z.some(x=>x!==0n)){bits.push(1);w=z}else bits.push(0)}const exactRows=g.rows.every(row=>row.reduce((s,i)=>s+bits[i],0)===1),weight=bits.reduce((s,x)=>s+x,0);return {arithmetic:"exact rational (scaled integer matrices, primitive fraction-free elimination)",d,n:N.length,distinctNormals:un.length,degree4Rank:r,degree4Cols:Q,dimension:D,commonDenominator:String(den),idealRank:J.length,quotientDimension:dim,found:true,exactRows,weight,bits}
}
// Input: actual global indexed rows and exact known kernel JSON from 0525Z. No target word input.
