function exactN585Virtual(g,diag){
const d=g.basis.length,N=g.labels.map((_,i)=>g.basis.map(v=>v[i])),p=65521; // Exact integer algebra below, prime unused.
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,key=x=>x.join(",");
function primitive(v){let z=0n;for(const x of v){z=gcd(z,x);if(z===1n)break}if(z>1n)v=v.map(x=>x/z);const first=v.find(x=>x!==0n);if(first<0n)v=v.map(x=>-x);return v}
function eliminate(v,w,j){if(!v[j])return v;const a=w[j],b=v[j],z=gcd(a,b);return primitive(v.map((x,k)=>x*(a/z)-w[k]*(b/z)))}
const U=[...new Map(N.map(x=>[key(x),x])).values()],pairs=[];for(let i=0;i<d;i++)for(let j=i;j<d;j++)pairs.push([i,j]);const Q=pairs.length,D=1+d;let rows=U.map(v=>primitive([...pairs.map(([i,j])=>BigInt(9*v[i]*v[j]*(i===j?1:2))),-2n,...v.map(x=>BigInt(-3*x))]));for(const s of diag.gains){const v=s.v;rows.push(primitive([...pairs.map(([i,j])=>BigInt(v[i]*v[j]*(i===j?1:2))),0n,...v.map(x=>BigInt(-2*x))]))}
let r=0;for(let j=0;j<Q;j++){let i=r;while(i<rows.length&&rows[i][j]===0n)i++;if(i===rows.length)continue;[rows[i],rows[r]]=[rows[r],rows[i]];for(let k=0;k<rows.length;k++)if(k!==r&&rows[k][j])rows[k]=eliminate(rows[k],rows[r],j);r++}if(r!==Q)throw Error("quadratic rank");
let den=3n;for(let i=0;i<Q;i++)den=lcm(den,rows[i][i]<0n?-rows[i][i]:rows[i][i]);const unit=(i,z=1n)=>{let v=Array(D).fill(0n);v[i]=z;return v},idx=(a,b)=>pairs.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b));const M=Array.from({length:d},(_,i)=>Array.from({length:D},(_,j)=>{if(!j)return unit(i+1,den);let k=idx(i,j-1);return rows[k].slice(Q).map(v=>-v*(den/rows[k][k]))}));
const add=(u,v,f=1n)=>u.map((x,i)=>x+f*v[i]),scale=(v,q)=>v.map(x=>x*q);function apply(M,v){let z=Array(D).fill(0n);for(let j=0;j<D;j++)if(v[j])z=add(z,M[j],v[j]);return z}
function X(n,v){let out=scale(v,den/3n);for(let j=0;j<d;j++)if(n[j])out=add(out,apply(M[j],v),BigInt(n[j]));return out}
const J=[],piv=[],queue=[];function reduce(v){for(let i=0;i<piv.length;i++)if(v[piv[i]])v=eliminate(v,J[i],piv[i]);return primitive(v)}function put(v){v=reduce(v);const t=v.findIndex(x=>x!==0n);if(t<0)return;let i=0;while(i<piv.length&&piv[i]<t)i++;piv.splice(i,0,t);J.splice(i,0,v);queue.push(v)}
for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let z=0;z<D;z++)put(add(apply(M[i],M[j][z]),apply(M[j],M[i][z]),-1n));for(const n of U)for(let z=0;z<D;z++){const e=unit(z),x=X(n,e);put(add(X(n,x),scale(x,den),-1n))}
// Virtual polynomial m(t)^2−2m(t), m(t) equals exact triple sum minus1. All true words satisfy.
for(const s of diag.gains)for(let z=0;z<D;z++){const e=unit(z);const Y=v=>s.v.reduce((u,c,i)=>add(u,apply(M[i],v),BigInt(c)),Array(D).fill(0n));const x=Y(e);put(add(Y(x),scale(x,2n*den),-1n))}
for(let i=0;i<queue.length;i++)for(const m of M)put(apply(m,queue[i]));const dim=D-J.length;if(!reduce(unit(0)).some(x=>x!==0n))return {r,dimension:D,idealRank:J.length,quotientDimension:dim,found:false};
let w=reduce(unit(0)),bits=[];for(const n of N){const z=reduce(X(n,w));if(z.some(x=>x!==0n)){bits.push(1);w=z}else bits.push(0)}const exactRows=g.rows.every(row=>row.reduce((s,i)=>s+bits[i],0)===1);return{arithmetic:"rational scaled integers",d,n:N.length,quadraticRank:r,dimension:D,commonDenominator:String(den),idealRank:J.length,quotientDimension:dim,found:true,exactRows,weight:bits.reduce((s,x)=>s+x,0),virtualRows:diag.gains.map(x=>({ids:x.ids,realNormal:x.v,count:x.ids.reduce((s,i)=>s+bits[i],0)})),bits}
}
// Input fixed actual N585 and the preceding virtual odd triple rank result. No target word.
